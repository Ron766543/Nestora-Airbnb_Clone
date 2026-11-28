import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Luggage } from 'lucide-react'
import BookingRow from '../../components/BookingRow'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import { fetchMyBookings } from '../../store/slices/bookingSlice'
import { fetchMyReviews } from '../../store/slices/reviewSlice'
import { isLoading } from '../../store/trackStatus'

export default function Trips() {
  const dispatch = useDispatch()
  const { mine: bookings, mineStatus, mineError } = useSelector((state) => state.booking)
  const reviews = useSelector((state) => state.review.mine)

  useEffect(() => {
    dispatch(fetchMyBookings())
    dispatch(fetchMyReviews())
  }, [dispatch])

  if (isLoading(mineStatus)) return <Spinner label="Loading your trips" />

  const reviewedIds = reviews.map((review) => review.booking?._id)
  const upcoming = bookings.filter((b) => ['PENDING', 'CONFIRMED'].includes(b.status))
  const past = bookings.filter((b) => ['COMPLETED', 'CANCELLED'].includes(b.status))

  const renderList = (list) => (
    <ul className="space-y-5">
      {list.map((b) => <BookingRow key={b.id} booking={b} reviewed={reviewedIds.includes(b.id)} />)}
    </ul>
  )

  return (
    <div className="page max-w-4xl py-8">
      <h1 className="text-3xl font-bold">My trips</h1>
      <div className="mt-6"><ErrorNote message={mineError} onRetry={() => dispatch(fetchMyBookings())} /></div>

      {!mineError && bookings.length === 0 && (
        <EmptyState icon={Luggage} title="No trips yet" text="When you book a stay it will show up here.">
          <Link to="/explore" className="btn btn-soft">Find a stay</Link>
        </EmptyState>
      )}

      {upcoming.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-4 text-xl font-bold">Upcoming</h2>
          {renderList(upcoming)}
        </section>
      )}
      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Past</h2>
          {renderList(past)}
        </section>
      )}
    </div>
  )
}
