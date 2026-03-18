// src/pages/LoginPage.tsx
import { useState, type FormEvent } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/firebase/config'
import { useAppStore } from '@/store/useAppStore'
import { useToast } from '@/hooks/useToast'
import { Icons } from '@/components/Icons'
import { cn } from '@/utils/helpers'

interface FormErrors { email?: string; password?: string; form?: string }

export default function LoginPage() {
  const login = useAppStore((s) => s.login)
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const validate = (): FormErrors => {
    const e: FormErrors = {}
    if (!email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address'
    if (!password) e.password = 'Password is required'
    else if (password.length < 6) e.password = 'Password must be at least 6 characters'
    return e
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      const name = cred.user.displayName ?? email.split('@')[0]
      login({ name, email, role: 'Chief Medical Officer', avatar: name.slice(0, 2).toUpperCase() })
      toast('success', 'Welcome back!', `Signed in as ${name}`)
    } catch (err: any) {
      const msg = err.code === 'auth/invalid-credential' ? 'Invalid email or password.' : err.message ?? 'Login failed.'
      setErrors({ form: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(79,139,255,0.08)_0%,transparent_60%),radial-gradient(ellipse_at_75%_20%,rgba(0,229,192,0.06)_0%,transparent_50%)]" />
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(99,140,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(99,140,255,1) 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      {/* Card */}
      <div className="relative z-10 w-full max-w-[440px] mx-4 p-12 bg-bg-2 border border-border-2 rounded-2xl shadow-lg animate-fade-up">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-9">
          <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white [&>svg]:w-[22px] [&>svg]:h-[22px]">
            <Icons.Hospital />
          </div>
          <span className="font-display text-[22px] font-bold tracking-tight"><span className="text-primary">Medi</span>Core</span>
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-tight mb-1.5">Sign in</h1>
        <p className="text-sm text-text-2 mb-8">B2B Healthcare Management Platform</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.form && (
            <div className="mb-5 px-4 py-3 bg-danger/10 border border-danger/30 rounded-xl text-sm text-danger">
              {errors.form}
            </div>
          )}

          {/* Email */}
          <div className="mb-5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-text-2 mb-1.5">Email Address</label>
            <input
              type="email" value={email} placeholder="admin@hospital.com"
              onChange={(e) => { setEmail(e.target.value); setErrors((x) => ({ ...x, email: '' })) }}
              className={cn('input-field', errors.email && 'input-error')}
            />
            {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="mb-7">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-text-2 mb-1.5">Password</label>
            <input
              type="password" value={password} placeholder="••••••••"
              onChange={(e) => { setPassword(e.target.value); setErrors((x) => ({ ...x, password: '' })) }}
              className={cn('input-field', errors.password && 'input-error')}
            />
            {errors.password && <p className="mt-1.5 text-xs text-danger">{errors.password}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {/* Demo creds */}
        <div className="mt-6 p-4 bg-primary/[0.06] border border-border rounded-xl text-sm text-text-2">
          <strong className="flex items-center gap-1.5 text-text font-semibold mb-1 [&>svg]:w-3.5 [&>svg]:h-3.5"><Icons.Key /> Demo Credentials</strong>
         Email : Test45@yopmail.com<br />
         Password :Test@123<br />
        </div>
      </div>
    </div>
  )
}
