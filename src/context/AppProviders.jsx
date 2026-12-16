import { ToastProvider } from './ToastContext'
import { AuthProvider } from './AuthContext'
import { WishlistProvider } from './WishlistContext'
import { BookingProvider } from './BookingContext'
import { PropertyProvider } from './PropertyContext'

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <PropertyProvider>
          <WishlistProvider>
            <BookingProvider>{children}</BookingProvider>
          </WishlistProvider>
        </PropertyProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
