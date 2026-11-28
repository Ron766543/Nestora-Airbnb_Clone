import { useSelector } from 'react-redux'

// Handy shortcuts for "who is logged in"
export default function useAuth() {
  const { user, ready } = useSelector((state) => state.auth)

  return {
    user,
    ready,
    role: user?.role,
    isLoggedIn: Boolean(user),
    isGuest: user?.role === 'guest',
    isHost: user?.role === 'host',
    isAdmin: user?.role === 'admin',
  }
}
