import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

export default function DashboardCard({ icon: Icon, label, value, delta, tone = 'forest' }) {
  const tones = {
    forest: 'bg-forest text-white',
    gold: 'bg-gold text-forest',
    emerald: 'bg-emerald text-white',
    beige: 'bg-beige text-forest',
  }
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} className="card flex items-center gap-4 p-5">
      {Icon && <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tones[tone]}`}><Icon className="h-6 w-6" /></span>}
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">{label}</p>
        <p className="truncate font-serif text-2xl font-bold text-forest">{value}</p>
        {delta && <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-emerald"><TrendingUp className="h-3 w-3" /> {delta}</p>}
      </div>
    </motion.div>
  )
}
