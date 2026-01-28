const jwt = require('jsonwebtoken')
const User = require('../models/User')
const jwtConfig = require('../config/jwt')

const register = async (userData) => {
  const { name, email, password } = userData

  // check if email taken
  const existing = await User.findOne({ email })
  if (existing) {
    const err = new Error('El correo electrónico ya está registrado')
    err.statusCode = 400
    throw err
  }

  const user = await User.create({ name, email, password })
  const token = generateToken(user._id)

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    },
    token
  }
}

const login = async (email, password) => {
  const user = await User.findOne({ email }).select('+password')

  if (!user) {
    const err = new Error('Credenciales inválidas')
    err.statusCode = 401
    throw err
  }

  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    const err = new Error('Credenciales inválidas')
    err.statusCode = 401
    throw err
  }

  const token = generateToken(user._id)

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    },
    token
  }
}

const getMe = async (userId) => {
  const user = await User.findById(userId)

  if (!user) {
    const err = new Error('Usuario no encontrado')
    err.statusCode = 404
    throw err
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  }
}

function generateToken(userId) {
  return jwt.sign(
    { id: userId },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn }
  )
}

module.exports = {
  register,
  login,
  getMe
}
