import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '../services/auth.service'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  const register = async (userData) => {
    loading.value = true
    error.value = null
    try {
      const res = await authService.register(userData)
      user.value = res.data.data.user
      token.value = res.data.data.token
      localStorage.setItem('token', res.data.data.token)
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al registrar'
      throw e
    } finally {
      loading.value = false
    }
  }

  const login = async (credentials) => {
    loading.value = true
    error.value = null
    try {
      const res = await authService.login(credentials)
      user.value = res.data.data.user
      token.value = res.data.data.token
      localStorage.setItem('token', res.data.data.token)
      return res
    } catch (e) {
      error.value = e.response?.data?.message || 'Error al iniciar sesión'
      throw e
    } finally {
      loading.value = false
    }
  }

  const fetchUser = async () => {
    if (!token.value) return

    loading.value = true
    try {
      const res = await authService.getMe()
      user.value = res.data.data
    } catch (e) {
      // token invalido, limpiar estado
      logout()
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  const clearError = () => {
    error.value = null
  }

  // init: si hay token guardado, cargar user
  if (token.value) {
    fetchUser()
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    register,
    login,
    logout,
    fetchUser,
    clearError
  }
})
