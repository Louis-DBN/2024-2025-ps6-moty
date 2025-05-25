const Statistique = require('../../models/statistique.model');

function getAll() {
  return Statistique.get();
}

function getByUser(userId) {
  return Statistique.get().filter(stat => stat.userId === userId);
}

function createStat(data) {
  return Statistique.create(data);
}

function updateStat(id, data) {
  return Statistique.update(id, data);
}

function deleteStat(id) {
  return Statistique.delete(id);
}

module.exports = {
  getAll,
  getByUser,
  createStat,
  updateStat,
  deleteStat
};
