// backend/controllers/authController.js - logic for registering and logging users

const db = require('../db/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'fallback';

const generateToken = (user) => jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '1h' });

exports.register = async (req, res) => {
    try {
        const { username, password, email, birthday } = req.body;
        if (!username || !password || !email || !birthday) {
            return res.status(400).json({ error: 'username, password, email, and birthday are required!'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        db.run(
            `INSERT INTO users (username, password, email, birthday, displayName) VALUES (?, ?, ?, ?, ?)`,
            [username, hashedPassword, email, birthday, username],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE')) return res.status(400).json({ error: 'username or email already exists' });
                    return res.status(500).json({ error: 'error with the database' });
                }
                res.json({ token: generateToken({ id: this.lastID, username }) });
            }
        );
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'error with authController register'});
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ error: 'username and password are required' });

        db.get(`SELECT * FROM users WHERE username = ?`, [username],async (err, user) => {
            if (err || !user) return res.status(400).json({ error: 'invalid credentials' });

            const match = await bcrypt.compare(password, user.password);
            if (!match) return res.status(400).json({ error: 'invalid credentials' });

            res.json({ token: generateToken(user) });
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'login failed' });
    }
}
