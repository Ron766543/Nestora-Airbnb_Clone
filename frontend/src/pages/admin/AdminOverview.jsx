import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Check, DollarSign, Home, ShieldCheck, Users, X } from 'lucide-react'
import StatCard from '../../components/ui/StatCard'
import Panel from '../../components/ui/Panel'
import StatusPill from '../../components/ui/StatusPill'
import Spinner from '../../components/ui/Spinner'
import ErrorNote from '../../components/ui/ErrorNote'
import Bars from '../../components/ui/Bars'
import LocationMap from '../../components/LocationMap'
import { fetchUsers } from '../../store/slices/authSlice'
import { changeListingStatus, fetchAdminListings } from '../../store/slices/listingsSlice'
import { fetchAllBookings } from '../../store/slices/bookingSlice'
import { showToast } from '../../store/slices/uiSlice'
import { isLoading } from '../../store/trackStatus'
import { formatPrice } from '../../utils/formatPrice'
import { bookingStatus } from '../../lib/utils'

export default function AdminOverview() {
  const dispatch = useDispatch()
  const { users, usersStatus, usersError } = useSelector((state) => state.auth)
  const { admin: listings, adminStatus, adminError } = useSelector((state) => state.listings)
  const { all: bookings, allStatus, allError } = useSelector((state) => state.booking)

  useEffect(() => {
    dispatch(fetchUsers())
    dispatch(fetchAdminListings())
    dispatch(fetchAllBookings())
  }, [dispatch])

  if (isLoading(usersStatus) || isLoading(adminStatus) || isLoading(allStatus)) return <Spinner />

  const problem = usersError || adminError || allError
  if (problem) return <ErrorNote message={problem} />

  const pending = listings.filter((l) => l.status === 'DRAFT')
  const volume = bookings
    .filter((b) => ['CONFIRMED', 'COMPLETED'].includes(b.status))
    .reduce((sum, b) => sum + b.totalAmount, 0)
  const countRole = (role) => users.filter((u) => u.role === role).length

  const decide = async (listing, status) => {
    try {
      await dispatch(changeListingStatus({ id: listing.id, status })).unwrap()
      dispatch(showToast(status === 'PUBLISHED' ? 'Listing approved' : 'Listing rejected'))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Users} label="Total users" value={users.length} color="bg-sky-100 text-sky-600" hint={`${users.filter((u) => u.status === 'blocked').length} blocked`} />
        <StatCard icon={Home} label="Live listings" value={listings.filter((l) => l.status === 'PUBLISHED').length} color="bg-emerald-100 text-emerald-600" />
        <StatCard icon={ShieldCheck} label="Needs review" value={pending.length} color="bg-amber-100 text-amber-600" />
        <StatCard icon={DollarSign} label="Booking volume" value={formatPrice(volume)} color="bg-rose-100 text-rose-600" hint={`${bookings.length} bookings`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Review queue" action={<Link to="/admin/listings" className="text-sm font-semibold underline">Open</Link>}>
          {pending.length === 0 ? (
            <p className="text-slate-600">The queue is clear. New listings from hosts show up here.</p>
          ) : (
            <ul className="space-y-3">
              {pending.slice(0, 4).map((listing) => (
                <li key={listing.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{listing.title}</p>
                    <p className="truncate text-sm text-slate-600">{listing.place}, by {listing.host?.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => decide(listing, 'PUBLISHED')} aria-label="Approve" className="grid h-10 w-10 place-items-center rounded-full bg-emerald-50 text-emerald-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-md hover:shadow-emerald-200/60"><Check size={18} /></button>
                    <button onClick={() => decide(listing, 'UNAVAILABLE')} aria-label="Reject" className="grid h-10 w-10 place-items-center rounded-full bg-rose-50 text-rose-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-100 hover:shadow-md hover:shadow-rose-200/60"><X size={18} /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Who is on Stayz">
          <Bars rows={[
            { label: 'Guests', value: countRole('guest'), bar: 'bar-green' },
            { label: 'Hosts', value: countRole('host'), bar: 'bar-amber' },
            { label: 'Admins', value: countRole('admin'), bar: 'bar-violet' },
          ]} />
          <h3 className="mb-3 mt-6 text-lg font-bold">Latest bookings</h3>
          <ul className="space-y-2">
            {bookings.slice(0, 4).map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate"><b>{b.guest?.name}</b> booked {b.property?.title}</span>
                <StatusPill info={bookingStatus[b.status]} />
              </li>
            ))}
            {bookings.length === 0 && <li className="text-slate-600">No bookings yet.</li>}
          </ul>
        </Panel>
      </div>

      {listings.length > 0 && (
        <Panel title="All listings on the map">
          <LocationMap listings={listings.filter((l) => l.status !== 'UNAVAILABLE')} heightClass="h-96" />
        </Panel>
      )}
    </div>
  )
}
