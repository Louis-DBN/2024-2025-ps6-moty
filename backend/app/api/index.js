const { Router } = require('express')
const playerRouter = require('./players')
const statistiquesRoutes = require('./statistiques')

const router = new Router()

router.get('/status', (req, res) => res.status(200).json('ok'))

router.use('/players', playerRouter)

router.use('/statistiques', statistiquesRoutes)

module.exports = router
