import { Route, Routes } from 'react-router-dom'
import {
  BarChart3, Bell, BedDouble, Briefcase, CalendarCheck, CalendarDays, CalendarX2, CheckCircle2, ClipboardList, CreditCard, FileText, Globe2, Heart, Home, IndianRupee,
  LayoutDashboard, LogIn, LogOut, MapPin, Newspaper, Plane, PlusSquare, Settings, Sparkles, Star, Tag, Ticket, User, Users, Wallet, Wrench, Percent, Layers, UserCircle2,
} from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import HomePage from '../pages/HomePage'
import ExplorePage from '../pages/ExplorePage'
import VillaDetailPage from '../pages/VillaDetailPage'
import DestinationsPage from '../pages/DestinationsPage'
import CollectionsPage from '../pages/CollectionsPage'
import ExperiencesPage from '../pages/ExperiencesPage'
import OffersPage from '../pages/OffersPage'
import AboutPage from '../pages/AboutPage'
import ContactPage from '../pages/ContactPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import WishlistPage from '../pages/WishlistPage'
import MyBookingsPage from '../pages/MyBookingsPage'
import NotFoundPage from '../pages/NotFoundPage'
import * as C from '../pages/customer/CustomerPages'
import * as A from '../pages/admin/AdminPages'
import * as O from '../pages/owner/OwnerPages'
import * as S from '../pages/staff/StaffPages'

const customerNav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/profile', label: 'My Profile', icon: User },
  { to: '/dashboard/bookings', label: 'My Bookings', icon: CalendarCheck },
  { to: '/dashboard/upcoming', label: 'Upcoming Trips', icon: Plane },
  { to: '/dashboard/completed', label: 'Completed Trips', icon: CheckCircle2 },
  { to: '/dashboard/cancelled', label: 'Cancelled', icon: CalendarX2 },
  { to: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/dashboard/payments', label: 'Payment History', icon: CreditCard },
  { to: '/dashboard/reviews', label: 'Reviews', icon: Star },
  { to: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { to: '/dashboard/settings', label: 'Account Settings', icon: Settings },
]

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/villas', label: 'Villa Management', icon: Home },
  { to: '/admin/destinations', label: 'Destinations', icon: MapPin },
  { to: '/admin/categories', label: 'Categories', icon: Layers },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/admin/calendar', label: 'Availability Calendar', icon: CalendarDays },
  { to: '/admin/pricing', label: 'Pricing', icon: IndianRupee },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/owners', label: 'Owners', icon: Briefcase },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/coupons', label: 'Coupons', icon: Ticket },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/cms', label: 'CMS', icon: FileText },
  { to: '/admin/blogs', label: 'Blogs', icon: Newspaper },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

const ownerNav = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/owner/properties', label: 'My Properties', icon: Home },
  { to: '/owner/properties/new', label: 'Add Property', icon: PlusSquare },
  { to: '/owner/calendar', label: 'Availability Calendar', icon: CalendarDays },
  { to: '/owner/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/owner/guests', label: 'Guest Information', icon: UserCircle2 },
  { to: '/owner/earnings', label: 'Earnings', icon: IndianRupee },
  { to: '/owner/commission', label: 'Commission Details', icon: Percent },
  { to: '/owner/payouts', label: 'Payout History', icon: Wallet },
  { to: '/owner/reviews', label: 'Reviews', icon: Star },
  { to: '/owner/settings', label: 'Profile Settings', icon: Settings },
]

