import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, CalendarCheck, CreditCard, Heart, Plane, Star } from 'lucide-react'
import DashboardCard from '../../components/DashboardCard'
import DataTable, { StatusBadge } from '../../components/DataTable'
import PageHeader, { Panel } from '../../components/PageHeader'
import BookingList from '../../components/BookingList'
import VillaCard from '../../components/VillaCard'
import StarRating from '../../components/StarRating'
import { useAuth } from '../../context/AuthContext'
import { useBookings } from '../../context/BookingContext'
import { useProperties } from '../../context/PropertyContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'
import useLocalStorage from '../../hooks/useLocalStorage'
import { notifications as seedNotes } from '../../data/dashboard'
import { formatDate, formatINR } from '../../utils/format'

export function CustomerOverview() {
  const { user } = useAuth()
  const { bookings } = useBookings()
  const { ids } = useWishlist()
  const mine = bookings.filter((b) => b.guest === user.name)
  const upcoming = mine.filter((b) => b.status === 'Confirmed' || b.status === 'Pending')
  const spent = mine.filter((b) => b.status !== 'Cancelled').reduce((s, b) => s + b.total, 0)
  return (
    <>
      <PageHeader title={`Welcome, ${user.name.split(' ')[0]}`} subtitle="Here's a snapshot of your trips. All data is demo data." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={Plane} label="Upcoming trips" value={upcoming.length} tone="forest" />
        <DashboardCard icon={CalendarCheck} label="Total bookings" value={mine.length} tone="emerald" />
        <DashboardCard icon={Heart} label="Wishlist" value={ids.length} tone="gold" />
        <DashboardCard icon={CreditCard} label="Total spent (demo)" value={formatINR(spent)} tone="beige" />
      </div>
      <div className="mt-6"><Panel title="Upcoming trips" action={<Link to="/dashboard/upcoming" className="text-sm font-semibold text-emerald">View all</Link>}><BookingList userName={user.name} initialTab="upcoming" hideTabs /></Panel></div>
    </>
  )
}

export function CustomerProfile() {
  const { user, updateProfile } = useAuth()
  const toast = useToast()
  const [f, setF] = useState({ name: user.name, email: user.email, phone: user.phone || '', city: user.city || '' })
  const [err, setErr] = useState({})
  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email'
    setErr(er)
    if (Object.keys(er).length) return
    updateProfile(f); toast.success('Profile updated (demo)')
  }
  return (
    <>
      <PageHeader title="My Profile" />
      <Panel>
        <form onSubmit={save} noValidate className="grid max-w-2xl gap-5 sm:grid-cols-2">
          {[['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone'], ['city', 'City']].map(([k, l]) => (
            <div key={k}><label className="label" htmlFor={`p-${k}`}>{l}</label><input id={`p-${k}`} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />{err[k] && <p className="mt-1 text-xs text-red-600">{err[k]}</p>}</div>
          ))}
          <div className="sm:col-span-2"><button className="btn-primary">Save changes</button></div>
        </form>
      </Panel>
    </>
  )
}

export const CustomerBookings = ({ tab = 'all', title }) => {
  const { user } = useAuth()
  return (<><PageHeader title={title} /><BookingList key={tab} userName={user.name} initialTab={tab} hideTabs={tab !== 'all'} /></>)
}

export function CustomerWishlist() {
  const { villas } = useProperties()
  const { ids } = useWishlist()
  const saved = villas.filter((v) => ids.includes(v.id))
  return (
    <>
      <PageHeader title="Wishlist" subtitle={`${saved.length} saved villas`} />
      {saved.length ? <div className="grid gap-6 sm:grid-cols-2 2xl:grid-cols-3">{saved.map((v) => <VillaCard key={v.id} villa={v} />)}</div>
        : <Panel><p className="text-charcoal-500">No saved villas yet. <Link to="/villas" className="font-semibold text-emerald">Explore villas</Link></p></Panel>}
    </>
  )
}

