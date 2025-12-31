// backend/routes/auth.js - handles registration and login

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// POST api/auth/register - register a new user
router.post('/register', authController.register());

// POST api/auth/login - login existing user
router.post('/login', authController.login());

module.exports = router;
