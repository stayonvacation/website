import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CalendarCheck, Home, IndianRupee, Percent, Star, Wallet } from 'lucide-react'
import DashboardCard from '../../components/DashboardCard'
import DataTable, { StatusBadge } from '../../components/DataTable'
import PageHeader, { Panel } from '../../components/PageHeader'
import PropertyManager from '../../components/PropertyManager'
import PropertyForm from '../../components/PropertyForm'
import AvailabilityCalendar from '../../components/AvailabilityCalendar'
import { BarChart } from '../../components/Charts'
import StarRating from '../../components/StarRating'
import { useAuth } from '../../context/AuthContext'
import { useProperties } from '../../context/PropertyContext'
import { useToast } from '../../context/ToastContext'
import useLocalStorage from '../../hooks/useLocalStorage'
import { adminBookings, monthlyRevenue } from '../../data/dashboard'
import { reviewsFor } from '../../data/content'
import { formatDate, formatINR, nightsBetween } from '../../utils/format'

const SEED_OWNED = [1, 11, 15]
const COMMISSION = 15

function useOwned() {
  const { user } = useAuth()
  const { villas } = useProperties()
  const owned = useMemo(() => villas.filter((v) => v.owner === user.id || SEED_OWNED.includes(v.id)), [villas, user.id])
  const ids = owned.map((v) => v.id)
  const bookings = adminBookings.filter((b) => ids.includes(b.villaId))
  const gross = bookings.filter((b) => b.status !== 'Cancelled').reduce((s, b) => s + b.total, 0)
  return { owned, ids, bookings, gross, commission: Math.round((gross * COMMISSION) / 100), net: gross - Math.round((gross * COMMISSION) / 100) }
}

export function OwnerOverview() {
  const { owned, bookings, gross, net } = useOwned()
  return (
    <>
      <PageHeader title="Owner Dashboard" subtitle="Performance of your properties (demo data)." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={Home} label="Properties" value={owned.length} tone="forest" />
        <DashboardCard icon={CalendarCheck} label="Bookings" value={bookings.length} tone="emerald" />
        <DashboardCard icon={IndianRupee} label="Gross earnings" value={formatINR(gross)} tone="gold" />
        <DashboardCard icon={Wallet} label="Net payout" value={formatINR(net)} tone="beige" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Panel title="Earnings trend (₹ thousands)"><BarChart data={monthlyRevenue.map((m) => ({ ...m, v: Math.round(m.v / 6) }))} /></Panel>
        <Panel title="Your properties" action={<Link to="/owner/properties" className="text-sm font-semibold text-emerald">Manage</Link>}>
          <ul className="space-y-3">{owned.slice(0, 5).map((v) => <li key={v.id} className="flex items-center justify-between text-sm"><span className="font-medium text-forest">{v.name}</span><span className="flex items-center gap-1 text-charcoal-500"><Star className="h-3.5 w-3.5 fill-gold text-gold" /> {v.rating}</span></li>)}</ul>
        </Panel>
      </div>
    </>
  )
}

export function OwnerProperties() {
  const { owned } = useOwned()
  const { user } = useAuth()
  return <PropertyManager villas={owned} ownerId={user.id} />
}

export function OwnerAddProperty() {
  const { add } = useProperties()
  const { user } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  return (
    <>
      <PageHeader title="Add Property" subtitle="Submit a new villa (saved locally in this demo)." />
      <Panel><PropertyForm submitLabel="Add property" onCancel={() => navigate('/owner/properties')} onSubmit={(v) => { add({ ...v, owner: user.id }); toast.success('Property added (demo)'); navigate('/owner/properties') }} /></Panel>
    </>
  )
}

export function OwnerEditProperty() {
  const { id } = useParams()
  const { villas, update } = useProperties()
  const toast = useToast()
  const navigate = useNavigate()
  const villa = villas.find((v) => String(v.id) === id)
  if (!villa) return <Panel><p>Property not found. <Link className="font-semibold text-emerald" to="/owner/properties">Back to properties</Link></p></Panel>
  return (
    <>
      <PageHeader title={`Edit ${villa.name}`} />
      <Panel><PropertyForm initial={villa} submitLabel="Save changes" onCancel={() => navigate('/owner/properties')} onSubmit={(v) => { update(villa.id, v); toast.success('Property updated (demo)'); navigate('/owner/properties') }} /></Panel>
    </>
  )
}

export function OwnerCalendar() {
  const { owned } = useOwned()
  return (<><PageHeader title="Availability Calendar" subtitle="Block dates for personal use or maintenance." /><AvailabilityCalendar villas={owned.length ? owned : []} /></>)
}

export function OwnerBookings() {
  const { bookings } = useOwned()
  const { villas } = useProperties()
  const rows = bookings.map((b) => ({ ...b, villaName: villas.find((v) => v.id === b.villaId)?.name }))
  const cols = [{ key: 'id', label: 'Booking' }, { key: 'villaName', label: 'Villa' }, { key: 'guest', label: 'Guest' }, { key: 'checkIn', label: 'Check-in', render: (r) => formatDate(r.checkIn) }, { key: 'checkOut', label: 'Check-out', render: (r) => formatDate(r.checkOut) }, { key: 'total', label: 'Amount', render: (r) => formatINR(r.total) }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]
  return (<><PageHeader title="Bookings" /><DataTable columns={cols} rows={rows} /></>)
}

