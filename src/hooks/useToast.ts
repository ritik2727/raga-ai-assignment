// src/hooks/useToast.ts
import { useAppStore } from '@/store/useAppStore'
import type { Toast } from '@/types'

export function useToast() {
  const addToast = useAppStore((s) => s.addToast)
  return (kind: Toast['kind'], title: string, msg?: string) =>
    addToast(kind, title, msg)
}
