const mongoose = require('mongoose')

// TODO: agregar mas marcas si es necesario
const BRANDS = [
  'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan',
  'Hyundai', 'Kia', 'Mazda', 'Volkswagen', 'BMW'
]

const STATUSES = ['disponible', 'en_mantenimiento', 'en_servicio']

const STATUS_LABELS = {
  disponible: 'Disponible',
  en_mantenimiento: 'En Mantenimiento',
  en_servicio: 'En Servicio'
}

const vehicleSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: [true, 'La marca es requerida'],
    enum: {
      values: BRANDS,
      message: 'Marca no válida'
    }
  },
  model: {
    type: String,
    required: [true, 'El modelo es requerido'],
    trim: true,
    minlength: [1, 'El modelo es requerido'],
    maxlength: [50, 'Modelo muy largo']
  },
  year: {
    type: Number,
    required: [true, 'El año es requerido'],
    min: [2000, 'El año mínimo es 2000'],
    max: [new Date().getFullYear() + 1, 'Año inválido'],
    validate: {
      validator: Number.isInteger,
      message: 'El año debe ser entero'
    }
  },
  status: {
    type: String,
    required: true,
    enum: {
      values: STATUSES,
      message: 'Estado no válido'
    },
    default: 'disponible'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
})

vehicleSchema.virtual('statusLabel').get(function () {
  return STATUS_LABELS[this.status] || this.status
})

// indexes
vehicleSchema.index({ createdAt: -1 })
vehicleSchema.index({ brand: 1 })
vehicleSchema.index({ status: 1 })
vehicleSchema.index({ year: 1 })
vehicleSchema.index({ brand: 1, model: 1 })
vehicleSchema.index({ brand: 'text', model: 'text' })

vehicleSchema.statics.BRANDS = BRANDS
vehicleSchema.statics.STATUSES = STATUSES
vehicleSchema.statics.STATUS_LABELS = STATUS_LABELS

module.exports = mongoose.model('Vehicle', vehicleSchema)
