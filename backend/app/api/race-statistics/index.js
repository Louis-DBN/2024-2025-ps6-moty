const { Router } = require('express');
const {
  getAll,
  getById,
  getStatsByPlayerId,
  createStat,
  // updateStat,
  deleteStat
} = require('./manager');
const manageAllErrors = require('../../utils/routes/error-management');

const router = new Router();

// GET toutes les stats
router.get('/', (req, res) => {
  try {
    res.status(200).json(getAll());
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// GET stats avec id
router.get('/:id', (req, res) => {
  try {
    const stats = manager.getById(req.params.id);
    res.json(stats);
  } catch (err) {
    manageAllErrors(res, err);
  }
})

// GET stats d'un utilisateur
router.get('/player/:playerId', (req, res) => {
  try {
    const stats = getStatsByPlayerId(req.params.playerId);
    res.status(200).json(stats);
  } catch (err) {
    manageAllErrors(res, err);
  }
})

// POST nouvelle stat
router.post('/', (req, res) => {
  try {
    res.status(201).json(createStat(req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// PUT modifier stat
router.put('/:id', (req, res) => {
  try {
    res.status(200).json(updateStat(req.params.id, req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// DELETE une stat
router.delete('/:id', (req, res) => {
  try {
    deleteStat(req.params.id);
    res.status(204).end();
  } catch (err) {
    manageAllErrors(res, err);
  }
});

module.exports = router;
