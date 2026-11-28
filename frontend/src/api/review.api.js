import api from './axios'

export const reviewApi = {
  forProperty: (id) => api.get(`/reviews/property/${id}`),
  summary: (id) => api.get(`/reviews/property/${id}/summary`),
  create: (form) => api.post('/reviews/create', form),
  mine: () => api.get('/reviews/my'),
}
