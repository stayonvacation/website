import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, Minus, Plus, Search, Users } from 'lucide-react'
import { destinationNames } from '../data/villas'
import { addDays, todayISO } from '../utils/format'

// Hero search: destination + dates + guests. Navigates to /villas with query params.
export default function SearchBar({ initial = {}, compact = false }) {
  const navigate = useNavigate()
  const [dest, setDest] = useState(initial.destination || '')
  const [checkIn, setCheckIn] = useState(initial.checkIn || '')
  const [checkOut, setCheckOut] = useState(initial.checkOut || '')
  const [guests, setGuests] = useState(Number(initial.guests) || 2)
  const [openG, setOpenG] = useState(false)
  const gRef = useRef(null)

  useEffect(() => {
    const close = (e) => gRef.current && !gRef.current.contains(e.target) && setOpenG(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const p = new URLSearchParams()
    if (dest) p.set('destination', dest)
    if (checkIn) p.set('checkIn', checkIn)
    if (checkOut) p.set('checkOut', checkOut)
    if (guests) p.set('guests', guests)
    navigate(`/villas?${p.toString()}`)
  }

  const field = 'flex-1 min-w-0 rounded-2xl px-4 py-3 transition hover:bg-beige/60 focus-within:bg-beige/60'

  return (
    <form onSubmit={submit} className={`glass-light flex w-full flex-col gap-1 rounded-3xl p-2 shadow-lift lg:flex-row lg:items-center lg:rounded-full ${compact ? '' : 'lg:p-2.5'}`}>
      <label className={field}>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"><MapPin className="h-3.5 w-3.5 text-emerald" /> Destination</span>
        <input list="dest-list" value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Where to?" className="mt-0.5 w-full bg-transparent text-sm font-medium text-charcoal placeholder:text-charcoal-400 focus:outline-none" />
        <datalist id="dest-list">{destinationNames.map((d) => <option key={d} value={d} />)}</datalist>
      </label>

      <label className={field}>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"><CalendarDays className="h-3.5 w-3.5 text-emerald" /> Check-in</span>
        <input type="date" min={todayISO()} value={checkIn} onChange={(e) => { setCheckIn(e.target.value); if (checkOut && checkOut <= e.target.value) setCheckOut('') }} className="mt-0.5 w-full bg-transparent text-sm font-medium text-charcoal focus:outline-none" />
      </label>

      <label className={field}>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"><CalendarDays className="h-3.5 w-3.5 text-emerald" /> Check-out</span>
        <input type="date" min={checkIn ? addDays(checkIn, 1) : todayISO()} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="mt-0.5 w-full bg-transparent text-sm font-medium text-charcoal focus:outline-none" />
      </label>

      <div ref={gRef} className="relative flex-1 min-w-0">
        <button type="button" onClick={() => setOpenG((o) => !o)} className="w-full rounded-2xl px-4 py-3 text-left transition hover:bg-beige/60" aria-haspopup="true" aria-expanded={openG}>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500"><Users className="h-3.5 w-3.5 text-emerald" /> Guests</span>
          <span className="mt-0.5 block text-sm font-medium text-charcoal">{guests} guest{guests > 1 ? 's' : ''}</span>
        </button>
        {openG && (
          <div className="absolute left-0 right-0 top-full z-30 mt-2 flex items-center justify-between rounded-2xl border border-beige-200 bg-white p-4 shadow-lift lg:left-auto lg:w-60">
            <span className="text-sm font-medium">Guests</span>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40"><Minus className="h-4 w-4" /></button>
              <span className="w-5 text-center font-semibold">{guests}</span>
              <button type="button" aria-label="More guests" disabled={guests >= 20} onClick={() => setGuests(guests + 1)} className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40"><Plus className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      </div>

      <button type="submit" className="btn-gold lg:!rounded-full lg:!px-8">
        <Search className="h-4 w-4" /> Search
      </button>
    </form>
  )
}
