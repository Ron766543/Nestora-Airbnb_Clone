import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { EyeOff, Home, Pencil, Plus, Send } from 'lucide-react'
import SafeImg from '../../components/ui/SafeImg'
import StatusPill from '../../components/ui/StatusPill'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import { fetchMyListings, hideListing, resubmitListing } from '../../store/slices/listingsSlice'
import { showToast } from '../../store/slices/uiSlice'
import { isLoading } from '../../store/trackStatus'
import { formatPrice } from '../../utils/formatPrice'
import { listingStatus } from '../../lib/utils'

export default function HostListings() {
  const dispatch = useDispatch()
  const { mine: listings, mineStatus, mineError } = useSelector((state) => state.listings)

  useEffect(() => {
    dispatch(fetchMyListings())
  }, [dispatch])

  const run = async (action, message) => {
    try {
      await dispatch(action).unwrap()
      dispatch(showToast(message))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  const handleHide = (listing) => {
    if (window.confirm(`Hide "${listing.title}" from guests?`)) run(hideListing(listing.id), 'Listing hidden')
  }

  if (isLoading(mineStatus)) return <Spinner />

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">My listings</h1>
        <Link to="/host/listings/new" className="btn btn-primary"><Plus size={18} /> Add listing</Link>
      </div>

      <div className="mt-6">
        <ErrorNote message={mineError} onRetry={() => dispatch(fetchMyListings())} />

        {!mineError && listings.length === 0 && (
          <EmptyState icon={Home} title="You have no listings yet" text="Add your first place and we will review it within a day.">
            <Link to="/host/listings/new" className="btn btn-soft">Add a listing</Link>
          </EmptyState>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {listings.map((listing) => (
            <article key={listing.id} className="card overflow-hidden">
              <SafeImg src={listing.cover} alt="" className="h-40 w-full border-b border-slate-200 object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold leading-snug">{listing.title}</h2>
                  <StatusPill info={listingStatus[listing.status]} />
                </div>
                <p className="mt-1 text-sm text-slate-600">{listing.place} - {formatPrice(listing.price)} / night</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to={`/host/listings/${listing.id}/edit`} className="btn py-1.5! text-sm"><Pencil size={14} /> Edit</Link>
                  {listing.status === 'UNAVAILABLE' && (
                    <button onClick={() => run(resubmitListing(listing.id), 'Sent for review')} className="btn btn-soft py-1.5! text-sm"><Send size={14} /> Send for review</button>
                  )}
                  {listing.status !== 'UNAVAILABLE' && (
                    <button onClick={() => handleHide(listing)} className="btn py-1.5! text-sm"><EyeOff size={14} /> Hide</button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
