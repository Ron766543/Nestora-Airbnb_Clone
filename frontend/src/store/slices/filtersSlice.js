import { createSlice } from '@reduxjs/toolkit'

const emptyFilters = { city: '', propertyType: '', guests: '', minPrice: '', maxPrice: '' }

const filtersSlice = createSlice({
  name: 'filters',
  initialState: emptyFilters,
  reducers: {
    // change some filters and keep the rest
    setFilters: (state, action) => ({ ...state, ...action.payload }),
    // start fresh with only these filters (used when a link or the search bar sends you to Explore)
    replaceFilters: (state, action) => ({ ...emptyFilters, ...action.payload }),
    clearFilters: () => emptyFilters,
  },
})

export const { setFilters, replaceFilters, clearFilters } = filtersSlice.actions
export default filtersSlice.reducer
