import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarClock, DollarSign, Home, ShieldCheck } from 'lucide-react'
import StatCard from '../../components/ui/StatCard'
import Panel from '../../components/ui/Panel'
import Spinner from '../../components/ui/Spinner'
import ErrorNote from '../../components/ui/ErrorNote'
import HostBookingCard from '../../components/HostBookingCard'
import { fetchMyListings } from '../../store/slices/listingsSlice'
import { fetchHostBookings } from '../../store/slices/bookingSlice'
import { isLoading } from '../../store/trackStatus'
import { formatPrice } from '../../utils/formatPrice'

export default function HostOverview() {
  const dispatch = useDispatch()
  const { mine: listings, mineStatus, mineError } = useSelector((state) => state.listings)
  const { host: bookings, hostStatus, hostError } = useSelector((state) => state.booking)

  useEffect(() => {
    dispatch(fetchMyListings())
    dispatch(fetchHostBookings())
  }, [dispatch])

  if (isLoading(mineStatus) || isLoading(hostStatus)) return <Spinner />
  if (mineError || hostError) return <ErrorNote message={mineError || hostError} />

  const pending = bookings.filter((b) => b.status === 'PENDING')
  const earned = bookings
    .filter((b) => ['CONFIRMED', 'COMPLETED'].includes(b.status))
    .reduce((sum, b) => sum + b.totalAmount, 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Home} label="Live listings" value={listings.filter((l) => l.status === 'PUBLISHED').length} color="bg-emerald-100 text-emerald-600" />
        <StatCard icon={ShieldCheck} label="In review" value={listings.filter((l) => l.status === 'DRAFT').length} color="bg-amber-100 text-amber-600" />
        <StatCard icon={CalendarClock} label="Waiting for you" value={pending.length} color="bg-rose-100 text-rose-600" hint="Booking requests" />
        <StatCard icon={DollarSign} label="Earnings" value={formatPrice(earned)} color="bg-sky-100 text-sky-600" hint="Confirmed and completed" />
      </div>

      <Panel title="Booking requests" action={<Link to="/host/bookings" className="text-sm font-semibold underline">See all</Link>}>
        {pending.length === 0 ? (
          <p className="text-slate-600">No requests are waiting. New ones will show up here.</p>
        ) : (
          <ul className="space-y-3">
            {pending.slice(0, 4).map((b) => <HostBookingCard key={b.id} booking={b} />)}
          </ul>
        )}
      </Panel>
    </div>
  )
}
