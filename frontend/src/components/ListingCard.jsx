import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { BedDouble, MapPin, Users } from 'lucide-react'
import SafeImg from './ui/SafeImg'
import SaveButton from './SaveButton'
import { formatPrice } from '../utils/formatPrice'
import { typeLabel } from '../lib/utils'

export default function ListingCard({ listing, onHover }) {
  const { id, title, images, price, type, bedrooms, maxGuests, place } = listing

  return (
    <article
      className="card group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl shadow-violet-200/60"
      onMouseEnter={() => onHover?.(id)}
      onMouseLeave={() => onHover?.(null)}
    >
      <div className="relative">
        <Swiper modules={[Pagination]} pagination={{ clickable: true }} className="h-52 border-b border-slate-200">
          {images.slice(0, 5).map((image) => (
            <SwiperSlide key={image.publicId || image.url}>
              <Link to={`/listing/${id}`} aria-label={title}>
                <SafeImg src={image.url} alt={title} className="h-52 w-full object-cover" />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <span className="absolute left-3 top-3 z-10 rounded-full border border-slate-200 bg-violet-100 px-3 py-0.5 text-xs font-bold">
          {typeLabel(type)}
        </span>
        <div className="absolute right-3 top-3 z-10"><SaveButton id={id} /></div>
      </div>

      <div className="p-4">
        <Link to={`/listing/${id}`}>
          <h3 className="line-clamp-1 text-lg font-bold">{title}</h3>
        </Link>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><MapPin size={14} /> {place}</p>
        <div className="mt-3 flex items-center justify-between">
          <p className="flex items-center gap-3 text-sm text-slate-600">
            <span className="flex items-center gap-1"><Users size={14} /> {maxGuests}</span>
            <span className="flex items-center gap-1"><BedDouble size={14} /> {bedrooms}</span>
          </p>
          <p><span className="text-lg font-bold">{formatPrice(price)}</span> <span className="text-sm text-slate-600">/ night</span></p>
        </div>
      </div>
    </article>
  )
}
