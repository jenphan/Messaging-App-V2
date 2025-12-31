// backend/routes/user.js - handles user profile

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// PATCH api/user/displayName - update display name
router.patch('/displayName', authMiddleware, userController.updateDisplayName);

module.exports = router;
