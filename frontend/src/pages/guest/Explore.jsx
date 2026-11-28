import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { List, Map, SearchX } from 'lucide-react'
import CategoryBar from '../../components/CategoryBar'
import FilterBar from '../../components/FilterBar'
import ListingGrid from '../../components/ListingGrid'
import LocationMap from '../../components/LocationMap'
import EmptyState from '../../components/ui/EmptyState'
import ErrorNote from '../../components/ui/ErrorNote'
import useListings from '../../hooks/useListings'
import { clearFilters, replaceFilters } from '../../store/slices/filtersSlice'
import { setExploreView } from '../../store/slices/uiSlice'

export default function Explore() {
  const dispatch = useDispatch()
  const [params] = useSearchParams()
  const filters = useSelector((state) => state.filters)
  const view = useSelector((state) => state.ui.exploreView)
  const [hoveredId, setHoveredId] = useState(null)

  const { listings, loading, error, reload } = useListings(filters)

  // A link like /explore?propertyType=CABIN sets the filters when the page opens
  useEffect(() => {
    const fromLink = Object.fromEntries(params)
    if (Object.keys(fromLink).length > 0) dispatch(replaceFilters(fromLink))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Only show skeletons the first time, after that the old results stay until the new ones arrive
  const firstLoad = loading && listings.length === 0

  return (
    <div className="page py-8">
      <div className="card flex flex-wrap items-end justify-between gap-4 bg-violet-100 p-6">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Explore stays</h1>
          <p className="mt-1 font-medium">
            {loading ? 'Looking for places' : `${listings.length} ${listings.length === 1 ? 'stay' : 'stays'} found`}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => dispatch(setExploreView('list'))} className={`chip ${view === 'list' ? 'chip-on' : ''}`}><List size={16} /> List</button>
          <button onClick={() => dispatch(setExploreView('map'))} className={`chip ${view === 'map' ? 'chip-on' : ''}`}><Map size={16} /> Map</button>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <CategoryBar />
        <FilterBar />
      </div>

      <div className={`mt-8 transition-opacity ${loading && !firstLoad ? 'opacity-50' : ''}`}>
        <ErrorNote message={error} onRetry={reload} />

        {!error && !loading && listings.length === 0 && (
          <EmptyState icon={SearchX} title="No stays match these filters" text="Try a wider price range or a different city.">
            <button onClick={() => dispatch(clearFilters())} className="btn btn-soft">Clear filters</button>
          </EmptyState>
        )}

        {!error && view === 'list' && (firstLoad || listings.length > 0) && (
          <ListingGrid listings={listings} loading={firstLoad} onHover={setHoveredId} columns="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
        )}

        {!error && view === 'map' && listings.length > 0 && (
          <LocationMap listings={listings} activeId={hoveredId} heightClass="h-[70vh]" />
        )}
      </div>
    </div>
  )
}
