const authService = require('../services/auth.service')
const { successResponse } = require('../utils/responses')

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body)
    return successResponse(res, 201, 'Usuario registrado', result)
  } catch (error) {
    next(error)
  }
}

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const result = await authService.login(email, password)
    return successResponse(res, 200, 'Login exitoso', result)
  } catch (error) {
    next(error)
  }
}

// GET /api/auth/me
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user.id)
    return successResponse(res, 200, 'Usuario obtenido', user)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  register,
  login,
  getMe
}
