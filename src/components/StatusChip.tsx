import type { PatientStatus } from '@/types'
import { cn } from '@/utils/helpers'
const map: Record<PatientStatus, string> = { active: 'status-active', pending: 'status-pending', critical: 'status-critical' }
export default function StatusChip({ status }: { status: PatientStatus }) {
  return <span className={cn('status-chip', map[status])}>{status}</span>
}
