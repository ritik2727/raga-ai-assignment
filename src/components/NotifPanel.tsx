// src/components/NotifPanel.tsx
import { useEffect, useRef } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/utils/helpers'

export default function NotifPanel() {
  const { notifOpen, notifications, closeNotif, markRead, clearNotifs } = useAppStore((s) => ({
    notifOpen: s.notifOpen,
    notifications: s.notifications,
    closeNotif: s.closeNotif,
    markRead: s.markRead,
    clearNotifs: s.clearNotifs,
  }))
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) closeNotif()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  if (!notifOpen) return null

  return (
    <div ref={ref} className="fixed top-[70px] right-6 w-[340px] bg-bg-2 border border-border-2 rounded-2xl shadow-lg z-[200] overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <span className="font-display font-bold text-sm">Notifications</span>
        <button onClick={clearNotifs} className="text-xs text-primary hover:opacity-80 transition-opacity">Mark all read</button>
      </div>
      <div className="max-h-[380px] overflow-y-auto">
        {notifications.map((n) => (
          <div key={n.id} onClick={() => markRead(n.id)}
            className={cn('flex gap-3 px-5 py-3.5 border-b border-border cursor-pointer transition-colors hover:bg-surface', n.unread && 'bg-primary/[0.04]')}>
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0 [&>svg]:w-[18px] [&>svg]:h-[18px]" style={{ background: n.color, color: n.color.replace('0.15', '1') }}>
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold">{n.title}</p>
              <p className="text-xs text-text-2 mt-0.5 leading-relaxed">{n.body}</p>
              <p className="text-[11px] text-text-3 mt-1">{n.time}</p>
            </div>
            {n.unread && <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  )
}
