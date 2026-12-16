import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, CalendarClock, Home, IndianRupee, Percent, Users, CalendarCheck } from 'lucide-react'
import DashboardCard from '../../components/DashboardCard'
import DataTable, { StatusBadge } from '../../components/DataTable'
import PageHeader, { Panel } from '../../components/PageHeader'
import CrudTable from '../../components/CrudTable'
import PropertyManager from '../../components/PropertyManager'
import AvailabilityCalendar from '../../components/AvailabilityCalendar'
import { BarChart, Donut, LineChart } from '../../components/Charts'
import { useProperties } from '../../context/PropertyContext'
import { useToast } from '../../context/ToastContext'
import useLocalStorage from '../../hooks/useLocalStorage'
import { adminBookings, adminReviews, coupons, customers, monthlyRevenue, owners, payments } from '../../data/dashboard'
import { blogs as seedBlogs, destinations as seedDest } from '../../data/content'
import { categories } from '../../data/villas'
import { compactINR, formatDate, formatINR } from '../../utils/format'

const useVillaName = () => {
  const { villas } = useProperties()
  return (id) => villas.find((v) => v.id === id)?.name || 'Removed villa'
}

export function AdminOverview() {
  const { villas } = useProperties()
  const name = useVillaName()
  const revenue = adminBookings.filter((b) => b.status !== 'Cancelled').reduce((s, b) => s + b.total, 0)
  const upcoming = adminBookings.filter((b) => b.status !== 'Cancelled' && b.checkIn >= '2026-12-15').length
  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Overview of the Stay On Vacation demo platform." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardCard icon={Home} label="Total villas" value={villas.length} delta="+2 this month" tone="forest" />
        <DashboardCard icon={CalendarCheck} label="Total bookings" value={adminBookings.length * 24} delta="+12% vs last month" tone="emerald" />
        <DashboardCard icon={Users} label="Total customers" value={customers.length * 210} delta="+8%" tone="gold" />
        <DashboardCard icon={IndianRupee} label="Total revenue" value={compactINR(revenue * 18)} delta="+18%" tone="forest" />
        <DashboardCard icon={CalendarClock} label="Upcoming check-ins" value={upcoming} tone="emerald" />
        <DashboardCard icon={Percent} label="Occupancy rate" value="72%" delta="+5 pts" tone="gold" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Panel title="Monthly revenue (₹ thousands, demo)"><BarChart data={monthlyRevenue} format={(v) => `₹${v}K`} /></Panel>
        <Panel title="Occupancy"><div className="grid place-items-center py-4"><Donut value={72} label="occupied" size={160} /></div><p className="text-center text-xs text-charcoal-400">Demo figure</p></Panel>
      </div>
      <div className="mt-6">
        <Panel title="Recent bookings" action={<Link to="/admin/bookings" className="text-sm font-semibold text-emerald">View all</Link>}>
          <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-sm"><tbody className="divide-y divide-beige-200/70">
            {adminBookings.slice(0, 5).map((b) => (
              <tr key={b.id}><td className="py-3 font-medium text-forest">{b.id}</td><td>{b.guest}</td><td className="text-charcoal-500">{name(b.villaId)}</td><td>{formatDate(b.checkIn)}</td><td>{formatINR(b.total)}</td><td><StatusBadge status={b.status} /></td></tr>
            ))}
          </tbody></table></div>
        </Panel>
      </div>
    </>
  )
}

export const AdminVillas = () => <PropertyManager />

export function AdminDestinations() {
  return <CrudTable title="Destinations" noun="Destination" storageKey="sov_admin_dest" initial={seedDest.map((d, i) => ({ id: i + 1, name: d.name, state: d.state, tagline: d.tagline }))}
    columns={[{ key: 'name', label: 'Name' }, { key: 'state', label: 'State' }, { key: 'tagline', label: 'Tagline' }]}
    fields={[{ key: 'name', label: 'Name' }, { key: 'state', label: 'State' }, { key: 'tagline', label: 'Tagline' }]} />
}

