const express = require('express');

const auth = require('./controllers');
// const { authToken } = require("./middleware")

const router = express.Router();

router.post('/register', auth.register)
router.post('/login', auth.login)
router.post('/refresh', auth.refreshToken);
// router.post('/verify', auth.verify);
router.post('/logout', auth.logout);

module.exports = router;