export function CustomerPayments() {
  const { user } = useAuth()
  const { bookings } = useBookings()
  const rows = bookings.filter((b) => b.guest === user.name).map((b, i) => ({ id: `PAY-${9000 + i}`, booking: b.id, date: b.checkIn, amount: b.total, method: 'Card (Demo)', status: b.status === 'Cancelled' ? 'Refunded' : b.payment.startsWith('Paid') ? 'Success' : 'Pending' }))
  const cols = [
    { key: 'id', label: 'Payment ID' }, { key: 'booking', label: 'Booking' }, { key: 'date', label: 'Date', render: (r) => formatDate(r.date) },
    { key: 'amount', label: 'Amount', render: (r) => formatINR(r.amount) }, { key: 'method', label: 'Method' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ]
  return (<><PageHeader title="Payment History" subtitle="Demo transactions only. No real payments have been processed." /><DataTable columns={cols} rows={rows} /></>)
}

export function CustomerReviews() {
  const { user } = useAuth()
  const toast = useToast()
  const { villas } = useProperties()
  const [reviews, setReviews] = useLocalStorage('sov_my_reviews', [{ id: 1, villaId: 7, rating: 5, text: 'Misty mornings and the best coffee. Loved it.', date: '2026-10-16' }])
  const [f, setF] = useState({ villaId: villas[0]?.id, rating: 5, text: '' })
  const [err, setErr] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (f.text.trim().length < 10) { setErr('Please write at least 10 characters'); return }
    setErr('')
    setReviews([{ id: Date.now(), ...f, villaId: Number(f.villaId), date: new Date().toISOString().slice(0, 10) }, ...reviews])
    setF({ ...f, text: '' }); toast.success('Review posted (demo)')
  }
  return (
    <>
      <PageHeader title="My Reviews" subtitle={`Reviews by ${user.name}`} />
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-4">
          {reviews.map((r) => { const v = villas.find((x) => x.id === r.villaId); return (
            <Panel key={r.id}><div className="flex items-center justify-between"><p className="font-semibold text-forest">{v?.name || 'Villa'}</p><StarRating value={r.rating} /></div><p className="mt-2 text-sm text-charcoal-500">{r.text}</p><p className="mt-2 text-xs text-charcoal-400">{formatDate(r.date)}</p></Panel>
          ) })}
        </div>
        <Panel title="Write a review">
          <form onSubmit={submit} noValidate className="space-y-4">
            <div><label className="label" htmlFor="rv-v">Villa</label><select id="rv-v" className="input" value={f.villaId} onChange={(e) => setF({ ...f, villaId: e.target.value })}>{villas.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></div>
            <div><span className="label">Rating</span><div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={`${n} stars`} onClick={() => setF({ ...f, rating: n })} className="grid h-10 w-10 place-items-center"><Star className={`h-6 w-6 ${n <= f.rating ? 'fill-gold text-gold' : 'text-beige-200'}`} /></button>)}</div></div>
            <div><label className="label" htmlFor="rv-t">Your review</label><textarea id="rv-t" rows={4} className="input" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} />{err && <p className="mt-1 text-xs text-red-600">{err}</p>}</div>
            <button className="btn-primary w-full">Post review</button>
          </form>
        </Panel>
      </div>
    </>
  )
}

export function CustomerNotifications() {
  const [notes, setNotes] = useLocalStorage('sov_notes', seedNotes)
  return (
    <>
      <PageHeader title="Notifications" action={<button onClick={() => setNotes(notes.map((n) => ({ ...n, read: true })))} className="btn-outline">Mark all read</button>} />
      <div className="space-y-3">
        {notes.map((n) => (
          <button key={n.id} onClick={() => setNotes(notes.map((x) => (x.id === n.id ? { ...x, read: true } : x)))} className={`card flex w-full items-start gap-4 p-4 text-left transition hover:shadow-lift ${n.read ? 'opacity-70' : ''}`}>
            <span className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full ${n.read ? 'bg-beige text-charcoal-400' : 'bg-gold text-forest'}`}><Bell className="h-5 w-5" /></span>
            <div className="flex-1"><p className="font-semibold text-forest">{n.title}</p><p className="text-sm text-charcoal-500">{n.text}</p></div>
            <span className="text-xs text-charcoal-400">{n.time}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export function AccountSettings() {
  const toast = useToast()
  const [s, setS] = useLocalStorage('sov_settings', { email: true, sms: false, offers: true, currency: 'INR' })
  const [pw, setPw] = useState({ cur: '', next: '' })
  const toggle = (k) => setS({ ...s, [k]: !s[k] })
  const changePw = (e) => { e.preventDefault(); if (pw.next.length < 6) { toast.error('New password must be at least 6 characters'); return } setPw({ cur: '', next: '' }); toast.success('Password updated (demo)') }
  return (
    <>
      <PageHeader title="Account Settings" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Notifications">
          {[['email', 'Email notifications'], ['sms', 'SMS alerts'], ['offers', 'Offers & promotions']].map(([k, l]) => (
            <label key={k} className="flex min-h-[48px] cursor-pointer items-center justify-between border-b border-beige-200 last:border-0"><span className="text-sm font-medium">{l}</span>
              <button type="button" role="switch" aria-checked={s[k]} onClick={() => toggle(k)} className={`relative h-7 w-12 rounded-full transition ${s[k] ? 'bg-emerald' : 'bg-beige-200'}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${s[k] ? 'left-6' : 'left-1'}`} /></button>
            </label>
          ))}
        </Panel>
        <Panel title="Change password">
          <form onSubmit={changePw} className="space-y-4">
            <div><label className="label" htmlFor="pw-c">Current password</label><input id="pw-c" type="password" className="input" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} /></div>
            <div><label className="label" htmlFor="pw-n">New password</label><input id="pw-n" type="password" className="input" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></div>
            <button className="btn-primary">Update password</button>
          </form>
        </Panel>
      </div>
    </>
  )
}
