import api from './axios'

export const bookingApi = {
  create: (form) => api.post('/bookings/create', form),
  mine: () => api.get('/bookings/my'),
  forHost: () => api.get('/bookings/host'),
  cancel: (id) => api.patch(`/bookings/${id}/cancel`),
  confirm: (id) => api.patch(`/bookings/${id}/confirm`),
  // decline: (id) => api.patch(`/bookings/${id}/decline`),
  complete: (id) => api.patch(`/bookings/${id}/complete`),
}
