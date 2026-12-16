import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, XCircle, X } from 'lucide-react'

const icons = { success: CheckCircle2, error: XCircle, info: Info }
const colors = { success: 'text-emerald', error: 'text-red-600', info: 'text-gold-600' }

export default function ToastContainer({ toasts, onClose }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:px-6" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = icons[t.type]
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-beige-200 bg-white p-4 shadow-lift"
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${colors[t.type]}`} />
              <p className="flex-1 text-sm text-charcoal">{t.message}</p>
              <button onClick={() => onClose(t.id)} aria-label="Dismiss" className="text-charcoal-400 hover:text-charcoal">
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
