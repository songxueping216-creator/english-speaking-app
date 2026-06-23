import { useNavigate } from 'react-router-dom'
import { scenarios } from '../data/scenarios'
import { useStorage } from '../hooks/useStorage'
import { HiCheckCircle } from 'react-icons/hi2'

export default function ScenariosPage() {
  const navigate = useNavigate()
  const storage = useStorage()

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold text-text mb-1">场景对话</h1>
      <p className="text-text-secondary text-sm mb-5">选择场景，与 AI 角色进行英语对话练习</p>

      <div className="space-y-3">
        {scenarios.map(scenario => {
          const done = storage.conversationHistory[scenario.id]
          return (
            <button
              key={scenario.id}
              onClick={() => navigate(`/scenarios/${scenario.id}`)}
              className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-3 active:scale-[0.98] transition-transform text-left"
            >
              <span className="text-3xl">{scenario.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{scenario.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      scenario.level === 1
                        ? 'bg-green-50 text-green-600'
                        : 'bg-blue-50 text-blue-600'
                    }`}>
                      Lv.{scenario.level}
                    </span>
                    {done && <HiCheckCircle className="text-success text-base" />}
                  </div>
                </div>
                <p className="text-text-secondary text-sm">{scenario.description}</p>
                {done && (
                  <p className="text-text-secondary text-xs mt-1">
                    上次练习: {done.date}，对话 {done.turns} 轮
                  </p>
                )}
              </div>
              <span className="text-text-secondary text-lg">→</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}