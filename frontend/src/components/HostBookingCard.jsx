import { useDispatch } from 'react-redux'
import { Check, X } from 'lucide-react'
import Avatar from './ui/Avatar'
import StatusPill from './ui/StatusPill'
import { completeBooking, confirmBooking, declineBooking } from '../store/slices/bookingSlice'
import { showToast } from '../store/slices/uiSlice'
import { formatDate } from '../utils/formatDate'
import { formatPrice } from '../utils/formatPrice'
import { bookingStatus } from '../lib/utils'

// One booking request with the buttons a host needs
export default function HostBookingCard({ booking }) {
  const dispatch = useDispatch()

  const run = async (action, message) => {
    try {
      await dispatch(action(booking.id)).unwrap()
      dispatch(showToast(message))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  return (
    <li className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar name={booking.guest?.name} src={booking.guest?.profileImage} />
        <div className="min-w-0">
          <p className="truncate font-bold">{booking.guest?.name || 'Guest'}</p>
          <p className="truncate text-sm text-slate-600">{booking.property?.title}</p>
          <p className="text-sm">{formatDate(booking.checkIn)} to {formatDate(booking.checkOut)}, {booking.guests} guests</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="font-bold">{formatPrice(booking.totalAmount)}</span>
        <StatusPill info={bookingStatus[booking.status]} />

        {booking.status === 'PENDING' && (
          <>
            <button onClick={() => run(confirmBooking, 'Booking confirmed')} className="btn btn-green py-1.5! text-sm"><Check size={15} /> Accept</button>
            <button onClick={() => run(declineBooking, 'Request declined')} className="btn btn-red py-1.5! text-sm"><X size={15} /> Decline</button>
          </>
        )}
        {booking.status === 'CONFIRMED' && (
          <button onClick={() => run(completeBooking, 'Marked as completed')} className="btn btn-soft py-1.5! text-sm">Mark completed</button>
        )}
      </div>
    </li>
  )
}
