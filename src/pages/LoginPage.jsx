import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck, UserPlus } from 'lucide-react'
import PageShell from './PageShell'
import { useAuth } from '../store/useAuth'
import { isSupabaseConfigured } from '../lib/supabase'
import { BRAND, CONTACT } from '../config/site'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

function GoogleLogo() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

function decodeJwtPayload(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

export default function LoginPage({ page = 'login' }) {
  const { user, login, loginWithGoogle, register, logout } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [googlePrompt, setGooglePrompt] = useState(false)
  const [googleEmail, setGoogleEmail] = useState('')
  const [googleName, setGoogleName] = useState('')
  const gsiRef = useRef(null)

  const navigateToRole = (account) => {
    window.location.hash = account.role === 'admin' ? '#/admin' : '#/dashboard'
  }

  // Load Google Identity Services when VITE_GOOGLE_CLIENT_ID is configured
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || user || !gsiRef.current) return
    let active = true

    const initGsi = () => {
      if (!active || !window.google?.accounts?.id || !gsiRef.current) return
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          const payload = decodeJwtPayload(response.credential)
          if (!payload?.email) {
            setError('Google sign-in did not return an email address.')
            return
          }
          const res = await loginWithGoogle({
            email: payload.email,
            name: payload.name || '',
            googleId: payload.sub || '',
          })
          if (!res.ok) return setError(res.error)
          navigateToRole(res.user)
        },
      })
      window.google.accounts.id.renderButton(gsiRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        width: '100%',
        text: 'continue_with',
      })
    }

    if (window.google?.accounts?.id) {
      initGsi()
      return () => {
        active = false
      }
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = initGsi
    document.head.appendChild(script)
    return () => {
      active = false
    }
  }, [user, loginWithGoogle])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (mode === 'login') {
        const res = await login(email, password)
        if (!res.ok) return setError(res.error)
        navigateToRole(res.user)
      } else {
        const res = await register({ name, email, password, phone })
        if (!res.ok) return setError(res.error)
        navigateToRole(res.user)
      }
    } finally {
      setBusy(false)
    }
  }

  const handleGoogleClick = async () => {
    setError('')
    if (isSupabaseConfigured) {
      setBusy(true)
      const res = await loginWithGoogle()
      if (!res.ok) {
        setError(res.error)
        setBusy(false)
      }
      return
    }
    setGooglePrompt((v) => !v)
  }

  const handleGoogleFallbackSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await loginWithGoogle({ email: googleEmail, name: googleName })
      if (!res.ok) return setError(res.error)
      navigateToRole(res.user)
    } finally {
      setBusy(false)
    }
  }

  const inputCls =
    'mt-1.5 w-full rounded-[12px] border border-[#14321c]/20 bg-white px-4 py-3 text-sm text-[#14321c] outline-none focus:border-[#2d7a2c] focus:ring-2 focus:ring-[#2d7a2c]/20'

  return (
    <PageShell
      page={page}
      eyebrow="Unified Account Access"
      intro={`Sign in with Google or email & password to access your ${BRAND.name} customer dashboard or admin console.`}
    >
      {user ? (
        <div className="rounded-3xl border border-[#14321c]/10 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(20,50,28,0.3)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Signed in</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-forest">{user.name}</h2>
              <p className="mt-1 text-sm text-[#14321c]/70">
                {user.email} • <span className="font-semibold uppercase tracking-wider text-[#1f5a24]">{user.role}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={user.role === 'admin' ? '#/admin' : '#/dashboard'} className="btn btn-primary">
                Go to {user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'} <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={logout}
                className="btn border border-[#14321c]/20 bg-white text-[#14321c] hover:bg-[#14321c]/5"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.85fr]">
          <div className="rounded-3xl border border-[#14321c]/10 bg-white p-6 shadow-[0_20px_50px_-30px_rgba(20,50,28,0.28)] sm:p-8">
            <div className="inline-flex rounded-full border border-[#14321c]/15 bg-[#F5F3EB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login')
                  setError('')
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  mode === 'login' ? 'bg-[#1f5a24] text-white' : 'text-[#14321c]/70 hover:text-[#14321c]'
                }`}
              >
                <Lock className="h-3.5 w-3.5" /> Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register')
                  setError('')
                }}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  mode === 'register' ? 'bg-[#1f5a24] text-white' : 'text-[#14321c]/70 hover:text-[#14321c]'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" /> Create account
              </button>
            </div>

            {/* Continue with Google */}
            <div className="mt-6">
              {GOOGLE_CLIENT_ID && !isSupabaseConfigured ? (
                <div ref={gsiRef} className="min-h-[44px]" />
              ) : (
                <>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleGoogleClick}
                    className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-[#14321c]/20 bg-white px-5 text-sm font-semibold text-[#14321c] transition-colors hover:bg-[#F5F3EB] disabled:opacity-60"
                  >
                    <GoogleLogo /> Continue with Google
                  </button>
                  {googlePrompt && (
                    <form onSubmit={handleGoogleFallbackSubmit} className="mt-3 space-y-3 rounded-2xl border border-[#14321c]/15 bg-[#F5F3EB]/70 p-4">
                      <p className="text-xs font-semibold text-[#14321c]/75">
                        Enter your Google account details to continue:
                      </p>
                      <input
                        type="email"
                        value={googleEmail}
                        onChange={(e) => setGoogleEmail(e.target.value)}
                        placeholder="Google email address"
                        required
                        className="w-full rounded-[10px] border border-[#14321c]/20 bg-white px-3.5 py-2.5 text-sm text-[#14321c] outline-none focus:border-[#2d7a2c]"
                      />
                      <input
                        type="text"
                        value={googleName}
                        onChange={(e) => setGoogleName(e.target.value)}
                        placeholder="Your name (optional)"
                        className="w-full rounded-[10px] border border-[#14321c]/20 bg-white px-3.5 py-2.5 text-sm text-[#14321c] outline-none focus:border-[#2d7a2c]"
                      />
                      <button type="submit" className="btn btn-primary h-10 w-full text-xs">
                        Continue as Google User <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#14321c]/10" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14321c]/45">or with email</span>
              <div className="h-px flex-1 bg-[#14321c]/10" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate autoComplete="off">
              {mode === 'register' && (
                <>
                  <label className="block text-sm font-semibold text-[#14321c]">
                    Full name <span className="text-[#b3261e]">*</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      autoComplete="off"
                      className={inputCls}
                    />
                  </label>
                  <label className="block text-sm font-semibold text-[#14321c]">
                    Phone number
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91"
                      autoComplete="off"
                      className={inputCls}
                    />
                  </label>
                </>
              )}

              <label className="block text-sm font-semibold text-[#14321c]">
                Email address <span className="text-[#b3261e]">*</span>
                <input
                  type="email"
                  name="login-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  autoComplete="off"
                  className={inputCls}
                />
              </label>

              <label className="block text-sm font-semibold text-[#14321c]">
                Password <span className="text-[#b3261e]">*</span>
                <div className="relative mt-1.5">
                  <input
                    type={showPw ? 'text' : 'password'}
                    name="login-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'register' ? 'At least 6 characters' : 'Password'}
                    autoComplete="new-password"
                    className="w-full rounded-[12px] border border-[#14321c]/20 bg-white px-4 py-3 pr-11 text-sm text-[#14321c] outline-none focus:border-[#2d7a2c] focus:ring-2 focus:ring-[#2d7a2c]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#14321c]/60 hover:bg-[#14321c]/5"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-[#b3261e]/10 px-4 py-2.5 text-sm font-semibold text-[#b3261e]">
                  {error}
                </p>
              )}

              <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
                {busy ? 'Signing in…' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <aside className="flex flex-col justify-between gap-6 rounded-3xl border border-[#14321c]/10 bg-[#DCE6D6]/55 p-6 sm:p-8">
            <div>
              <p className="eyebrow">{CONTACT.company}</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest">One Login for All</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#14321c]/75">
                Customers are directed to their personal order dashboard, while authorized {CONTACT.company} administrators are automatically routed to the Admin Console.
              </p>
              <div className="mt-6 rounded-2xl border border-[#14321c]/10 bg-white/85 p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1f5a24]">
                  <ShieldCheck className="h-3.5 w-3.5" /> Admin Access
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#14321c]/75">
                  Authorized administrators who sign in on this page are automatically directed to the Admin Dashboard.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#14321c]/65">
              Need help with an order? Visit our{' '}
              <a href="#/contact" className="font-semibold text-[#1f5a24] underline">
                Contact page
              </a>
              .
            </p>
          </aside>
        </div>
      )}
    </PageShell>
  )
}
