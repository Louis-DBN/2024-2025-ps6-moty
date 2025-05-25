const Joi = require('joi')
const BaseModel = require('../utils/base-model')

module.exports = new BaseModel('Statistique', {
  userId: Joi.string().required(),
  dicteeId: Joi.string().required(),
  nom: Joi.string().required(),
  date: Joi.string().required(),
  difficulte: Joi.string().required(),
  tempsReel: Joi.number().required(),
  tempsParfait: Joi.number().required(),
  erreurs: Joi.number().required(),
  motsDifficiles: Joi.array().items(Joi.string()).required()
})
