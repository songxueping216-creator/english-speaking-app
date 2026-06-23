import { Outlet, useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'

// Pages without bottom nav
const hideNavOn = ['/scenarios/', '/repeat/', '/shadowing/']

export default function Layout() {
  const location = useLocation()
  const showNav = !hideNavOn.some(path => location.pathname.startsWith(path) && location.pathname !== path)

  return (
    <div className="min-h-full bg-bg">
      <main className={`max-w-lg mx-auto px-4 ${showNav ? 'pb-20' : 'pb-4'}`}>
        <Outlet />
      </main>
      {showNav && <BottomNav />}
    </div>
  )
}