const raceStatistics = require('../../models/race-statistics.model');

function getAll() {
  return raceStatistics.get();
}

function getByPlayer(userId) {
  return raceStatistics.get().filter(stat => stat.playerId === playerId);
}

function createStat(data) {
  return raceStatistics.create(data);
}

function updateStat(id, data) {
  return raceStatistics.update(id, data);
}

function deleteStat(id) {
  return raceStatistics.delete(id);
}

module.exports = {
  getAll,
  getByPlayer,
  createStat,
  updateStat,
  deleteStat
};
