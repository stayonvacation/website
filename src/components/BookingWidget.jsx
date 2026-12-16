import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Info, Minus, Plus, ShieldAlert, Star, Tag } from 'lucide-react'
import Modal from './Modal'
import { useAuth } from '../context/AuthContext'
import { useBookings } from '../context/BookingContext'
import { useToast } from '../context/ToastContext'
import { COUPONS, addDays, calcPrice, formatDate, formatINR, nightsBetween, todayISO } from '../utils/format'

function BookingForm({ villa, onBooked }) {
  const [params] = useSearchParams()
  const { user } = useAuth()
  const { addBooking } = useBookings()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [checkIn, setCheckIn] = useState(params.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(params.get('checkOut') || '')
  const [guests, setGuests] = useState(Math.min(Number(params.get('guests')) || 2, villa.guests))
  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [errors, setErrors] = useState({})
  const [confirm, setConfirm] = useState(false)
  const [done, setDone] = useState(null)

  const nights = nightsBetween(checkIn, checkOut)
  const price = useMemo(() => calcPrice(villa.price, nights, appliedCoupon), [villa.price, nights, appliedCoupon])

  const validate = () => {
    const e = {}
    if (!checkIn) e.checkIn = 'Select a check-in date'
    else if (checkIn < todayISO()) e.checkIn = 'Check-in cannot be in the past'
    if (!checkOut) e.checkOut = 'Select a check-out date'
    else if (checkIn && checkOut <= checkIn) e.checkOut = 'Check-out must be after check-in'
    if (guests < 1 || guests > villa.guests) e.guests = `Guests must be between 1 and ${villa.guests}`
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase()
    if (!code) return
    if (COUPONS[code]) { setAppliedCoupon(code); toast.success(`Coupon ${code} applied (${COUPONS[code]}% off)`) }
    else { setAppliedCoupon(''); toast.error('Invalid coupon. Try WELCOME10') }
  }

  const onBook = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (!user) {
      toast.info('Please log in to continue with this demo booking')
      navigate('/login', { state: { from: location.pathname + location.search } })
      return
    }
    setConfirm(true)
  }

  const confirmBooking = () => {
    const b = addBooking({
      villaId: villa.id, guest: user.name, checkIn, checkOut, guests, total: price.total,
    })
    setConfirm(false)
    setDone(b)
    toast.success(`Demo booking ${b.id} created`)
    onBooked?.()
  }

  return (
    <>
      <form onSubmit={onBook} noValidate className="space-y-4">
        <div className="flex items-end justify-between">
          <p><span className="font-serif text-3xl font-bold text-forest">{formatINR(villa.price)}</span> <span className="text-sm text-charcoal-400">/ night</span></p>
          <span className="flex items-center gap-1 text-sm font-semibold"><Star className="h-4 w-4 fill-gold text-gold" /> {villa.rating} <span className="font-normal text-charcoal-400">({villa.reviews})</span></span>
        </div>




        <div className="grid grid-cols-2 gap-3">
          {/* Check-in */}
          <div>
            <label className="label" htmlFor={`ci-${villa.id}`}>
              Check-in
            </label>

            <input
              id={`ci-${villa.id}`}
              type="date"
              className="input"
              min={todayISO()}
              value={checkIn}
              onChange={(e) => {
                const value = e.target.value;
                setCheckIn(value);

                // Clear check-in error immediately
                setErrors((prev) => ({
                  ...prev,
                  checkIn: '',
                }));

                // Reset checkout if invalid
                if (checkOut && checkOut <= value) {
                  setCheckOut('');
                  setErrors((prev) => ({
                    ...prev,
                    checkIn: '',
                    checkOut: '',
                  }));
                }
              }}
              aria-invalid={!!errors.checkIn}
            />

            {errors.checkIn && (
              <p className="mt-1 text-xs text-red-600">
                {errors.checkIn}
              </p>
            )}
          </div>

          {/* Check-out */}
          <div>
            <label className="label" htmlFor={`co-${villa.id}`}>
              Check-out
            </label>

            <input
              id={`co-${villa.id}`}
              type="date"
              className="input"
              min={checkIn ? addDays(checkIn, 1) : todayISO()}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);

                // Clear checkout error immediately
                setErrors((prev) => ({
                  ...prev,
                  checkOut: '',
                }));
              }}
              aria-invalid={!!errors.checkOut}
            />

            {errors.checkOut && (
              <p className="mt-1 text-xs text-red-600">
                {errors.checkOut}
              </p>
            )}
          </div>
        </div>

        <div>
          <span className="label">Guests (max {villa.guests})</span>
          <div className="flex items-center justify-between rounded-xl border border-beige-200 bg-white px-4 py-2">
            <span className="text-sm">{guests} guest{guests > 1 ? 's' : ''}</span>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40"><Minus className="h-4 w-4" /></button>
              <button type="button" aria-label="More guests" disabled={guests >= villa.guests} onClick={() => setGuests(guests + 1)} className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40"><Plus className="h-4 w-4" /></button>
            </div>
          </div>
          {errors.guests && <p className="mt-1 text-xs text-red-600">{errors.guests}</p>}
        </div>

        <div>
          <label className="label" htmlFor={`cp-${villa.id}`}>Coupon</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
              <input id={`cp-${villa.id}`} className="input !pl-9 uppercase" placeholder="WELCOME10" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
            </div>
            <button type="button" onClick={applyCoupon} className="btn-outline !px-4">Apply</button>
          </div>
        </div>

        {nights > 0 && (
          <div className="space-y-2 rounded-2xl bg-beige/60 p-4 text-sm">
            <Row label={`${formatINR(villa.price)} × ${nights} night${nights > 1 ? 's' : ''}`} value={formatINR(price.base)} />
            {price.discount > 0 && <Row label={`Discount (${appliedCoupon} – ${price.pct}%)`} value={`− ${formatINR(price.discount)}`} className="text-emerald" />}
            <Row label="Cleaning fee" value={formatINR(price.cleaning)} />
            <Row label="Taxes (GST 18%)" value={formatINR(price.taxes)} />
            <div className="border-t border-beige-200 pt-2">
              <Row label="Total" value={formatINR(price.total)} strong />
            </div>
          </div>
        )}

        <button type="submit" className="btn-primary w-full">Book Now</button>
        <p className="flex items-start gap-1.5 text-xs text-charcoal-400"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Demo only. No real payment is taken and no real reservation is made.</p>
      </form>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Confirm demo booking"
        footer={<><button className="btn-ghost" onClick={() => setConfirm(false)}>Back</button><button className="btn-gold" onClick={confirmBooking}>Confirm (Demo Payment)</button></>}
      >
        <div className="mb-4 flex items-start gap-2 rounded-xl bg-gold/15 p-3 text-sm text-forest"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" /> This is a simulated booking. No money will be charged.</div>
        <dl className="space-y-2 text-sm">
          <Row label="Villa" value={villa.name} />
          <Row label="Dates" value={`${formatDate(checkIn)} → ${formatDate(checkOut)}`} />
          <Row label="Nights" value={nights} />
          <Row label="Guests" value={guests} />
          <Row label="Total" value={formatINR(price.total)} strong />
        </dl>
      </Modal>

      <Modal
        open={!!done}
        onClose={() => setDone(null)}
        title="Booking confirmed (Demo)"
        footer={<><button className="btn-ghost" onClick={() => setDone(null)}>Close</button><Link to="/my-bookings" className="btn-primary">View My Bookings</Link></>}
      >
        <div className="py-4 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald" />
          <p className="mt-3 font-serif text-2xl font-bold">Thank you, {user?.name?.split(' ')[0]}!</p>
          <p className="mt-1 text-sm text-charcoal-500">Demo reference <strong>{done?.id}</strong> for {villa.name}.</p>
          <p className="mt-3 text-xs text-charcoal-400">No real reservation or payment has been made.</p>
        </div>
      </Modal>
    </>
  )
}

function Row({ label, value, strong, className = '' }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? 'text-base font-bold text-forest' : ''} ${className}`}>
      <span className={strong ? '' : 'text-charcoal-500'}>{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  )
}

export default function BookingWidget({ villa }) {
  const [sheet, setSheet] = useState(false)
  return (
    <>
      {/* Desktop sticky widget */}
      <aside className="card sticky top-28 hidden p-6 lg:block">
        <BookingForm villa={villa} />
      </aside>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-beige-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div>
          <p className="font-serif text-xl font-bold text-forest">{formatINR(villa.price)}<span className="text-xs font-normal text-charcoal-400"> / night</span></p>
          <p className="flex items-center gap-1 text-xs"><Star className="h-3 w-3 fill-gold text-gold" /> {villa.rating} · {villa.reviews} reviews</p>
        </div>
        <button className="btn-primary" onClick={() => setSheet(true)}>Check availability</button>
      </div>
      <Modal open={sheet} onClose={() => setSheet(false)} title={`Book ${villa.name}`}>
        <BookingForm villa={villa} onBooked={() => setSheet(false)} />
      </Modal>
    </>
  )
}
