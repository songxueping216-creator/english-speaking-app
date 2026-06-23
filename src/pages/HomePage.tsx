import { useNavigate } from 'react-router-dom'
import { useStorage } from '../hooks/useStorage'
import {
  HiMicrophone,
  HiChatBubbleLeftRight,
  HiPlayCircle,
  HiFire,
  HiClock,
  HiCheckCircle,
} from 'react-icons/hi2'

export default function HomePage() {
  const navigate = useNavigate()
  const storage = useStorage()

  const today = new Date().toISOString().slice(0, 10)
  const todayDone = storage.lastStudyDate === today
    ? storage.completedSentences.length // simplified
    : 0
  const goalProgress = Math.min(100, Math.round((todayDone / storage.dailyGoal) * 100))

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">英语口语助手</h1>
          <p className="text-text-secondary text-sm mt-1">
            {todayDone > 0 ? '继续加油！' : '今天开始练习吧！'}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 border border-border">
          <HiFire className={`text-xl ${storage.streak > 0 ? 'text-accent' : 'text-text-secondary'}`} />
          <span className="font-bold text-lg">{storage.streak}</span>
          <span className="text-text-secondary text-sm">天</span>
        </div>
      </div>

      {/* Daily Goal Card */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold">今日目标</span>
          <span className="text-text-secondary text-sm">
            {todayDone} / {storage.dailyGoal} 句
          </span>
        </div>
        <div className="w-full h-3 bg-bg rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full score-bar"
            style={{ width: `${goalProgress}%` }}
          />
        </div>
        <div className="flex items-center gap-4 mt-4 text-text-secondary text-sm">
          <span className="flex items-center gap-1">
            <HiClock className="text-base" /> {storage.totalMinutes} 分钟
          </span>
          <span className="flex items-center gap-1">
            <HiCheckCircle className="text-base" /> {storage.completedSentences.length} 句已学
          </span>
        </div>
      </div>

      {/* Quick Start Cards */}
      <div>
        <h2 className="text-lg font-semibold mb-3">开始练习</h2>

        <div className="space-y-3">
          {/* Shadowing */}
          <button
            onClick={() => navigate('/shadowing')}
            className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-4 active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center text-white text-2xl">
              <HiPlayCircle />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-semibold">影子跟读</h3>
              <p className="text-text-secondary text-sm">听 + 同步跟读，练节奏感和语调</p>
            </div>
            <span className="text-text-secondary text-xl">→</span>
          </button>

          {/* Repeat */}
          <button
            onClick={() => navigate('/repeat')}
            className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-4 active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-2xl">
              <HiMicrophone />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-semibold">跟读模仿</h3>
              <p className="text-text-secondary text-sm">逐句跟读，AI 评估发音准确度</p>
            </div>
            <span className="text-text-secondary text-xl">→</span>
          </button>

          {/* Conversation */}
          <button
            onClick={() => navigate('/scenarios')}
            className="w-full bg-white rounded-2xl p-4 border border-border flex items-center gap-4 active:scale-[0.98] transition-transform"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-white text-2xl">
              <HiChatBubbleLeftRight />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-semibold">场景对话</h3>
              <p className="text-text-secondary text-sm">模拟真实场景，练口语反应力</p>
            </div>
            <span className="text-text-secondary text-xl">→</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold mb-3">学习日历</h2>
        <div className="bg-white rounded-2xl p-4 border border-border">
          <div className="grid grid-cols-7 gap-1 text-center">
            {['日', '一', '二', '三', '四', '五', '六'].map(d => (
              <div key={d} className="text-text-secondary text-xs py-1">{d}</div>
            ))}
            {generateCalendarDays().map((day, i) => {
              const isToday = day === new Date().getDate() && day > 0
              const isStudied = day > 0 && storage.lastStudyDate.includes(String(day).padStart(2, '0'))
              return (
                <div
                  key={i}
                  className={`text-sm py-1 rounded-full ${
                    isToday
                      ? 'bg-primary text-white'
                      : isStudied
                        ? 'bg-primary/10 text-primary font-semibold'
                        : day > 0
                          ? 'text-text-secondary'
                          : ''
                  }`}
                >
                  {day > 0 ? day : ''}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function generateCalendarDays(): number[] {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days: number[] = []
  for (let i = 0; i < firstDay; i++) days.push(0)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  return days
}