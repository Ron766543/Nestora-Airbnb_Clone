// Every list in the store has a status ('idle', 'loading', 'ready', 'failed') and an error message.
// This adds the three cases for one thunk so each slice does not repeat them.
export const trackStatus = (builder, thunk, name, onDone) => {
  builder
    .addCase(thunk.pending, (state) => {
      state[`${name}Status`] = 'loading'
      state[`${name}Error`] = ''
    })
    .addCase(thunk.fulfilled, (state, action) => {
      state[`${name}Status`] = 'ready'
      onDone(state, action)
    })
    .addCase(thunk.rejected, (state, action) => {
      state[`${name}Status`] = 'failed'
      state[`${name}Error`] = action.error.message
    })
}

export const isLoading = (status) => status === 'idle' || status === 'loading'
