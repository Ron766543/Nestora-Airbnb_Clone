import { useDispatch, useSelector } from 'react-redux'
import { clearFilters, setFilters } from '../store/slices/filtersSlice'

export default function FilterBar() {
  const dispatch = useDispatch()
  const filters = useSelector((state) => state.filters)

  const change = (field) => (e) => dispatch(setFilters({ [field]: e.target.value }))

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      <input value={filters.city} onChange={change('city')} placeholder="City" className="input col-span-2 md:col-span-1" aria-label="City" />
      <input type="number" min="1" value={filters.guests} onChange={change('guests')} placeholder="Guests" className="input" aria-label="Guests" />
      <input type="number" min="0" value={filters.minPrice} onChange={change('minPrice')} placeholder="Min price" className="input" aria-label="Minimum price" />
      <input type="number" min="0" value={filters.maxPrice} onChange={change('maxPrice')} placeholder="Max price" className="input" aria-label="Maximum price" />
      <button onClick={() => dispatch(clearFilters())} className="btn col-span-2 md:col-span-1">Clear filters</button>
    </div>
  )
}
