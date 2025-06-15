const express = require('express');
const manageAllErrors = require('../../utils/routes/error-management')
const router = express.Router();
const manager = require('./manager');

// GET toutes les stats
router.get('/', (req, res) => {
  try {
    res.status(200).json(manager.getAll());
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// GET stats d'un utilisateur
router.get('/player/:playerId', (req, res) => {
  try {
    const stats = manager.getStatsByPlayerId(req.params.playerId);
    res.status(200).json(stats);
  } catch (err) {
    manageAllErrors(res, err);
  }
})

router.get('/:id', (req, res, next) => {
  try {
    const stats = manager.getById(req.params.id);
    res.json(stats);
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// POST nouvelle stat
router.post('/', (req, res) => {
  try {
    res.status(201).json(manager.createStat(req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// PUT modifier stat
router.put('/:id', (req, res) => {
  try {
    res.status(200).json(manager.updateStat(req.params.id, req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// DELETE une stat
router.delete('/:id', (req, res) => {
  try {
    manager.deleteStat(req.params.id);
    res.status(204).end();
  } catch (err) {
    manageAllErrors(res, err);
  }
});

module.exports = router;
