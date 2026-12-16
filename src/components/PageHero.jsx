import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-900 via-forest to-emerald pb-14 pt-32 sm:pb-20 sm:pt-40">
      <div className="absolute -right-16 -top-16 h-72 w-72 animate-float rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-emerald/30 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="container-x relative">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="heading-xl max-w-3xl !text-white">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/75">{subtitle}</p>}
        {children}
      </motion.div>
    </section>
  )
}
