import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart } from 'lucide-react'
import useAuth from '../hooks/useAuth'
import { toggleWishlist } from '../store/slices/wishlistSlice'
import { showToast } from '../store/slices/uiSlice'

export default function SaveButton({ id }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isGuest } = useAuth()
  const saved = useSelector((state) => state.wishlist.ids.includes(id))

  // Hosts and admins do not have a saved list
  if (user && !isGuest) return null

  const handleClick = () => {
    if (!user) return navigate('/login')
    dispatch(toggleWishlist(id))
    dispatch(showToast(saved ? 'Removed from saved' : 'Saved for later'))
  }

  return (
    <button
      onClick={handleClick}
      aria-label={saved ? 'Remove from saved' : 'Save this stay'}
      aria-pressed={saved}
      className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 transition hover:scale-110 bg-white shadow-md shadow-slate-900/10 ${saved ? 'text-rose-500' : 'text-slate-700'}`}
    >
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}
