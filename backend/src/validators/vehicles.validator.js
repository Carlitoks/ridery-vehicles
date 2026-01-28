const Joi = require('joi')

const BRANDS = [
  'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan',
  'Hyundai', 'Kia', 'Mazda', 'Volkswagen', 'BMW'
]

const STATUSES = ['disponible', 'en_mantenimiento', 'en_servicio']

const currentYear = new Date().getFullYear()

const createVehicleSchema = Joi.object({
  brand: Joi.string()
    .valid(...BRANDS)
    .required()
    .messages({
      'string.empty': 'La marca es requerida',
      'any.only': 'Marca no válida',
      'any.required': 'La marca es requerida'
    }),
  model: Joi.string()
    .min(1)
    .max(50)
    .required()
    .messages({
      'string.empty': 'El modelo es requerido',
      'string.max': 'Modelo muy largo',
      'any.required': 'El modelo es requerido'
    }),
  year: Joi.number()
    .integer()
    .min(2000)
    .max(currentYear + 1)
    .required()
    .messages({
      'number.base': 'El año debe ser número',
      'number.integer': 'El año debe ser entero',
      'number.min': 'Año mínimo 2000',
      'number.max': `Año máximo ${currentYear + 1}`,
      'any.required': 'El año es requerido'
    }),
  status: Joi.string()
    .valid(...STATUSES)
    .default('disponible')
    .messages({
      'any.only': 'Estado no válido'
    })
})

const updateVehicleSchema = Joi.object({
  brand: Joi.string()
    .valid(...BRANDS)
    .messages({ 'any.only': 'Marca no válida' }),
  model: Joi.string()
    .min(1)
    .max(50)
    .messages({ 'string.max': 'Modelo muy largo' }),
  year: Joi.number()
    .integer()
    .min(2000)
    .max(currentYear + 1)
    .messages({
      'number.base': 'El año debe ser número',
      'number.integer': 'El año debe ser entero',
      'number.min': 'Año mínimo 2000',
      'number.max': `Año máximo ${currentYear + 1}`
    }),
  status: Joi.string()
    .valid(...STATUSES)
    .messages({ 'any.only': 'Estado no válido' })
}).min(1).messages({
  'object.min': 'Debe enviar al menos un campo'
})

const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...STATUSES)
    .required()
    .messages({
      'string.empty': 'El estado es requerido',
      'any.only': 'Estado no válido',
      'any.required': 'El estado es requerido'
    })
})

const idParamSchema = Joi.object({
  id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      'string.pattern.base': 'ID inválido',
      'any.required': 'El ID es requerido'
    })
})

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  sort: Joi.string().default('-createdAt'),
  brand: Joi.string().valid(...BRANDS),
  status: Joi.string().valid(...STATUSES),
  year: Joi.number().integer().min(2000).max(currentYear + 1),
  search: Joi.string().max(100)
})

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
  updateStatusSchema,
  idParamSchema,
  listQuerySchema,
  BRANDS,
  STATUSES
}
