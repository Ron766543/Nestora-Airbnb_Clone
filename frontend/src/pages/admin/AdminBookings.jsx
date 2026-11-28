import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import StatusPill from '../../components/ui/StatusPill'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import { fetchAllBookings } from '../../store/slices/bookingSlice'
import { isLoading } from '../../store/trackStatus'
import { formatDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'
import { bookingStatus } from '../../lib/utils'

export default function AdminBookings() {
  const dispatch = useDispatch()
  const { all: bookings, allStatus, allError } = useSelector((state) => state.booking)

  useEffect(() => {
    dispatch(fetchAllBookings())
  }, [dispatch])

  if (isLoading(allStatus)) return <Spinner />

  return (
    <div>
      <h1 className="text-2xl font-bold">All bookings ({bookings.length})</h1>
      <div className="mt-6"><ErrorNote message={allError} onRetry={() => dispatch(fetchAllBookings())} /></div>

      <div className="card mt-2 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-violet-100">
            <tr>
              {['Guest', 'Stay', 'Host', 'Dates', 'Total', 'Status'].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3">{b.guest?.name}</td>
                <td className="max-w-[220px] truncate px-4 py-3">{b.property?.title}</td>
                <td className="px-4 py-3">{b.host?.name}</td>
                <td className="whitespace-nowrap px-4 py-3">{formatDate(b.checkIn)} to {formatDate(b.checkOut)}</td>
                <td className="px-4 py-3 font-bold">{formatPrice(b.totalAmount)}</td>
                <td className="px-4 py-3"><StatusPill info={bookingStatus[b.status]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <p className="p-8 text-center text-slate-600">No bookings yet.</p>}
      </div>
    </div>
  )
}
