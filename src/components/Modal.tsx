import { type ReactNode } from 'react'
interface Props { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }
export default function Modal({ title, onClose, children, footer }: Props) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[300] flex items-center justify-center p-5 animate-fade-in" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="bg-bg-2 border border-border-2 rounded-2xl w-full max-w-[560px] max-h-[90vh] overflow-y-auto animate-fade-up">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-display text-lg font-bold">{title}</h2>
          <button onClick={onClose} className="text-text-2 hover:text-text text-xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-border flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  )
}
