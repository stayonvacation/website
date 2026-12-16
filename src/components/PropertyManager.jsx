import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import DataTable from './DataTable'
import Modal from './Modal'
import PageHeader from './PageHeader'
import PropertyForm from './PropertyForm'
import Img from './Img'
import { useProperties } from '../context/PropertyContext'
import { useToast } from '../context/ToastContext'
import { formatINR } from '../utils/format'

// Admin villa management: full demo CRUD via modal.
export default function PropertyManager({ villas: list, ownerId }) {
  const { villas, add, update, remove, reset } = useProperties()
  const toast = useToast()
  const [modal, setModal] = useState(null) // null | 'new' | villa
  const [del, setDel] = useState(null)
  const rows = list || villas

  const cols = [
    { key: 'name', label: 'Villa', render: (v) => (
      <div className="flex min-w-[200px] items-center gap-3"><Img id={v.images[0]} alt="" w={120} className="h-11 w-14 rounded-lg object-cover" /><div><Link to={`/villas/${v.slug}`} className="font-semibold text-forest hover:text-emerald">{v.name}</Link><p className="text-xs text-charcoal-400">{v.category}</p></div></div>
    ) },
    { key: 'destination', label: 'Destination' },
    { key: 'bedrooms', label: 'Beds' },
    { key: 'guests', label: 'Guests' },
    { key: 'price', label: 'Price / night', render: (v) => formatINR(v.price) },
    { key: 'rating', label: 'Rating' },
    { key: '_a', label: 'Actions', sortable: false, searchable: false, render: (v) => (
      <div className="flex gap-1">
        <button aria-label="Edit villa" onClick={() => setModal(v)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-beige"><Pencil className="h-4 w-4" /></button>
        <button aria-label="Delete villa" onClick={() => setDel(v)} className="grid h-9 w-9 place-items-center rounded-full text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
      </div>
    ) },
  ]

  const onSubmit = (vals) => {
    if (modal === 'new') { add({ ...vals, ...(ownerId ? { owner: ownerId } : {}) }); toast.success('Villa added (demo)') }
    else { update(modal.id, vals); toast.success('Villa updated (demo)') }
    setModal(null)
  }

  return (
    <>
      <PageHeader title="Villa Management" subtitle={`${rows.length} properties. Changes are saved in your browser only.`}
        action={<div className="flex gap-2"><button onClick={() => { reset(); toast.info('Demo villas reset') }} className="btn-outline">Reset demo</button><button onClick={() => setModal('new')} className="btn-primary"><Plus className="h-4 w-4" /> Add villa</button></div>} />
      <DataTable columns={cols} rows={rows} searchPlaceholder="Search villas…" />
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === 'new' ? 'Add villa' : 'Edit villa'} size="lg">
        {modal && <PropertyForm key={modal === 'new' ? 'new' : modal.id} initial={modal === 'new' ? undefined : modal} onSubmit={onSubmit} onCancel={() => setModal(null)} />}
      </Modal>
      <Modal open={!!del} onClose={() => setDel(null)} title="Delete villa?" size="sm" footer={<><button className="btn-ghost" onClick={() => setDel(null)}>Cancel</button><button className="btn-primary !bg-red-600 hover:!bg-red-700" onClick={() => { remove(del.id); toast.info('Villa deleted (demo)'); setDel(null) }}>Delete</button></>}>
        <p className="text-sm text-charcoal-500">Remove <strong>{del?.name}</strong> from the demo catalogue? Use &ldquo;Reset demo&rdquo; to restore.</p>
      </Modal>
    </>
  )
}
