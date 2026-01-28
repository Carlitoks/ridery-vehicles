const Vehicle = require('../models/Vehicle')

// TODO: maybe add caching for list queries?

const list = async ({ page = 1, limit = 10, sort = '-createdAt', ...filters }) => {
  const query = buildQuery(filters)
  const skip = (page - 1) * limit

  const [vehicles, total] = await Promise.all([
    Vehicle.find(query)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email')
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Vehicle.countDocuments(query)
  ])

  return {
    vehicles,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1
    }
  }
}

const getById = async (id) => {
  const vehicle = await Vehicle.findById(id)
    .populate('createdBy', 'name email')
    .populate('updatedBy', 'name email')

  if (!vehicle) {
    const err = new Error('Vehículo no encontrado')
    err.statusCode = 404
    throw err
  }

  return vehicle
}

const create = async (data, userId) => {
  const vehicle = await Vehicle.create({
    ...data,
    createdBy: userId,
    updatedBy: userId
  })

  // return populated
  return Vehicle.findById(vehicle._id)
    .populate('createdBy', 'name email')
    .populate('updatedBy', 'name email')
}

const update = async (id, data, userId) => {
  const vehicle = await Vehicle.findById(id)

  if (!vehicle) {
    const err = new Error('Vehículo no encontrado')
    err.statusCode = 404
    throw err
  }

  Object.assign(vehicle, data, { updatedBy: userId })
  await vehicle.save()

  return Vehicle.findById(id)
    .populate('createdBy', 'name email')
    .populate('updatedBy', 'name email')
}

const updateStatus = async (id, status, userId) => {
  const vehicle = await Vehicle.findById(id)

  if (!vehicle) {
    const err = new Error('Vehículo no encontrado')
    err.statusCode = 404
    throw err
  }

  vehicle.status = status
  vehicle.updatedBy = userId
  await vehicle.save()

  return Vehicle.findById(id)
    .populate('createdBy', 'name email')
    .populate('updatedBy', 'name email')
}

const remove = async (id) => {
  const vehicle = await Vehicle.findById(id)

  if (!vehicle) {
    const err = new Error('Vehículo no encontrado')
    err.statusCode = 404
    throw err
  }

  await Vehicle.findByIdAndDelete(id)
}

const getOptions = () => ({
  brands: Vehicle.BRANDS,
  statuses: Vehicle.STATUSES,
  statusLabels: Vehicle.STATUS_LABELS
})

// builds mongo query from filters
function buildQuery(filters) {
  const query = {}

  if (filters.brand) query.brand = filters.brand
  if (filters.status) query.status = filters.status
  if (filters.year) query.year = Number(filters.year)

  if (filters.search) {
    // search in brand and model
    query.$or = [
      { brand: { $regex: filters.search, $options: 'i' } },
      { model: { $regex: filters.search, $options: 'i' } }
    ]
  }

  return query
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
