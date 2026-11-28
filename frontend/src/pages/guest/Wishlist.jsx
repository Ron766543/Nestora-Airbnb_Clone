import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Heart } from 'lucide-react'
import ListingGrid from '../../components/ListingGrid'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import useListings from '../../hooks/useListings'

export default function Wishlist() {
  const savedIds = useSelector((state) => state.wishlist.ids)
  const { listings, loading, error, reload } = useListings()

  // Stays that were hidden or removed by the host simply drop out of the list
  const saved = listings.filter((listing) => savedIds.includes(listing.id))

  return (
    <div className="page py-8">
      <h1 className="text-3xl font-bold">Saved stays</h1>
      <div className="mt-6">
        <ErrorNote message={error} onRetry={reload} />
        {!error && !loading && saved.length === 0 ? (
          <EmptyState icon={Heart} title="Nothing saved yet" text="Tap the heart on any stay to keep it here.">
            <Link to="/explore" className="btn btn-soft">Find stays</Link>
          </EmptyState>
        ) : (
          !error && <ListingGrid listings={saved} loading={loading} />
        )}
      </div>
    </div>
  )
}
