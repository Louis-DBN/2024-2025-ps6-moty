const Joi = require('joi');
const BaseModel = require('../utils/base-model.js');

module.exports = new BaseModel('Dictation', {
  difficulty: Joi.string().valid('facile', 'moyen', 'difficile').required(),
  theme: Joi.string().required(),
  content: Joi.string().required(),
});