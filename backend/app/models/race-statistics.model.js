const Joi = require('joi');
const BaseModel = require('../utils/base-model.js');

module.exports = new BaseModel('RaceStatistics', {
  id: Joi.string().required(),
  playerId: Joi.number().integer().required(),
  raceContent: Joi.string().required(),
  playerContent: Joi.string().required(),
  objectiveTimerMs: Joi.number().integer().required(),
  minimumTimerMs: Joi.number().integer().required(),
  date: Joi.date().iso().required(),
  misspelledWords: Joi.array().items(Joi.string()).required(),
  steps: Joi.array().items(
    Joi.object({
      stepNumber: Joi.number().integer().required(),
      playerTimerMs: Joi.number().integer().required(),
      nbOfErrors: Joi.number().integer().required(),
    })
  ).required(),
});