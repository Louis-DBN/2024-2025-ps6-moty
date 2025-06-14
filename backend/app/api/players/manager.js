const { Player } = require('../../models')
const settingsManager = require('../settings/manager');
const statisticsManager = require('../race-statistics/manager');

const getAllPlayers = () => Player.get()

const getPlayerById = (id) => Player.getById(id)

const createPlayer = (playerData) => Player.create(playerData)

const updatePlayer = (id, updatedData) => Player.update(id, updatedData)

const deletePlayer = (id) => {
  const settings = settingsManager.getByPlayerId(id);

  // Supprime les paramètres du joueur
  if (settings) {
    settingsManager.delete(settings.id);
  }

  // Supprime toutes les statistiques liées au joueur
  statisticsManager.deleteStatsByPlayerId(id);

  // Supprime le joueur
  return Player.delete(id);
};

module.exports = {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
}
