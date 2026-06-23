import { useNavigate } from 'react-router-dom'
import { shadowingMaterials } from '../data/shadowing'
import { useStorage } from '../hooks/useStorage'
import { HiCheckCircle, HiClock } from 'react-icons/hi2'

export default function ShadowingPage() {
  const navigate = useNavigate()
  const storage = useStorage()

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold text-text mb-1">影子跟读</h1>
      <p className="text-text-secondary text-sm mb-5">
        先听一遍完整音频，然后同步跟读并录音，最后回放对比
      </p>

      <div className="space-y-3">
        {shadowingMaterials.map(material => {
          const progress = storage.shadowingProgress[material.id]
          return (
            <button
              key={material.id}
              onClick={() => navigate(`/shadowing/${material.id}`)}
              className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg shrink-0 ${
                material.level === 1
                  ? 'bg-gradient-to-br from-purple-500 to-indigo-500'
                  : 'bg-gradient-to-br from-orange-500 to-red-500'
              }`}>
                {material.source.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{material.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      material.level === 1
                        ? 'bg-green-50 text-green-600'
                        : 'bg-blue-50 text-blue-600'
                    }`}>
                      Lv.{material.level}
                    </span>
                    {progress?.completed && <HiCheckCircle className="text-success text-base" />}
                  </div>
                </div>
                <p className="text-text-secondary text-sm">{material.description}</p>
                <div className="flex items-center gap-3 mt-1.5 text-text-secondary text-xs">
                  <span className="flex items-center gap-1">
                    <HiClock className="text-sm" /> {formatDuration(material.duration)}
                  </span>
                  <span>{material.source}</span>
                  {progress?.score && (
                    <span className="text-primary font-medium">得分: {progress.score}%</span>
                  )}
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