import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { CalendarDays, Users } from 'lucide-react'
import SafeImg from '../../components/ui/SafeImg'
import Spinner from '../../components/ui/Spinner'
import ErrorNote from '../../components/ui/ErrorNote'
import EmptyState from '../../components/ui/EmptyState'
import { fetchListing } from '../../store/slices/listingsSlice'
import { createBooking } from '../../store/slices/bookingSlice'
import { showToast } from '../../store/slices/uiSlice'
import { countNights, formatDate } from '../../utils/formatDate'
import { formatPrice } from '../../utils/formatPrice'

// Last look before the request goes to the host
export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { current, currentStatus } = useSelector((state) => state.listings)

  const propertyId = params.get('propertyId')
  const checkIn = params.get('checkIn')
  const checkOut = params.get('checkOut')
  const guests = Number(params.get('guests')) || 1
  const nights = countNights(checkIn, checkOut)

  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (propertyId) dispatch(fetchListing(propertyId))
  }, [propertyId, dispatch])

  const listing = current?.id === propertyId ? current : null

  if (!propertyId || nights === 0 || currentStatus === 'failed') {
    return (
      <div className="page py-16">
        <EmptyState title="Something is missing from this booking" text="Pick a stay and your dates again.">
          <Link to="/explore" className="btn btn-soft">Find a stay</Link>
        </EmptyState>
      </div>
    )
  }

  if (!listing) return <Spinner label="Getting your booking ready" />

  const total = nights * listing.price

  const handleSend = async () => {
    setSending(true)
    setError('')
    try {
      await dispatch(createBooking({ propertyId, checkIn, checkOut, guests })).unwrap()
      dispatch(showToast('Request sent to the host'))
      navigate('/trips')
    } catch (err) {
      setError(err.message)
      setSending(false)
    }
  }

  return (
    <div className="page max-w-5xl py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Review your request</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="card overflow-hidden">
          <SafeImg src={listing.cover} alt="" className="h-56 w-full border-b border-slate-200 object-cover" />
          <div className="p-5">
            <h2 className="text-2xl font-bold">{listing.title}</h2>
            <p className="text-slate-600">{listing.place}, {listing.country}</p>

            <ul className="mt-5 space-y-3">
              <li className="flex items-center gap-3"><CalendarDays size={18} /> {formatDate(checkIn)} to {formatDate(checkOut)} ({nights} {nights === 1 ? 'night' : 'nights'})</li>
              <li className="flex items-center gap-3"><Users size={18} /> {guests} {guests === 1 ? 'guest' : 'guests'}</li>
            </ul>
            <Link to={`/listing/${listing.id}`} className="mt-5 inline-block text-sm font-semibold underline">Change dates or guests</Link>
          </div>
        </section>

        <aside className="card h-fit space-y-4 p-5">
          <h2 className="text-xl font-bold">Price details</h2>
          <div className="flex justify-between"><span>{formatPrice(listing.price)} x {nights} nights</span><span>{formatPrice(total)}</span></div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>

          <ErrorNote message={error} />
          <button onClick={handleSend} disabled={sending} className="btn w-full btn-primary">{sending ? 'Sending request' : 'Send request to host'}</button>
          <p className="text-center text-xs text-slate-500">The host has to accept before the booking is confirmed. You are not charged now.</p>
        </aside>
      </div>
    </div>
  )
}
