const jwt = require('jsonwebtoken')
const jwtConfig = require('../config/jwt')
const { errorResponse } = require('../utils/responses')
const User = require('../models/User')

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 401, 'Token no proporcionado')
    }

    const token = authHeader.split(' ')[1]

    // verify and decode
    const decoded = jwt.verify(token, jwtConfig.secret)

    // check user exists
    const user = await User.findById(decoded.id)
    if (!user) {
      return errorResponse(res, 401, 'Usuario no existe')
    }

    req.user = {
      id: user._id,
      email: user.email,
      name: user.name
    }

    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return errorResponse(res, 401, 'Token expirado')
    }
    if (error.name === 'JsonWebTokenError') {
      return errorResponse(res, 401, 'Token inválido')
    }
    return errorResponse(res, 401, 'Error de autenticación')
  }
}

module.exports = authMiddleware
