const Joi = require('joi');
const BaseModel = require('../utils/base-model.js');

module.exports = new BaseModel('Dictation', {
  theme: Joi.string().required(),
  content: Joi.string().required(),
});