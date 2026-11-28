// The API nests a lot of things (location.coordinates.coordinates, host._id, ...).
// These helpers flatten a property once, so the components can use simple names.

export const mapListing = (property) => {
  if (!property) return null

  const location = property.location || {}
  const point = location.coordinates?.coordinates

  return {
    id: property._id,
    title: property.title,
    description: property.description,
    type: property.propertyType,
    price: property.price,
    maxGuests: property.maxGuests,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    amenities: property.amenities || [],
    images: property.images || [],
    cover: property.images?.[0]?.url,
    address: location.address || '',
    city: location.city || '',
    state: location.state || '',
    country: location.country || '',
    pincode: location.pincode || '',
    place: [location.city, location.state].filter(Boolean).join(', '),
    // the API stores [longitude, latitude]
    lat: point ? point[1] : null,
    lng: point ? point[0] : null,
    status: property.status,
    host: property.host ? { id: property.host._id, name: property.host.name, image: property.host.profileImage } : null,
  }
}

export const mapBooking = (booking) => ({
  ...booking,
  id: booking._id,
  property: mapListing(booking.property),
})

// Files cannot go inside JSON, so a listing is sent to the server as a form
export const listingToFormData = ({ form, point, newFiles, keptImages, isEdit }) => {
  const data = new FormData()

  const fields = ['title', 'description', 'propertyType', 'price', 'maxGuests', 'bedrooms', 'bathrooms']
  fields.forEach((field) => data.append(field, String(form[field]).trim()))

  data.append('amenities', JSON.stringify(form.amenities))
  data.append('location', JSON.stringify({
    address: form.address.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    country: form.country.trim(),
    pincode: form.pincode.trim(),
    coordinates: { type: 'Point', coordinates: [point[1], point[0]] },
  }))

  newFiles.forEach((file) => data.append('images', file))
  if (isEdit) data.append('imagesToKeep', JSON.stringify(keptImages.map((image) => image.publicId)))

  return data
}
