import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { villas as seed } from '../data/villas'
import { img } from '../utils/image'

const PropertyContext = createContext(null)
export const useProperties = () => useContext(PropertyContext)

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Villa catalogue with demo CRUD (admin + owner dashboards). Persisted locally.
export function PropertyProvider({ children }) {
  const [villas, setVillas] = useLocalStorage('sov_villas_v1', seed)
  const value = useMemo(() => ({
    villas,
    add: (v) => {
      const id = Math.max(0, ...villas.map((x) => x.id)) + 1
      const base = seed[id % seed.length]
      const created = {
        ...base, ...v, id, slug: `${slugify(v.name)}-${id}`, rating: 4.5, reviews: 0,
        image: img(base.images[0], 900),
      }
      setVillas([created, ...villas])
      return created
    },
    update: (id, patch) => setVillas(villas.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    remove: (id) => setVillas(villas.filter((x) => x.id !== id)),
    reset: () => setVillas(seed),
  }), [villas, setVillas])
  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>
}
