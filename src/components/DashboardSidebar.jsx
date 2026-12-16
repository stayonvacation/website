import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LogOut, X } from 'lucide-react'
import { Logo } from './Header'

// Collapsible on mobile (drawer), fixed on lg+. items: [{ to, label, icon, end? }]
export default function DashboardSidebar({ items, open, onClose, title, onLogout }) {
  const content = (
    <div className="flex h-full flex-col bg-forest-900 p-5 text-white">
      <div className="mb-8 flex items-center justify-between">
        <Logo light />
        <button onClick={onClose} aria-label="Close sidebar" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 lg:hidden"><X /></button>
      </div>
      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">{title}</p>
      <nav className="no-scrollbar flex-1 space-y-1 overflow-y-auto">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to} to={to} end={end} onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? 'bg-gold text-forest shadow-soft' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
          >
            {Icon && <Icon className="h-[18px] w-[18px] shrink-0" />} {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={onLogout} className="mt-4 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white">
        <LogOut className="h-[18px] w-[18px]" /> Log out
      </button>
    </div>
  )

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{content}</aside>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[70] bg-charcoal/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
            <motion.aside className="fixed inset-y-0 left-0 z-[80] w-72 max-w-[85%] lg:hidden" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
