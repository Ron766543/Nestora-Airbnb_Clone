import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authApi } from '../../api/auth.api'
import { userApi } from '../../api/user.api'
import { adminApi } from '../../api/admin.api'
import { refreshAccessToken, setAccessToken } from '../../api/axios'
import { trackStatus } from '../trackStatus'

// Runs once when the app opens: if the refresh cookie is still valid, log the person back in
export const restoreSession = createAsyncThunk('auth/restoreSession', async () => {
  const token = await refreshAccessToken()
  if (!token) return null
  const { user } = await authApi.me()
  return user
})

export const login = createAsyncThunk('auth/login', async (form) => {
  const { accessToken } = await authApi.login(form)
  setAccessToken(accessToken)
  const { user } = await authApi.me()
  return user
})

export const loginAdmin = createAsyncThunk('auth/loginAdmin', async (form) => {
  const { accessToken } = await authApi.adminLogin(form)
  setAccessToken(accessToken)
  const { user } = await authApi.me()
  return user
})

export const logout = createAsyncThunk('auth/logout', async () => {
  try {
    await authApi.logout()
  } catch {
    // Even if the server call fails we still want to clear the local session
  }
  setAccessToken(null)
})

export const updateProfile = createAsyncThunk('auth/updateProfile', async (form) => {
  const { user } = await userApi.updateProfile(form)
  return user
})

// Admin: the user list lives here too
export const fetchUsers = createAsyncThunk('auth/fetchUsers', async () => {
  const { users } = await adminApi.users()
  return users
})

export const changeUserStatus = createAsyncThunk('auth/changeUserStatus', async ({ id, status }) => {
  await adminApi.setUserStatus(id, status)
  return { id, status }
})

export const removeUser = createAsyncThunk('auth/removeUser', async (id) => {
  await adminApi.deleteUser(id)
  return id
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, ready: false, users: [], usersStatus: 'idle', usersError: '' },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.user = action.payload
        state.ready = true
      })
      .addCase(restoreSession.rejected, (state) => {
        state.ready = true
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = { ...state.user, ...action.payload }
      })
      .addCase(changeUserStatus.fulfilled, (state, action) => {
        const user = state.users.find((u) => u._id === action.payload.id)
        if (user) user.status = action.payload.status
      })
      .addCase(removeUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u._id !== action.payload)
      })

    trackStatus(builder, fetchUsers, 'users', (state, action) => {
      state.users = action.payload
    })
  },
})

export default authSlice.reducer
