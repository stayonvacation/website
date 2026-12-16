import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, ChevronDown, Heart, Home, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { useAuth, roleHome } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

export const navLinks = [
  { to: '/villas', label: 'Villas' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/collections', label: 'Collections' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/offers', label: 'Offers' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// export function Logo({ light = false }) {
//   return (
//     <Link to="/" className="flex items-center gap-2.5" aria-label="Stay On Vacation home">
//       <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-forest shadow-soft"><Home className="h-5 w-5" /></span>
//       <span className={`font-serif text-lg font-bold leading-none ${light ? 'text-white' : 'text-forest'}`}>
//         STAY ON<span className="block text-[11px] font-sans font-semibold uppercase tracking-[0.32em] text-gold">Vacation</span>
//       </span>
//     </Link>
//   )
// }


export function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="Stay On Vacation home"
    >
      <img
        // src="/logo.webp"
        src="/newLogo.png"
        alt="Stay On Vacation"
        className="h-10 w-auto object-contain"
      />

      <span className={`font-serif text-lg font-bold leading-none ${light ? 'text-white' : 'text-forest'}`}>
        STAY ON
        <span className="block text-[11px] font-sans font-semibold uppercase tracking-[0.32em] text-gold">
          Vacation
        </span>
      </span>
    </Link>
  )
}


export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { ids } = useWishlist()
  const toast = useToast()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const menuRef = useRef(null)

  const overHero = pathname === '/' && !scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false); setMenu(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const linkCls = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors ${overHero ? 'text-white/90 hover:text-white' : 'text-charcoal hover:text-emerald'} ${isActive ? (overHero ? '!text-gold' : '!text-emerald') : ''}`

  const doLogout = () => { logout(); setMenu(false); toast.info('Logged out'); navigate('/') }

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${overHero ? 'bg-transparent' : 'glass-light shadow-soft'}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo light={overHero} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} className={linkCls}>{l.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/wishlist" aria-label="Wishlist" className={`relative grid h-11 w-11 place-items-center rounded-full transition ${overHero ? 'text-white hover:bg-white/15' : 'text-forest hover:bg-beige'}`}>
            <Heart className="h-5 w-5" />
            {ids.length > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest">{ids.length}</span>}
          </Link>

          {user ? (
            <div ref={menuRef} className="relative hidden sm:block">
              <button onClick={() => setMenu((m) => !m)} className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${overHero ? 'border-white/40 text-white' : 'border-beige-200 text-forest'}`} aria-haspopup="menu" aria-expanded={menu}>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-xs font-bold text-forest">{user.name[0]}</span>
                {user.name.split(' ')[0]} <ChevronDown className="h-4 w-4" />
              </button>
              <AnimatePresence>
                {menu && (
                  <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-beige-200 bg-white py-2 shadow-lift" role="menu">
                    <p className="px-4 pb-2 text-xs uppercase tracking-wider text-charcoal-400">{user.role} account</p>
                    <Link to={roleHome[user.role]} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-beige" role="menuitem"><LayoutDashboard className="h-4 w-4" /> Dashboard</Link>
                    <Link to="/my-bookings" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-beige" role="menuitem"><CalendarCheck className="h-4 w-4" /> My Bookings</Link>
                    <Link to="/wishlist" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-beige" role="menuitem"><Heart className="h-4 w-4" /> Wishlist</Link>
                    <button onClick={doLogout} className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-beige" role="menuitem"><LogOut className="h-4 w-4" /> Log out</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link to="/login" className={`btn ${overHero ? 'text-white hover:bg-white/15' : 'text-forest hover:bg-beige'}`}>Log in</Link>
              <Link to="/register" className="btn-gold">Sign up</Link>
            </div>
          )}

          <button onClick={() => setOpen(true)} aria-label="Open menu" className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${overHero ? 'text-white hover:bg-white/15' : 'text-forest hover:bg-beige'}`}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

    </header>
      {createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[55] bg-charcoal/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="fixed inset-y-0 right-0 z-[60] flex w-[86%] max-w-sm flex-col bg-ivory p-6 shadow-lift lg:hidden"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              aria-label="Mobile menu"
            >
              <div className="mb-6 flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-beige"><X /></button>
              </div>
              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
                {navLinks.map((l) => (
                  <NavLink key={l.to} to={l.to} className={({ isActive }) => `rounded-xl px-4 py-3.5 text-base font-medium ${isActive ? 'bg-forest text-white' : 'text-charcoal hover:bg-beige'}`}>{l.label}</NavLink>
                ))}
                {user && <NavLink to={roleHome[user.role]} className="rounded-xl px-4 py-3.5 text-base font-medium text-charcoal hover:bg-beige">My Dashboard</NavLink>}
              </nav>
              <div className="mt-4 grid gap-2 border-t border-beige-200 pt-4">
                {user ? (
                  <button onClick={() => { setOpen(false); doLogout() }} className="btn-outline w-full"><LogOut className="h-4 w-4" /> Log out ({user.name.split(' ')[0]})</button>
                ) : (
                  <>
                    <Link to="/login" className="btn-outline w-full">Log in</Link>
                    <Link to="/register" className="btn-gold w-full">Sign up</Link>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      , document.body)}
    </>
  )
}