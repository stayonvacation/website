import { useState } from 'react'

// Lightweight SVG charts (no extra dependency).
export function BarChart({ data, height = 220, color = '#26815C', format = (v) => v }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(...data.map((d) => d.v)) * 1.1
  return (
    <div className="w-full" role="img" aria-label="Bar chart">
      <div className="flex items-end gap-1.5 sm:gap-2" style={{ height }}>
        {data.map((d, i) => (
          <div key={d.m} className="group relative flex h-full flex-1 flex-col justify-end" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            {hover === i && <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-forest px-2 py-1 text-[11px] font-semibold text-white">{format(d.v)}</span>}
            <div className="w-full rounded-t-lg transition-all duration-500" style={{ height: `${(d.v / max) * 100}%`, background: hover === i ? '#D9A441' : color }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2">
        {data.map((d) => <span key={d.m} className="flex-1 text-center text-[10px] text-charcoal-400 sm:text-xs">{d.m}</span>)}
      </div>
    </div>
  )
}

export function LineChart({ data, height = 220 }) {
  const w = 600, h = height, pad = 24
  const max = Math.max(...data.map((d) => d.v)) * 1.1
  const pts = data.map((d, i) => [pad + (i * (w - pad * 2)) / (data.length - 1), h - pad - (d.v / max) * (h - pad * 2)])
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')
  const area = `${path} L${pts[pts.length - 1][0]},${h - pad} L${pts[0][0]},${h - pad} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Line chart">
      <defs>
        <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#26815C" stopOpacity="0.35" /><stop offset="100%" stopColor="#26815C" stopOpacity="0" /></linearGradient>
      </defs>
      <path d={area} fill="url(#lg)" />
      <path d={path} fill="none" stroke="#174B3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="#D9A441" stroke="#fff" strokeWidth="2" />)}
      {data.map((d, i) => <text key={d.m} x={pts[i][0]} y={h - 6} textAnchor="middle" fontSize="11" fill="#6b7470">{d.m}</text>)}
    </svg>
  )
}

export function Donut({ value, label, size = 140 }) {
  const r = 52, c = 2 * Math.PI * r
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#F0E9DC" strokeWidth="12" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="#26815C" strokeWidth="12" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} />
      </svg>
      <div className="absolute text-center">
        <p className="font-serif text-2xl font-bold text-forest">{value}%</p>
        <p className="text-[11px] text-charcoal-400">{label}</p>
      </div>
    </div>
  )
}
