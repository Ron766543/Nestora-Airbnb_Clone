import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import ErrorNote from './ui/ErrorNote'
import { countNights, todayString } from '../utils/formatDate'
import { formatPrice } from '../utils/formatPrice'

// The box next to a listing. It only collects dates, the Checkout page sends the request.
export default function BookingCard({ listing }) {
  const navigate = useNavigate()
  const { user, isGuest } = useAuth()

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [error, setError] = useState('')

  const nights = countNights(checkIn, checkOut)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (nights === 0) return setError('Pick a check-out date after your check-in date.')

    const checkoutUrl = `/checkout?${new URLSearchParams({ propertyId: listing.id, checkIn, checkOut, guests })}`
    if (!user) return navigate('/login', { state: { from: checkoutUrl } })
    navigate(checkoutUrl)
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-5 lg:sticky lg:top-24">
      <p>
        <span className="text-2xl font-bold">{formatPrice(listing.price)}</span>
        <span className="text-slate-600"> / night</span>
      </p>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          Check-in
          <input type="date" min={todayString()} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required className="input mt-1" />
        </label>
        <label className="block text-sm font-semibold">
          Check-out
          <input type="date" min={checkIn || todayString()} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required className="input mt-1" />
        </label>
      </div>

      <label className="block text-sm font-semibold">
        Guests
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className="input mt-1">
          {Array.from({ length: listing.maxGuests }, (_, i) => (
            <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'guest' : 'guests'}</option>
          ))}
        </select>
      </label>

      <ErrorNote message={error} />

      {!user || isGuest ? (
        <button className="btn w-full btn-primary">{user ? 'Reserve' : 'Log in to reserve'}</button>
      ) : (
        <p className="rounded-2xl bg-violet-100 p-3 text-sm">Only guest accounts can book a stay.</p>
      )}

      {nights > 0 && (
        <div className="flex justify-between border-t border-slate-200 pt-3 font-bold">
          <span>{formatPrice(listing.price)} x {nights} {nights === 1 ? 'night' : 'nights'}</span>
          <span>{formatPrice(listing.price * nights)}</span>
        </div>
      )}
      <p className="text-center text-xs text-slate-500">You will not be charged until the host accepts.</p>
    </form>
  )
}
