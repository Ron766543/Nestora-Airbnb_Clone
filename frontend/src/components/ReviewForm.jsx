import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Star } from 'lucide-react'
import ErrorNote from './ui/ErrorNote'
import { createReview } from '../store/slices/reviewSlice'

export default function ReviewForm({ bookingId, onDone }) {
  const dispatch = useDispatch()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await dispatch(createReview({ bookingId, rating, comment })).unwrap()
      onDone()
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3 rounded-2xl bg-violet-100 p-4">
      <div className="flex gap-1" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`} aria-checked={rating === n} role="radio">
            <Star size={26} fill={n <= rating ? '#f59e0b' : 'none'} />
          </button>
        ))}
      </div>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} rows={3} placeholder="What was your stay like?" className="input" />
      <ErrorNote message={error} />
      <button disabled={saving} className="btn btn-green py-1.5! text-sm">{saving ? 'Sending' : 'Send review'}</button>
    </form>
  )
}
