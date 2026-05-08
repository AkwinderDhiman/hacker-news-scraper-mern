const express = require('express');
const router = express.Router();
const authController = require('../Controllers/auth.controller');

// Authentication routes
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logout);

module.exports = router;
