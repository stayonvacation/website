import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useBookings } from '../context/BookingContext'
import { adminBookings } from '../data/dashboard'
import { useToast } from '../context/ToastContext'

const pad = (n) => String(n).padStart(2, '0')
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`

// Click a free date to block/unblock it. Booked dates come from demo bookings.
export default function AvailabilityCalendar({ villas }) {
  const toast = useToast()
  const { bookings } = useBookings()
  const [villaId, setVillaId] = useState(villas[0]?.id)
  const now = new Date()
  const [cur, setCur] = useState({ y: now.getFullYear(), m: now.getMonth() })
  const [blocked, setBlocked] = useLocalStorage('sov_blocked', {})

  const booked = useMemo(() => {
    const set = new Set()
    const all = [...bookings, ...adminBookings].filter((b) => b.villaId === villaId && b.status !== 'Cancelled')
    all.forEach((b) => {
      for (let d = new Date(b.checkIn); d < new Date(b.checkOut); d.setDate(d.getDate() + 1)) set.add(d.toISOString().slice(0, 10))
    })
    return set
  }, [bookings, villaId])

  const first = new Date(cur.y, cur.m, 1).getDay()
  const days = new Date(cur.y, cur.m + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const mine = blocked[villaId] || []

  const toggle = (d) => {
    const k = iso(cur.y, cur.m, d)
    if (booked.has(k)) { toast.info('This date is already booked'); return }
    const next = mine.includes(k) ? mine.filter((x) => x !== k) : [...mine, k]
    setBlocked({ ...blocked, [villaId]: next })
  }
  const shift = (n) => setCur(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() } })
  const label = new Date(cur.y, cur.m, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })

  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <select aria-label="Select villa" className="input !w-auto max-w-full" value={villaId} onChange={(e) => setVillaId(Number(e.target.value))}>
          {villas.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
        </select>
        <div className="flex items-center gap-2">
          <button onClick={() => shift(-1)} aria-label="Previous month" className="grid h-10 w-10 place-items-center rounded-full border border-beige-200 hover:bg-beige"><ChevronLeft className="h-4 w-4" /></button>
          <span className="min-w-[9rem] text-center font-semibold text-forest">{label}</span>
          <button onClick={() => shift(1)} aria-label="Next month" className="grid h-10 w-10 place-items-center rounded-full border border-beige-200 hover:bg-beige"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-charcoal-400 sm:gap-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="py-1">{d}</span>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-2">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const k = iso(cur.y, cur.m, d)
          const isBooked = booked.has(k), isBlocked = mine.includes(k)
          return (
            <button key={i} onClick={() => toggle(d)} aria-label={`${k} ${isBooked ? 'booked' : isBlocked ? 'blocked' : 'available'}`}
              className={`grid aspect-square min-h-[40px] place-items-center rounded-xl text-sm font-medium transition ${isBooked ? 'bg-forest text-white' : isBlocked ? 'bg-red-100 text-red-600 line-through' : 'bg-beige/60 text-charcoal hover:bg-gold/40'}`}>
              {d}
            </button>
          )
        })}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-xs text-charcoal-500">
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-beige" /> Available</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-forest" /> Booked</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-red-100" /> Blocked by you</span>
        <span className="text-charcoal-400">Click a free date to block or unblock it.</span>
      </div>
    </div>
  )
}
