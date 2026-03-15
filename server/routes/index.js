const express = require("express");
const router = express.Router();
const botRouter = require("./bot/bot-routes")


router.use('/bot', botRouter);

module.exports = router;