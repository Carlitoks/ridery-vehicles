const { errorResponse } = require('../utils/responses')

// global error handler
const errorMiddleware = (err, req, res, next) => {
  console.error('Error:', err)

  // mongoose validation
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message)
    return errorResponse(res, 400, 'Error de validación', errors)
  }

  // duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0]
    return errorResponse(res, 400, `El ${field} ya existe`)
  }

  // invalid objectid
  if (err.name === 'CastError') {
    return errorResponse(res, 400, 'ID inválido')
  }

  // jwt errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return errorResponse(res, 401, 'Error de autenticación')
  }

  // joi validation
  if (err.isJoi) {
    const errors = err.details.map(d => d.message)
    return errorResponse(res, 400, 'Error de validación', errors)
  }

  // custom error with statusCode
  if (err.statusCode) {
    return errorResponse(res, err.statusCode, err.message)
  }

  // default
  return errorResponse(res, 500, 'Error interno del servidor')
}

module.exports = errorMiddleware