export function AdminCategories() {
  return <CrudTable title="Categories" noun="Category" storageKey="sov_admin_cats" initial={categories.filter((c) => c !== 'All').map((c, i) => ({ id: i + 1, name: c, status: 'Active' }))}
    columns={[{ key: 'name', label: 'Category' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    fields={[{ key: 'name', label: 'Category name' }, { key: 'status', label: 'Status', type: 'select', options: ['Active', 'On Hold'] }]} />
}

export function AdminBookings() {
  const toast = useToast()
  const name = useVillaName()
  const [rows, setRows] = useLocalStorage('sov_admin_bookings', adminBookings)
  const [status, setStatus] = useState('All')
  const setS = (id, s) => { setRows(rows.map((r) => (r.id === id ? { ...r, status: s } : r))); toast.success(`${id} marked ${s}`) }
  const cols = [
    { key: 'id', label: 'Booking' }, { key: 'guest', label: 'Guest' },
    { key: 'villaName', label: 'Villa' }, { key: 'checkIn', label: 'Check-in', render: (r) => formatDate(r.checkIn) },
    { key: 'checkOut', label: 'Check-out', render: (r) => formatDate(r.checkOut) },
    { key: 'total', label: 'Total', render: (r) => formatINR(r.total) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Update', sortable: false, searchable: false, render: (r) => (
      <select aria-label={`Update ${r.id}`} value={r.status} onChange={(e) => setS(r.id, e.target.value)} className="rounded-lg border border-beige-200 bg-white px-2 py-1.5 text-xs">{['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}</select>
    ) },
  ]
  const data = rows.filter((r) => status === 'All' || r.status === status).map((r) => ({ ...r, villaName: name(r.villaId) }))
  return (
    <>
      <PageHeader title="Bookings" subtitle="Demo bookings. Status changes are saved locally." />
      <DataTable columns={cols} rows={data} searchPlaceholder="Search bookings…" toolbar={
        <select aria-label="Filter by status" className="input !w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>{['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}</select>
      } />
    </>
  )
}

export function AdminCalendar() {
  const { villas } = useProperties()
  return (<><PageHeader title="Availability Calendar" subtitle="Block or unblock dates per villa." /><AvailabilityCalendar villas={villas} /></>)
}

export function AdminPricing() {
  return <CrudTable title="Pricing Rules" noun="Rule" storageKey="sov_admin_pricing"
    initial={[{ id: 1, rule: 'Peak Season', scope: 'All villas', adjust: '+25%', dates: 'Dec 20 – Jan 5' }, { id: 2, rule: 'Monsoon Weekend', scope: 'Lonavala', adjust: '+15%', dates: 'Jun – Sep (Fri–Sun)' }, { id: 3, rule: 'Midweek Saver', scope: 'All villas', adjust: '-20%', dates: 'Sun – Thu' }, { id: 4, rule: 'Long Stay', scope: 'All villas', adjust: '-15%', dates: '4+ nights' }]}
    columns={[{ key: 'rule', label: 'Rule' }, { key: 'scope', label: 'Applies to' }, { key: 'adjust', label: 'Adjustment' }, { key: 'dates', label: 'Dates' }]}
    fields={[{ key: 'rule', label: 'Rule name' }, { key: 'scope', label: 'Applies to' }, { key: 'adjust', label: 'Adjustment (e.g. +10%)' }, { key: 'dates', label: 'Dates / condition' }]} />
}

export function AdminCustomers() {
  const cols = [{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'city', label: 'City' }, { key: 'bookings', label: 'Bookings' }, { key: 'spent', label: 'Spent', render: (r) => formatINR(r.spent) }, { key: 'joined', label: 'Joined', render: (r) => formatDate(r.joined) }]
  return (<><PageHeader title="Customers" /><DataTable columns={cols} rows={customers} searchPlaceholder="Search customers…" /></>)
}

export function AdminOwners() {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage('sov_admin_owners', owners)
  const toggle = (r) => { const s = r.status === 'Active' ? 'On Hold' : 'Active'; setRows(rows.map((x) => (x.id === r.id ? { ...x, status: s } : x))); toast.info(`${r.name} is now ${s}`) }
  const cols = [{ key: 'name', label: 'Owner' }, { key: 'email', label: 'Email' }, { key: 'properties', label: 'Properties' }, { key: 'commission', label: 'Commission', render: (r) => `${r.commission}%` }, { key: 'payouts', label: 'Total payouts', render: (r) => formatINR(r.payouts) }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Action', sortable: false, searchable: false, render: (r) => <button onClick={() => toggle(r)} className="btn-outline !px-3 !py-1.5 text-xs">{r.status === 'Active' ? 'Put on hold' : 'Activate'}</button> }]
  return (<><PageHeader title="Owners" /><DataTable columns={cols} rows={rows} searchPlaceholder="Search owners…" /></>)
}

export function AdminPayments() {
  const cols = [{ key: 'id', label: 'Payment' }, { key: 'booking', label: 'Booking' }, { key: 'guest', label: 'Guest' }, { key: 'amount', label: 'Amount', render: (r) => formatINR(r.amount) }, { key: 'method', label: 'Method' }, { key: 'date', label: 'Date', render: (r) => formatDate(r.date) }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]
  return (<><PageHeader title="Payments" subtitle="Demo transactions. No real payment gateway is connected." /><DataTable columns={cols} rows={payments} searchPlaceholder="Search payments…" /></>)
}

export function AdminCoupons() {
  return <CrudTable title="Coupons" noun="Coupon" storageKey="sov_admin_coupons" initial={coupons}
    columns={[{ key: 'code', label: 'Code' }, { key: 'discount', label: 'Discount' }, { key: 'uses', label: 'Uses' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    fields={[{ key: 'code', label: 'Code' }, { key: 'discount', label: 'Discount (e.g. 10%)' }, { key: 'uses', label: 'Uses', type: 'number' }, { key: 'status', label: 'Status', type: 'select', options: ['Active', 'Expired'] }]} />
}

export function AdminReviews() {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage('sov_admin_reviews', adminReviews)
  const flip = (r) => { const s = r.status === 'Published' ? 'Pending' : 'Published'; setRows(rows.map((x) => (x.id === r.id ? { ...x, status: s } : x))); toast.success(`Review ${s.toLowerCase()}`) }
  const cols = [{ key: 'guest', label: 'Guest' }, { key: 'villa', label: 'Villa' }, { key: 'rating', label: 'Rating', render: (r) => `${r.rating} ★` }, { key: 'text', label: 'Review' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Moderate', sortable: false, searchable: false, render: (r) => <button onClick={() => flip(r)} className="btn-outline !px-3 !py-1.5 text-xs">{r.status === 'Published' ? 'Unpublish' : 'Publish'}</button> }]
  return (<><PageHeader title="Reviews" /><DataTable columns={cols} rows={rows} searchPlaceholder="Search reviews…" /></>)
}

export function AdminCMS() {
  return <CrudTable title="CMS Pages" noun="Page" storageKey="sov_admin_cms"
    initial={[{ id: 1, title: 'Home hero', slug: '/', content: 'Escape to Extraordinary Stays', status: 'Published' }, { id: 2, title: 'About us', slug: '/about', content: 'Our story and values.', status: 'Published' }, { id: 3, title: 'Cancellation policy', slug: '/policy', content: 'Free cancellation up to 7 days before check-in.', status: 'Pending' }]}
    columns={[{ key: 'title', label: 'Page' }, { key: 'slug', label: 'Slug' }, { key: 'content', label: 'Content' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    fields={[{ key: 'title', label: 'Title' }, { key: 'slug', label: 'Slug' }, { key: 'content', label: 'Content', type: 'textarea' }, { key: 'status', label: 'Status', type: 'select', options: ['Published', 'Pending'] }]} />
}

export function AdminBlogs() {
  return <CrudTable title="Blogs" noun="Post" storageKey="sov_admin_blogs" initial={seedBlogs.map((b) => ({ id: b.id, title: b.title, category: b.category, date: b.date, status: 'Published' }))}
    columns={[{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    fields={[{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category', type: 'select', options: ['Guides', 'Tips', 'Inspiration'] }, { key: 'date', label: 'Date (e.g. Dec 15, 2026)' }, { key: 'status', label: 'Status', type: 'select', options: ['Published', 'Pending'] }]} />
}

export function AdminReports() {
  const toast = useToast()
  const byDest = useMemo(() => [{ m: 'Goa', v: 38 }, { m: 'Lonav.', v: 31 }, { m: 'Alibaug', v: 24 }, { m: 'Udaipur', v: 17 }, { m: 'Coorg', v: 12 }, { m: 'Manali', v: 9 }], [])
  return (
    <>
      <PageHeader title="Reports" subtitle="Demo analytics." action={<button className="btn-primary" onClick={() => toast.info('Export is simulated in this demo')}><BarChart3 className="h-4 w-4" /> Export (demo)</button>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Revenue trend (₹ thousands)"><LineChart data={monthlyRevenue} /></Panel>
        <Panel title="Bookings by destination"><BarChart data={byDest} color="#D9A441" /></Panel>
      </div>
    </>
  )
}

export function AdminSettings() {
  const toast = useToast()
  const [s, setS] = useLocalStorage('sov_admin_settings', { site: 'Stay On Vacation', email: 'hello@stayonvacation.demo', tax: 18, commission: 15 })
  const [f, setF] = useState(s)
  const save = (e) => { e.preventDefault(); setS(f); toast.success('Settings saved (demo)') }
  return (
    <>
      <PageHeader title="Settings" />
      <Panel><form onSubmit={save} className="grid max-w-2xl gap-5 sm:grid-cols-2">
        {[['site', 'Site name'], ['email', 'Support email'], ['tax', 'GST (%)'], ['commission', 'Default commission (%)']].map(([k, l]) => (
          <div key={k}><label className="label" htmlFor={`as-${k}`}>{l}</label><input id={`as-${k}`} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>
        ))}
        <div className="sm:col-span-2"><button className="btn-primary">Save settings</button></div>
      </form></Panel>
    </>
  )
}
