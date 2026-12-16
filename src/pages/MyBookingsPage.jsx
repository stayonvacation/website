import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import BookingList from '../components/BookingList'
import { useAuth } from '../context/AuthContext'

export default function MyBookingsPage() {
  const { user } = useAuth()
  return (
    <>
      <PageHero eyebrow="My bookings" title="Your trips" subtitle="All bookings here are demo bookings stored in your browser." />
      <section className="section">
        <div className="container-x max-w-4xl">
          {user ? <BookingList userName={user.name} /> : (
            <div className="card p-12 text-center"><p className="font-serif text-2xl font-bold text-forest">Log in to see your bookings</p><p className="mt-2 text-charcoal-500">Try the demo customer account.</p><Link to="/login" state={{ from: '/my-bookings' }} className="btn-primary mt-6">Log in</Link></div>
          )}
        </div>
      </section>
    </>
  )
}
