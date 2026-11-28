import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { propertyApi } from '../../api/property.api'
import { adminApi } from '../../api/admin.api'
import { mapListing } from '../../utils/propertyMapper'
import { trackStatus } from '../trackStatus'

// Public listings (home, explore, saved)
export const fetchListings = createAsyncThunk('listings/fetchListings', async (params) => {
  const { properties } = await propertyApi.list(params)
  return properties.map(mapListing)
})

// One listing for the details and checkout pages
export const fetchListing = createAsyncThunk('listings/fetchListing', async (id) => {
  const { property } = await propertyApi.get(id)
  return mapListing(property)
})

// The host's own listings, in every status
export const fetchMyListings = createAsyncThunk('listings/fetchMyListings', async () => {
  const { properties } = await propertyApi.mine()
  return properties.map(mapListing)
})

// Create when id is missing, update when it is there
export const saveListing = createAsyncThunk('listings/saveListing', async ({ id, form }) => {
  return id ? propertyApi.update(id, form) : propertyApi.create(form)
})

export const hideListing = createAsyncThunk('listings/hideListing', async (id) => {
  await propertyApi.hide(id)
  return { id, status: 'UNAVAILABLE' }
})

export const resubmitListing = createAsyncThunk('listings/resubmitListing', async (id) => {
  await propertyApi.update(id, { status: 'DRAFT' })
  return { id, status: 'DRAFT' }
})

// Admin: every listing in every status
export const fetchAdminListings = createAsyncThunk('listings/fetchAdminListings', async () => {
  const { properties } = await adminApi.properties()
  return properties.map(mapListing)
})

export const changeListingStatus = createAsyncThunk('listings/changeListingStatus', async ({ id, status }) => {
  await adminApi.setPropertyStatus(id, status)
  return { id, status }
})

const setStatusIn = (list, { id, status }) => {
  const item = list.find((l) => l.id === id)
  if (item) item.status = status
}

const listingsSlice = createSlice({
  name: 'listings',
  initialState: {
    list: [], listStatus: 'idle', listError: '',
    current: null, currentStatus: 'idle', currentError: '',
    mine: [], mineStatus: 'idle', mineError: '',
    admin: [], adminStatus: 'idle', adminError: '',
  },
  extraReducers: (builder) => {
    trackStatus(builder, fetchListings, 'list', (state, action) => { state.list = action.payload })
    trackStatus(builder, fetchListing, 'current', (state, action) => { state.current = action.payload })
    trackStatus(builder, fetchMyListings, 'mine', (state, action) => { state.mine = action.payload })
    trackStatus(builder, fetchAdminListings, 'admin', (state, action) => { state.admin = action.payload })

    builder
      .addCase(hideListing.fulfilled, (state, action) => setStatusIn(state.mine, action.payload))
      .addCase(resubmitListing.fulfilled, (state, action) => setStatusIn(state.mine, action.payload))
      .addCase(changeListingStatus.fulfilled, (state, action) => setStatusIn(state.admin, action.payload))
  },
})

export default listingsSlice.reducer
