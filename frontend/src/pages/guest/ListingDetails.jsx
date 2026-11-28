import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Bath, BedDouble, MapPin, Star, Users } from 'lucide-react'
import ImageGallery from '../../components/ImageGallery'
import BookingCard from '../../components/BookingCard'
import ReviewList from '../../components/ReviewList'
import SaveButton from '../../components/SaveButton'
import AreaMap from '../../components/ui/AreaMap'
import Avatar from '../../components/ui/Avatar'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import Reveal from '../../components/ui/Reveal'
import { fetchListing } from '../../store/slices/listingsSlice'
import { fetchPropertyReviews } from '../../store/slices/reviewSlice'
import { amenityList } from '../../data/seed'
import { typeLabel } from '../../lib/utils'

export default function ListingDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { current, currentStatus, currentError } = useSelector((state) => state.listings)
  const reviewData = useSelector((state) => state.review.byProperty[id])

  useEffect(() => {
    dispatch(fetchListing(id))
    dispatch(fetchPropertyReviews(id))
  }, [id, dispatch])

  // The store may still hold the previous listing while the new one loads
  const listing = current?.id === id ? current : null

  if (!listing && currentStatus === 'failed') {
    return (
      <div className="page py-16">
        <EmptyState title="We could not find this stay" text={currentError}>
          <Link to="/explore" className="btn btn-soft">Back to explore</Link>
        </EmptyState>
      </div>
    )
  }

  if (!listing) return <Spinner label="Loading stay" />

  const summary = reviewData?.summary
  const facts = [
    { icon: Users, text: `${listing.maxGuests} guests` },
    { icon: BedDouble, text: `${listing.bedrooms} bedrooms` },
    { icon: Bath, text: `${listing.bathrooms} bathrooms` },
  ]

  return (
    <div className="page py-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{listing.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
            <span className="flex items-center gap-1"><MapPin size={16} /> {listing.place}, {listing.country}</span>
            {summary?.totalReviews > 0 && (
              <span className="flex items-center gap-1 font-semibold">
                <Star size={16} fill="#f59e0b" /> {summary.averageRating} ({summary.totalReviews} reviews)
              </span>
            )}
          </p>
        </div>
        <SaveButton id={listing.id} />
      </div>

      <ImageGallery images={listing.images} title={listing.title} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-12">
          <Reveal>
            <div className="flex items-center gap-3">
              <Avatar name={listing.host?.name} src={listing.host?.image} size="lg" />
              <div>
                <h2 className="text-xl font-bold">{typeLabel(listing.type)} hosted by {listing.host?.name}</h2>
                <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                  {facts.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-1.5"><Icon size={15} /> {text}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-5 max-w-2xl leading-relaxed">{listing.description}</p>
          </Reveal>

          {listing.amenities.length > 0 && (
            <Reveal>
              <h2 className="text-2xl font-bold">What this place offers</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {listing.amenities.map((value) => {
                  const known = amenityList.find((a) => a.value === value)
                  const Icon = known?.icon
                  return (
                    <li key={value} className="card flex items-center gap-3 shadow-none! px-4 py-3 font-medium">
                      {Icon && <Icon size={20} />} {known?.label || value}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          )}

          {listing.lat !== null && (
            <Reveal>
              <h2 className="mb-4 text-2xl font-bold">Where you will be</h2>
              <AreaMap listing={listing} />
              <p className="mt-2 text-sm text-slate-600">The exact address is shared after the host confirms your booking.</p>
            </Reveal>
          )}

          <Reveal>
            <h2 className="mb-4 text-2xl font-bold">Reviews</h2>
            <ReviewList reviews={reviewData?.reviews || []} />
          </Reveal>
        </div>

        <aside><BookingCard listing={listing} /></aside>
      </div>
    </div>
  )
}
