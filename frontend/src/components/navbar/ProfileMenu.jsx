import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { LogIn, LogOut, UserRound, UserRoundPlus } from 'lucide-react'
import { TiThMenu } from 'react-icons/ti'
import useAuth from '../../hooks/useAuth'
import { logout } from '../../store/slices/authSlice'
import { showToast } from '../../store/slices/uiSlice'

const menuLink =
  'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:bg-violet-50 hover:text-violet-700'

// The round menu button on the right of the navbar and the dropdown it opens
export default function ProfileMenu({ links }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [openPath, setOpenPath] = useState(null)
  const open = openPath === pathname
  const box = useRef(null)

  useEffect(() => {
    if (!open) return
    const closeOnOutsideClick = (e) => { if (!box.current?.contains(e.target)) setOpenPath(null) }
    const closeOnEscape = (e) => { if (e.key === 'Escape') setOpenPath(null) }
    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const handleLogout = async () => {
    await dispatch(logout())
    dispatch(showToast('You are logged out'))
    navigate('/')
  }

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpenPath(open ? null : pathname)}
        className="group ml-3 flex h-9 cursor-pointer items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 py-2 shadow-md shadow-slate-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-200/40"
        aria-label="Open profile menu"
        aria-expanded={open}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition-colors duration-300 group-hover:bg-violet-50 group-hover:text-violet-600">
          <TiThMenu className="text-xl" aria-hidden="true" />
        </span>
        {user?.profileImage ? (
          <img src={user.profileImage} alt={user.name} className="ml-2 h-9 w-9 rounded-full border-2 border-white object-cover shadow-sm ring-1 ring-slate-200" />
        ) : (
          <span
            className="ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-linear-to-br from-violet-200 via-violet-300 to-indigo-500 text-sm font-bold text-white shadow-sm ring-1 ring-slate-200"
            role="img"
            aria-label="Profile image"
          >
            {user?.name?.[0]?.toUpperCase()}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-14 w-64 animate-page rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-violet-200/50">
          {user && (
            <div className="px-3 py-2">
              <p className="truncate font-bold text-slate-900">{user.name}</p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          )}

          {/* On small screens the main links live in here too */}
          <div className="border-slate-100 lg:hidden">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className={menuLink}>{link.label}</Link>
            ))}
          </div>

          <div className="mt-1 border-t border-slate-100 pt-1">
            {user ? (
              <>
                <Link to="/profile" className={menuLink}><UserRound size={16} /> My profile</Link>
                <button onClick={handleLogout} className={`${menuLink} w-full`}><LogOut size={16} /> Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" className={menuLink}><LogIn size={16} /> Log in</Link>
                <Link to="/register" className={menuLink}><UserRoundPlus size={16} /> Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
