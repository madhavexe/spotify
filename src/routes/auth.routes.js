const express = require('express')
const authControllers = require('../controllers/user.controller')

const router = express.Router()

router.post('/register', authControllers.registerUser)

router.post('/login', authControllers.loginUser)

module.exports = router