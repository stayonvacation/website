import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle, to, linkLabel = 'View all', align = 'left', light = false }) {
  return (
    <Reveal className={`mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${align === 'center' ? 'items-center text-center sm:flex-col sm:items-center' : ''}`}>
      <div className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className={`heading-lg ${light ? '!text-white' : ''}`}>{title}</h2>
        {subtitle && <p className={`mt-3 ${light ? 'text-white/75' : 'text-charcoal-500'}`}>{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-emerald">
          {linkLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  )
}
