import { configureStore } from '@reduxjs/toolkit'
import auth from './slices/authSlice'
import listings from './slices/listingsSlice'
import booking from './slices/bookingSlice'
import review from './slices/reviewSlice'
import wishlist from './slices/wishlistSlice'
import filters from './slices/filtersSlice'
import ui from './slices/uiSlice'

export const store = configureStore({
  reducer: { auth, listings, booking, review, wishlist, filters, ui },
})
