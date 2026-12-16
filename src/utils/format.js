export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0)

export const compactINR = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`
  return `₹${n}`
}

export const todayISO = () => new Date().toISOString().slice(0, 10)

export const addDays = (iso, d) => {
  const dt = new Date(iso)
  dt.setDate(dt.getDate() + d)
  return dt.toISOString().slice(0, 10)
}

export const nightsBetween = (a, b) => {
  if (!a || !b) return 0
  const diff = (new Date(b) - new Date(a)) / 86400000
  return diff > 0 ? Math.round(diff) : 0
}

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

export const COUPONS = { WELCOME10: 10, LONGSTAY15: 15, WEEKDAY20: 20, NEWYEAR25: 25 }

// Demo price calculation: base + 12% GST on stay (18% if >= ₹7,500/night, simplified to a flat 18%), minus coupon discount.
export const calcPrice = (pricePerNight, nights, couponCode = '') => {
  const base = pricePerNight * nights
  const pct = COUPONS[couponCode.trim().toUpperCase()] || 0
  const discount = Math.round((base * pct) / 100)
  const cleaning = nights > 0 ? 2500 : 0
  const taxable = base - discount + cleaning
  const taxes = Math.round(taxable * 0.18)
  return { base, discount, cleaning, taxes, total: taxable + taxes, pct }
}
