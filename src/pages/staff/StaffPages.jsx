import { useState } from 'react'
import { CalendarCheck, ClipboardList, LogIn, LogOut, Sparkles, Wrench } from 'lucide-react'
import DashboardCard from '../../components/DashboardCard'
import DataTable, { StatusBadge } from '../../components/DataTable'
import PageHeader, { Panel } from '../../components/PageHeader'
import CrudTable from '../../components/CrudTable'
import useLocalStorage from '../../hooks/useLocalStorage'
import { useToast } from '../../context/ToastContext'
import { staffTasks } from '../../data/dashboard'

export function StaffOverview() {
  const [arr] = useLocalStorage('sov_staff_in', staffTasks.arrivals)
  const [dep] = useLocalStorage('sov_staff_out', staffTasks.departures)
  return (
    <>
      <PageHeader title="Staff Dashboard" subtitle="Today's operations (static demo data)." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={LogIn} label="Arrivals today" value={arr.length} tone="forest" />
        <DashboardCard icon={LogOut} label="Departures today" value={dep.length} tone="emerald" />
        <DashboardCard icon={Sparkles} label="Cleaning tasks" value={staffTasks.housekeeping.length} tone="gold" />
        <DashboardCard icon={Wrench} label="Open maintenance" value={staffTasks.maintenance.filter((m) => m.status !== 'Done').length} tone="beige" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Next arrivals"><ul className="space-y-3 text-sm">{arr.map((a) => <li key={a.id} className="flex items-center justify-between"><span><strong className="text-forest">{a.guest}</strong> · {a.villa}</span><span className="text-charcoal-500">{a.time}</span></li>)}</ul></Panel>
        <Panel title="Next departures"><ul className="space-y-3 text-sm">{dep.map((a) => <li key={a.id} className="flex items-center justify-between"><span><strong className="text-forest">{a.guest}</strong> · {a.villa}</span><span className="text-charcoal-500">{a.time}</span></li>)}</ul></Panel>
      </div>
    </>
  )
}

