const vehiclesService = require('../services/vehicles.service')
const { successResponse } = require('../utils/responses')

// GET /api/vehicles
const list = async (req, res, next) => {
  try {
    const result = await vehiclesService.list(req.query)
    return successResponse(res, 200, 'Vehículos obtenidos', result)
  } catch (error) {
    next(error)
  }
}

// GET /api/vehicles/:id
const getById = async (req, res, next) => {
  try {
    const vehicle = await vehiclesService.getById(req.params.id)
    return successResponse(res, 200, 'Vehículo obtenido', vehicle)
  } catch (error) {
    next(error)
  }
}

// POST /api/vehicles
const create = async (req, res, next) => {
  try {
    const vehicle = await vehiclesService.create(req.body, req.user.id)
    return successResponse(res, 201, 'Vehículo creado', vehicle)
  } catch (error) {
    next(error)
  }
}

// PUT /api/vehicles/:id
const update = async (req, res, next) => {
  try {
    const vehicle = await vehiclesService.update(req.params.id, req.body, req.user.id)
    return successResponse(res, 200, 'Vehículo actualizado', vehicle)
  } catch (error) {
    next(error)
  }
}

// PATCH /api/vehicles/:id/status
const updateStatus = async (req, res, next) => {
  try {
    const vehicle = await vehiclesService.updateStatus(req.params.id, req.body.status, req.user.id)
    return successResponse(res, 200, 'Estado actualizado', vehicle)
  } catch (error) {
    next(error)
  }
}

// DELETE /api/vehicles/:id
const remove = async (req, res, next) => {
  try {
    await vehiclesService.remove(req.params.id)
    return successResponse(res, 200, 'Vehículo eliminado')
  } catch (error) {
    next(error)
  }
}

// GET /api/vehicles/options
const getOptions = async (req, res, next) => {
  try {
    const options = vehiclesService.getOptions()
    return successResponse(res, 200, 'Opciones obtenidas', options)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
  updateStatus,
  remove,
  getOptions
}
