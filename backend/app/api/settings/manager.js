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
  if (typeof settings.idPlayer === 'string') {
    settings.idPlayer = Number(settings.idPlayer);
  }
  if (typeof settings.dictationId === 'string' && settings.dictationId.trim() === '') {
    settings.dictationId = null;
  }
  // Un seul Settings par joueur
  if (getByPlayerId(settings.idPlayer)) {
    throw new Error(`Settings already exist for playerId=${settings.idPlayer}`);
  }
  //console.log('[DEBUG] Création de settings :', settings);
  return settingsModel.create(settings);
}

function update(id, newSettings) {
  if (typeof newSettings.dictationId === 'string' && newSettings.dictationId.trim() === '') {
    newSettings.dictationId = null;
  }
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
