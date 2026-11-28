import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Search } from 'lucide-react'
import { replaceFilters } from '../store/slices/filtersSlice'

export default function SearchBar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [city, setCity] = useState('')
  const [guests, setGuests] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(replaceFilters({ city: city.trim(), guests }))
    navigate('/explore')
  }

  return (
    <form onSubmit={handleSubmit} className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
      <label className="flex-1">
        <span className="sr-only">City</span>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Where to? Try Goa or Lisbon" className="input border-0!" />
      </label>
      <label className="sm:w-40">
        <span className="sr-only">Guests</span>
        <input type="number" min="1" value={guests} onChange={(e) => setGuests(e.target.value)} placeholder="Guests" className="input border-0!" />
      </label>
      <button className="btn btn-primary"><Search size={18} /> Search</button>
    </form>
  )
}
