const { Router } = require('express')

const { Player } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')

const router = new Router()

router.get('/', (req, res) => {
  try {
    res.status(200).json(User.get())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:playerId', (req, res) => {
  try {
    res.status(200).json(Player.getById(req.params.playerId))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const player = Player.create({ ...req.body })
    res.status(201).json(user)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:playerId', (req, res) => {
  try {
    res.status(200).json(Player.update(req.params.playerId, req.body))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.delete('/:playerId', (req, res) => {
  try {
    User.delete(req.params.playerId)
    res.status(204).end()
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router