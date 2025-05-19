const dictationModel = require('../../models/dictation.model');

function getAll() {
  return dictationModel.get();
}

function getById(id) {
  return dictationModel.getById(id);
}

function create(dictation) {
  return dictationModel.create(dictation);
}

function update(id, newDictation) {
  return dictationModel.update(id, newDictation);
}

function remove(id) {
  dictationModel.delete(id);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete: remove,
};
