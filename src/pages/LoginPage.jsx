import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Info, LogIn } from 'lucide-react'
import { useAuth, roleHome } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Img from '../components/Img'

const demos = [
  ['Customer', 'customer@demo.com'], ['Admin', 'admin@demo.com'], ['Owner', 'owner@demo.com'], ['Staff', 'staff@demo.com'],
]

export default function LoginPage() {
  const { user, login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  if (user) return <Navigate to={state?.from || roleHome[user.role]} replace />

  const submit = (e) => {
    e.preventDefault()
    if (!email || !password) { setError('Enter your email and password'); return }
    const r = login(email, password)
    if (!r.ok) { setError(r.error); return }
    toast.success(`Welcome back, ${r.user.name.split(' ')[0]}! (demo login)`)
    navigate(state?.from || roleHome[r.user.role], { replace: true })
  }

  const fill = (em) => { setEmail(em); setPassword('demo123'); setError('') }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Img id="1613490493576-7fde63acd811" alt="" w={1400} eager sizes="50vw" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest/40 to-forest-900/30" />
        <div className="absolute bottom-0 p-12 text-white"><p className="font-serif text-4xl font-bold">Welcome back to<br />extraordinary stays.</p></div>
      </div>
      <div className="flex items-center justify-center px-4 py-28 sm:px-10">
        <div className="w-full max-w-md">
          <h1 className="heading-lg">Log in</h1>
          <p className="mt-2 text-charcoal-500">New here? <Link to="/register" className="font-semibold text-emerald hover:underline">Create an account</Link></p>

          <div className="mt-6 flex items-start gap-2 rounded-2xl bg-gold/15 p-4 text-sm text-forest"><Info className="mt-0.5 h-4 w-4 shrink-0" /> Demo authentication only. Tap a role below to autofill (password: <strong>demo123</strong>).</div>
          <div className="mt-3 flex flex-wrap gap-2">{demos.map(([l, em]) => <button key={l} type="button" onClick={() => fill(em)} className="rounded-full border border-beige-200 bg-white px-4 py-2 text-sm font-medium hover:border-emerald">{l}</button>)}</div>

          <form onSubmit={submit} noValidate className="mt-6 space-y-5">
            <div><label className="label" htmlFor="l-email">Email</label><input id="l-email" type="email" autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div>
              <label className="label" htmlFor="l-pw">Password</label>
              <div className="relative">
                <input id="l-pw" type={show ? 'text' : 'password'} autoComplete="current-password" className="input !pr-12" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-charcoal-400">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
              </div>
            </div>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
            <button className="btn-primary w-full"><LogIn className="h-4 w-4" /> Log in</button>
          </form>
        </div>
      </div>
    </div>
  )
}
