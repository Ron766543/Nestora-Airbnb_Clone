import { useState } from 'react'
import { MapContainer, Marker, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { Search } from 'lucide-react'
import { MapLayerControl } from './LocationMap'

const dotIcon = L.divIcon({ className: 'map-dot', iconSize: [22, 22], iconAnchor: [11, 11] })

function ClickToPlace({ onPick }) {
  useMapEvents({ click: (e) => onPick([e.latlng.lat, e.latlng.lng]) })
  return null
}

function FlyTo({ point }) {
  const map = useMap()
  if (point) map.setView(point, Math.max(map.getZoom(), 10))
  return null
}

// value is [lat, lng] or null, onChange gets [lat, lng]
export default function LocationPicker({ value, onChange }) {
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [message, setMessage] = useState('')

  const search = async () => {
    if (!query.trim()) return
    setSearching(true)
    setMessage('')
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`)
      const results = await res.json()
      if (results.length === 0) setMessage('We could not find that place. Try a bigger area or click the map.')
      else onChange([Number(results[0].lat), Number(results[0].lon)])
    } catch {
      setMessage('Search is not working right now. You can still click the map.')
    } finally {
      setSearching(false)
    }
  }

  return (
    <div>
      <div className="mb-3 flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); search() } }}
          placeholder="Search for a place"
          className="input"
          aria-label="Search for a place"
        />
        <button type="button" onClick={search} disabled={searching} className="btn btn-soft">
          <Search size={16} /> {searching ? 'Searching' : 'Search'}
        </button>
      </div>
      {message && <p className="mb-2 text-sm text-slate-600">{message}</p>}

      <div className="map-box h-72">
        <MapContainer center={value || [20, 0]} zoom={value ? 10 : 2} className="h-full w-full">
          <MapLayerControl />
          <ClickToPlace onPick={onChange} />
          <FlyTo point={value} />
          {value && (
            <Marker
              position={value}
              icon={dotIcon}
              draggable
              eventHandlers={{ dragend: (e) => { const p = e.target.getLatLng(); onChange([p.lat, p.lng]) } }}
            />
          )}
        </MapContainer>
      </div>
      <p className="mt-2 text-sm text-slate-600">
        {value ? 'Drag the pin to fine tune the spot.' : 'Click the map to drop a pin on your place.'}
      </p>
    </div>
  )
}
