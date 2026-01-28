const { errorResponse } = require('../utils/responses')

/**
 * Creates a validation middleware for Joi schemas
 * @param {Object} schema - Joi validation schema
 * @param {string} property - Request property to validate ('body', 'query', 'params')
 */
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false, // Return all errors
      stripUnknown: true // Remove unknown fields
    })

    if (error) {
      const errors = error.details.map(detail => detail.message)
      return errorResponse(res, 400, 'Error de validación', errors)
    }

    // Replace with validated and sanitized values
    req[property] = value
    next()
  }
}

module.exports = validate