function Movement({ title, storageKey, initial, done, doneLabel, actionLabel }) {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage(storageKey, initial)
  const act = (r) => { setRows(rows.map((x) => (x.id === r.id ? { ...x, status: done } : x))); toast.success(`${r.guest}: ${doneLabel}`) }
  const cols = [{ key: 'guest', label: 'Guest' }, { key: 'villa', label: 'Villa' }, { key: 'time', label: 'Time' }, { key: 'guests', label: 'Guests' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Action', sortable: false, searchable: false, render: (r) => <button disabled={r.status === done} onClick={() => act(r)} className="btn-primary !px-4 !py-2 text-xs">{r.status === done ? doneLabel : actionLabel}</button> }]
  return (<><PageHeader title={title} /><DataTable columns={cols} rows={rows} /></>)
}

export const StaffCheckIn = () => <Movement title="Check-in Management" storageKey="sov_staff_in" initial={staffTasks.arrivals} done="Checked In" doneLabel="Checked in" actionLabel="Check in" />
export const StaffCheckOut = () => <Movement title="Check-out Management" storageKey="sov_staff_out" initial={staffTasks.departures} done="Checked Out" doneLabel="Checked out" actionLabel="Check out" />

export function StaffArrivals() {
  const cols = [{ key: 'guest', label: 'Guest' }, { key: 'villa', label: 'Villa' }, { key: 'time', label: 'ETA' }, { key: 'guests', label: 'Party size' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]
  return (<><PageHeader title="Guest Arrivals" /><DataTable columns={cols} rows={staffTasks.arrivals} /></>)
}

function TaskBoard({ title, storageKey, initial }) {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage(storageKey, initial)
  const next = { Pending: 'In Progress', Open: 'In Progress', 'In Progress': 'Done', Done: 'Done' }
  const advance = (r) => { setRows(rows.map((x) => (x.id === r.id ? { ...x, status: next[x.status] } : x))); toast.success('Task updated') }
  const cols = [{ key: 'villa', label: 'Villa' }, { key: 'task', label: 'Task' }, { key: 'assignee', label: 'Assignee' }, { key: 'priority', label: 'Priority', render: (r) => <StatusBadge status={r.priority} /> }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Progress', sortable: false, searchable: false, render: (r) => <button disabled={r.status === 'Done'} onClick={() => advance(r)} className="btn-outline !px-3 !py-1.5 text-xs">{r.status === 'Done' ? 'Completed' : 'Advance'}</button> }]
  return (<><PageHeader title={title} /><DataTable columns={cols} rows={rows} /></>)
}

export const StaffHousekeeping = () => <TaskBoard title="Housekeeping" storageKey="sov_staff_hk" initial={staffTasks.housekeeping} />
export const StaffCleaning = () => <TaskBoard title="Cleaning Tasks" storageKey="sov_staff_clean" initial={[...staffTasks.housekeeping, { id: 9, villa: 'Azure Horizon', task: 'Pre-arrival inspection', assignee: 'Sunita', priority: 'High', status: 'Pending' }]} />

export function StaffMaintenance() {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage('sov_staff_mt', staffTasks.maintenance)
  const [f, setF] = useState({ villa: '', issue: '', priority: 'Medium' })
  const [err, setErr] = useState('')
  const add = (e) => {
    e.preventDefault()
    if (!f.villa.trim() || f.issue.trim().length < 5) { setErr('Enter a villa and a short description'); return }
    setErr(''); setRows([{ id: Date.now(), ...f, reported: 'Just now', status: 'Open' }, ...rows]); setF({ villa: '', issue: '', priority: 'Medium' }); toast.success('Request logged')
  }
  const resolve = (r) => { setRows(rows.map((x) => (x.id === r.id ? { ...x, status: 'Done' } : x))); toast.success('Marked resolved') }
  const cols = [{ key: 'villa', label: 'Villa' }, { key: 'issue', label: 'Issue' }, { key: 'reported', label: 'Reported' }, { key: 'priority', label: 'Priority', render: (r) => <StatusBadge status={r.priority} /> }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: '_a', label: 'Action', sortable: false, searchable: false, render: (r) => <button disabled={r.status === 'Done'} onClick={() => resolve(r)} className="btn-primary !px-3 !py-1.5 text-xs">Resolve</button> }]
  return (
    <>
      <PageHeader title="Maintenance Requests" />
      <Panel title="Log a request" className="mb-6">
        <form onSubmit={add} noValidate className="grid gap-4 md:grid-cols-[1fr_2fr_10rem_auto] md:items-end">
          <div><label className="label" htmlFor="m-v">Villa</label><input id="m-v" className="input" value={f.villa} onChange={(e) => setF({ ...f, villa: e.target.value })} /></div>
          <div><label className="label" htmlFor="m-i">Issue</label><input id="m-i" className="input" value={f.issue} onChange={(e) => setF({ ...f, issue: e.target.value })} /></div>
          <div><label className="label" htmlFor="m-p">Priority</label><select id="m-p" className="input" value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })}>{['High', 'Medium', 'Low'].map((p) => <option key={p}>{p}</option>)}</select></div>
          <button className="btn-primary">Add</button>
        </form>
        {err && <p className="mt-2 text-xs text-red-600">{err}</p>}
      </Panel>
      <DataTable columns={cols} rows={rows} />
    </>
  )
}

export const StaffTasks = () => (
  <CrudTable title="Task Management" noun="Task" storageKey="sov_staff_tasks"
    initial={[{ id: 1, title: 'Restock welcome baskets', owner: 'Ramesh', due: 'Today', status: 'Pending' }, { id: 2, title: 'Inspect pool chemicals', owner: 'Sunita', due: 'Tomorrow', status: 'In Progress' }, { id: 3, title: 'Airport pickup – Dev Malhotra', owner: 'Lakshmi', due: 'Dec 26', status: 'Pending' }]}
    columns={[{ key: 'title', label: 'Task' }, { key: 'owner', label: 'Assigned to' }, { key: 'due', label: 'Due' }, { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> }]}
    fields={[{ key: 'title', label: 'Task' }, { key: 'owner', label: 'Assigned to' }, { key: 'due', label: 'Due' }, { key: 'status', label: 'Status', type: 'select', options: ['Pending', 'In Progress', 'Done'] }]} />
)
