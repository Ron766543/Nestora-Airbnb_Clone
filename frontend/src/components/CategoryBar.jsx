import { useDispatch, useSelector } from 'react-redux'
import { setFilters } from '../store/slices/filtersSlice'
import { propertyTypes } from '../data/seed'

// Row of chips to pick a type of stay
export default function CategoryBar() {
  const dispatch = useDispatch()
  const selected = useSelector((state) => state.filters.propertyType)

  const pick = (value) => dispatch(setFilters({ propertyType: value }))

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      <button onClick={() => pick('')} className={`chip ${!selected ? 'chip-on' : ''}`}>All stays</button>
      {propertyTypes.map(({ value, label, icon: Icon }) => (
        <button key={value} onClick={() => pick(value)} className={`chip ${selected === value ? 'chip-on' : ''}`}>
          <Icon size={16} /> {label}
        </button>
      ))}
    </div>
  )
}
