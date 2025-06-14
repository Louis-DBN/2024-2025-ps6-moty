const Joi = require('joi');
const BaseModel = require('../utils/base-model.js');

module.exports = new BaseModel('RaceStatistics', {
  playerId: Joi.string().required(),
  raceContent: Joi.string().required(),
  playerContent: Joi.string().required(),
  objectiveWpm: Joi.number().integer().required(),
  minimumWpm: Joi.number().integer().required(),
  date: Joi.date().iso().required(),
  misspelledWords: Joi.array().items(Joi.string()).required().default([]),
  steps: Joi.array().items(
    Joi.object({
      stepNumber: Joi.number().integer().required(),
      nbOfWords: Joi.number().integer().required(),
      playerTimerMs: Joi.number().integer().required(),
      nbOfErrors: Joi.number().integer().required(),
    })
  ).required(),
});