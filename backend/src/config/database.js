const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    
    console.log(`📦 MongoDB conectado: ${conn.connection.host}`)

    mongoose.connection.on('error', (err) => {
      console.error('❌ Error de MongoDB:', err)
    })

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB desconectado')
    })

    process.on('SIGINT', async () => {
      await mongoose.connection.close()
      console.log('🔌 Conexión a MongoDB cerrada')
      process.exit(0)
    })

  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message)
    process.exit(1)
  }
}

module.exports = connectDB
