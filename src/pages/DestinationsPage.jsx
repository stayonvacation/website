import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import { destinations } from '../data/content'
import { useProperties } from '../context/PropertyContext'

export default function DestinationsPage() {
  const { villas } = useProperties()
  return (
    <>
      <PageHero eyebrow="Destinations" title="Pick a place. We'll handle the rest." subtitle="Eight beautiful regions, each with hand-picked villas." />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => {
            const count = villas.filter((v) => v.destination === d.name).length
            return (
              <Reveal key={d.name} delay={(i % 3) * 0.08}>
                <Link to={`/villas?destination=${encodeURIComponent(d.name)}`} className="group relative block aspect-[4/5] overflow-hidden rounded-4xl shadow-soft">
                  <Img id={d.image} alt={d.name} w={800} sizes="(max-width:1024px) 50vw, 33vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/10 to-transparent" />
                  <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-forest transition group-hover:bg-gold"><ArrowUpRight className="h-5 w-5" /></span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-gold">{d.state}</p>
                    <h2 className="font-serif text-3xl font-bold !text-white">{d.name}</h2>
                    <p className="mt-1 text-sm text-white/75">{d.tagline}</p>
                    <p className="mt-3 text-xs text-white/60">{count} villa{count !== 1 ? 's' : ''}</p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
