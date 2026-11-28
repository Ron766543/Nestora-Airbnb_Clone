import api from './axios'

export const userApi = {
  updateProfile: (form) => api.patch('/users/me', form),
}
