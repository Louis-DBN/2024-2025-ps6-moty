const { Router } = require('express');
const { getByUser, createStat, updateStat, deleteStat } = require('./manager');
const manageAllErrors = require('../../utils/routes/error-management');

const router = new Router();

router.get('/user/:userId', (req, res) => {
  try {
    res.status(200).json(getByUser(req.params.userId));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

router.post('/', (req, res) => {
  try {
    res.status(201).json(createStat(req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

// Modifier 
router.put('/:id', (req, res) => {
  try {
    res.status(200).json(updateStat(req.params.id, req.body));
  } catch (err) {
    manageAllErrors(res, err);
  }
});

//  Supprimer 
router.delete('/:id', (req, res) => {
  try {
    deleteStat(req.params.id);
    res.status(204).end();
  } catch (err) {
    manageAllErrors(res, err);
  }
});

module.exports = router;
