// backend/routes/server.js - handles server management

const express = require('express');
const router = express.Router();
const serverController = require('../controllers/serverController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/create', authMiddleware, serverController.createServer);

router.post('/join', authMiddleware, serverController.joinServer);

router.get('/public', authMiddleware, serverController.getPublicServers);

router.get('/user', authMiddleware, serverController.getUserServers);

module.exports = router;
