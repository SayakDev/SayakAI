const express = require("express");
const router = express.Router();
const { initializeData, processQuery } = require("../../controllers/bot-controller.js");
const { generateToken, validateToken } = require("../../utils/helper");
const multer = require('multer');
const { validateUserInput } = require('../../validations/bot-validation');

router.post('/initialize-data', initializeData);
router.post('/process-query', validateUserInput, processQuery);
module.exports = router;