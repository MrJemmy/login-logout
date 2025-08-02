const express = require('express');

const user = require('./controllers');
const { authToken } = require("../auth/middeware")

const router = express.Router();

router.get('/home', authToken, user.home)

module.exports = router;
