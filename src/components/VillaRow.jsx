import SectionHeading from './SectionHeading'
import VillaCard from './VillaCard'
import Reveal from './Reveal'

export default function VillaRow({ eyebrow, title, subtitle, to, villas, limit = 3, bg = '' }) {
  if (!villas.length) return null
  return (
    <section className={`section ${bg}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} to={to} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {villas.slice(0, limit).map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08}><VillaCard villa={v} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
