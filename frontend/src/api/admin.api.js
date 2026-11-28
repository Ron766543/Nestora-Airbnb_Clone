import api from './axios'

export const adminApi = {
  users: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  setUserStatus: (id, status) => api.patch(`/admin/users/${id}/status`, { status }),
  properties: () => api.get('/admin/properties'),
  setPropertyStatus: (id, status) => api.patch(`/admin/properties/${id}/status`, { status }),
  bookings: () => api.get('/admin/bookings'),
}
