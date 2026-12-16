import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useToast } from './ToastContext'

const WishlistContext = createContext(null)
export const useWishlist = () => useContext(WishlistContext)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('sov_wishlist', [])
  const toast = useToast()
  const value = useMemo(() => ({
    ids,
    has: (id) => ids.includes(id),
    toggle: (id, name = 'Villa') => {
      if (ids.includes(id)) {
        setIds(ids.filter((x) => x !== id))
        toast.info(`${name} removed from wishlist`)
      } else {
        setIds([...ids, id])
        toast.success(`${name} added to wishlist`)
      }
    },
    clear: () => setIds([]),
  }), [ids, setIds, toast])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
