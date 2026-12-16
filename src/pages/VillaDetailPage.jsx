import { Link, useParams } from 'react-router-dom'
import { Bath, BedDouble, Check, Clock, Heart, MapPin, Share2, Star, Users, Waves, ScrollText, Navigation, Wifi, Wind, Flame, Car, Utensils, Tv, PawPrint, Mountain, Gamepad2 } from 'lucide-react'
import VillaGallery from '../components/VillaGallery'
import BookingWidget from '../components/BookingWidget'
import VillaCard from '../components/VillaCard'
import StarRating from '../components/StarRating'
import Reveal from '../components/Reveal'
import { useProperties } from '../context/PropertyContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'
import { getVillaImages } from '../data/villas'
import { reviewsFor } from '../data/content'

const amenityIcon = (a) => {
  const k = a.toLowerCase()
  if (k.includes('pool')) return Waves
  if (k.includes('wi-fi')) return Wifi
  if (k.includes('air')) return Wind
  if (k.includes('fire') || k.includes('bonfire') || k.includes('bbq')) return Flame
  if (k.includes('park')) return Car
  if (k.includes('chef') || k.includes('dining')) return Utensils
  if (k.includes('theatre')) return Tv
  if (k.includes('mountain') || k.includes('garden') || k.includes('beach')) return Mountain
  if (k.includes('game')) return Gamepad2
  return Check
}

