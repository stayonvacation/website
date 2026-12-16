import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Grid3X3, List, Search, SlidersHorizontal, X } from 'lucide-react'
import VillaCard from '../components/VillaCard'
import LoadingSkeleton from '../components/LoadingSkeleton'
import Modal from '../components/Modal'
import { useProperties } from '../context/PropertyContext'
import { categories, destinationNames } from '../data/villas'
import { formatINR, nightsBetween, todayISO, addDays } from '../utils/format'
import useDebounce from '../hooks/useDebounce'

const MAX_PRICE = 60000
const sorts = [
  ['recommended', 'Recommended'], ['price-asc', 'Price: Low to High'], ['price-desc', 'Price: High to Low'],
  ['rating', 'Top Rated'], ['guests', 'Most Guests'],
]

function Filters({ f, set, reset, all }) {
  return (
    <div className="space-y-6">
      <div>
        <label className="label" htmlFor="f-dest">Destination</label>
        <select id="f-dest" className="input" value={f.destination} onChange={(e) => set({ destination: e.target.value })}>
          <option value="">All destinations</option>
          {destinationNames.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="f-ci">Check-in</label>
          <input id="f-ci" type="date" className="input" min={todayISO()} value={f.checkIn} onChange={(e) => set({ checkIn: e.target.value, checkOut: f.checkOut && f.checkOut <= e.target.value ? '' : f.checkOut })} />
        </div>
        <div>
          <label className="label" htmlFor="f-co">Check-out</label>
          <input id="f-co" type="date" className="input" min={f.checkIn ? addDays(f.checkIn, 1) : todayISO()} value={f.checkOut} onChange={(e) => set({ checkOut: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="f-guests">Guests</label>
        <input id="f-guests" type="number" min="1" max="20" className="input" value={f.guests} placeholder="Any" onChange={(e) => set({ guests: e.target.value })} />
      </div>
      <div>
        <span className="label">Bedrooms</span>
        <div className="flex flex-wrap gap-2">
          {['', '2', '3', '4', '5', '6'].map((b) => (
            <button key={b || 'any'} onClick={() => set({ bedrooms: b })} className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition ${f.bedrooms === b ? 'border-forest bg-forest text-white' : 'border-beige-200 bg-white hover:border-emerald'}`}>
              {b ? `${b}+` : 'Any'}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="f-price">Max price / night: <span className="text-forest">{formatINR(f.maxPrice)}</span></label>
        <input id="f-price" type="range" min="10000" max={MAX_PRICE} step="1000" value={f.maxPrice} onChange={(e) => set({ maxPrice: Number(e.target.value) })} className="w-full accent-emerald" />
      </div>
      <div>
        <label className="label" htmlFor="f-cat">Property category</label>
        <select id="f-cat" className="input" value={f.category} onChange={(e) => set({ category: e.target.value })}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-emerald" checked={f.pool} onChange={(e) => set({ pool: e.target.checked })} /> Private pool</label>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-emerald" checked={f.pet} onChange={(e) => set({ pet: e.target.checked })} /> Pet-friendly</label>
      </div>
      <button onClick={reset} className="btn-outline w-full">Reset filters ({all} villas)</button>
    </div>
  )
}

export default function ExplorePage() {
  const { villas } = useProperties()
  const [params, setParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('grid')
  const [drawer, setDrawer] = useState(false)

  const init = {
    q: '', destination: params.get('destination') || '', checkIn: params.get('checkIn') || '', checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '', bedrooms: '', maxPrice: MAX_PRICE, category: params.get('category') || 'All',
    pool: params.get('pool') === '1', pet: params.get('pet') === '1', tag: params.get('tag') || '', sort: 'recommended',
  }
  const [f, setF] = useState(init)
  const set = (patch) => setF((p) => ({ ...p, ...patch }))
  const q = useDebounce(f.q)

  useEffect(() => { const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t) }, [])

  // Keep a few shareable params in the URL
  useEffect(() => {
    const p = new URLSearchParams()
    if (f.destination) p.set('destination', f.destination)
    if (f.checkIn) p.set('checkIn', f.checkIn)
    if (f.checkOut) p.set('checkOut', f.checkOut)
    if (f.guests) p.set('guests', f.guests)
    if (f.category !== 'All') p.set('category', f.category)
    if (f.pool) p.set('pool', '1')
    if (f.pet) p.set('pet', '1')
    if (f.tag) p.set('tag', f.tag)
    setParams(p, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.destination, f.checkIn, f.checkOut, f.guests, f.category, f.pool, f.pet, f.tag])

  const results = useMemo(() => {
    let r = villas.filter((v) => {
      if (q && !`${v.name} ${v.destination} ${v.state} ${v.category}`.toLowerCase().includes(q.toLowerCase())) return false
      if (f.destination && v.destination !== f.destination) return false
      if (f.guests && v.guests < Number(f.guests)) return false
      if (f.bedrooms && v.bedrooms < Number(f.bedrooms)) return false
      if (v.price > f.maxPrice) return false
      if (f.category !== 'All' && v.category !== f.category) return false
      if (f.pool && !v.pool) return false
      if (f.pet && !v.pet) return false
      if (f.tag && !v.tags.includes(f.tag)) return false
      return true
    })
    const s = {
      'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating, guests: (a, b) => b.guests - a.guests,
    }[f.sort]
    return s ? [...r].sort(s) : r
  }, [villas, q, f])

  const reset = () => { setF({ ...init, destination: '', checkIn: '', checkOut: '', guests: '', category: 'All', pool: false, pet: false, tag: '' }); setDrawer(false) }
  const nights = nightsBetween(f.checkIn, f.checkOut)
  const chips = [f.destination, f.pool && 'Private pool', f.pet && 'Pet-friendly', f.tag && `Tag: ${f.tag}`, f.category !== 'All' && f.category].filter(Boolean)

  return (
    <div className="pt-[72px]">
      <section className="relative overflow-hidden bg-forest py-14 sm:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="container-x relative">
          <p className="eyebrow mb-3">Explore villas</p>
          <h1 className="heading-xl !text-white">Find your perfect villa</h1>
          <p className="mt-3 max-w-xl text-white/75">{villas.length} handpicked villas across India. Filter by destination, amenities and budget.</p>
          <div className="relative mt-8 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal-400" />
            <input value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder="Search by villa, destination or category" aria-label="Search villas" className="input !rounded-full !py-4 !pl-12 shadow-lift" />
          </div>
        </div>
      </section>

      <div className="container-x py-10">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <aside className="card sticky top-24 hidden h-fit p-6 lg:block"><h2 className="mb-5 text-xl">Filters</h2><Filters f={f} set={set} reset={reset} all={villas.length} /></aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-charcoal-500"><strong className="text-forest">{results.length}</strong> villas found{nights > 0 && ` · ${nights} night${nights > 1 ? 's' : ''}`}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawer(true)} className="btn-outline !px-4 lg:hidden"><SlidersHorizontal className="h-4 w-4" /> Filters</button>
                <select aria-label="Sort villas" value={f.sort} onChange={(e) => set({ sort: e.target.value })} className="input !w-auto">
                  {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <div className="hidden rounded-full border border-beige-200 bg-white p-1 sm:flex" role="group" aria-label="View mode">
                  {[['grid', Grid3X3], ['list', List]].map(([k, Icon]) => (
                    <button key={k} onClick={() => setView(k)} aria-label={`${k} view`} aria-pressed={view === k} className={`grid h-9 w-9 place-items-center rounded-full ${view === k ? 'bg-forest text-white' : 'text-forest'}`}><Icon className="h-4 w-4" /></button>
                  ))}
                </div>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {chips.map((c) => <span key={c} className="badge bg-beige text-forest">{c}</span>)}
                <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-semibold text-emerald hover:underline"><X className="h-3 w-3" /> Clear all</button>
              </div>
            )}

            {loading ? <LoadingSkeleton count={6} /> : results.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="font-serif text-2xl font-bold text-forest">No villas match your filters</p>
                <p className="mt-2 text-charcoal-500">Try widening your budget or clearing some filters.</p>
                <button onClick={reset} className="btn-primary mt-6">Reset filters</button>
              </div>
            ) : (
              <div className={view === 'grid' ? 'grid gap-6 sm:grid-cols-2 xl:grid-cols-3' : 'grid gap-6'}>
                {results.map((v) => <VillaCard key={v.id} villa={v} view={view} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal open={drawer} onClose={() => setDrawer(false)} title="Filters" footer={<button className="btn-primary w-full" onClick={() => setDrawer(false)}>Show {results.length} villas</button>}>
        <Filters f={f} set={set} reset={reset} all={villas.length} />
      </Modal>
    </div>
  )
}
