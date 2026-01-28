const Joi = require('joi')

const registerSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.empty': 'El nombre es requerido',
      'string.min': 'El nombre debe tener al menos 2 caracteres',
      'string.max': 'El nombre no puede exceder 100 caracteres',
      'any.required': 'El nombre es requerido'
    }),
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'El correo electrónico es requerido',
      'string.email': 'Por favor ingrese un correo electrónico válido',
      'any.required': 'El correo electrónico es requerido'
    }),
  password: Joi.string()
    .min(8)
    .required()
    .messages({
      'string.empty': 'La contraseña es requerida',
      'string.min': 'La contraseña debe tener al menos 8 caracteres',
      'any.required': 'La contraseña es requerida'
    })
})

const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'El correo electrónico es requerido',
      'string.email': 'Por favor ingrese un correo electrónico válido',
      'any.required': 'El correo electrónico es requerido'
    }),
  password: Joi.string()
    .required()
    .messages({
      'string.empty': 'La contraseña es requerida',
      'any.required': 'La contraseña es requerida'
    })
})

module.exports = {
  registerSchema,
  loginSchema
}
