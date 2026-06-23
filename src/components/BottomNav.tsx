import { useLocation, useNavigate } from 'react-router-dom'
import type { ComponentType } from 'react'
import { HiHome, HiMicrophone, HiChatBubbleLeftRight, HiUser } from 'react-icons/hi2'

interface NavItem {
  path: string
  label: string
  icon: ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { path: '/', label: '首页', icon: HiHome },
  { path: '/repeat', label: '跟读', icon: HiMicrophone },
  { path: '/scenarios', label: '对话', icon: HiChatBubbleLeftRight },
  { path: '/profile', label: '我的', icon: HiUser },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border safe-bottom z-50">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(item => {
          const active = isActive(item.path)
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${
                active ? 'text-primary' : 'text-text-secondary'
              }`}
            >
              <item.icon className={`text-xl ${active ? 'text-primary' : ''}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}