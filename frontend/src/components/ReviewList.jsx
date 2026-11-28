import { Star } from 'lucide-react'
import Avatar from './ui/Avatar'
import { formatDate } from '../utils/formatDate'

export function Stars({ value, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} fill={n <= value ? '#f59e0b' : 'none'} />
      ))}
    </span>
  )
}

export default function ReviewList({ reviews }) {
  if (reviews.length === 0) return <p className="text-slate-600">No reviews yet. Be the first after your stay.</p>

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {reviews.map((r) => (
        <li key={r._id} className="card p-4">
          <div className="flex items-center gap-3">
            <Avatar name={r.guest?.name} src={r.guest?.profileImage} />
            <div>
              <p className="font-bold">{r.guest?.name || 'Guest'}</p>
              <p className="text-xs text-slate-500">{formatDate(r.createdAt)}</p>
            </div>
            <div className="ml-auto"><Stars value={r.rating} /></div>
          </div>
          {r.comment && <p className="mt-3 text-sm">{r.comment}</p>}
        </li>
      ))}
    </ul>
  )
}
