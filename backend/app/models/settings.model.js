const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Settings', {
  fontSize: Joi.number().required(),
  fontSpace: Joi.number().required(),
  wordSpace: Joi.number().required(),
  lineSpace: Joi.number().required(),
  fontFamily: Joi.string().required(),
  vehicleType: Joi.string().required(),
  vehicleColor: Joi.string().required(),
  swapTextEntryPosition: Joi.boolean().required(),
  enableTextFollow: Joi.boolean().required(),
  enableOpponents: Joi.boolean().required(),
  opponent1Speed: Joi.number().when('enableOpponents', { is: true, then: Joi.required(), otherwise: Joi.optional() }),
  opponent2Speed: Joi.number().when('enableOpponents', { is: true, then: Joi.required(), otherwise: Joi.optional() }),
  stopOnError: Joi.boolean().required(),
  stopOpponentsOnError: Joi.boolean().required(),
  rewriteErrors: Joi.boolean().required(),
  stopOpponentOnRewrite: Joi.boolean().required(),
  dictationContent: Joi.string().required(),
  idPlayer: Joi.number().required(),
})