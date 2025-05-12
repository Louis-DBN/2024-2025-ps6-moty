const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Player', {
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  disability: Joi.string().required(),
  dateOfBirth: Joi.string().isoDate().required(),
  note: Joi.string().allow('').optional(),
})