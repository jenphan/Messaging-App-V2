// backend/controllers/authController.js - logic for registering and logging users

const db = require('../db/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'fallback';

exports.register = (req, res) => {
    const { username, password, email, birthday } = req.body;

    if (!username || !password || !email || !birthday) {
        return res.status(400).json({ error: 'username, password, email, and birthday are required!'});
    }

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) return res.status(500).json({ error: 'Error while hashing password :('});
        
        db.run(
            `INSERT INTO users (username, password, email, birthday, displayName)
            VALUES (?, ?, ?, ?, ?)`,
            [username, hashedPassword, email, birthday, username],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE')) {
                        return res.status(400).json({ error: 'username or email already exists' });
                    }
                    return res.status(500).json({ error: 'error with the database' });
                }

                try {
                    const token = jwt.sign({ id: this.lastID, username }, SECRET_KEY, { expiresIn: '1h' });
                    return res.json({ token });
                } catch (err) {
                    console.error('jwt sign error: ', err);
                    return res.status(500).json({ error: 'error while generating token' });
                }
            }
        );
    });
}

exports.login = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'username and password are required' });
    }

    db.get(
        `SELECT * FROM users WHERE username = ?`,
        [username],
        (err, user) => {
            if (err || !user) return res.status(400).json({ error: 'invalid credentials' });

            bcrypt.compare(password, user.password, (err, result) => {
                if (!result) return res.status(400).json({ error: 'invalid credentials' });

                const token = jwt.sign({ id: user.id, username }, SECRET_KEY, { expiresIn: '1h' });;
                res.json({ token });
            });
        }
    );
}
