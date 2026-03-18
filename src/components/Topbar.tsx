import { useAppStore } from '@/store/useAppStore'
import { useNotifications } from '@/hooks/useNotifications'
import { Icons } from './Icons'

interface Props {
  title: string
  breadcrumb?: string
}

export default function Topbar({ title, breadcrumb }: Props) {
  const { notifications, toggleNotif, toggleSidebar } = useAppStore((s) => ({
    notifications: s.notifications,
    toggleNotif: s.toggleNotif,
    toggleSidebar: s.toggleSidebar,
  }))
  const { requestPermission } = useNotifications()
  const unread = notifications.filter((n) => n.unread).length

  return (
    <header className="h-16 bg-bg-2 border-b border-border flex items-center justify-between px-4 md:px-7 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar}
          className="md:hidden w-9 h-9 flex items-center justify-center text-text-2 hover:bg-surface-2 rounded-xl transition-all"
        >
          <Icons.Menu />
        </button>
        <div>
          <h1 className="font-display text-lg md:text-xl font-bold tracking-tight">{title}</h1>
          {breadcrumb && <p className="text-[11px] md:text-xs text-text-3 mt-0.5">{breadcrumb}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={requestPermission} title="Enable push notifications"
          className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-base text-text-2 hover:bg-surface-2 hover:text-text transition-all [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5">
          <Icons.BellOff />
        </button>
        <button onClick={toggleNotif} title="Notifications"
          className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-surface border border-border flex items-center justify-center text-base text-text-2 hover:bg-surface-2 hover:text-text transition-all relative [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5">
          <Icons.Bell />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-bg-2" />
          )}
        </button>
        <button className="hidden sm:flex w-9 h-9 rounded-xl bg-surface border border-border items-center justify-center text-base text-text-2 hover:bg-surface-2 hover:text-text transition-all [&>svg]:w-5 [&>svg]:h-5">
          <Icons.Help />
        </button>
      </div>
    </header>
  )
}
