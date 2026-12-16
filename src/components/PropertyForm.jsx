import { useState } from 'react'
import { destinationNames, categories } from '../data/villas'

const STATES = { Goa: 'Goa', Lonavala: 'Maharashtra', Alibaug: 'Maharashtra', Udaipur: 'Rajasthan', Jaipur: 'Rajasthan', Manali: 'Himachal Pradesh', Alleppey: 'Kerala', Coorg: 'Karnataka', Mahabaleshwar: 'Maharashtra', Munnar: 'Kerala', Ranthambore: 'Rajasthan', Nashik: 'Maharashtra', Kasauli: 'Himachal Pradesh', Kodaikanal: 'Tamil Nadu' }

// Shared add/edit property form (admin modal + owner page). Calls onSubmit(values) when valid.
export default function PropertyForm({ initial, onSubmit, onCancel, submitLabel = 'Save property' }) {
  const [f, setF] = useState(() => ({
    name: '', destination: destinationNames[0], category: 'Luxury', bedrooms: 3, bathrooms: 3, guests: 8, price: 20000,
    pool: false, pet: false, description: '', ...initial,
  }))
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 3) er.name = 'Name must be at least 3 characters'
    if (Number(f.price) < 1000) er.price = 'Price must be at least ₹1,000'
    if (Number(f.bedrooms) < 1) er.bedrooms = 'At least 1 bedroom'
    if (Number(f.guests) < 1) er.guests = 'At least 1 guest'
    if (f.description.trim().length < 20) er.description = 'Add a description of at least 20 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    onSubmit({
      ...f, name: f.name.trim(), state: STATES[f.destination] || f.state || '',
      bedrooms: Number(f.bedrooms), bathrooms: Number(f.bathrooms), guests: Number(f.guests), price: Number(f.price),
      amenities: f.amenities || [...(f.pool ? ['Private Pool'] : []), 'Wi-Fi', 'Air Conditioning', 'Parking'],
    })
  }

  const num = (k, label, min = 1) => (
    <div><label className="label" htmlFor={`pf-${k}`}>{label}</label><input id={`pf-${k}`} type="number" min={min} className="input" value={f[k]} onChange={set(k)} />{errors[k] && <p className="mt-1 text-xs text-red-600">{errors[k]}</p>}</div>
  )

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div><label className="label" htmlFor="pf-name">Property name</label><input id="pf-name" className="input" value={f.name} onChange={set('name')} />{errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}</div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="pf-dest">Destination</label><select id="pf-dest" className="input" value={f.destination} onChange={set('destination')}>{destinationNames.map((d) => <option key={d}>{d}</option>)}</select></div>
        <div><label className="label" htmlFor="pf-cat">Category</label><select id="pf-cat" className="input" value={f.category} onChange={set('category')}>{categories.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}</select></div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{num('bedrooms', 'Bedrooms')}{num('bathrooms', 'Bathrooms')}{num('guests', 'Max guests')}{num('price', 'Price / night (₹)', 1000)}</div>
      <div className="flex flex-wrap gap-6">
        <label className="flex min-h-[44px] items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-emerald" checked={f.pool} onChange={set('pool')} /> Private pool</label>
        <label className="flex min-h-[44px] items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-emerald" checked={f.pet} onChange={set('pet')} /> Pet-friendly</label>
      </div>
      <div><label className="label" htmlFor="pf-desc">Description</label><textarea id="pf-desc" rows={4} className="input" value={f.description} onChange={set('description')} />{errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}</div>
      <div className="flex flex-wrap justify-end gap-3">{onCancel && <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>}<button className="btn-primary">{submitLabel}</button></div>
    </form>
  )
}
