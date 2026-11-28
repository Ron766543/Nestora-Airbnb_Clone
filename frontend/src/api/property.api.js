import api from './axios'

export const propertyApi = {
  list: (params) => api.get('/properties', { params }),
  get: (id) => api.get(`/properties/${id}`),
  mine: () => api.get('/properties/host/me'),
  create: (form) => api.post('/properties/create', form),
  update: (id, form) => api.patch(`/properties/${id}`, form),
  hide: (id) => api.delete(`/properties/${id}`),
}
