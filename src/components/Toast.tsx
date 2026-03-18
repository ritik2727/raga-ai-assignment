// src/components/Toast.tsx
import { useEffect, useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import type { Toast as ToastType } from '@/types'
import { cn } from '@/utils/helpers'

import { Icons } from './Icons'

const ICONS: Record<ToastType['kind'], JSX.Element> = {
  success: <Icons.CheckCircle />,
  error: <Icons.XCircle />,
  warning: <Icons.Alert />,
  info: <Icons.Info />,
}
const COLORS: Record<ToastType['kind'], string> = {
  success: 'border-l-success',
  error: 'border-l-danger',
  warning: 'border-l-warning',
  info: 'border-l-primary',
}

function ToastItem({ toast }: { toast: ToastType }) {
  const removeToast = useAppStore((s) => s.removeToast)
  const [exiting, setExiting] = useState(false)

  const dismiss = () => {
    setExiting(true)
    setTimeout(() => removeToast(toast.id), 260)
  }

  useEffect(() => {
    const t = setTimeout(dismiss, 3800)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-xl min-w-[260px] max-w-sm',
        'bg-surface-2 border border-border-2 shadow-lg border-l-4',
        COLORS[toast.kind],
        exiting ? 'opacity-0 translate-x-10 transition-all duration-300' : 'animate-slide-in'
      )}
    >
      <span className="text-lg flex-shrink-0 [&>svg]:w-5 [&>svg]:h-5">{ICONS[toast.kind]}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text">{toast.title}</p>
        {toast.msg && <p className="text-xs text-text-2 mt-0.5">{toast.msg}</p>}
      </div>
      <button
        onClick={dismiss}
        className="text-text-3 hover:text-text ml-1 text-lg leading-none flex-shrink-0"
      >
        ×
      </button>
    </div>
  )
}

export default function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts)
  if (!toasts.length) return null

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  )
}
