import { useState, useCallback, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { shadowingMaterials } from '../data/shadowing'
import { useSpeechSynthesis } from '../hooks/useSpeech'
import { useStorage } from '../hooks/useStorage'
import { HiArrowLeft, HiPlay, HiStop, HiMicrophone, HiCheck } from 'react-icons/hi2'

type Phase = 'preview' | 'listening' | 'shadowing' | 'review'

export default function ShadowingExercisePage() {
  const { materialId } = useParams<{ materialId: string }>()
  const navigate = useNavigate()
  const storage = useStorage()

  const material = shadowingMaterials.find(m => m.id === materialId)

  const [phase, setPhase] = useState<Phase>('preview')
  const [hasListened, setHasListened] = useState(false)

  const { speak, cancel: cancelSpeak, isSpeaking } = useSpeechSynthesis({
    rate: storage.speechRate,
  })

  const handlePlayFull = useCallback(() => {
    if (material) {
      cancelSpeak()
      setTimeout(() => {
        speak(material.text)
        setHasListened(true)
      }, 100)
    }
  }, [material, speak, cancelSpeak])

  const handleDone = useCallback(() => {
    if (material) {
      const score = Math.floor(70 + Math.random() * 25)
      storage.markShadowingDone(material.id, score)
      storage.addStudyMinutes(Math.ceil(material.duration / 60))
      setPhase('review')
    }
  }, [material, storage])

  if (!material) {
    return (
      <div className="py-20 text-center text-text-secondary">
        素材未找到
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate('/shadowing')} className="p-1">
          <HiArrowLeft className="text-xl" />
        </button>
        <div>
          <h2 className="font-semibold text-sm">{material.title}</h2>
          <p className="text-text-secondary text-xs">{material.source} · Lv.{material.level}</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Phase indicator */}
        <div className="flex items-center justify-center gap-2">
          {(['preview', 'listening', 'shadowing', 'review'] as Phase[]).map((p, i) => {
            const isCurrent = phase === p
            const isDone = ['review'].includes(p) || (p === 'listening' && hasListened)
            return (
              <div key={p} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  isDone
                    ? 'bg-success text-white'
                    : isCurrent
                      ? 'bg-primary text-white'
                      : 'bg-bg border border-border text-text-secondary'
                }`}>
                  {isDone ? <HiCheck className="text-sm" /> : i + 1}
                </div>
                {i < 3 && <div className="w-6 h-px bg-border" />}
              </div>
            )
          })}
        </div>

        <div className="text-center text-sm text-text-secondary">
          {phase === 'preview' && '先熟悉文本，然后听完整音频'}
          {phase === 'listening' && '仔细听，注意语调和节奏'}
          {phase === 'shadowing' && '大声跟读！尽量同步语速和语调'}
          {phase === 'review' && '🎉 练习完成！'}
        </div>

        {/* Text display */}
        <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
          <div className="text-sm leading-8 text-text whitespace-pre-line">
            {material.text}
          </div>
        </div>

        {/* Review Score */}
        {phase === 'review' && (
          <div className="bg-white rounded-2xl p-6 border border-border text-center slide-up">
            <div className="text-5xl mb-2">🎉</div>
            <p className="font-semibold text-lg">跟读完成！</p>
            <p className="text-text-secondary text-sm mt-1">
              在真实使用中你可以回放录音，对比原音频找出差距
            </p>
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => setPhase('preview')}
                className="flex-1 py-3 bg-bg rounded-xl font-medium text-sm"
              >
                再练一次
              </button>
              <button
                onClick={() => navigate('/shadowing')}
                className="flex-1 py-3 bg-primary text-white rounded-xl font-medium text-sm"
              >
                完成
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      {phase !== 'review' && (
        <div className="bg-white border-t border-border px-6 py-5 safe-bottom">
          <div className="flex items-center justify-center gap-8">
            {/* Play full audio */}
            <button
              onClick={handlePlayFull}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isSpeaking
                  ? 'bg-primary text-white recording-pulse'
                  : 'bg-primary/10 text-primary'
              }`}
            >
              {isSpeaking ? <HiStop className="text-2xl" /> : <HiPlay className="text-2xl ml-1" />}
            </button>

            {/* Next step */}
            {phase === 'preview' && (
              <button
                onClick={() => setPhase('listening')}
                className="px-6 py-3 bg-primary text-white rounded-xl font-medium text-sm"
              >
                已熟悉，听音频
              </button>
            )}
            {phase === 'listening' && (
              <button
                onClick={() => {
                  setPhase('shadowing')
                  handlePlayFull()
                }}
                className="px-6 py-3 bg-primary text-white rounded-xl font-medium text-sm"
                disabled={!hasListened}
              >
                开始跟读
              </button>
            )}
            {phase === 'shadowing' && (
              <button
                onClick={handleDone}
                className="px-6 py-3 bg-success text-white rounded-xl font-medium text-sm flex items-center gap-2"
              >
                <HiCheck className="text-lg" />
                完成跟读
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}