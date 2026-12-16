import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Search } from 'lucide-react'

// Searchable, sortable, paginated table. columns: [{ key, label, render?, sortable?, searchable? }]
export default function DataTable({ columns, rows, searchPlaceholder = 'Search…', pageSize = 6, toolbar, empty = 'No records found.' }) {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    let out = term
      ? rows.filter((r) => columns.some((c) => c.searchable !== false && String(r[c.key] ?? '').toLowerCase().includes(term)))
      : rows
    if (sort.key) {
      out = [...out].sort((a, b) => {
        const x = a[sort.key], y = b[sort.key]
        const cmp = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''))
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }
    return out
  }, [rows, q, sort, columns])

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const cur = Math.min(page, pages)
  const slice = filtered.slice((cur - 1) * pageSize, cur * pageSize)

  const toggleSort = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }))

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-beige-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} placeholder={searchPlaceholder} className="input !pl-9" aria-label="Search table" />
        </div>
        {toolbar && <div className="flex flex-wrap items-center gap-2">{toolbar}</div>}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-beige/60 text-xs uppercase tracking-wider text-charcoal-500">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="whitespace-nowrap px-4 py-3 font-semibold">
                  {c.sortable === false ? c.label : (
                    <button onClick={() => toggleSort(c.key)} className="inline-flex items-center gap-1 hover:text-forest">
                      {c.label}
                      {sort.key === c.key && (sort.dir === 'asc' ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />)}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-200/70">
            {slice.length === 0 && <tr><td colSpan={columns.length} className="px-4 py-10 text-center text-charcoal-400">{empty}</td></tr>}
            {slice.map((r, i) => (
              <tr key={r.id ?? i} className="transition hover:bg-ivory">
                {columns.map((c) => <td key={c.key} className="px-4 py-3 align-middle">{c.render ? c.render(r) : r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-beige-200 px-4 py-3 text-xs text-charcoal-500">
        <span>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        <div className="flex items-center gap-2">
          <button className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40" disabled={cur <= 1} onClick={() => setPage(cur - 1)} aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></button>
          <span>Page {cur} of {pages}</span>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-beige-200 disabled:opacity-40" disabled={cur >= pages} onClick={() => setPage(cur + 1)} aria-label="Next page"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  )
}

export const StatusBadge = ({ status }) => {
  const map = {
    Confirmed: 'bg-emerald/15 text-emerald-600', Completed: 'bg-forest/10 text-forest', Success: 'bg-emerald/15 text-emerald-600',
    Active: 'bg-emerald/15 text-emerald-600', Published: 'bg-emerald/15 text-emerald-600', Done: 'bg-emerald/15 text-emerald-600',
    Pending: 'bg-gold/20 text-gold-600', Expected: 'bg-gold/20 text-gold-600', 'In Progress': 'bg-gold/20 text-gold-600', Open: 'bg-gold/20 text-gold-600', 'On Hold': 'bg-gold/20 text-gold-600',
    Cancelled: 'bg-red-100 text-red-600', Refunded: 'bg-red-100 text-red-600', Expired: 'bg-red-100 text-red-600',
    High: 'bg-red-100 text-red-600', Medium: 'bg-gold/20 text-gold-600', Low: 'bg-beige text-charcoal-500',
    'Checked In': 'bg-emerald/15 text-emerald-600', 'Checked Out': 'bg-forest/10 text-forest',
  }
  return <span className={`badge whitespace-nowrap ${map[status] || 'bg-beige text-charcoal-500'}`}>{status}</span>
}
