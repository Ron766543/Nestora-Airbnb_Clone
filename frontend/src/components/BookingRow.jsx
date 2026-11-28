import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Star } from 'lucide-react'
import SafeImg from './ui/SafeImg'
import StatusPill from './ui/StatusPill'
import ReviewForm from './ReviewForm'
import { cancelBooking } from '../store/slices/bookingSlice'
import { fetchMyReviews } from '../store/slices/reviewSlice'
import { showToast } from '../store/slices/uiSlice'
import { formatDate } from '../utils/formatDate'
import { formatPrice } from '../utils/formatPrice'
import { bookingStatus } from '../lib/utils'

// One trip in the guest's list
export default function BookingRow({ booking, reviewed }) {
  const dispatch = useDispatch()
  const [reviewing, setReviewing] = useState(false)
  const listing = booking.property

  const handleCancel = async () => {
    if (!window.confirm('Cancel this booking?')) return
    try {
      await dispatch(cancelBooking(booking.id)).unwrap()
      dispatch(showToast('Booking cancelled'))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  const handleReviewed = () => {
    dispatch(showToast('Thanks for your review'))
    dispatch(fetchMyReviews())
    setReviewing(false)
  }

  const canCancel = ['PENDING', 'CONFIRMED'].includes(booking.status)
  const canReview = booking.status === 'COMPLETED' && !reviewed

  return (
    <li className="card overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <SafeImg src={listing?.cover} alt="" className="h-40 w-full border-b border-slate-200 object-cover sm:h-auto sm:w-52 sm:border-b-0 sm:border-r" />

        <div className="flex-1 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold">{listing?.title || 'This stay is no longer available'}</h3>
              {listing && <p className="text-sm text-slate-600">{listing.place}</p>}
            </div>
            <StatusPill info={bookingStatus[booking.status]} />
          </div>

          <p className="mt-3 text-sm">
            {formatDate(booking.checkIn)} to {formatDate(booking.checkOut)}, {booking.totalNights} nights, {booking.guests} guests
          </p>
          <p className="mt-1 font-bold">{formatPrice(booking.totalAmount)} total</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {listing && <Link to={`/listing/${listing.id}`} className="btn py-1.5! text-sm">View stay</Link>}
            {canCancel && <button onClick={handleCancel} className="btn btn-red py-1.5! text-sm">Cancel booking</button>}
            {canReview && <button onClick={() => setReviewing(!reviewing)} className="btn btn-soft py-1.5! text-sm"><Star size={15} /> Write a review</button>}
            {booking.status === 'COMPLETED' && reviewed && <span className="text-sm text-slate-500">You reviewed this stay</span>}
          </div>

          {reviewing && <ReviewForm bookingId={booking.id} onDone={handleReviewed} />}
        </div>
      </div>
    </li>
  )
}
