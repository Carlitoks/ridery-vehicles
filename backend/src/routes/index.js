const express = require('express')
const router = express.Router()

const authRoutes = require('./auth.routes')
const vehiclesRoutes = require('./vehicles.routes')

router.use('/auth', authRoutes)
router.use('/vehicles', vehiclesRoutes)

module.exports = router
