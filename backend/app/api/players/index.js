const { Router } = require('express')
const manageAllErrors = require('../../utils/routes/error-management')
const {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
} = require('./manager')

const router = new Router()

router.get('/', (req, res) => {
  try {
    res.status(200).json(getAllPlayers())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:playerId', (req, res) => {
  try {
    res.status(200).json(getPlayerById(req.params.playerId))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const player = createPlayer(req.body)
    res.status(201).json(player)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:playerId', (req, res) => {
  try {
    const updatedPlayer = updatePlayer(req.params.playerId, req.body)
    res.status(200).json(updatedPlayer)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.delete('/:playerId', (req, res) => {
  try {
    deletePlayer(req.params.playerId)
    res.status(204).end()
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
