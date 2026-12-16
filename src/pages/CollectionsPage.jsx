import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import VillaCard from '../components/VillaCard'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import { collections } from '../data/content'
import { useProperties } from '../context/PropertyContext'

const matches = (v, f) =>
  (f.pool === undefined || v.pool === f.pool) && (f.pet === undefined || v.pet === f.pet) &&
  (!f.tag || v.tags.includes(f.tag)) && (!f.category || v.category === f.category)

const queryFor = (f) => {
  const p = new URLSearchParams()
  if (f.pool) p.set('pool', '1')
  if (f.pet) p.set('pet', '1')
  if (f.tag) p.set('tag', f.tag)
  if (f.category) p.set('category', f.category)
  return p.toString()
}

export default function CollectionsPage() {
  const { villas } = useProperties()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
  }, [hash])

  return (
    <>
      <PageHero eyebrow="Collections" title="Villas, curated by theme" subtitle="Whether you want a private pool, a pet-friendly lawn or a mountain hideaway." />
      <div className="container-x space-y-20 py-16">
        {collections.map((c) => {
          const list = villas.filter((v) => matches(v, c.filter)).slice(0, 3)
          return (
            <section key={c.id} id={c.id} className="scroll-mt-28">
              <Reveal>
                <div className="relative mb-8 overflow-hidden rounded-4xl">
                  <Img id={c.image} alt={c.title} w={1400} sizes="100vw" className="h-56 w-full object-cover sm:h-72" />
                  <div className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-900/50 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
                    <h2 className="heading-lg !text-white">{c.title}</h2>
                    <p className="mt-2 text-white/75">{c.desc}</p>
                    <Link to={`/villas?${queryFor(c.filter)}`} className="btn-gold mt-5 w-fit">See all <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </Reveal>
              {list.length ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((v) => <VillaCard key={v.id} villa={v} />)}</div>
              ) : <p className="text-charcoal-500">No villas in this collection yet.</p>}
            </section>
          )
        })}
      </div>
    </>
  )
}
