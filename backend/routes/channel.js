// backend/routes/channel.js - handles channels within servers

const express = require('express');
const router = express.Router();
const channelController = require('../controllers/channelController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/create', authMiddleware, channelController.createChannel);

router.get('/list/:serverId', authMiddleware, channelController.listChannels);

module.exports = router;
