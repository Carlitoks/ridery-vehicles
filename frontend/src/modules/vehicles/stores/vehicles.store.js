import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import vehiclesService from '../services/vehicles.service'

export const useVehiclesStore = defineStore('vehicles', () => {
  const vehicles = ref([])
  const currentVehicle = ref(null)
  const pagination = reactive({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  })
  const options = reactive({
    brands: [],
    statuses: [],
    statusLabels: {}
  })
  const loading = ref(false)
  const error = ref(null)

  const fetchVehicles = async (params = {}) => {
    loading.value = true
    error.value = null
    try {
      const res = await vehiclesService.list({
        page: pagination.page,
        limit: pagination.limit,
        ...params
      })
      vehicles.value = res.data.data.vehicles
      Object.assign(pagination, res.data.data.pagination)
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al cargar vehículos'
      throw e
    } finally {
      loading.value = false
    }
  }

  const fetchVehicle = async (id) => {
    loading.value = true
    error.value = null
    try {
      const res = await vehiclesService.getById(id)
      currentVehicle.value = res.data.data
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al cargar vehículo'
      throw e
    } finally {
      loading.value = false
    }
  }

  const createVehicle = async (data) => {
    loading.value = true
    error.value = null
    try {
      const res = await vehiclesService.create(data)
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al crear vehículo'
      throw e
    } finally {
      loading.value = false
    }
  }

  const updateVehicle = async (id, data) => {
    loading.value = true
    error.value = null
    try {
      const res = await vehiclesService.update(id, data)
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al actualizar'
      throw e
    } finally {
      loading.value = false
    }
  }

  const updateStatus = async (id, status) => {
    loading.value = true
    error.value = null
    try {
      const res = await vehiclesService.updateStatus(id, status)
      // actualizar en la lista
      const idx = vehicles.value.findIndex(v => v._id === id)
      if (idx !== -1) {
        vehicles.value[idx] = res.data.data
      }
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al cambiar estado'
      throw e
    } finally {
      loading.value = false
    }
  }

  const deleteVehicle = async (id) => {
    loading.value = true
    error.value = null
    try {
      await vehiclesService.delete(id)
      vehicles.value = vehicles.value.filter(v => v._id !== id)
      pagination.total--
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al eliminar'
      throw e
    } finally {
      loading.value = false
    }
  }

  const fetchOptions = async () => {
    try {
      const res = await vehiclesService.getOptions()
      Object.assign(options, res.data.data)
    } catch (e) {
      console.error('Error loading options:', e)
    }
  }

  const setPage = (page) => {
    pagination.page = page
  }

  const setLimit = (limit) => {
    pagination.limit = limit
    pagination.page = 1 // reset page
  }

  const clearError = () => {
    error.value = null
  }

  return {
    vehicles,
    currentVehicle,
    pagination,
    options,
    loading,
    error,
    fetchVehicles,
    fetchVehicle,
    createVehicle,
    updateVehicle,
    updateStatus,
    deleteVehicle,
    fetchOptions,
    setPage,
    setLimit,
    clearError
  }
})
