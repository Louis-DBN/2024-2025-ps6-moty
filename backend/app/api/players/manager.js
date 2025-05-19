const { Player } = require('../../models')

const getAllPlayers = () => Player.get()

const getPlayerById = (id) => Player.getById(id)

const createPlayer = (playerData) => Player.create(playerData)

const updatePlayer = (id, updatedData) => Player.update(id, updatedData)

const deletePlayer = (id) => Player.delete(id)

module.exports = {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
}