export default function VillaDetailPage() {
  const { slug } = useParams()
  const { villas } = useProperties()
  const { has, toggle } = useWishlist()
  const toast = useToast()
  const villa = villas.find((v) => v.slug === slug || String(v.id) === slug)

  if (!villa) {
    return (
      <div className="container-x grid min-h-[70vh] place-items-center pt-28 text-center">
        <div>
          <h1 className="heading-lg">Villa not found</h1>
          <p className="mt-3 text-charcoal-500">This villa may have been removed in the demo admin.</p>
          <Link to="/villas" className="btn-primary mt-6">Browse villas</Link>
        </div>
      </div>
    )
  }

  const images = getVillaImages(villa, 1400)
  const liked = has(villa.id)
  const similar = villas.filter((v) => v.id !== villa.id && (v.destination === villa.destination || v.category === villa.category)).slice(0, 3)
  const reviews = reviewsFor(villa.name)

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); toast.success('Link copied to clipboard') } catch { toast.info('Copy the link from your address bar') }
  }

  return (
    <div className="pb-24 pt-[88px] lg:pb-0">
      <div className="container-x">
        <nav className="mb-4 text-sm text-charcoal-400" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-emerald">Home</Link> / <Link to="/villas" className="hover:text-emerald">Villas</Link> / <span className="text-forest">{villa.name}</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="badge mb-3 bg-gold/20 text-gold-600">{villa.category}</span>
            <h1 className="heading-xl !text-4xl sm:!text-5xl">{villa.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-charcoal-500">
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-emerald" /> {villa.destination}, {villa.state}</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold text-gold" /> <strong className="text-forest">{villa.rating}</strong> ({villa.reviews} reviews)</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={share} className="btn-outline !px-4"><Share2 className="h-4 w-4" /> Share</button>
            <button onClick={() => toggle(villa.id, villa.name)} aria-pressed={liked} className="btn-outline !px-4"><Heart className={`h-4 w-4 ${liked ? 'fill-red-500 text-red-500' : ''}`} /> {liked ? 'Saved' : 'Save'}</button>
          </div>
        </div>

        <VillaGallery images={images} name={villa.name} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]">
          <div className="min-w-0 space-y-12">
            <Reveal>
              <div className="flex flex-wrap gap-3">
                {[[Users, `${villa.guests} Guests`], [BedDouble, `${villa.bedrooms} Bedrooms`], [Bath, `${villa.bathrooms} Bathrooms`], ...(villa.pool ? [[Waves, 'Private Pool']] : []), ...(villa.pet ? [[PawPrint, 'Pet-friendly']] : [])].map(([Icon, t]) => (
                  <span key={t} className="inline-flex items-center gap-2 rounded-full bg-beige px-4 py-2.5 text-sm font-medium text-forest"><Icon className="h-4 w-4 text-emerald" /> {t}</span>
                ))}
              </div>
              <h2 className="mt-8 text-2xl">About this villa</h2>
              <p className="mt-3 leading-relaxed text-charcoal-500">{villa.description}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {villa.highlights.map((h) => <li key={h} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" /> {h}</li>)}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl">Bedrooms & bathrooms</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {Array.from({ length: villa.bedrooms }).map((_, i) => (
                  <div key={i} className="card flex items-center gap-4 p-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest text-gold"><BedDouble className="h-5 w-5" /></span>
                    <div><p className="font-semibold text-forest">Bedroom {i + 1}</p><p className="text-xs text-charcoal-400">{i === 0 ? 'King bed · private balcony · en-suite' : i % 2 ? 'Queen bed · en-suite' : 'Two single beds · en-suite'}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl">Amenities</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {villa.amenities.map((a) => { const Icon = amenityIcon(a); return (
                  <li key={a} className="flex items-center gap-3 rounded-2xl border border-beige-200 bg-white p-3.5 text-sm"><Icon className="h-5 w-5 text-emerald" /> {a}</li>
                ) })}
              </ul>
            </Reveal>

            {villa.pool_info && (
              <Reveal>
                <h2 className="text-2xl">Swimming pool</h2>
                <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald to-forest p-6 text-white">
                  <div className="grid gap-5 sm:grid-cols-4">
                    {[['Size', villa.pool_info.size], ['Depth', villa.pool_info.depth], ['Heated', villa.pool_info.heated ? 'Yes' : 'No'], ['Hours', villa.pool_info.hours]].map(([k, v]) => (
                      <div key={k}><p className="text-xs uppercase tracking-wider text-white/60">{k}</p><p className="mt-1 font-semibold">{v}</p></div>
                    ))}
                  </div>
                  <p className="mt-5 text-sm text-white/75">Private to your group. Children must be supervised at all times. Towels provided.</p>
                </div>
              </Reveal>
            )}

            <Reveal>
              <h2 className="text-2xl">Check-in & house rules</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="card space-y-3 p-5">
                  <p className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-emerald" /> Check-in: <strong>{villa.checkIn}</strong></p>
                  <p className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-emerald" /> Check-out: <strong>{villa.checkOut}</strong></p>
                  <p className="text-xs text-charcoal-400">Early check-in or late check-out is subject to availability.</p>
                </div>
                <ul className="card space-y-2.5 p-5">
                  {villa.rules.map((r) => <li key={r} className="flex items-start gap-2 text-sm"><ScrollText className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" /> {r}</li>)}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl">Location</h2>
              <div className="relative mt-4 grid h-64 place-items-center overflow-hidden rounded-3xl border border-beige-200 bg-beige">
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(#e6dcc9 1px, transparent 1px), linear-gradient(90deg, #e6dcc9 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
                <div className="relative text-center">
                  <span className="mx-auto grid h-14 w-14 animate-float place-items-center rounded-full bg-forest text-gold shadow-lift"><Navigation className="h-6 w-6" /></span>
                  <p className="mt-3 font-semibold text-forest">{villa.destination}, {villa.state}</p>
                  <p className="text-xs text-charcoal-400">Map placeholder · exact address shared after demo booking</p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="flex items-end justify-between"><h2 className="text-2xl">Guest reviews</h2><span className="flex items-center gap-2 text-sm"><StarRating value={villa.rating} /> {villa.rating} · {villa.reviews} reviews</span></div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {reviews.map((r) => (
                  <div key={r.id} className="card p-5">
                    <div className="flex items-center justify-between"><p className="font-semibold text-forest">{r.name}</p><StarRating value={r.rating} size={12} /></div>
                    <p className="text-xs text-charcoal-400">{r.date}</p>
                    <p className="mt-2 text-sm text-charcoal-500">{r.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative"><BookingWidget villa={villa} /></div>
        </div>

        {similar.length > 0 && (
          <section className="mt-16 pb-16">
            <h2 className="heading-lg mb-8">Similar villas you may like</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{similar.map((v) => <VillaCard key={v.id} villa={v} />)}</div>
          </section>
        )}
      </div>
    </div>
  )
}
