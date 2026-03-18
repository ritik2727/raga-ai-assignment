// src/pages/AnalyticsPage.tsx
import { useState } from 'react'
import type { AnalyticsPeriod } from '@/types'
import { cn } from '@/utils/helpers'

const METRICS = [
  { label: 'Total Visits', val: '3,847', trend: '+14.2%', up: true, color: '#4f8bff' },
  { label: 'New Patients', val: '284', trend: '+7.8%', up: true, color: '#00e5c0' },
  { label: 'Avg Stay (days)', val: '4.3', trend: '-0.6', up: true, color: '#f5a623' },
  { label: 'Bed Occupancy', val: '78%', trend: '+3.1%', up: false, color: '#ff5e5e' },
  { label: 'Recovery Rate', val: '94.2%', trend: '+1.4%', up: true, color: '#22d3a1' },
  { label: 'Staff Utilization', val: '87%', trend: '-2.1%', up: false, color: '#f5a623' },
]

const DEPTS = [
  { name: 'Cardiology', pct: 32, color: '#4f8bff' },
  { name: 'ICU', pct: 18, color: '#ff5e5e' },
  { name: 'Orthopedics', pct: 22, color: '#f5a623' },
  { name: 'Neurology', pct: 15, color: '#a78bfa' },
  { name: 'Other', pct: 13, color: '#334155' },
]

const LINE_DATA = [42, 58, 67, 72, 65, 80, 77, 88, 74, 92, 85, 94]
const MONTHS = ['F','M','A','M','J','J','A','S','O','N','D','J']

function DonutChart() {
  const r = 65, cx = 80, cy = 80
  const circ = 2 * Math.PI * r
  let cumPct = 0
  const slices = DEPTS.map((d) => {
    const start = (cumPct / 100) * circ
    const len = (d.pct / 100) * circ
    cumPct += d.pct
    return { ...d, offset: circ - start, dash: `${len} ${circ - len}` }
  })

  return (
    <div className="flex items-center gap-5">
      <div className="relative flex items-center justify-center flex-shrink-0">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1a243d" strokeWidth="20" />
          {slices.map((s, i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth="20"
              strokeDasharray={s.dash} strokeDashoffset={s.offset}
              transform="rotate(-90 80 80)" />
          ))}
        </svg>
        <div className="absolute text-center">
          <div className="font-display text-2xl font-extrabold leading-none">1284</div>
          <div className="text-xs text-text-2 mt-0.5">Total</div>
        </div>
      </div>
      <div className="space-y-2.5">
        {DEPTS.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-[13px]">
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
            <span className="text-text-2 flex-1">{d.name}</span>
            <span className="font-semibold">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function LineChart() {
  const W = 340, H = 120, PAD = 10
  const max = Math.max(...LINE_DATA)
  const pts = LINE_DATA.map((v, i) => ({
    x: PAD + i * (W - 2 * PAD) / (LINE_DATA.length - 1),
    y: H - PAD - (v / max) * (H - 2 * PAD),
  }))
  const polyline = pts.map((p) => `${p.x},${p.y}`).join(' ')
  const area = `${pts[0].x},${H - PAD} ` + pts.map((p) => `${p.x},${p.y}`).join(' ') + ` ${pts[pts.length - 1].x},${H - PAD}`

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: '120px' }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4f8bff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#4f8bff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#areaG)" />
        <polyline points={polyline} fill="none" stroke="#4f8bff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3" fill="#4f8bff" />)}
      </svg>
      <div className="flex justify-between mt-1 px-2">
        {MONTHS.map((m, i) => <span key={i} className="text-[11px] text-text-3">{m}</span>)}
      </div>
    </div>
  )
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<AnalyticsPeriod>('month')
  const periods: AnalyticsPeriod[] = ['week', 'month', 'quarter', 'year']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Analytics Overview</h2>
          <p className="text-sm text-text-2 mt-1">Performance metrics and clinical insights</p>
        </div>
        <div className="flex gap-2">
          {periods.map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all border',
                period === p ? 'bg-primary text-white border-primary' : 'bg-surface border-border text-text-2 hover:text-text')}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
        {METRICS.map((m, i) => (
          <div key={i} className="card p-5 hover:-translate-y-0.5 transition-transform" style={{ borderTop: `3px solid ${m.color}` }}>
            <div className="font-display text-4xl font-extrabold tracking-tighter leading-none" style={{ color: m.color }}>{m.val}</div>
            <div className="text-sm text-text-2 mt-1.5">{m.label}</div>
            <div className={cn('flex items-center gap-1 text-xs mt-2.5 px-2 py-1 rounded-md w-fit', m.up ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger')}>
              {m.up ? '↑' : '↓'} {m.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-[3fr_2fr] gap-5 max-lg:grid-cols-1">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold">Admissions Trend</h3>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">12-month</span>
          </div>
          <LineChart />
        </div>
        <div className="card p-5">
          <h3 className="font-display text-base font-bold mb-4">By Department</h3>
          <DonutChart />
        </div>
      </div>
    </div>
  )
}
