import { Link } from 'react-router-dom'
import { Award, Heart, Leaf, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Img from '../components/Img'

const values = [
  { icon: Award, title: 'Quality first', desc: 'Every villa passes a 60-point inspection before it is listed.' },
  { icon: Heart, title: 'Warm hospitality', desc: 'Caretakers and concierge who treat your stay as their own.' },
  { icon: Leaf, title: 'Responsible travel', desc: 'We partner with local communities and eco-minded owners.' },
  { icon: Users, title: 'Made for groups', desc: 'Space, privacy and amenities built for families and friends.' },
]
const stats = [['18+', 'Curated villas'], ['8', 'Destinations'], ['25K+', 'Happy guests'], ['4.8★', 'Average rating']]

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="We believe holidays should feel effortless" subtitle="Stay On Vacation curates private villas for travellers who value space, style and service." />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-lg">Our story</h2>
            <p className="mt-4 leading-relaxed text-charcoal-500">We started with a simple idea: group holidays are better in a home than in a hotel. Today our platform connects guests with design-led villas, each backed by trained caretakers, in-house chefs and a 24/7 concierge.</p>
            <p className="mt-4 leading-relaxed text-charcoal-500">This site is a frontend demo built with React, Tailwind and Three.js. All properties, prices and bookings shown are sample data.</p>
            <Link to="/villas" className="btn-primary mt-8">Explore villas</Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative">
              <Img id="1600596542815-ffad4c1539a9" alt="Villa with pool" w={1000} className="aspect-[4/3] w-full rounded-4xl object-cover shadow-lift" />
              <div className="absolute -bottom-6 -left-4 hidden rounded-3xl bg-gold p-5 shadow-lift sm:block"><p className="font-serif text-3xl font-bold text-forest">25K+</p><p className="text-xs font-semibold uppercase tracking-wider text-forest/80">Guests hosted</p></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section bg-forest">
        <div className="container-x grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {stats.map(([n, l]) => <Reveal key={l}><p className="font-serif text-4xl font-bold text-gold sm:text-5xl">{n}</p><p className="mt-1 text-sm text-white/70">{l}</p></Reveal>)}
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <h2 className="heading-lg mb-10 text-center">What we stand for</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.07}><div className="card h-full p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-beige text-forest"><Icon className="h-6 w-6" /></span><h3 className="mt-4 text-xl">{title}</h3><p className="mt-2 text-sm text-charcoal-500">{desc}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
