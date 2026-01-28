const express = require('express')
const router = express.Router()
const vehiclesController = require('../controllers/vehicles.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const validate = require('../middlewares/validation.middleware')
const {
  createVehicleSchema,
  updateVehicleSchema,
  updateStatusSchema,
  idParamSchema,
  listQuerySchema
} = require('../validators/vehicles.validator')

// All vehicle routes require authentication
router.use(authMiddleware)

// Get options for forms (brands, statuses)
router.get('/options', vehiclesController.getOptions)

// List vehicles with pagination and filters
router.get('/', validate(listQuerySchema, 'query'), vehiclesController.list)

// Get single vehicle
router.get('/:id', validate(idParamSchema, 'params'), vehiclesController.getById)

// Create vehicle
router.post('/', validate(createVehicleSchema), vehiclesController.create)

// Update vehicle
router.put('/:id', 
  validate(idParamSchema, 'params'),
  validate(updateVehicleSchema),
  vehiclesController.update
)

// Update vehicle status only
router.patch('/:id/status',
  validate(idParamSchema, 'params'),
  validate(updateStatusSchema),
  vehiclesController.updateStatus
)

// Delete vehicle
router.delete('/:id', validate(idParamSchema, 'params'), vehiclesController.remove)

module.exports = router
