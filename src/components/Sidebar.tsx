import { useAppStore } from '@/store/useAppStore'
import { useToast } from '@/hooks/useToast'
import { cn } from '@/utils/helpers'
import { Icons } from './Icons'
import { auth } from '@/firebase/config'
import { signOut } from 'firebase/auth'

const NAV_ITEMS = [
  { key: 'dashboard', icon: <Icons.Dashboard />, label: 'Dashboard' },
  { key: 'analytics', icon: <Icons.Analytics />, label: 'Analytics' },
  { key: 'patients', icon: <Icons.Patients />, label: 'Patients' },
]

const NAV_BOTTOM = [
  { key: 'settings', icon: <Icons.Settings />, label: 'Settings' },
  { key: 'help', icon: <Icons.Help />, label: 'Help Center' },
]

export default function Sidebar() {
  const { currentPage, user, setPage, logout, sidebarOpen, setSidebarOpen } = useAppStore((s) => ({
    currentPage: s.currentPage,
    user: s.user,
    setPage: s.setPage,
    logout: s.logout,
    sidebarOpen: s.sidebarOpen,
    setSidebarOpen: s.setSidebarOpen,
  }))
  const toast = useToast()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      toast('info', 'Signed out', 'See you next time!')
      setTimeout(logout, 400)
    } catch (err) {
      toast('error', 'Logout Failed', 'Could not sign out.')
    }
  }

  const isActive = (key: string) =>
    currentPage === key || (currentPage === 'patient-detail' && key === 'patients')

  return (
    <aside 
      className={cn(
        "w-60 flex-shrink-0 bg-bg-2 border-r border-border flex flex-col py-6 fixed top-0 left-0 bottom-0 z-50 transition-transform duration-300",
        "max-md:shadow-2xl md:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      {/* Logo Component */}
      <div className="flex items-center justify-between px-5 pb-6 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-lg flex-shrink-0">
            <Icons.Hospital />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            <span className="text-primary">Medi</span>Core
          </span>
        </div>
        
        {/* Mobile Close Button */}
        <button 
          onClick={() => setSidebarOpen(false)}
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface text-text-3 hover:text-text transition-colors"
        >
          <Icons.Close />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5 overflow-y-auto">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-3 px-3 pb-2">
          Main
        </p>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => setPage(item.key)}
            className={cn(
              'nav-item w-full text-left',
              isActive(item.key) && 'nav-item-active'
            )}
          >
            <span className="text-lg w-5 flex justify-center flex-shrink-0 [&>svg]:w-[18px] [&>svg]:h-[18px]">{item.icon}</span>
            {item.label}
          </button>
        ))}

        <div className="h-px bg-border my-3" />
        <p className="text-[11px] font-semibold uppercase tracking-widest text-text-3 px-3 pb-2">
          System
        </p>
        {NAV_BOTTOM.map((item) => (
          <button
            key={item.key}
            onClick={() => toast('info', 'Coming Soon', `${item.label} is under development`)}
            className="nav-item w-full text-left"
          >
            <span className="text-lg w-5 flex justify-center flex-shrink-0 [&>svg]:w-[18px] [&>svg]:h-[18px]">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 pt-3 border-t border-border mt-auto">
        <div className="flex items-center gap-2.5 p-2.5 bg-surface rounded-xl">
          <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {user?.avatar ?? 'AU'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-[11px] text-text-3 truncate">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            className="text-text-3 hover:text-danger transition-colors text-base"
          >
            <Icons.Logout />
          </button>
        </div>
      </div>
    </aside>
  )
}
