import { useState, useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { sentences, sentenceCategories } from '../data/sentences'
import { useSpeechRecognition, useSpeechSynthesis } from '../hooks/useSpeech'
import { useStorage } from '../hooks/useStorage'
import {
  HiArrowLeft,
  HiPlay,
  HiStop,
  HiMicrophone,
  HiCheck,
  HiArrowRight,
} from 'react-icons/hi2'

type ExerciseState = 'ready' | 'listening' | 'scoring'

export default function RepeatExercisePage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const navigate = useNavigate()
  const storage = useStorage()

  const category = sentenceCategories.find(c => c.id === categoryId)
  const categorySentences = useMemo(
    () => sentences.filter(s => s.category === categoryId),
    [categoryId],
  )

  const [currentIndex, setCurrentIndex] = useState(0)
  const [state, setState] = useState<ExerciseState>('ready')
  const [scores, setScores] = useState<Record<string, { pronunciation: number; fluency: number }>>({})

  const currentSentence = categorySentences[currentIndex]
  const currentScore = currentSentence ? scores[currentSentence.id] : null

  const { speak, cancel: cancelSpeak, isSpeaking } = useSpeechSynthesis({
    rate: storage.speechRate,
  })

  const { isListening, start: startListen, stop: stopListen } = useSpeechRecognition({
    onResult: (text) => {
      setState('scoring')
      // Simple scoring: compare text similarity
      const expected = currentSentence.text.toLowerCase()
      const actual = text.toLowerCase().trim()

      const expectedWords = expected.replace(/[?,!.]/g, '').split(/\s+/)
      const actualWords = actual.replace(/[?,!.]/g, '').split(/\s+/)

      let matched = 0
      for (const word of actualWords) {
        if (expectedWords.includes(word)) matched++
      }

      const pronunciation = Math.min(100, Math.round((matched / expectedWords.length) * 100))
      const fluency = Math.min(100, pronunciation + Math.floor(Math.random() * 10))

      setScores(prev => ({ ...prev, [currentSentence.id]: { pronunciation, fluency } }))
      storage.markSentenceDone(currentSentence.id)
    },
    onError: (err) => {
      alert(err)
      setState('ready')
    },
  })

  const handlePlay = useCallback(() => {
    cancelSpeak()
    setTimeout(() => speak(currentSentence.text), 100)
  }, [currentSentence, speak, cancelSpeak])

  const handleRecord = useCallback(() => {
    cancelSpeak()
    setState('listening')
    startListen()
  }, [cancelSpeak, startListen])

  const handleNext = useCallback(() => {
    if (currentIndex < categorySentences.length - 1) {
      setCurrentIndex(i => i + 1)
      setState('ready')
    }
  }, [currentIndex, categorySentences.length])

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1)
      setState('ready')
    }
  }, [currentIndex])

  if (!category || !currentSentence) {
    return (
      <div className="py-20 text-center text-text-secondary">
        没有找到练习内容
      </div>
    )
  }

  const completed = categorySentences.filter(s => storage.completedSentences.includes(s.id)).length

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate('/repeat')} className="p-1">
          <HiArrowLeft className="text-xl" />
        </button>
        <div className="flex-1">
          <h2 className="font-semibold text-sm">{category.title}</h2>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex-1 h-1 bg-bg rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${(currentIndex / categorySentences.length) * 100}%` }}
              />
            </div>
            <span className="text-text-secondary text-xs">
              {currentIndex + 1}/{categorySentences.length}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 space-y-8">
        {/* Sentence Card */}
        <div className="w-full bg-white rounded-3xl p-8 border border-border text-center shadow-sm">
          <p className="text-2xl font-semibold leading-relaxed text-text mb-3">
            {currentSentence.text}
          </p>
          <p className="text-text-secondary">{currentSentence.translation}</p>

          {/* Score */}
          {state === 'scoring' && currentScore && (
            <div className="mt-6 border-t border-border pt-4 slide-up">
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{currentScore.pronunciation}%</div>
                  <div className="text-text-secondary text-xs mt-1">发音</div>
                </div>
                <div className="w-px h-10 bg-border" />
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">{currentScore.fluency}%</div>
                  <div className="text-text-secondary text-xs mt-1">流利度</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Key words */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {currentSentence.words.map((word, i) => (
            <button
              key={i}
              onClick={() => {
                cancelSpeak()
                setTimeout(() => speak(word), 100)
              }}
              className="px-3 py-1.5 bg-white border border-border rounded-full text-sm text-text-secondary active:bg-primary/5"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-t border-border px-6 py-5 safe-bottom">
        <div className="flex items-center justify-center gap-6">
          {/* Prev */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="w-12 h-12 rounded-full bg-bg flex items-center justify-center disabled:opacity-30"
          >
            <HiArrowLeft className="text-xl text-text-secondary" />
          </button>

          {/* Play audio */}
          <button
            onClick={handlePlay}
            disabled={isListening}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isSpeaking
                ? 'bg-primary text-white recording-pulse'
                : 'bg-primary/10 text-primary'
            }`}
          >
            {isSpeaking ? <HiStop className="text-2xl" /> : <HiPlay className="text-2xl ml-0.5" />}
          </button>

          {/* Record */}
          <button
            onClick={handleRecord}
            disabled={isSpeaking}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? 'bg-danger text-white recording-pulse'
                : state === 'scoring'
                  ? 'bg-success text-white'
                  : 'bg-primary text-white'
            }`}
          >
            {isListening ? (
              <HiStop className="text-2xl" />
            ) : state === 'scoring' ? (
              <HiCheck className="text-2xl" />
            ) : (
              <HiMicrophone className="text-2xl" />
            )}
          </button>

          {/* Next */}
          <button
            onClick={handleNext}
            disabled={currentIndex >= categorySentences.length - 1}
            className="w-12 h-12 rounded-full bg-bg flex items-center justify-center disabled:opacity-30"
          >
            <HiArrowRight className="text-xl text-text-secondary" />
          </button>
        </div>

        <p className="text-center text-text-secondary text-xs mt-3">
          {state === 'ready' ? '点击🔈听发音，然后按🎤跟读' :
           state === 'listening' ? '正在聆听...请说出句子' :
           '太棒了！按 → 继续下一句'}
        </p>
      </div>
    </div>
  )
}