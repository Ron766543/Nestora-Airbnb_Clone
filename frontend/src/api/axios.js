import axios from 'axios'

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '')
const apiUrl = configuredApiUrl || (import.meta.env.DEV
  ? ''
  : 'https://nestora-airbnb-clone-backend.onrender.com')
const baseURL = `${apiUrl}/api`

// The access token lives in memory only. The refresh token is an httpOnly cookie set by the server.
let accessToken = null

export const setAccessToken = (token) => {
  accessToken = token
}

const api = axios.create({ baseURL, withCredentials: true })

// Returns a fresh access token, or null when the person is not logged in
export const refreshAccessToken = async () => {
  try {
    const response = await axios.post(`${baseURL}/auth/refresh-token`, null, { withCredentials: true })
    accessToken = response.data.accessToken
    return accessToken
  } catch {
    return null
  }
}

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

api.interceptors.response.use(
  // Every call gives back just the data, not the whole axios response
  (response) => response.data,

  async (error) => {
    const original = error.config
    const expired = error.response?.status === 401 && accessToken && !original?._retried
    const isAuthCall = original?.url?.startsWith('/auth/')

    // Access tokens only last 15 minutes, so renew once and repeat the call
    if (expired && !isAuthCall) {
      original._retried = true
      const token = await refreshAccessToken()
      if (token) {
        original.headers.Authorization = `Bearer ${token}`
        return api(original)
      }
    }

    const message = error.response?.data?.message
      || (error.response?.status === 404
        ? `API route not found. Check that the backend is running and VITE_API_URL points to the correct server.`
        : error.response?.status === 502 || error.code === 'ERR_NETWORK'
        ? `Unable to reach the API at ${baseURL}. Check VITE_API_URL and the backend server.`
        : 'Something went wrong. Please try again.')

    return Promise.reject(new Error(message))
  }
)

export default api
