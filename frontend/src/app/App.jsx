import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Toast from '../components/ui/Toast'
import SmoothScroll from '../components/ui/SmoothScroll'
import AppRoutes from './routes'
import useAuth from '../hooks/useAuth'
import { restoreSession } from '../store/slices/authSlice'
import { loadWishlist } from '../store/slices/wishlistSlice'
import { getLenis } from '../lib/lenis'

export default function App() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const { user } = useAuth()

  // Check once whether the person is still logged in
  useEffect(() => {
    dispatch(restoreSession())
  }, [dispatch])

  // Each guest has their own saved list
  useEffect(() => {
    dispatch(loadWishlist(user?.id))
  }, [user?.id, dispatch])

  // Start every page at the top
  useEffect(() => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main key={pathname} className="min-h-[70vh] animate-page pt-20">
        <AppRoutes />
      </main>
      <Footer />
      <Toast />
    </>
  )
}