export function OwnerGuests() {
  const { bookings } = useOwned()
  const rows = bookings.map((b, i) => ({ id: i + 1, guest: b.guest, phone: `+91 9${(80000000 + b.id.length * 1234567 + i * 99991).toString().slice(0, 9)}`, guests: b.guests, nights: nightsBetween(b.checkIn, b.checkOut), checkIn: b.checkIn, notes: i % 2 ? 'Early check-in requested' : 'Vegetarian meals' }))
  const cols = [{ key: 'guest', label: 'Guest' }, { key: 'phone', label: 'Phone' }, { key: 'guests', label: 'Party size' }, { key: 'nights', label: 'Nights' }, { key: 'checkIn', label: 'Arrival', render: (r) => formatDate(r.checkIn) }, { key: 'notes', label: 'Notes' }]
  return (<><PageHeader title="Guest Information" subtitle="Demo guest records." /><DataTable columns={cols} rows={rows} /></>)
}

export function OwnerEarnings() {
  const { gross, commission, net } = useOwned()
  return (
    <>
      <PageHeader title="Earnings" />
      <div className="grid gap-4 sm:grid-cols-3">
        <DashboardCard icon={IndianRupee} label="Gross" value={formatINR(gross)} tone="forest" />
        <DashboardCard icon={Percent} label={`Commission (${COMMISSION}%)`} value={formatINR(commission)} tone="gold" />
        <DashboardCard icon={Wallet} label="Net earnings" value={formatINR(net)} tone="emerald" />
      </div>
      <div className="mt-6"><Panel title="Monthly earnings (₹ thousands)"><BarChart data={monthlyRevenue.map((m) => ({ ...m, v: Math.round((m.v / 6) * 0.85) }))} color="#174B3A" /></Panel></div>
    </>
  )
}

export function OwnerCommission() {
  const { bookings, commission } = useOwned()
  const rows = bookings.filter((b) => b.status !== 'Cancelled').map((b) => ({ id: b.id, booking: b.id, amount: b.total, rate: `${COMMISSION}%`, commission: Math.round((b.total * COMMISSION) / 100), payout: b.total - Math.round((b.total * COMMISSION) / 100) }))
  const cols = [{ key: 'booking', label: 'Booking' }, { key: 'amount', label: 'Booking value', render: (r) => formatINR(r.amount) }, { key: 'rate', label: 'Rate' }, { key: 'commission', label: 'Commission', render: (r) => formatINR(r.commission) }, { key: 'payout', label: 'Owner share', render: (r) => formatINR(r.payout) }]
  return (<><PageHeader title="Commission Details" subtitle={`Platform commission: ${COMMISSION}% · Total: ${formatINR(commission)}`} /><DataTable columns={cols} rows={rows} /></>)
}

export function OwnerPayouts() {
  const rows = [
    { id: 'PO-301', date: '2026-12-01', amount: 238000, method: 'Bank transfer (Demo)', status: 'Success' },
    { id: 'PO-288', date: '2026-11-01', amount: 196500, method: 'Bank transfer (Demo)', status: 'Success' },
    { id: 'PO-274', date: '2026-10-01', amount: 211000, method: 'Bank transfer (Demo)', status: 'Success' },
    { id: 'PO-309', date: '2027-01-01', amount: 0, method: 'Scheduled (Demo)', status: 'Pending' },
  ]
  const cols = [{ key: 'id', label: 'Payout' }, { key: 'date', label: 'Date', render: (r) => formatDate(r.date) }, { key: 'amount', label: 'Amount', render: (r) => (r.amount ? formatINR(r.amount) : '—') }, { key: 'method', label: 'Method' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]
  return (<><PageHeader title="Payout History" subtitle="Demo payouts. No real transfers occur." /><DataTable columns={cols} rows={rows} /></>)
}

export function OwnerReviews() {
  const { owned } = useOwned()
  return (
    <>
      <PageHeader title="Reviews" />
      <div className="grid gap-4 md:grid-cols-2">
        {owned.flatMap((v) => reviewsFor(v.name).slice(0, 2).map((r) => ({ ...r, key: `${v.id}-${r.id}`, villa: v.name }))).map((r) => (
          <Panel key={r.key}><div className="flex items-center justify-between"><p className="font-semibold text-forest">{r.villa}</p><StarRating value={r.rating} /></div><p className="mt-2 text-sm text-charcoal-500">{r.text}</p><p className="mt-2 text-xs text-charcoal-400">{r.name} · {r.date}</p></Panel>
        ))}
      </div>
    </>
  )
}

export function OwnerSettings() {
  const { user, updateProfile } = useAuth()
  const toast = useToast()
  const [bank] = useState('XXXX XXXX 4821 (demo)')
  const [f, setF] = useState({ name: user.name, email: user.email, phone: user.phone || '' })
  const [saved, setSaved] = useLocalStorage('sov_owner_bank', { account: bank })
  return (
    <>
      <PageHeader title="Profile Settings" />
      <Panel>
        <form onSubmit={(e) => { e.preventDefault(); updateProfile(f); setSaved(saved); toast.success('Profile saved (demo)') }} className="grid max-w-2xl gap-5 sm:grid-cols-2">
          {[['name', 'Name'], ['email', 'Email'], ['phone', 'Phone']].map(([k, l]) => <div key={k}><label className="label" htmlFor={`os-${k}`}>{l}</label><input id={`os-${k}`} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>)}
          <div><label className="label" htmlFor="os-bank">Payout account</label><input id="os-bank" className="input" value={saved.account} onChange={(e) => setSaved({ account: e.target.value })} /></div>
          <div className="sm:col-span-2"><button className="btn-primary">Save profile</button></div>
        </form>
      </Panel>
    </>
  )
}
