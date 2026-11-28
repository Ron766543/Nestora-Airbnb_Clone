import { Circle, MapContainer } from 'react-leaflet'
import { MapLayerControl } from '../LocationMap'

// The API rounds coordinates, so we show a circle around the area instead of an exact pin
export default function AreaMap({ listing }) {
  const center = [listing.lat, listing.lng]

  return (
    <div className="map-box h-72">
      <MapContainer center={center} zoom={11} scrollWheelZoom={false} className="h-full w-full">
        <MapLayerControl />
        <Circle center={center} radius={2500} pathOptions={{ color: '#7c3aed', fillColor: '#8b5cf6', fillOpacity: 0.3 }} />
      </MapContainer>
    </div>
  )
}
