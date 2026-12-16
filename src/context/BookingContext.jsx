import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { initialBookings } from '../data/dashboard'

const BookingContext = createContext(null)
export const useBookings = () => useContext(BookingContext)

// Demo bookings live in localStorage only. No real reservation or payment happens.
export function BookingProvider({ children }) {
  const [bookings, setBookings] = useLocalStorage('sov_bookings', initialBookings)
  const value = useMemo(() => ({
    bookings,
    addBooking: (b) => {
      const booking = { id: `SOV-${1100 + bookings.length + 1}`, status: 'Confirmed', payment: 'Paid (Demo)', ...b }
      setBookings([booking, ...bookings])
      return booking
    },
    cancelBooking: (id) =>
      setBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'Cancelled', payment: 'Refunded (Demo)' } : b))),
  }), [bookings, setBookings])
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}
