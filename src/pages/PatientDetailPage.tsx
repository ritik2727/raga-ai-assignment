// src/pages/PatientDetailPage.tsx
import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import Avatar from '@/components/Avatar'
import StatusChip from '@/components/StatusChip'
import type { PatientDetailTab, VitalSign, TimelineEntry } from '@/types'
import { Icons } from '@/components/Icons'
import { cn } from '@/utils/helpers'

const VITALS: VitalSign[] = [
  { label: 'Blood Pressure', val: '128/82', unit: 'mmHg', pct: 64, color: '#4f8bff' },
  { label: 'Heart Rate', val: '74', unit: 'bpm', pct: 74, color: '#22d3a1' },
  { label: 'SpO₂', val: '97', unit: '%', pct: 97, color: '#00e5c0' },
  { label: 'Temperature', val: '36.8', unit: '°C', pct: 75, color: '#f5a623' },
]

const MEDICATIONS = ['Metformin 1000mg — twice daily', 'Lisinopril 10mg — once daily', 'Aspirin 81mg — once daily']

export default function PatientDetailPage() {
  const { selectedPatient, setPage } = useAppStore((s) => ({ selectedPatient: s.selectedPatient, setPage: s.setPage }))
  const [tab, setTab] = useState<PatientDetailTab>('overview')

  if (!selectedPatient) return null
  const p = selectedPatient

  const timeline: TimelineEntry[] = [
    { title: 'Lab Results Reviewed', sub: 'HbA1c: 7.2% — within target range', date: 'Jan 28, 2025' },
    { title: 'Consultation', sub: 'Dosage adjustment prescribed', date: 'Jan 15, 2025' },
    { title: 'Emergency Visit', sub: 'Episode stabilized within 2 hours', date: 'Dec 10, 2024' },
    { title: 'Routine Checkup', sub: 'BP normal, weight +1.2kg vs last visit', date: 'Nov 22, 2024' },
    { title: 'Initial Admission', sub: `Diagnosis confirmed: ${p.diagnosis}`, date: p.admitted },
  ]

  const InfoField = ({ label, value }: { label: string; value: string }) => (
    <div>
      <p className="text-[11px] uppercase tracking-wider text-text-3">{label}</p>
      <p className="text-sm font-medium mt-0.5">{value}</p>
    </div>
  )

  return (
    <div>
      {/* Back */}
      <button onClick={() => setPage('patients')}
        className="flex items-center gap-1.5 text-sm text-text-2 hover:text-text transition-colors mb-4">
        ← Back to Patients
      </button>

      {/* Header */}
      <div className="card p-6 mb-5 flex items-center gap-5 flex-wrap">
        <Avatar name={p.name} color={p.color} size="lg" />
        <div className="flex-1 min-w-0">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">{p.name}</h2>
          <div className="flex flex-wrap items-center gap-3 mt-1.5 [&_svg]:w-3.5 [&_svg]:h-3.5">
            {[
              [<Icons.IdCard key="id" />, p.id],
              [<Icons.Cake key="cake" />, `${p.age} yrs`],
              [<Icons.Droplets key="blood" />, p.blood],
              [<Icons.Hospital key="hosp" />, p.department]
            ].map(([icon, val], i) => (
              <span key={i} className="text-xs text-text-2 flex items-center gap-1">{icon} {val}</span>
            ))}
            <StatusChip status={p.status} />
          </div>
        </div>
        {/* Tabs */}
        <div className="flex bg-surface border border-border rounded-xl p-1 gap-1">
          {(['overview', 'vitals', 'history'] as PatientDetailTab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={cn('px-4 py-2 rounded-[9px] text-sm font-medium transition-all',
                tab === t ? 'bg-bg-2 text-text shadow-sm' : 'text-text-2 hover:text-text')}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tab: Overview */}
      {tab === 'overview' && (
        <div className="grid grid-cols-[2fr_1fr] gap-5 max-lg:grid-cols-1">
          <div className="space-y-5">
            <div className="card p-5">
              <h3 className="font-display text-base font-bold mb-4">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                {[['Date of Birth', p.dob], ['Gender', p.gender], ['Phone', p.phone], ['Email', p.email], ['Address', p.address], ['Insurance', p.insurance]].map(([l, v]) => (
                  <InfoField key={l} label={l} value={v} />
                ))}
              </div>
            </div>
            <div className="card p-5">
              <h3 className="font-display text-base font-bold mb-4">Clinical Information</h3>
              <div className="grid grid-cols-2 gap-4">
                {[['Diagnosis', p.diagnosis], ['Doctor', p.doctor], ['Department', p.department], ['Admitted', p.admitted], ['Next Appointment', p.nextAppt], ['Weight', p.weight]].map(([l, v]) => (
                  <InfoField key={l} label={l} value={v} />
                ))}
              </div>
            </div>
          </div>
          {/* Timeline */}
          <div className="card p-5">
            <h3 className="font-display text-base font-bold mb-4">Recent Activity</h3>
            <div className="space-y-0">
              {timeline.map((t, i) => (
                <div key={i} className="flex gap-3 py-3 border-b border-border last:border-0">
                  <div className="relative flex-shrink-0 pt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {i < timeline.length - 1 && <div className="absolute top-3 left-[3px] w-0.5 h-full bg-border" />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.title}</p>
                    <p className="text-xs text-text-2 mt-0.5">{t.sub}</p>
                    <p className="text-[11px] text-text-3 mt-1">{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Vitals */}
      {tab === 'vitals' && (
        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
          <div className="card p-5">
            <h3 className="font-display text-base font-bold mb-4">Current Vitals</h3>
            <div className="grid grid-cols-2 gap-3">
              {VITALS.map((v, i) => (
                <div key={i} className="bg-surface border border-border rounded-xl p-3.5">
                  <div>
                    <span className="font-display text-2xl font-extrabold" style={{ color: v.color }}>{v.val}</span>
                    <span className="text-xs text-text-3 ml-1">{v.unit}</span>
                  </div>
                  <p className="text-xs text-text-2 mt-1">{v.label}</p>
                  <div className="h-1 bg-bg rounded-full mt-2">
                    <div className="h-full rounded-full" style={{ width: `${v.pct}%`, background: v.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-display text-base font-bold mb-4">Current Medications</h3>
            <div className="space-y-2.5">
              {MEDICATIONS.map((m, i) => (
                <div key={i} className="p-3 bg-surface rounded-xl text-sm border-l-[3px] border-primary">{m}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: History */}
      {tab === 'history' && (
        <div className="card p-5">
          <h3 className="font-display text-base font-bold mb-4">Full Medical History</h3>
          <div>
            {timeline.map((t, i) => (
              <div key={i} className="flex gap-3 py-3.5 border-b border-border last:border-0">
                <div className="relative flex-shrink-0 pt-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary border-2 border-primary/30" />
                  {i < timeline.length - 1 && <div className="absolute top-4 left-[4px] w-0.5 h-full bg-border" />}
                </div>
                <div>
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-sm text-text-2 mt-0.5">{t.sub}</p>
                  <p className="text-xs text-text-3 mt-1">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
