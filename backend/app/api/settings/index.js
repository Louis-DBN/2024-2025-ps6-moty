const express = require('express');
const manageAllErrors = require('../../utils/routes/error-management')
const router = express.Router();
const manager = require('./manager');

router.get('/', (req, res, next) => {
  try {
    const { idPlayer } = req.query;
    if (idPlayer) {
      const settings = manager.getByPlayerId(Number(idPlayer));
      return res.json(settings);
    }
    res.json(manager.getAll());
  } catch (err) {
    manageAllErrors(res, err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const settings = manager.getById(req.params.id);
    res.json(settings);
  } catch (err) {
    manageAllErrors(res, err);
  }
});

router.post('/', (req, res, next) => {
  try {
    const newSettings = manager.create(req.body);
    res.status(201).json(newSettings);
  } catch (err) {
    manageAllErrors(res, err);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const updated = manager.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    manageAllErrors(res, err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    manager.delete(req.params.id);
    res.status(204).end();
  } catch (err) {
    manageAllErrors(res, err);
  }
});

module.exports = router;
