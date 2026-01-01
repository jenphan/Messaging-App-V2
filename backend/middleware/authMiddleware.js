// backend/middleware/authMiddleware.js - verifies jwt tokens for routes

const jwt = require('jsonwebtoken');
const SECRET_KEY = 'fallback';

module.exports = (req, res, next) => {
    console.log('Authorization header:', req.headers['authorization']);
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: 'no token was provided' });

    const token = authHeader.split(' ')[1]; // Bearer <token>
    if (!token) return res.status(401).json({ error: 'invalid token format given' });

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'invalid token given' });

        req.user = decoded;
        next();
    })
}
