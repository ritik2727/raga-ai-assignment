// src/store/useAppStore.ts
import { create } from 'zustand'
import type { Patient, Notification, Toast, AuthUser, ViewMode } from '@/types'
import { PATIENTS, NOTIFICATIONS, AVATAR_COLORS } from '@/data/mockData'

interface AppState {
  // Auth
  user: AuthUser | null
  isAuth: boolean

  // Navigation
  currentPage: string
  selectedPatient: Patient | null

  // Data
  patients: Patient[]
  notifications: Notification[]
  toasts: Toast[]

  // UI
  patientView: ViewMode
  notifOpen: boolean
  searchQuery: string
  sidebarOpen: boolean

  // Actions — Auth
  login: (user: AuthUser) => void
  logout: () => void
  setAuth: (isAuth: boolean) => void

  // Actions — Navigation
  setPage: (page: string) => void
  selectPatient: (patient: Patient) => void

  // Actions — UI
  setView: (view: ViewMode) => void
  toggleNotif: () => void
  closeNotif: () => void
  setSearch: (q: string) => void
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void

  // Actions — Notifications
  markRead: (id: number) => void
  clearNotifs: () => void

  // Actions — Patients
  addPatient: (patient: Omit<Patient, 'id' | 'color'>) => void

  // Actions — Toasts
  addToast: (kind: Toast['kind'], title: string, msg?: string) => void
  removeToast: (id: number) => void
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isAuth: false,
  currentPage: 'login',
  selectedPatient: null,
  patients: PATIENTS,
  notifications: NOTIFICATIONS,
  toasts: [],
  patientView: 'grid',
  notifOpen: false,
  searchQuery: '',
  sidebarOpen: false,

  setAuth: (isAuth) => set({ isAuth }),
  login: (user) => set({ user, isAuth: true, currentPage: 'dashboard' }),

  logout: () =>
    set({
      user: null, isAuth: false, currentPage: 'login',
      selectedPatient: null, notifOpen: false, searchQuery: '',
      sidebarOpen: false,
    }),

  setPage: (page) => set({ currentPage: page, selectedPatient: null, notifOpen: false, sidebarOpen: false }),

  selectPatient: (patient) =>
    set({ selectedPatient: patient, currentPage: 'patient-detail', notifOpen: false, sidebarOpen: false }),

  setView: (view) => set({ patientView: view }),

  toggleNotif: () => set((s) => ({ notifOpen: !s.notifOpen, sidebarOpen: false })),

  closeNotif: () => set({ notifOpen: false }),

  setSearch: (q) => set({ searchQuery: q }),
  
  setSidebarOpen: (open) => set({ sidebarOpen: open, notifOpen: false }),
  
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen, notifOpen: false })),

  markRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, unread: false } : n
      ),
    })),

  clearNotifs: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, unread: false })),
    })),

  addPatient: (data) => {
    const newPatient: Patient = {
      ...data,
      id: 'P-' + String(Math.floor(Math.random() * 900) + 100),
      color: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    }
    set((s) => ({ patients: [newPatient, ...s.patients] }))
  },

  addToast: (kind, title, msg = '') => {
    const id = Date.now()
    set((s) => ({ toasts: [...s.toasts, { id, kind, title, msg }] }))
  },

  removeToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
