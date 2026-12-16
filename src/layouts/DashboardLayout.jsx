import { useState } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, Menu, Globe } from 'lucide-react'
import DashboardSidebar from '../components/DashboardSidebar'
import ScrollManager from '../components/ScrollManager'
import { useAuth, roleHome } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

// role: required role. Admins may preview any dashboard.
export default function DashboardLayout({ role, items, title }) {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (user.role !== role && user.role !== 'admin') return <Navigate to={roleHome[user.role]} replace />

  const onLogout = () => { logout(); toast.info('Logged out'); navigate('/') }

  return (
    <div className="min-h-screen bg-ivory">
      <ScrollManager />
      <DashboardSidebar items={items} open={open} onClose={() => setOpen(false)} title={title} onLogout={onLogout} />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-beige-200 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-beige lg:hidden" aria-label="Open sidebar"><Menu /></button>
          <p className="hidden font-serif text-lg font-bold text-forest sm:block">{title}</p>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/" className="btn-ghost !px-3"><Globe className="h-4 w-4" /> <span className="hidden sm:inline">View site</span></Link>
            <button onClick={() => toast.info('No new notifications (demo)')} className="grid h-11 w-11 place-items-center rounded-full hover:bg-beige" aria-label="Notifications"><Bell className="h-5 w-5" /></button>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-bold text-forest" title={user.name}>{user.name[0]}</span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}
