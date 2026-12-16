import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import DataTable from './DataTable'
import Modal from './Modal'
import PageHeader from './PageHeader'
import useLocalStorage from '../hooks/useLocalStorage'
import { useToast } from '../context/ToastContext'

// Generic demo CRUD page. fields: [{ key, label, type: text|number|select|textarea, options?, required? }]
export default function CrudTable({ title, subtitle, storageKey, initial, columns, fields, noun = 'item', canAdd = true, extraToolbar }) {
  const toast = useToast()
  const [rows, setRows] = useLocalStorage(storageKey, initial)
  const [editing, setEditing] = useState(null) // null | {} (new) | row
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const [del, setDel] = useState(null)

  const open = (row) => {
    setEditing(row || {})
    setForm(row ? { ...row } : Object.fromEntries(fields.map((f) => [f.key, f.type === 'select' ? f.options[0] : ''])))
    setErrors({})
  }
  const save = () => {
    const er = {}
    fields.forEach((f) => { if (f.required !== false && String(form[f.key] ?? '').trim() === '') er[f.key] = `${f.label} is required` })
    setErrors(er)
    if (Object.keys(er).length) return
    const clean = { ...form }
    fields.forEach((f) => { if (f.type === 'number') clean[f.key] = Number(clean[f.key]) })
    if (editing.id != null) { setRows(rows.map((r) => (r.id === editing.id ? { ...r, ...clean } : r))); toast.success(`${noun} updated`) }
    else { setRows([{ ...clean, id: Date.now() }, ...rows]); toast.success(`${noun} added`) }
    setEditing(null)
  }

  const cols = [...columns, {
    key: '_actions', label: 'Actions', sortable: false, searchable: false,
    render: (r) => (
      <div className="flex gap-1">
        <button onClick={() => open(r)} aria-label="Edit" className="grid h-9 w-9 place-items-center rounded-full hover:bg-beige"><Pencil className="h-4 w-4" /></button>
        <button onClick={() => setDel(r)} aria-label="Delete" className="grid h-9 w-9 place-items-center rounded-full text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
      </div>
    ),
  }]

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} action={canAdd && <button onClick={() => open()} className="btn-primary"><Plus className="h-4 w-4" /> Add {noun}</button>} />
      <DataTable columns={cols} rows={rows} toolbar={extraToolbar} />

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id != null ? `Edit ${noun}` : `Add ${noun}`}
        footer={<><button className="btn-ghost" onClick={() => setEditing(null)}>Cancel</button><button className="btn-primary" onClick={save}>Save</button></>}>
        <div className="space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="label" htmlFor={`cf-${f.key}`}>{f.label}</label>
              {f.type === 'select' ? (
                <select id={`cf-${f.key}`} className="input" value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              ) : f.type === 'textarea' ? (
                <textarea id={`cf-${f.key}`} rows={4} className="input" value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              ) : (
                <input id={`cf-${f.key}`} type={f.type || 'text'} className="input" value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              )}
              {errors[f.key] && <p className="mt-1 text-xs text-red-600">{errors[f.key]}</p>}
            </div>
          ))}
        </div>
      </Modal>

      <Modal open={!!del} onClose={() => setDel(null)} title={`Delete ${noun}?`} size="sm"
        footer={<><button className="btn-ghost" onClick={() => setDel(null)}>Cancel</button><button className="btn-primary !bg-red-600 hover:!bg-red-700" onClick={() => { setRows(rows.filter((r) => r.id !== del.id)); toast.info(`${noun} deleted`); setDel(null) }}>Delete</button></>}>
        <p className="text-sm text-charcoal-500">This removes the {noun.toLowerCase()} from the demo data in your browser.</p>
      </Modal>
    </>
  )
}
