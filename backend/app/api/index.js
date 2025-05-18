const { Router } = require('express')
const playerRouter = require('./players')
const dictationsRouter = require('./dictations')
const settingsRouter = require('./settings')

const router = new Router()

router.get('/status', (req, res) => res.status(200).json('ok'))

router.use('/players', playerRouter)
router.use('/dictations', dictationsRouter);
router.use('/settings', settingsRouter);

module.exports = router
