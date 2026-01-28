import api from '@/shared/utils/api'

export default {
  register(userData) {
    return api.post('/auth/register', userData)
  },

  login(credentials) {
    return api.post('/auth/login', credentials)
  },

  getMe() {
    return api.get('/auth/me')
  }
}
