const express = require('express')
const router = express.Router();

const {registerUser, currentUser, loginUser} = require("../controller/userController");
const tokenValidate = require('../middleware/tokenValidate');

router.post('/register', registerUser)

router.get('/current', tokenValidate, currentUser)

router.post('/login', loginUser)

module.exports = router;