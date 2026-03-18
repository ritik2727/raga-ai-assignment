// src/pages/DashboardPage.tsx
import { useAppStore } from '@/store/useAppStore'
import { KPI_CARDS, CHART_DATA } from '@/data/mockData'
import Avatar from '@/components/Avatar'
import StatusChip from '@/components/StatusChip'

const ACTIVITIES = [
  { text: <>Lab results for <strong className="text-text">Priya Patel</strong> uploaded by Dr. Johnson</>, time: '5 min ago' },
  { text: <><strong className="text-text">James Thornton</strong> admitted to ICU Room 4</>, time: '18 min ago' },
  { text: <>New prescription issued to <strong className="text-text">Eleanor Martinez</strong></>, time: '32 min ago' },
  { text: <><strong className="text-text">Sofia Andersson</strong> appointment confirmed for 3:00 PM</>, time: '1 hr ago' },
  { text: <>Discharge summary for <strong className="text-text">Carlos Rivera</strong> signed</>, time: '2 hr ago' },
]

export default function DashboardPage() {
  const { patients, selectPatient, user } = useAppStore((s) => ({ patients: s.patients, selectPatient: s.selectPatient, user: s.user }))
  const maxVal = Math.max(...CHART_DATA.map((d) => d.val))

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          Good morning, <span className="text-primary">{user?.name?.split(' ')[0] ?? 'Doctor'}</span>
        </h2>
        <p className="text-sm text-text-2 mt-1">Here's your clinical overview for today</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {KPI_CARDS.map((k, i) => (
          <div key={i} className="card p-5 relative overflow-hidden hover:-translate-y-0.5 transition-transform">
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: k.accent }} />
            <div className="text-2xl mb-2 text-text flex [&>svg]:w-6 [&>svg]:h-6" style={{ color: k.accent }}>{k.icon}</div>
            <div className="font-display text-[28px] font-extrabold tracking-tight leading-none">{k.val}</div>
            <div className="text-[11px] uppercase tracking-wider text-text-2 mt-1 font-medium">{k.label}</div>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <span className={k.up ? 'text-success' : 'text-danger'}>{k.up ? '↑' : '↓'} {k.delta}</span>
              <span className="text-text-3">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-[2fr_1fr] gap-5 max-lg:grid-cols-1">
        {/* Bar chart */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-base font-bold">Patient Admissions</h3>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-semibold">Last 7 months</span>
          </div>
          <div className="flex items-end gap-2 h-[140px]">
            {CHART_DATA.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end" style={{ height: '120px' }}>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-b from-primary to-primary/40 hover:brightness-125 transition-all cursor-pointer min-h-[4px]"
                    style={{ height: `${(d.val / maxVal) * 100}%` }}
                    title={`${d.val} patients`}
                  />
                </div>
                <span className="text-[11px] text-text-3">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent patients */}
        <div className="card p-5">
          <h3 className="font-display text-base font-bold mb-4">Recent Patients</h3>
          <div className="space-y-2">
            {patients.slice(0, 5).map((p) => (
              <div key={p.id} onClick={() => selectPatient(p)}
                className="flex items-center gap-3 p-2.5 bg-surface rounded-xl cursor-pointer hover:border hover:border-border transition-all">
                <Avatar name={p.name} color={p.color} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{p.name}</p>
                  <p className="text-xs text-text-3">{p.id}</p>
                </div>
                <StatusChip status={p.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div className="card p-5">
        <h3 className="font-display text-base font-bold mb-4">Recent Activity</h3>
        <div className="divide-y divide-border">
          {ACTIVITIES.map((a, i) => (
            <div key={i} className="flex gap-3 py-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-2">{a.text}</p>
                <p className="text-xs text-text-3 mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
