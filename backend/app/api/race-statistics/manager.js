const raceStatistics = require('../../models/race-statistics.model');

function getAll() {
  return raceStatistics.get();
}

function getById(id) {
  return raceStatistics.getById(id);
}

function getStatsByPlayerId(playerId) {
  try {
    const stats = raceStatistics.get();
    console.log('Stats loaded:', stats.length);
    const filtered = stats.filter(stat => {
      // console.log('Checking stat:', stat.playerId);
      console.log(String(stat.playerId) +"  "+ String(playerId));
      return String(stat.playerId) == String(playerId);
    });
    return filtered;
  } catch (e) {
    console.error('Error in getStatsByPlayerId:', e.stack || e);
    throw e;
  }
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

function deleteStatsByPlayerId(playerId) {
  const stats = getStatsByPlayerId(playerId);
  stats.forEach(stat => {
    raceStatistics.delete(stat.id);
  });
}

module.exports = {
  getAll,
  getById,
  getStatsByPlayerId,
  createStat,
  updateStat,
  deleteStat,
  deleteStatsByPlayerId
};
