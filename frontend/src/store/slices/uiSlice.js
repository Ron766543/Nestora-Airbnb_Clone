import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { toast: '', toastId: 0, exploreView: 'list' },
  reducers: {
    showToast(state, action) {
      state.toast = action.payload
      state.toastId = Date.now()
    },
    hideToast(state) {
      state.toast = ''
    },
    setExploreView(state, action) {
      state.exploreView = action.payload
    },
  },
})

export const { showToast, hideToast, setExploreView } = uiSlice.actions
export default uiSlice.reducer
