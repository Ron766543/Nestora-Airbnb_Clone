import { Link } from 'react-router-dom'
import { Check, EyeOff } from 'lucide-react'
import SafeImg from './ui/SafeImg'
import StatusPill from './ui/StatusPill'
import { formatPrice } from '../utils/formatPrice'
import { listingStatus } from '../lib/utils'

export default function AdminListingCard({ listing, onDecide }) {
  const { id, title, cover, price, status, place, host } = listing

  return (
    <article className="card overflow-hidden">
      <SafeImg src={cover} alt="" className="h-40 w-full border-b border-slate-200 object-cover" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold leading-snug">{title}</h2>
          <StatusPill info={listingStatus[status]} />
        </div>
        <p className="mt-1 text-sm text-slate-600">{place} - {formatPrice(price)} / night - host {host?.name}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {status !== 'PUBLISHED' && <button onClick={() => onDecide(listing, 'PUBLISHED')} className="btn btn-green py-1.5! text-sm"><Check size={15} /> Approve</button>}
          {status !== 'UNAVAILABLE' && <button onClick={() => onDecide(listing, 'UNAVAILABLE')} className="btn btn-red py-1.5! text-sm"><EyeOff size={15} /> {status === 'DRAFT' ? 'Reject' : 'Take down'}</button>}
          {status === 'PUBLISHED' && <Link to={`/listing/${id}`} className="btn py-1.5! text-sm">View</Link>}
        </div>
      </div>
    </article>
  )
}
