import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import DashboardLayout from '../components/DashboardLayout'

import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import VerifyEmail from '../pages/auth/VerifyEmail'
import ForgotPassword from '../pages/auth/ForgotPassword'
import ResetPassword from '../pages/auth/ResetPassword'

import Home from '../pages/guest/Home'
import Explore from '../pages/guest/Explore'
import ListingDetails from '../pages/guest/ListingDetails'
import Checkout from '../pages/guest/Checkout'
import Trips from '../pages/guest/Trips'
import Wishlist from '../pages/guest/Wishlist'

import HostOverview from '../pages/host/HostOverview'
import HostListings from '../pages/host/HostListings'
import ListingForm from '../pages/host/ListingForm'
import HostBookings from '../pages/host/HostBookings'
import BecomeHost from '../pages/host/BecomeHost'

import AdminOverview from '../pages/admin/AdminOverview'
import AdminUsers from '../pages/admin/AdminUsers'
import AdminListings from '../pages/admin/AdminListings'
import AdminBookings from '../pages/admin/AdminBookings'

import Profile from '../pages/Profile'
import NotFound from '../pages/NotFound'

const onlyFor = (roles, page) => <ProtectedRoute roles={roles}>{page}</ProtectedRoute>
const adminOnly = (page) => <ProtectedRoute roles={['admin']} loginPath="/admin452">{page}</ProtectedRoute>

export default function AppRoutes() {
  return (
    <Routes>
      {/* anyone */}
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/listing/:id" element={<ListingDetails />} />
      <Route path="/become-host" element={<BecomeHost />} />

      {/* login and sign up */}
      <Route path="/login" element={<Login />} />
      <Route path="/admin452" element={<Login adminOnly />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* guests */}
      <Route path="/checkout" element={onlyFor(['guest'], <Checkout />)} />
      <Route path="/trips" element={onlyFor(['guest'], <Trips />)} />
      <Route path="/wishlist" element={onlyFor(['guest'], <Wishlist />)} />
      <Route path="/profile" element={onlyFor(['guest', 'host', 'admin'], <Profile />)} />

      {/* hosts */}
      <Route path="/host" element={onlyFor(['host'], <DashboardLayout role="host" />)}>
        <Route index element={<HostOverview />} />
        <Route path="listings" element={<HostListings />} />
        <Route path="listings/new" element={<ListingForm />} />
        <Route path="listings/:id/edit" element={<ListingForm />} />
        <Route path="bookings" element={<HostBookings />} />
      </Route>

      {/* admins */}
      <Route path="/admin" element={adminOnly(<DashboardLayout role="admin" />)}>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="listings" element={<AdminListings />} />
        <Route path="bookings" element={<AdminBookings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
