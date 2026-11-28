import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LayersControl, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import SafeImg from './ui/SafeImg'
import { formatPrice } from '../utils/formatPrice'

export const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
export const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
const SATELLITE_TILES = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
const SATELLITE_ATTRIBUTION = 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'

export function MapLayerControl() {
  return (
    <LayersControl position="topright">
      <LayersControl.BaseLayer checked name="Street">
        <TileLayer url={TILES} attribution={ATTRIBUTION} />
      </LayersControl.BaseLayer>
      <LayersControl.BaseLayer name="Satellite">
        <TileLayer url={SATELLITE_TILES} attribution={SATELLITE_ATTRIBUTION} maxZoom={19} />
      </LayersControl.BaseLayer>
    </LayersControl>
  )
}

const priceIcon = (price, active) =>
  L.divIcon({
    className: '',
    html: `<span class="price-pin ${active ? 'price-pin-active' : ''}">$${Math.round(price)}</span>`,
    iconSize: [0, 0],
  })

// Zooms the map so every pin is visible
function FitToPins({ points }) {
  const map = useMap()

  useEffect(() => {
    if (points.length === 0) return
    if (points.length === 1) map.setView(points[0], 11)
    else map.fitBounds(points, { padding: [40, 40], maxZoom: 12 })
  }, [points, map])

  return null
}

// Many listings as price pins. activeId highlights the pin of the card the mouse is over.
export default function LocationMap({ listings, activeId, heightClass = 'h-[480px]' }) {
  const withPlace = listings.filter((l) => l.lat !== null)
  const points = withPlace.map((l) => [l.lat, l.lng])

  return (
    <div className={`map-box ${heightClass}`}>
      <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={false} className="h-full w-full">
        <MapLayerControl />
        <FitToPins points={points} />
        {withPlace.map((l) => (
          <Marker key={l.id} position={[l.lat, l.lng]} icon={priceIcon(l.price, l.id === activeId)}>
            <Popup>
              <Link to={`/listing/${l.id}`} className="block">
                <SafeImg src={l.cover} alt="" className="h-28 w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-1 font-bold">{l.title}</p>
                  <p className="text-sm">{formatPrice(l.price)} / night</p>
                </div>
              </Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
