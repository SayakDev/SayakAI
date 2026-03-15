const { body } = require('express-validator');

const validateUserInput = [
  body('userInput')
    .isString()
    .withMessage('userInput must be a string')
    .isLength({ min: 1, max: 1000 })
    .withMessage('userInput must be between 1 and 1000 characters')
    .trim()
    .escape(),
];

module.exports = { validateUserInput };