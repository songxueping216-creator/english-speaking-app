import { useStorage } from '../hooks/useStorage'
import {
  HiFire,
  HiClock,
  HiCheckCircle,
  HiChatBubbleLeftRight,
  HiMicrophone,
  HiPlayCircle,
  HiCog6Tooth,
  HiChartBar,
} from 'react-icons/hi2'

export default function ProfilePage() {
  const storage = useStorage()

  const totalConversations = Object.keys(storage.conversationHistory).length
  const totalShadowing = Object.keys(storage.shadowingProgress).filter(
    k => storage.shadowingProgress[k].completed,
  ).length

  return (
    <div className="py-6 space-y-5">
      {/* Avatar + Stats */}
      <div className="bg-white rounded-2xl p-6 border border-border text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto">
          ME
        </div>
        <h3 className="font-semibold mt-3">英语学习者</h3>
        <p className="text-text-secondary text-sm">坚持就是胜利!</p>

        <div className="grid grid-cols-3 gap-4 mt-5">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent flex items-center justify-center gap-1">
              <HiFire className="text-accent" />
              {storage.streak}
            </div>
            <p className="text-text-secondary text-xs mt-1">连续天数</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary flex items-center justify-center gap-1">
              <HiClock className="text-primary" />
              {storage.totalMinutes}
            </div>
            <p className="text-text-secondary text-xs mt-1">学习分钟</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success flex items-center justify-center gap-1">
              <HiCheckCircle className="text-success" />
              {storage.completedSentences.length}
            </div>
            <p className="text-text-secondary text-xs mt-1">已学句子</p>
          </div>
        </div>
      </div>

      {/* Learning Stats */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h3 className="font-semibold flex items-center gap-2 mb-4">
          <HiChartBar className="text-primary" /> 学习统计
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HiMicrophone className="text-blue-500 text-lg" />
              <span className="text-sm">跟读句子</span>
            </div>
            <span className="font-semibold text-sm">{storage.completedSentences.length} 句</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HiChatBubbleLeftRight className="text-green-500 text-lg" />
              <span className="text-sm">场景对话</span>
            </div>
            <span className="font-semibold text-sm">{totalConversations} 次</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HiPlayCircle className="text-purple-500 text-lg" />
              <span className="text-sm">影子跟读</span>
            </div>
            <span className="font-semibold text-sm">{totalShadowing} 篇</span>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h3 className="font-semibold flex items-center gap-2 mb-4">
          <HiCog6Tooth className="text-text-secondary" /> 设置
        </h3>

        <div className="space-y-4">
          {/* Daily Goal */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">每日目标</p>
              <p className="text-text-secondary text-xs">每天跟读句子数量</p>
            </div>
            <select
              value={storage.dailyGoal}
              onChange={e => storage.setDailyGoal(Number(e.target.value))}
              className="bg-bg border border-border rounded-lg px-3 py-1.5 text-sm"
            >
              {[5, 10, 15, 20, 30].map(n => (
                <option key={n} value={n}>{n} 句</option>
              ))}
            </select>
          </div>

          {/* Speech Rate */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">播放速度</p>
              <p className="text-text-secondary text-xs">标准发音语速</p>
            </div>
            <select
              value={storage.speechRate}
              onChange={e => storage.setSpeechRate(Number(e.target.value))}
              className="bg-bg border border-border rounded-lg px-3 py-1.5 text-sm"
            >
              <option value={0.65}>0.65x 慢速</option>
              <option value={0.75}>0.75x</option>
              <option value={0.85}>0.85x 标准</option>
              <option value={1.0}>1.0x 正常</option>
            </select>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <button
          onClick={() => {
            if (window.confirm('确认清除所有学习记录？此操作不可恢复。')) {
              localStorage.clear()
              window.location.reload()
            }
          }}
          className="w-full py-2 text-danger text-sm font-medium"
        >
          清除所有学习记录
        </button>
      </div>
    </div>
  )
}