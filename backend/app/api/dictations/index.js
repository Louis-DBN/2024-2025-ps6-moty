const express = require('express');
const router = express.Router();
const manager = require('./manager');

router.get('/', (req, res, next) => {
  try {
    res.json(manager.getAll());
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const dictation = manager.getById(req.params.id);
    res.json(dictation);
  } catch (err) {
    next(err);
  }
});

router.post('/', (req, res, next) => {
  try {
    const newDictation = manager.create(req.body);
    res.status(201).json(newDictation);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const updated = manager.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    manager.delete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
