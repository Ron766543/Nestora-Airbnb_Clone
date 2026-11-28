import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ListChecks } from 'lucide-react'
import AdminListingCard from '../../components/AdminListingCard'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import { changeListingStatus, fetchAdminListings } from '../../store/slices/listingsSlice'
import { showToast } from '../../store/slices/uiSlice'
import { isLoading } from '../../store/trackStatus'
import { listingStatus } from '../../lib/utils'

const tabs = [
  { key: 'DRAFT', label: 'In review' },
  { key: 'PUBLISHED', label: 'Live' },
  { key: 'UNAVAILABLE', label: 'Hidden' },
  { key: 'ALL', label: 'All' },
]

export default function AdminListings() {
  const dispatch = useDispatch()
  const { admin: listings, adminStatus, adminError } = useSelector((state) => state.listings)
  const [tab, setTab] = useState('DRAFT')

  useEffect(() => {
    dispatch(fetchAdminListings())
  }, [dispatch])

  if (isLoading(adminStatus)) return <Spinner />

  const countFor = (key) => (key === 'ALL' ? listings.length : listings.filter((l) => l.status === key).length)
  const rows = tab === 'ALL' ? listings : listings.filter((l) => l.status === tab)

  const decide = async (listing, status) => {
    try {
      await dispatch(changeListingStatus({ id: listing.id, status })).unwrap()
      dispatch(showToast(`Listing is now ${listingStatus[status].label.toLowerCase()}`))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Listing moderation</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`chip ${tab === t.key ? 'chip-on' : ''}`}>
            {t.label} <span className="opacity-60">{countFor(t.key)}</span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <ErrorNote message={adminError} onRetry={() => dispatch(fetchAdminListings())} />
        {!adminError && rows.length === 0 && <EmptyState icon={ListChecks} title="Nothing in this list" text="Try another tab." />}
        <div className="grid gap-5 md:grid-cols-2">
          {rows.map((listing) => <AdminListingCard key={listing.id} listing={listing} onDecide={decide} />)}
        </div>
      </div>
    </div>
  )
}
