import { useEffect, useState } from 'react'
import { auth } from '@/firebase/config'
import { onAuthStateChanged } from 'firebase/auth'
import { useAppStore } from '@/store/useAppStore'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import NotifPanel from '@/components/NotifPanel'
import ToastContainer from '@/components/Toast'
import LoginPage from '@/pages/LoginPage'
import DashboardPage from '@/pages/DashboardPage'
import AnalyticsPage from '@/pages/AnalyticsPage'
import PatientsPage from '@/pages/PatientsPage'
import PatientDetailPage from '@/pages/PatientDetailPage'

const PAGE_META: Record<string, { title: string; breadcrumb: string }> = {
  dashboard: { title: 'Dashboard', breadcrumb: 'Overview' },
  analytics: { title: 'Analytics', breadcrumb: 'Insights & Metrics' },
  patients: { title: 'Patient Management', breadcrumb: 'Records & Details' },
  'patient-detail': { title: 'Patient Record', breadcrumb: 'Patients / Detail' },
}

const PAGES: Record<string, JSX.Element> = {
  dashboard: <DashboardPage />,
  analytics: <AnalyticsPage />,
  patients: <PatientsPage />,
  'patient-detail': <PatientDetailPage />,
}

export default function App() {
  const { isAuth, currentPage, addToast, login, setAuth, sidebarOpen, setSidebarOpen } = useAppStore((s) => ({
    isAuth: s.isAuth,
    currentPage: s.currentPage,
    addToast: s.addToast,
    login: s.login,
    setAuth: s.setAuth,
    sidebarOpen: s.sidebarOpen,
    setSidebarOpen: s.setSidebarOpen,
  }))
  const [loading, setLoading] = useState(true)

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        // If not already set in store (e.g. on refresh)
        if (!isAuth) {
          const name = user.displayName ?? user.email?.split('@')[0] ?? 'User'
          login({ name, email: user.email ?? '', role: 'Chief Medical Officer', avatar: name.slice(0, 2).toUpperCase() })
        }
      } else {
        setAuth(false)
      }
      setLoading(false)
    })
    return unsub
  }, [isAuth, login, setAuth])

  // Auto fire critical toast 2s after login
  useEffect(() => {
    if (isAuth) {
      const t = setTimeout(() => {
        addToast('warning', 'Critical Alert', 'James Thornton vitals require immediate attention')
      }, 2000)
      return () => clearTimeout(t)
    }
  }, [isAuth, addToast])

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
      </div>
    )
  }

  if (!isAuth) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    )
  }

  const meta = PAGE_META[currentPage] ?? { title: currentPage, breadcrumb: '' }

  return (
    <div className="flex min-h-screen bg-bg relative">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar />

      <div className="max-md:ml-0 md:ml-60 flex-1 flex flex-col min-h-screen max-w-full transition-all duration-300">
        <Topbar title={meta.title} breadcrumb={meta.breadcrumb} />

        <main className="flex-1 p-4 md:p-7 overflow-x-hidden">
          {PAGES[currentPage] ?? (
            <div className="flex items-center justify-center h-64 text-text-2">
              Page coming soon
            </div>
          )}
        </main>
      </div>

      <NotifPanel />
      <ToastContainer />
    </div>
  )
}
