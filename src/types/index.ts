import type { ReactNode } from 'react'

export type PatientStatus = 'active' | 'pending' | 'critical'

export interface Patient {
  id: string
  name: string
  age: number
  gender: string
  dob: string
  blood: string
  phone: string
  email: string
  address: string
  status: PatientStatus
  doctor: string
  department: string
  diagnosis: string
  admitted: string
  nextAppt: string
  insurance: string
  weight: string
  height: string
  color: string
}

export interface Notification {
  id: number
  type: 'alert' | 'appointment' | 'lab' | 'message' | 'discharge'
  icon: ReactNode
  title: string
  body: string
  time: string
  unread: boolean
  color: string
}

export interface Toast {
  id: number
  kind: 'success' | 'error' | 'warning' | 'info'
  title: string
  msg?: string
}

export interface AuthUser {
  name: string
  email: string
  role: string
  avatar: string
}

export interface ChartDataPoint {
  month: string
  val: number
}

export interface KpiCard {
  label: string
  val: string
  delta: string
  up: boolean
  icon: ReactNode
  accent: string
}

export interface VitalSign {
  label: string
  val: string
  unit: string
  pct: number
  color: string
}

export interface TimelineEntry {
  title: string
  sub: string
  date: string
}

export type ViewMode = 'grid' | 'list'
export type AnalyticsPeriod = 'week' | 'month' | 'quarter' | 'year'
export type PatientDetailTab = 'overview' | 'vitals' | 'history'
