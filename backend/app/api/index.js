const { Router } = require('express')
const playerRouter = require('./players')

const router = new Router()

router.get('/status', (req, res) => res.status(200).json('ok'))

router.use('/players', playerRouter)

module.exports = router
