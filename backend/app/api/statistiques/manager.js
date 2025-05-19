const Statistique = require('../../models/statistique')

function getByUser(userId) {
  return Statistique.get().filter(stat => stat.userId === userId)
}

function createStat(data) {
  return Statistique.create(data)
}
function updateStat(id, data) {
    return Statistique.update(id, data);
  }
  
  function deleteStat(id) {
    return Statistique.delete(id);
  }
  
  module.exports = {
    getByUser,
    createStat,
    updateStat,
    deleteStat
  };
