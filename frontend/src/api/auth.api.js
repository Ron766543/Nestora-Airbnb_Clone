import api from './axios'

export const authApi = {
  // form is a FormData because the profile photo is a file
  register: (form) => api.post('/auth/register', form),
  verifyEmail: (email, otp) => api.post('/auth/verify-email', { email, otp }),
  login: (form) => api.post('/auth/login', form),
  adminLogin: (form) => api.post('/auth/admin-login', form),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/get-me'),
  forgotPassword: (email) => api.post('/auth/forget-password', { email }),
  verifyResetOtp: (email, otp) => api.post('/auth/verify-otp', { email, otp }),
  resetPassword: (form) => api.post('/auth/reset-password', form),
}
