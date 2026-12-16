import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import PageHero from '../components/PageHero'
import VillaCard from '../components/VillaCard'
import { useProperties } from '../context/PropertyContext'
import { useWishlist } from '../context/WishlistContext'

export default function WishlistPage() {
  const { villas } = useProperties()
  const { ids, clear } = useWishlist()
  const saved = villas.filter((v) => ids.includes(v.id))
  return (
    <>
      <PageHero eyebrow="Wishlist" title="Your saved villas" subtitle={saved.length ? `${saved.length} villa${saved.length > 1 ? 's' : ''} saved for later.` : 'Tap the heart on any villa to save it here.'} />
      <section className="section">
        <div className="container-x">
          {saved.length === 0 ? (
            <div className="card mx-auto max-w-lg p-12 text-center">
              <Heart className="mx-auto h-12 w-12 text-gold" />
              <p className="mt-4 font-serif text-2xl font-bold text-forest">Nothing saved yet</p>
              <p className="mt-2 text-charcoal-500">Browse our villas and save your favourites.</p>
              <Link to="/villas" className="btn-primary mt-6">Explore villas</Link>
            </div>
          ) : (
            <>
              <div className="mb-6 flex justify-end"><button onClick={clear} className="btn-outline">Clear all</button></div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{saved.map((v) => <VillaCard key={v.id} villa={v} />)}</div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
