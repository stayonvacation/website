import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Bath, BedDouble, Heart, MapPin, Star, Users, Waves, PawPrint } from 'lucide-react'
import Img from './Img'
import { useWishlist } from '../context/WishlistContext'
import { formatINR } from '../utils/format'
import useMediaQuery from '../hooks/useMediaQuery'

export default function VillaCard({ villa, view = 'grid' }) {
  const { has, toggle } = useWishlist()
  const liked = has(villa.id)
  const canTilt = useMediaQuery('(hover: hover) and (pointer: fine)')

  // 3D tilt on hover (desktop pointers only, so mobile stays light).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    if (!canTilt) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  const isList = view === 'list'
  const to = `/villas/${villa.slug}`

  return (
    <motion.article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={canTilt ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      whileHover={canTilt ? { y: -6 } : undefined}
      className={`card group overflow-hidden transition-shadow duration-300 hover:shadow-lift ${isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'}`}
    >
      <div className={`relative overflow-hidden ${isList ? 'aspect-[4/3] sm:aspect-auto sm:w-72 sm:shrink-0 lg:w-80' : 'aspect-[4/3]'}`}>
        <Link to={to} aria-label={`View ${villa.name}`} className="block h-full">
          <Img id={villa.images[0]} alt={villa.name} w={800} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-900/50 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 badge bg-white/90 text-forest backdrop-blur">{villa.category}</span>
        <button
          onClick={() => toggle(villa.id, villa.name)}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 backdrop-blur transition hover:scale-110"
        >
          <Heart className={`h-5 w-5 ${liked ? 'fill-red-500 text-red-500' : 'text-forest'}`} />
        </button>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {villa.pool && <span className="badge bg-emerald text-white"><Waves className="h-3 w-3" /> Pool</span>}
          {villa.pet && <span className="badge bg-gold text-forest"><PawPrint className="h-3 w-3" /> Pets</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-xl font-semibold">{villa.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-charcoal-500">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald" /> {villa.destination}, {villa.state}
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-beige px-2.5 py-1 text-sm font-semibold text-forest">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" /> {villa.rating}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-charcoal-500">
          <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {villa.bedrooms} Beds</span>
          <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {villa.bathrooms} Baths</span>
          <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {villa.guests} Guests</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {villa.amenities.slice(0, isList ? 5 : 3).map((a) => (
            <span key={a} className="rounded-full border border-beige-200 px-2.5 py-1 text-xs text-charcoal-500">{a}</span>
          ))}
          {villa.amenities.length > (isList ? 5 : 3) && (
            <span className="rounded-full px-2 py-1 text-xs text-charcoal-400">+{villa.amenities.length - (isList ? 5 : 3)} more</span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="font-serif text-2xl font-bold text-forest">{formatINR(villa.price)}</span>
            <span className="text-sm text-charcoal-400"> / night</span>
          </p>
          <Link to={to} className="btn-primary !px-5 !py-2.5">View Details</Link>
        </div>
      </div>
    </motion.article>
  )
}
