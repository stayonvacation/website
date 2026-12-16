import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarX2 } from 'lucide-react'
import Img from './Img'
import Modal from './Modal'
import { StatusBadge } from './DataTable'
import { useBookings } from '../context/BookingContext'
import { useProperties } from '../context/PropertyContext'
import { useToast } from '../context/ToastContext'
import { formatDate, formatINR, nightsBetween } from '../utils/format'

const tabs = [['all', 'All'], ['upcoming', 'Upcoming'], ['completed', 'Completed'], ['cancelled', 'Cancelled']]
const tabFilter = { all: () => true, upcoming: (b) => b.status === 'Confirmed' || b.status === 'Pending', completed: (b) => b.status === 'Completed', cancelled: (b) => b.status === 'Cancelled' }

// Shared by My Bookings page and the customer dashboard. Uses demo booking state.
export default function BookingList({ initialTab = 'all', hideTabs = false, userName }) {
  const { bookings, cancelBooking } = useBookings()
  const { villas } = useProperties()
  const toast = useToast()
  const [tab, setTab] = useState(initialTab)
  const [target, setTarget] = useState(null)

  const mine = bookings.filter((b) => !userName || b.guest === userName)
  const list = mine.filter(tabFilter[tab])

  return (
    <div>
      {!hideTabs && (
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto" role="tablist">
          {tabs.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`min-h-[44px] shrink-0 rounded-full px-5 text-sm font-semibold transition ${tab === k ? 'bg-forest text-white' : 'bg-white text-forest ring-1 ring-beige-200 hover:ring-emerald'}`}>
              {l} <span className="ml-1 text-xs opacity-70">{mine.filter(tabFilter[k]).length}</span>
            </button>
          ))}
        </div>
      )}

      {list.length === 0 ? (
        <div className="card p-12 text-center"><CalendarX2 className="mx-auto h-10 w-10 text-gold" /><p className="mt-3 font-serif text-xl font-bold text-forest">No bookings here</p><Link to="/villas" className="btn-primary mt-5">Find a villa</Link></div>
      ) : (
        <div className="space-y-4">
          {list.map((b) => {
            const v = villas.find((x) => x.id === b.villaId)
            if (!v) return null
            const canCancel = b.status === 'Confirmed' || b.status === 'Pending'
            return (
              <div key={b.id} className="card flex flex-col gap-4 overflow-hidden p-4 sm:flex-row sm:items-center">
                <Img id={v.images[0]} alt={v.name} w={400} className="aspect-[16/10] w-full rounded-2xl object-cover sm:aspect-square sm:h-28 sm:w-28" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><Link to={`/villas/${v.slug}`} className="font-serif text-lg font-bold text-forest hover:text-emerald">{v.name}</Link><StatusBadge status={b.status} /></div>
                  <p className="text-sm text-charcoal-500">{v.destination} · {formatDate(b.checkIn)} → {formatDate(b.checkOut)} · {nightsBetween(b.checkIn, b.checkOut)} nights · {b.guests} guests</p>
                  <p className="mt-1 text-xs text-charcoal-400">Ref {b.id} · {b.payment}</p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <p className="font-serif text-xl font-bold text-forest">{formatINR(b.total)}</p>
                  {canCancel && <button onClick={() => setTarget(b)} className="btn-outline !px-4 !py-2 text-red-600 hover:!bg-red-600 hover:!text-white">Cancel</button>}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={!!target} onClose={() => setTarget(null)} title="Cancel this booking?" size="sm"
        footer={<><button className="btn-ghost" onClick={() => setTarget(null)}>Keep booking</button><button className="btn-primary !bg-red-600 hover:!bg-red-700" onClick={() => { cancelBooking(target.id); toast.info(`Booking ${target.id} cancelled (demo)`); setTarget(null) }}>Yes, cancel</button></>}>
        <p className="text-sm text-charcoal-500">Booking <strong>{target?.id}</strong> will be marked as cancelled and refunded in this demo.</p>
      </Modal>
    </div>
  )
}
