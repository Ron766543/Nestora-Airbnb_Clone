import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FaSearch } from 'react-icons/fa'
import logo from '../assets/logo.png'
import NavItem from './navbar/NavItem'
import ProfileMenu from './navbar/ProfileMenu'
import useAuth from '../hooks/useAuth'

// Which links each kind of visitor sees
const linksFor = (role) => {
  if (role === 'host') {
    return [
      { to: '/host', label: 'Dashboard', end: true },
      { to: '/host/listings', label: 'My listings' },
      { to: '/host/bookings', label: 'Bookings' },
    ]
  }
  if (role === 'admin') {
    return [
      { to: '/admin', label: 'Overview', end: true },
      { to: '/admin/users', label: 'Users' },
      { to: '/admin/listings', label: 'Listings' },
    ]
  }
  return [
    { to: '/become-host', label: 'Become host' },
    { to: '/trips', label: 'Trips' },
    { to: '/wishlist', label: 'Wishlists' },
  ]
}

const Navbar = () => {
  const { role } = useAuth()
  const savedCount = useSelector((state) => state.wishlist.ids.length)
  const links = linksFor(role)

  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between gap-4 bg-slate-100/95 px-3 py-2 shadow-sm shadow-slate-900/5 backdrop-blur">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="Stayz logo" className="h-22 w-auto" />
      </Link>

      <Link
        to="/explore"
        className="group hidden w-55 cursor-pointer items-center gap-4 rounded-3xl px-4 py-2 font-sans text-lg text-slate-800 transition-all duration-500 ease-in-out hover:-translate-y-0.5 hover:bg-violet-500 hover:text-white hover:shadow-lg hover:shadow-violet-300/60 lg:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-violet-600 transition-all duration-500 ease-in-out group-hover:rotate-12 group-hover:scale-110 group-hover:bg-white">
          <FaSearch className="text-base" />
        </span>
        <span className="font-semibold transition-transform duration-300 ease-in-out group-hover:translate-x-5 group-hover:delay-200">
          Explore
        </span>
      </Link>

      <div className="flex items-center gap-8 px-2 font-semibold lg:px-8">
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavItem key={link.to} to={link.to} end={link.end}>
              {link.label}
              {link.to === '/wishlist' && savedCount > 0 && (
                <span className="ml-2 rounded-full bg-violet-600 px-2 py-0.5 text-xs text-white">{savedCount}</span>
              )}
            </NavItem>
          ))}
        </div>

        <ProfileMenu links={[{ to: '/explore', label: 'Explore stays' }, ...links]} />
      </div>
    </nav>
  )
}

export default Navbar
