const settingsModel = require('../../models/settings.model');

function getAll() {
  return settingsModel.get();
}

function getById(id) {
  return settingsModel.getById(id);
}

function getByPlayerId(playerId) {
  const all = settingsModel.get();
  return all.find((s) => s.idPlayer === playerId);
}

function create(settings) {
  // Un seul Settings par joueur
  if (getByPlayerId(settings.idPlayer)) {
    throw new Error(`Settings already exist for playerId=${settings.idPlayer}`);
  }
  return settingsModel.create(settings);
}

function update(id, newSettings) {
  return settingsModel.update(id, newSettings);
}

function remove(id) {
  settingsModel.delete(id);
}

module.exports = {
  getAll,
  getById,
  getByPlayerId,
  create,
  update,
  delete: remove,
};
