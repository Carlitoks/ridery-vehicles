require('dotenv').config()
const mongoose = require('mongoose')
const User = require('../models/User')
const Vehicle = require('../models/Vehicle')

const users = [
  {
    name: 'Admin Principal',
    email: 'admin@ridery.com',
    password: 'Admin123!'
  },
  {
    name: 'Carlos Operador',
    email: 'carlos@ridery.com',
    password: 'Carlos123!'
  }
]

const getVehicles = (userIds) => [
  { brand: 'Toyota', model: 'Corolla', year: 2023, status: 'disponible', createdBy: userIds[0], updatedBy: userIds[0] },
  { brand: 'Honda', model: 'Civic', year: 2022, status: 'en_servicio', createdBy: userIds[0], updatedBy: userIds[0] },
  { brand: 'Ford', model: 'Focus', year: 2021, status: 'en_mantenimiento', createdBy: userIds[1], updatedBy: userIds[1] },
  { brand: 'Chevrolet', model: 'Cruze', year: 2023, status: 'disponible', createdBy: userIds[0], updatedBy: userIds[1] },
  { brand: 'Nissan', model: 'Sentra', year: 2022, status: 'disponible', createdBy: userIds[1], updatedBy: userIds[1] },
  { brand: 'Hyundai', model: 'Elantra', year: 2024, status: 'en_servicio', createdBy: userIds[0], updatedBy: userIds[0] },
  { brand: 'Kia', model: 'Forte', year: 2023, status: 'disponible', createdBy: userIds[1], updatedBy: userIds[0] },
  { brand: 'Mazda', model: 'Mazda3', year: 2022, status: 'en_mantenimiento', createdBy: userIds[0], updatedBy: userIds[1] },
  { brand: 'Volkswagen', model: 'Jetta', year: 2021, status: 'disponible', createdBy: userIds[1], updatedBy: userIds[1] },
  { brand: 'BMW', model: '320i', year: 2023, status: 'en_servicio', createdBy: userIds[0], updatedBy: userIds[0] },
  { brand: 'Toyota', model: 'Camry', year: 2024, status: 'disponible', createdBy: userIds[1], updatedBy: userIds[1] },
  { brand: 'Honda', model: 'Accord', year: 2023, status: 'disponible', createdBy: userIds[0], updatedBy: userIds[0] },
  { brand: 'Ford', model: 'Fusion', year: 2022, status: 'en_servicio', createdBy: userIds[0], updatedBy: userIds[1] },
  { brand: 'Chevrolet', model: 'Malibu', year: 2021, status: 'disponible', createdBy: userIds[1], updatedBy: userIds[1] },
  { brand: 'Nissan', model: 'Altima', year: 2023, status: 'en_mantenimiento', createdBy: userIds[0], updatedBy: userIds[0] }
]

const seedDatabase = async () => {
  try {
    console.log('Iniciando seed...')

    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Conectado a MongoDB')

    // limpiar db
    await User.deleteMany({})
    await Vehicle.deleteMany({})
    console.log('DB limpiada')

    // crear users
    const createdUsers = await User.create(users)
    const userIds = createdUsers.map(u => u._id)
    console.log(`${createdUsers.length} usuarios creados`)

    // crear vehicles
    const vehicles = getVehicles(userIds)
    const createdVehicles = await Vehicle.create(vehicles)
    console.log(`${createdVehicles.length} vehiculos creados`)

    console.log('\n--- Seed completado ---')
    console.log('\nCredenciales:')
    console.log('admin@ridery.com / Admin123!')
    console.log('carlos@ridery.com / Carlos123!')

    await mongoose.connection.close()
    process.exit(0)
  } catch (error) {
    console.error('Error en seed:', error)
    process.exit(1)
  }
}

seedDatabase()
