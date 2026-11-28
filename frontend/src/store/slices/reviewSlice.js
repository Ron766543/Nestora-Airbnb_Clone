import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { reviewApi } from '../../api/review.api'
import { trackStatus } from '../trackStatus'

// Reviews and the rating summary of one property
export const fetchPropertyReviews = createAsyncThunk('review/fetchPropertyReviews', async (id) => {
  const [summary, list] = await Promise.all([reviewApi.summary(id), reviewApi.forProperty(id)])
  return { id, summary, reviews: list.reviews }
})

export const fetchMyReviews = createAsyncThunk('review/fetchMyReviews', async () => {
  const { reviews } = await reviewApi.mine()
  return reviews
})

export const createReview = createAsyncThunk('review/createReview', async (form) => reviewApi.create(form))

const reviewSlice = createSlice({
  name: 'review',
  initialState: { byProperty: {}, mine: [], mineStatus: 'idle', mineError: '' },
  extraReducers: (builder) => {
    builder.addCase(fetchPropertyReviews.fulfilled, (state, action) => {
      const { id, summary, reviews } = action.payload
      state.byProperty[id] = { summary, reviews }
    })

    trackStatus(builder, fetchMyReviews, 'mine', (state, action) => { state.mine = action.payload })
  },
})

export default reviewSlice.reducer
