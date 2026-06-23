import { useState, useCallback, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { scenarios, type DialogueTurn } from '../data/scenarios'
import { useSpeechRecognition, useSpeechSynthesis } from '../hooks/useSpeech'
import { useStorage } from '../hooks/useStorage'
import { HiArrowLeft, HiMicrophone, HiStop, HiPaperAirplane } from 'react-icons/hi2'

// Simple rule-based AI responses
const aiResponses: Record<string, string[]> = {
  restaurant: [
    'Right this way, please. Here is your table.',
    'Here is the menu. Would you like to start with some drinks?',
    'Are you ready to order?',
    'Excellent choice! And for the main course?',
    'Would you like anything else?',
    'Your food will be ready soon. Enjoy your meal!',
    'How was everything? Would you like some dessert?',
    'Here is your bill. Thank you for dining with us!',
  ],
  directions: [
    'Oh, where are you trying to go?',
    'Go straight ahead for about two blocks.',
    'Then turn left at the traffic light.',
    'You will see a big supermarket on your right.',
    'It\'s right across from the supermarket.',
    'It should take about 10 minutes on foot.',
    'You can also take bus number 5 if you prefer.',
    'You\'re welcome! Have a nice day!',
  ],
  shopping: [
    'Sure! What style are you looking for?',
    'This one is very popular right now. What do you think?',
    'The fitting rooms are over there. Take your time!',
    'How does it fit? Would you like a different size?',
    'We have that in blue, black, and white.',
    'The price is $39.99. It is on sale today.',
    'Would you like to pay by cash or card?',
    'Here is your receipt. Have a great day!',
  ],
  hotel: [
    'May I have your name, please?',
    'Yes, I found your reservation. A single room for three nights.',
    'Here is your room key. You are in room 508 on the fifth floor.',
    'Breakfast is served from 7 to 10 AM in the restaurant on the first floor.',
    'The Wi-Fi password is on the card in your room.',
    'Is there anything else I can help you with?',
    'Enjoy your stay with us!',
  ],
  introduction: [
    'It is so nice to meet you! Where are you from?',
    'That sounds like a beautiful place. I have always wanted to visit.',
    'What do you do for work?',
    'That sounds really interesting! Do you enjoy it?',
    'What do you like to do in your free time?',
    'Me too! We should do it together sometime.',
    'I had a great time talking with you. Let us exchange phone numbers!',
  ],
  phone: [
    'Sure. What day works best for you?',
    'We have availability on Thursday at 10 AM or Friday at 2 PM.',
    'Great, Thursday at 10 AM it is. Can I have your name?',
    'And your phone number, please?',
    'Perfect. You are all set. We will send you a reminder the day before.',
    'Is there anything else I can help you with?',
    'You\'re welcome. See you on Thursday!',
    'Goodbye!',
  ],
  coffee: [
    'Sure! Would you like that hot or iced?',
    'What size would you like? We have small, medium, and large.',
    'Would you like anything to eat with that?',
    'That will be $5.75. Cash or card?',
    'Here you go, one medium hot latte. Enjoy!',
    'Have a great day!',
  ],
  doctor: [
    'I see. How long have you been feeling this way?',
    'Let me check your temperature and blood pressure first.',
    'Have you taken any medicine for it?',
    'I think it is just a common cold. Nothing to worry about.',
    'I will prescribe some medicine for you. Take it twice a day.',
    'Make sure to drink plenty of water and get lots of rest.',
    'If you don\'t feel better in three days, come back and see me.',
  ],
  bus: [
    'That will be $2.50. Exact change, please.',
    'Sure, I will let you know when we get there.',
    'It is about 15 minutes from here.',
    'The next stop is yours. Please move toward the back door.',
    'This is your stop. Have a good day!',
  ],
  appointment: [
    'I would love to! What did you have in mind?',
    'Saturday sounds great! What time works for you?',
    'How about 2 PM at the new coffee shop downtown?',
    'Do you know where it is? It is next to the central library.',
    'Perfect! I am looking forward to it.',
    'Great, see you then! Bye!',
  ],
}

const fallbackResponses = [
  'I see! Can you tell me more about that?',
  'That is interesting. And then what?',
  'I understand. What do you think?',
  'Oh really? That sounds great!',
]

export default function ScenarioChatPage() {
  const { scenarioId } = useParams<{ scenarioId: string }>()
  const navigate = useNavigate()
  const storage = useStorage()

  const scenario = scenarios.find(s => s.id === scenarioId)

  const [turns, setTurns] = useState<DialogueTurn[]>([])
  const [aiIndex, setAiIndex] = useState(0)
  const [userText, setUserText] = useState('')
  const [correction, setCorrection] = useState('')

  const chatEndRef = useRef<HTMLDivElement>(null)

  const { speak, cancel: cancelSpeak, isSpeaking } = useSpeechSynthesis({
    rate: storage.speechRate,
  })

  const { isListening, start: startListen, stop: stopListen } = useSpeechRecognition({
    onResult: (text) => {
      setUserText(text)
      processUserInput(text)
    },
    onError: (err) => alert(err),
  })

  // Start scenario with AI opening line
  useEffect(() => {
    if (scenario && turns.length === 0) {
      const opening: DialogueTurn = { speaker: 'ai', text: scenario.openingLine }
      setTurns([opening])
      setTimeout(() => speak(scenario.openingLine), 500)
    }
  }, [scenario])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [turns, correction])

  const getAiResponse = useCallback((scenarioId: string, index: number): string => {
    const responses = aiResponses[scenarioId]
    if (responses && index < responses.length) {
      return responses[index]
    }
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
  }, [])

  const processUserInput = useCallback((text: string) => {
    setCorrection('')

    // Simple grammar check
    let corrected = text.trim()
    let hasCorrection = false

    // Check for very basic errors
    if (/^i [a-z]/.test(corrected)) {
      corrected = corrected.replace(/^i /, 'I ')
      hasCorrection = true
    }
    if (/\bi am\b/i.test(corrected) && !/\bI am\b/.test(corrected)) {
      corrected = corrected.replace(/\bi am\b/i, 'I am')
      hasCorrection = true
    }

    if (hasCorrection && corrected !== text.trim()) {
      setCorrection(`💡 试试这样说: "${corrected}"`)
    }

    const userTurn: DialogueTurn = { speaker: 'user', text: text.trim() }
    setTurns(prev => [...prev, userTurn])

    // AI response
    const nextIndex = aiIndex
    setAiIndex(i => i + 1)

    setTimeout(() => {
      const response = getAiResponse(scenarioId!, nextIndex)
      const aiTurn: DialogueTurn = { speaker: 'ai', text: response }
      setTurns(prev => [...prev, aiTurn])
      setTimeout(() => speak(response), 300)

      // Record progress
      if (nextIndex >= 2) {
        storage.recordConversation(scenarioId!, nextIndex + 1)
      }
    }, 800)
  }, [aiIndex, scenarioId, getAiResponse, speak, storage])

  const handleSend = useCallback(() => {
    if (!userText.trim()) return
    cancelSpeak()
    processUserInput(userText)
    setUserText('')
  }, [userText, cancelSpeak, processUserInput])

  if (!scenario) {
    return (
      <div className="py-20 text-center text-text-secondary">
        场景未找到
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate('/scenarios')} className="p-1">
          <HiArrowLeft className="text-xl" />
        </button>
        <div>
          <h2 className="font-semibold text-sm">{scenario.title}</h2>
          <p className="text-text-secondary text-xs">
            {scenario.icon} {scenario.role}
          </p>
        </div>
      </div>

      {/* Hints */}
      {turns.length <= 2 && (
        <div className="px-4 py-2 bg-primary/5">
          <p className="text-xs text-text-secondary mb-1">💡 可以使用的表达：</p>
          <div className="flex flex-wrap gap-1">
            {scenario.hints.map((hint, i) => (
              <button
                key={i}
                onClick={() => {
                  setUserText(hint)
                }}
                className="px-2 py-0.5 bg-white border border-border rounded-full text-xs text-primary active:bg-primary/5"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {turns.map((turn, i) => (
          <div
            key={i}
            className={`flex ${turn.speaker === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                turn.speaker === 'user'
                  ? 'bg-primary text-white rounded-br-md'
                  : 'bg-white border border-border rounded-bl-md shadow-sm'
              }`}
            >
              <p className="text-sm leading-relaxed">{turn.text}</p>
            </div>
          </div>
        ))}

        {/* Correction hint */}
        {correction && (
          <div className="flex justify-center slide-up">
            <div className="bg-accent/10 border border-accent/30 rounded-full px-4 py-2">
              <p className="text-xs text-text">{correction}</p>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-border px-4 py-3 safe-bottom">
        <div className="flex items-center gap-3">
          <button
            onClick={() => isListening ? stopListen() : startListen()}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shrink-0 ${
              isListening
                ? 'bg-danger text-white recording-pulse'
                : 'bg-primary/10 text-primary'
            }`}
          >
            <HiMicrophone className="text-lg" />
          </button>

          <input
            type="text"
            value={userText}
            onChange={e => setUserText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder={isListening ? '正在聆听...' : '输入英文或点击🎤说话'}
            className="flex-1 h-11 bg-bg rounded-full px-4 text-sm border border-border focus:outline-none focus:border-primary"
          />

          <button
            onClick={handleSend}
            disabled={!userText.trim()}
            className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shrink-0 disabled:opacity-40"
          >
            <HiPaperAirplane className="text-lg rotate-90" />
          </button>
        </div>
      </div>
    </div>
  )
}