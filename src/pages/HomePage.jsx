import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BadgePercent, ChefHat, ConciergeBell, Quote, Send, ShieldCheck, Sparkles, Star, Clock } from 'lucide-react'
import Scene3D from '../components/Scene3D'
import SearchBar from '../components/SearchBar'
import SectionHeading from '../components/SectionHeading'
import VillaRow from '../components/VillaRow'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import { useProperties } from '../context/PropertyContext'
import { useToast } from '../context/ToastContext'
import { blogs, collections, destinations, experiences, offers, testimonials, whyChoose } from '../data/content'
import { formatINR } from '../utils/format'

const icons = { ShieldCheck, ConciergeBell, BadgePercent, ChefHat }

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const fade = useTransform(scrollY, [0, 500], [1, 0.2])
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-900 pb-16 pt-28">

      {/* <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <Img id="1613490493576-7fde63acd811" alt="" w={1600} eager sizes="100vw" className="h-full w-full object-cover opacity-50" />
      </motion.div> */}

      {/* ///////////////////////////////////// Update code for video/////////////////////////////////////////////// */}

      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          className="h-full w-full object-cover"
        >
          <source src="/videos/backgroundVideo.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest-900 via-forest/85 to-emerald/40" /> */}

      <div className="absolute -left-32 top-1/3 -z-10 h-96 w-96 animate-float rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 animate-float rounded-full bg-emerald/30 blur-3xl [animation-delay:2s]" />

      {/* ///////////////////////////UnComment Below section/////////////////////////////////// */}
      {/* 3D villa scene (right on desktop, behind content on mobile) */}
      {/* <motion.div style={{ opacity: fade }} className="absolute inset-0 -z-[5] opacity-60 lg:left-[45%] lg:opacity-100">
        <Scene3D className="h-full w-full" />
      </motion.div> */}

      <div className="container-x relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Premium private villas
          </span>
          <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.05] !text-white sm:text-6xl lg:text-7xl">
            Escape to <span className="bg-gradient-to-r from-gold to-[#f3d48a] bg-clip-text text-transparent">Extraordinary</span> Stays
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Handpicked private villas with infinity pools, mountain views and beachfront terraces. Curated for families, friends and celebrations.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/villas" className="btn-gold">Explore Villas <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/collections" className="btn glass text-white hover:bg-white/25">Browse Collections</Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mt-12 max-w-5xl">
          <SearchBar />
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-white/85">
          {[['18+', 'Curated villas'], ['8', 'Destinations'], ['4.8', 'Average rating']].map(([n, l]) => (
            <div key={l}><p className="font-serif text-3xl font-bold text-gold">{n}</p><p className="text-xs uppercase tracking-wider text-white/60">{l}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Destinations() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Popular destinations" title="Where will you wake up next?" subtitle="From surf-kissed coasts to misty hill stations." to="/destinations" />
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {destinations.slice(0, 8).map((d, i) => (
            <Reveal key={d.name} delay={i * 0.05} className="w-64 shrink-0 snap-start sm:w-auto">
              <Link to={`/villas?destination=${encodeURIComponent(d.name)}`} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
                <Img id={d.image} alt={d.name} w={600} sizes="(max-width: 640px) 256px, 25vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-serif text-2xl font-bold text-white">{d.name}</p>
                  <p className="text-sm text-white/75">{d.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Collections() {
  return (
    <section className="section bg-forest text-white">
      <div className="container-x">
        <SectionHeading light eyebrow="Luxury collections" title="Stays for every kind of story" to="/collections" subtitle="Browse villas grouped by what matters most to you." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <Link to={`/collections#${c.id}`} className="group relative block aspect-[16/10] overflow-hidden rounded-3xl">
                <Img id={c.image} alt={c.title} w={700} sizes="(max-width: 1024px) 50vw, 33vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div><p className="font-serif text-xl font-bold text-white">{c.title}</p><p className="text-sm text-white/70">{c.desc}</p></div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-forest transition group-hover:translate-x-1"><ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offers() {
  const toast = useToast()
  const copy = (code) => {
    navigator.clipboard?.writeText(code).catch(() => { })
    toast.success(`Coupon ${code} copied`)
  }
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Exclusive offers" title="Save more on every escape" to="/offers" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.06}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-gold to-[#f0c36a] p-6 text-forest shadow-soft">
                <p className="font-serif text-5xl font-bold">{o.discount}%</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider">OFF</p>
                <h3 className="mt-4 text-lg !text-forest">{o.title}</h3>
                <p className="mt-1 text-sm text-forest/80">{o.desc}</p>
                <button onClick={() => copy(o.code)} className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-dashed border-forest/50 px-4 py-2 text-sm font-bold tracking-widest hover:bg-white/40">{o.code}</button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experiences() {
  return (
    <section className="section bg-beige/50">
      <div className="container-x">
        <SectionHeading eyebrow="Experiences & activities" title="Make every moment memorable" to="/experiences" subtitle="Add curated experiences to your villa stay." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.slice(0, 3).map((e, i) => (
            <Reveal key={e.id} delay={i * 0.08}>
              <div className="card group overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden"><Img id={e.image} alt={e.title} w={700} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                <div className="p-5">
                  <h3 className="text-xl">{e.title}</h3>
                  <p className="mt-1 text-sm text-charcoal-500">{e.desc}</p>
                  <div className="mt-4 flex items-center justify-between text-sm"><span className="flex items-center gap-1 text-charcoal-400"><Clock className="h-4 w-4" /> {e.duration}</span><span className="font-semibold text-forest">from {formatINR(e.price)}</span></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Showcase3D() {
  return (
    <section className="section relative overflow-hidden bg-forest-900 text-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">Interactive 3D preview</p>
          <h2 className="heading-lg !text-white">Step around the villa before you book</h2>
          <p className="mt-4 max-w-lg text-white/75">Drag to rotate our signature villa design. Every property is photographed, measured and verified so what you see is what you get.</p>
          <Link to="/villas" className="btn-gold mt-8">Find your villa <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass relative h-[320px] cursor-grab overflow-hidden rounded-4xl active:cursor-grabbing sm:h-[420px]">
            <Scene3D interactive className="h-full w-full" />
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/30 px-3 py-1 text-xs text-white/80 backdrop-blur">Drag to rotate</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhyChoose() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Why choose us" title="Why Choose Stay On Vacation" subtitle="Hospitality details that turn a good stay into a great one." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((w, i) => {
            const Icon = icons[w.icon]
            return (
              <Reveal key={w.title} delay={i * 0.07}>
                <div className="card h-full p-6 text-center transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-forest text-gold"><Icon className="h-7 w-7" /></span>
                  <h3 className="mt-5 text-xl">{w.title}</h3>
                  <p className="mt-2 text-sm text-charcoal-500">{w.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section bg-beige/50">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Guest stories" title="Loved by thousands of travellers" />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07}>
              <figure className="card relative h-full p-7">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/30" />
                <div className="flex gap-0.5">{Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-gold text-gold" />)}</div>
                <blockquote className="mt-4 text-charcoal-500">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Img id={t.avatar} alt={t.name} w={120} className="h-12 w-12 rounded-full object-cover" />
                  <div><p className="font-semibold text-forest">{t.name}</p><p className="text-xs text-charcoal-400">{t.city}</p></div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ListYourVilla() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-forest to-emerald p-8 text-white sm:p-14">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="eyebrow mb-3">For property owners</p>
                <h2 className="heading-lg !text-white">List your villa with Stay On Vacation</h2>
                <p className="mt-4 max-w-xl text-white/80">Reach premium travellers, manage availability and track earnings in a dedicated owner dashboard. Zero setup fees in this demo.</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/register" className="btn-gold">List Your Villa</Link>
                <Link to="/login" className="btn glass text-white hover:bg-white/25">Owner Login</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Blog() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Travel blog" title="Stories & inspiration" subtitle="Guides, tips and ideas for your next getaway." />
        <div className="grid gap-6 md:grid-cols-3">
          {blogs.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <article className="group">
                <div className="aspect-[16/10] overflow-hidden rounded-3xl"><Img id={b.image} alt={b.title} w={700} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="mt-4 flex items-center gap-3 text-xs text-charcoal-400"><span className="badge bg-gold/20 text-gold-600">{b.category}</span> {b.date} · {b.read}</div>
                <h3 className="mt-2 text-xl transition group-hover:text-emerald">{b.title}</h3>
                <p className="mt-1 text-sm text-charcoal-500">{b.excerpt}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr('Enter a valid email address'); return }
    setErr(''); setEmail('')
    toast.success('Subscribed (demo). No email was actually stored.')
  }
  return (
    <section className="section bg-forest-900">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="heading-lg !text-white">Get inspired. Get offers.</h2>
          <p className="mt-3 text-white/70">Join our newsletter for hand-picked stays and members-only deals.</p>
          <form onSubmit={submit} noValidate className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" aria-label="Email address" className="input flex-1 !rounded-full" />
            <button className="btn-gold"><Send className="h-4 w-4" /> Subscribe</button>
          </form>
          {err && <p className="mt-2 text-sm text-red-300">{err}</p>}
        </Reveal>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { villas } = useProperties()
  const featured = [...villas].sort((a, b) => b.rating - a.rating)
  return (
    <>
      <Hero />
      <Destinations />
      <VillaRow eyebrow="Featured villas" title="Our most-loved retreats" subtitle="Top-rated stays, hand-picked by our travel experts." to="/villas" villas={featured} />
      <VillaRow bg="bg-beige/50" eyebrow="Private pool villas" title="Your own pool, your own paradise" to="/collections#private-pool" villas={villas.filter((v) => v.pool)} />
      <VillaRow eyebrow="Weekend getaways" title="Close to the city, far from the noise" to="/collections#weekend" villas={villas.filter((v) => v.tags.includes('weekend'))} />
      <Collections />
      <VillaRow eyebrow="Family-friendly stays" title="Room for everyone to play" to="/collections#family" villas={villas.filter((v) => v.tags.includes('family'))} />
      <VillaRow bg="bg-beige/50" eyebrow="Pet-friendly villas" title="Bring the whole family, paws included" to="/collections#pet" villas={villas.filter((v) => v.pet)} />
      <Offers />
      <Experiences />
      <Showcase3D />
      <WhyChoose />
      <Testimonials />
      <ListYourVilla />
      <Blog />
      <Newsletter />
    </>
  )
}
