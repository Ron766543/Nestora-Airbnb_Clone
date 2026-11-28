import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { bookingApi } from '../../api/booking.api'
import { adminApi } from '../../api/admin.api'
import { mapBooking } from '../../utils/propertyMapper'
import { trackStatus } from '../trackStatus'

export const fetchMyBookings = createAsyncThunk('booking/fetchMyBookings', async () => {
  const { bookings } = await bookingApi.mine()
  return bookings.map(mapBooking)
})

export const fetchHostBookings = createAsyncThunk('booking/fetchHostBookings', async () => {
  const { bookings } = await bookingApi.forHost()
  return bookings.map(mapBooking)
})

export const fetchAllBookings = createAsyncThunk('booking/fetchAllBookings', async () => {
  const { bookings } = await adminApi.bookings()
  return bookings.map(mapBooking)
})

export const createBooking = createAsyncThunk('booking/createBooking', async (form) => bookingApi.create(form))

// Each action below returns the id and the status the booking now has
export const cancelBooking = createAsyncThunk('booking/cancelBooking', async (id) => {
  await bookingApi.cancel(id)
  return { id, status: 'CANCELLED' }
})

export const confirmBooking = createAsyncThunk('booking/confirmBooking', async (id) => {
  await bookingApi.confirm(id)
  return { id, status: 'CONFIRMED' }
})

export const declineBooking = createAsyncThunk('booking/declineBooking', async (id) => {
  await bookingApi.decline(id)
  return { id, status: 'CANCELLED' }
})

export const completeBooking = createAsyncThunk('booking/completeBooking', async (id) => {
  await bookingApi.complete(id)
  return { id, status: 'COMPLETED' }
})

const setStatusIn = (state, { id, status }) => {
  const lists = [state.mine, state.host]
  lists.forEach((list) => {
    const booking = list.find((b) => b.id === id)
    if (booking) booking.status = status
  })
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    mine: [], mineStatus: 'idle', mineError: '',
    host: [], hostStatus: 'idle', hostError: '',
    all: [], allStatus: 'idle', allError: '',
  },
  extraReducers: (builder) => {
    trackStatus(builder, fetchMyBookings, 'mine', (state, action) => { state.mine = action.payload })
    trackStatus(builder, fetchHostBookings, 'host', (state, action) => { state.host = action.payload })
    trackStatus(builder, fetchAllBookings, 'all', (state, action) => { state.all = action.payload })

    const statusChanges = [cancelBooking, confirmBooking, declineBooking, completeBooking]
    statusChanges.forEach((thunk) => {
      builder.addCase(thunk.fulfilled, (state, action) => setStatusIn(state, action.payload))
    })
  },
})

export default bookingSlice.reducer
