import { useNavigate } from 'react-router-dom'
import { useStorage } from '../hooks/useStorage'
import { sentenceCategories, sentences } from '../data/sentences'
import { HiCheckCircle, HiLockClosed } from 'react-icons/hi2'

export default function RepeatPage() {
  const navigate = useNavigate()
  const storage = useStorage()

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold text-text mb-1">跟读模仿</h1>
      <p className="text-text-secondary text-sm mb-5">听标准发音，模仿跟读，提升发音准确度</p>

      <div className="space-y-3">
        {sentenceCategories.map(cat => {
          const catSentences = sentences.filter(s => s.category === cat.id)
          const completed = catSentences.filter(s => storage.completedSentences.includes(s.id)).length
          const progress = Math.round((completed / catSentences.length) * 100)

          return (
            <button
              key={cat.id}
              onClick={() => navigate(`/repeat/${cat.id}`)}
              className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
            >
              <span className="text-3xl">{cat.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{cat.title}</h3>
                  {completed === catSentences.length && (
                    <HiCheckCircle className="text-success text-lg" />
                  )}
                </div>
                <p className="text-text-secondary text-sm">{cat.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-text-secondary text-xs">{completed}/{catSentences.length}</span>
                </div>
              </div>
              <span className="text-text-secondary text-lg">→</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}