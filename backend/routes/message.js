// backend/routes/message.js - handles sending messages

const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/send', authMiddleware, messageController.sendMessage);

router.get('/channel/:channelId', authMiddleware, messageController.getChannelMessages);

module.exports = router;
