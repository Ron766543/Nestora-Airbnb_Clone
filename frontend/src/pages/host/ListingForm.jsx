import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft } from 'lucide-react'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import ImagePicker from '../../components/ui/ImagePicker'
import LocationPicker from '../../components/LocationPicker'
import { fetchMyListings, saveListing } from '../../store/slices/listingsSlice'
import { showToast } from '../../store/slices/uiSlice'
import { listingToFormData } from '../../utils/propertyMapper'
import { amenityList, propertyTypes } from '../../data/seed'

const emptyForm = {
  title: '', description: '', propertyType: 'APARTMENT', price: '', maxGuests: 2, bedrooms: 1, bathrooms: 1,
  address: '', city: '', state: '', country: '', pincode: '', amenities: [],
}

// Turns a saved listing into the shape the form fields use
const toFormValues = (listing) => ({
  title: listing.title, description: listing.description, propertyType: listing.type, price: listing.price,
  maxGuests: listing.maxGuests, bedrooms: listing.bedrooms, bathrooms: listing.bathrooms,
  address: listing.address, city: listing.city, state: listing.state, country: listing.country,
  pincode: listing.pincode, amenities: listing.amenities,
})

function ListingFormBody({ listing }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isEdit = Boolean(listing)

  const [form, setForm] = useState(isEdit ? toFormValues(listing) : emptyForm)
  const [point, setPoint] = useState(isEdit && listing.lat !== null ? [listing.lat, listing.lng] : null)
  const [keptImages, setKeptImages] = useState(listing?.images || [])
  const [newFiles, setNewFiles] = useState([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const toggleAmenity = (value) => {
    const has = form.amenities.includes(value)
    setForm({ ...form, amenities: has ? form.amenities.filter((a) => a !== value) : [...form.amenities, value] })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!point) return setError('Click the map to mark where your place is.')
    if (keptImages.length + newFiles.length === 0) return setError('Add at least one photo.')

    setSaving(true)
    setError('')
    try {
      const body = listingToFormData({ form, point, newFiles, keptImages, isEdit })
      await dispatch(saveListing({ id: listing?.id, form: body })).unwrap()
      dispatch(showToast(isEdit ? 'Listing updated' : 'Listing sent for review'))
      navigate('/host/listings')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-6 p-5 sm:p-6">
      <div>
        <Link to="/host/listings" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold underline"><ArrowLeft size={14} /> Back to my listings</Link>
        <h1 className="text-2xl font-bold">{isEdit ? 'Edit your listing' : 'Add a new listing'}</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2"><Field label="Title" value={form.title} onChange={update('title')} maxLength={100} required /></div>
        <div className="md:col-span-2">
          <Field label="Description">
            <textarea value={form.description} onChange={update('description')} maxLength={2000} rows={4} required className="input" />
          </Field>
        </div>
        <Field label="Type">
          <select value={form.propertyType} onChange={update('propertyType')} className="input">
            {propertyTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </Field>
        <Field label="Price per night (USD)" type="number" min="1" value={form.price} onChange={update('price')} required />
        <Field label="Max guests" type="number" min="1" value={form.maxGuests} onChange={update('maxGuests')} required />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Bedrooms" type="number" min="1" value={form.bedrooms} onChange={update('bedrooms')} required />
          <Field label="Bathrooms" type="number" min="1" value={form.bathrooms} onChange={update('bathrooms')} required />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Amenities</legend>
        <div className="flex flex-wrap gap-2">
          {amenityList.map(({ value, label, icon: Icon }) => (
            <button type="button" key={value} onClick={() => toggleAmenity(value)} aria-pressed={form.amenities.includes(value)} className={`chip ${form.amenities.includes(value) ? 'chip-on' : ''}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2"><Field label="Street address" value={form.address} onChange={update('address')} required hint="Only shown to guests with a confirmed booking" /></div>
        <Field label="City" value={form.city} onChange={update('city')} required />
        <Field label="State or region" value={form.state} onChange={update('state')} required />
        <Field label="Country" value={form.country} onChange={update('country')} required />
        <Field label="Postal code" value={form.pincode} onChange={update('pincode')} required />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Pin your place on the map</p>
        <LocationPicker value={point} onChange={setPoint} />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold">Photos</p>
        <ImagePicker
          saved={keptImages}
          files={newFiles}
          onRemoveSaved={(publicId) => setKeptImages(keptImages.filter((image) => image.publicId !== publicId))}
          onFilesChange={setNewFiles}
          onProblem={setError}
        />
      </div>

      <ErrorNote message={error} />
      <div className="flex flex-wrap gap-3">
        <button disabled={saving} className="btn btn-primary">{saving ? 'Saving' : isEdit ? 'Save changes' : 'Send for review'}</button>
        <Link to="/host/listings" className="btn">Cancel</Link>
      </div>
      {!isEdit && <p className="text-sm text-slate-600">New listings are checked by our team before they go live.</p>}
    </form>
  )
}

// Finds the listing being edited (if any) and then shows the form
export default function ListingForm() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { mine, mineStatus } = useSelector((state) => state.listings)

  useEffect(() => {
    if (id) dispatch(fetchMyListings())
  }, [id, dispatch])

  if (!id) return <ListingFormBody />

  const listing = mine.find((l) => l.id === id)
  if (listing) return <ListingFormBody key={listing.id} listing={listing} />
  if (mineStatus === 'ready' || mineStatus === 'failed') {
    return (
      <EmptyState title="We could not find this listing">
        <Link to="/host/listings" className="btn btn-soft">Back to my listings</Link>
      </EmptyState>
    )
  }

  return <Spinner />
}