const staffNav = [
  { to: '/staff', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/staff/check-in', label: 'Check-in', icon: LogIn },
  { to: '/staff/check-out', label: 'Check-out', icon: LogOut },
  { to: '/staff/arrivals', label: 'Guest Arrivals', icon: Plane },
  { to: '/staff/housekeeping', label: 'Housekeeping', icon: BedDouble },
  { to: '/staff/cleaning', label: 'Cleaning Tasks', icon: Sparkles },
  { to: '/staff/maintenance', label: 'Maintenance', icon: Wrench },
  { to: '/staff/tasks', label: 'Task Management', icon: ClipboardList },
]

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="villas" element={<ExplorePage />} />
        <Route path="villas/:slug" element={<VillaDetailPage />} />
        <Route path="destinations" element={<DestinationsPage />} />
        <Route path="collections" element={<CollectionsPage />} />
        <Route path="experiences" element={<ExperiencesPage />} />
        <Route path="offers" element={<OffersPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="my-bookings" element={<MyBookingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />

      <Route path="dashboard" element={<DashboardLayout role="customer" items={customerNav} title="My Account" />}>
        <Route index element={<C.CustomerOverview />} />
        <Route path="profile" element={<C.CustomerProfile />} />
        <Route path="bookings" element={<C.CustomerBookings tab="all" title="My Bookings" />} />
        <Route path="upcoming" element={<C.CustomerBookings tab="upcoming" title="Upcoming Trips" />} />
        <Route path="completed" element={<C.CustomerBookings tab="completed" title="Completed Trips" />} />
        <Route path="cancelled" element={<C.CustomerBookings tab="cancelled" title="Cancelled Bookings" />} />
        <Route path="wishlist" element={<C.CustomerWishlist />} />
        <Route path="payments" element={<C.CustomerPayments />} />
        <Route path="reviews" element={<C.CustomerReviews />} />
        <Route path="notifications" element={<C.CustomerNotifications />} />
        <Route path="settings" element={<C.AccountSettings />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="admin" element={<DashboardLayout role="admin" items={adminNav} title="Admin Panel" />}>
        <Route index element={<A.AdminOverview />} />
        <Route path="villas" element={<A.AdminVillas />} />
        <Route path="destinations" element={<A.AdminDestinations />} />
        <Route path="categories" element={<A.AdminCategories />} />
        <Route path="bookings" element={<A.AdminBookings />} />
        <Route path="calendar" element={<A.AdminCalendar />} />
        <Route path="pricing" element={<A.AdminPricing />} />
        <Route path="customers" element={<A.AdminCustomers />} />
        <Route path="owners" element={<A.AdminOwners />} />
        <Route path="payments" element={<A.AdminPayments />} />
        <Route path="coupons" element={<A.AdminCoupons />} />
        <Route path="reviews" element={<A.AdminReviews />} />
        <Route path="cms" element={<A.AdminCMS />} />
        <Route path="blogs" element={<A.AdminBlogs />} />
        <Route path="reports" element={<A.AdminReports />} />
        <Route path="settings" element={<A.AdminSettings />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="owner" element={<DashboardLayout role="owner" items={ownerNav} title="Owner Portal" />}>
        <Route index element={<O.OwnerOverview />} />
        <Route path="properties" element={<O.OwnerProperties />} />
        <Route path="properties/new" element={<O.OwnerAddProperty />} />
        <Route path="properties/:id/edit" element={<O.OwnerEditProperty />} />
        <Route path="calendar" element={<O.OwnerCalendar />} />
        <Route path="bookings" element={<O.OwnerBookings />} />
        <Route path="guests" element={<O.OwnerGuests />} />
        <Route path="earnings" element={<O.OwnerEarnings />} />
        <Route path="commission" element={<O.OwnerCommission />} />
        <Route path="payouts" element={<O.OwnerPayouts />} />
        <Route path="reviews" element={<O.OwnerReviews />} />
        <Route path="settings" element={<O.OwnerSettings />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="staff" element={<DashboardLayout role="staff" items={staffNav} title="Staff Portal" />}>
        <Route index element={<S.StaffOverview />} />
        <Route path="check-in" element={<S.StaffCheckIn />} />
        <Route path="check-out" element={<S.StaffCheckOut />} />
        <Route path="arrivals" element={<S.StaffArrivals />} />
        <Route path="housekeeping" element={<S.StaffHousekeeping />} />
        <Route path="cleaning" element={<S.StaffCleaning />} />
        <Route path="maintenance" element={<S.StaffMaintenance />} />
        <Route path="tasks" element={<S.StaffTasks />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
