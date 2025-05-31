const { Player } = require('../../models')
const settingsManager = require('../settings/manager');

const getAllPlayers = () => Player.get()

const getPlayerById = (id) => Player.getById(id)

const createPlayer = (playerData) => Player.create(playerData)

const updatePlayer = (id, updatedData) => Player.update(id, updatedData)

const deletePlayer = (id) => {
  const settings = settingsManager.getByPlayerId(id);
  // Supprime le paramètre associé au joueur s'il existe
  if (settings) {
    settingsManager.delete(settings.id);
  }
  return Player.delete(id);
};

module.exports = {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
}
