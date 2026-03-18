// src/hooks/useNotifications.ts
import { useToast } from './useToast'

export function useNotifications() {
  const toast = useToast()

  const requestPermission = async () => {
    if (!('Notification' in window)) {
      toast('error', 'Not supported', 'Browser does not support notifications')
      return
    }
    const perm = await Notification.requestPermission()
    if (perm === 'granted') {
      new Notification('MediCore', {
        body: 'Push notifications are now enabled!',
      })
      toast('success', 'Notifications enabled', 'You will receive critical alerts')
    } else {
      toast('warning', 'Permission denied', 'Enable in browser settings')
    }
  }

  const sendLocalNotif = (title: string, body: string) => {
    if (Notification.permission === 'granted') {
      new Notification(title, { body })
    }
  }

  return { requestPermission, sendLocalNotif }
}
