import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarX } from 'lucide-react'
import HostBookingCard from '../../components/HostBookingCard'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import { fetchHostBookings } from '../../store/slices/bookingSlice'
import { isLoading } from '../../store/trackStatus'

const tabs = ['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']

export default function HostBookings() {
  const dispatch = useDispatch()
  const { host: bookings, hostStatus, hostError } = useSelector((state) => state.booking)
  const [tab, setTab] = useState('ALL')

  useEffect(() => {
    dispatch(fetchHostBookings())
  }, [dispatch])

  if (isLoading(hostStatus)) return <Spinner />

  const rows = tab === 'ALL' ? bookings : bookings.filter((b) => b.status === tab)

  return (
    <div>
      <h1 className="text-2xl font-bold">Bookings</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`chip capitalize ${tab === t ? 'chip-on' : ''}`}>{t.toLowerCase()}</button>
        ))}
      </div>

      <div className="mt-6">
        <ErrorNote message={hostError} onRetry={() => dispatch(fetchHostBookings())} />
        {!hostError && rows.length === 0 && <EmptyState icon={CalendarX} title="Nothing here" text="No bookings match this filter." />}
        <ul className="space-y-4">
          {rows.map((b) => <HostBookingCard key={b.id} booking={b} />)}
        </ul>
      </div>
    </div>
  )
}
