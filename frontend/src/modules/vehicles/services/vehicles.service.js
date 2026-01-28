import api from '@/shared/utils/api'

export default {
  list(params = {}) {
    return api.get('/vehicles', { params })
  },

  getById(id) {
    return api.get(`/vehicles/${id}`)
  },

  create(data) {
    return api.post('/vehicles', data)
  },

  update(id, data) {
    return api.put(`/vehicles/${id}`, data)
  },

  updateStatus(id, status) {
    return api.patch(`/vehicles/${id}/status`, { status })
  },

  delete(id) {
    return api.delete(`/vehicles/${id}`)
  },

  getOptions() {
    return api.get('/vehicles/options')
  }
}
