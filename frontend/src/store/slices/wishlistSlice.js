import { createSlice } from '@reduxjs/toolkit'

// Saved stays are only kept in this browser, the backend has no wishlist
const storageKey = (userId) => `stayz-saved-${userId}`

const readSaved = (userId) => {
  try {
    return JSON.parse(localStorage.getItem(storageKey(userId))) || []
  } catch {
    return []
  }
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { userId: null, ids: [] },
  reducers: {
    loadWishlist(state, action) {
      state.userId = action.payload
      state.ids = action.payload ? readSaved(action.payload) : []
    },
    toggleWishlist(state, action) {
      if (!state.userId) return
      const id = action.payload
      state.ids = state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id]
      localStorage.setItem(storageKey(state.userId), JSON.stringify(state.ids))
    },
  },
})

export const { loadWishlist, toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
