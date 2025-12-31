// backend/controllers/authController.js - logic for registering and logging users

const db = require('../db/database');
const bcrypt = require('bcrypt');
const jwt = requite('jsonwebtoken');

const SECRET_KEY = "";

exports.register = (req, res) => {
    const { username, password, email, birthday } = req.body;

    if (!username || !password || !email || !birthday) {
        return res.status(400).json({ error: 'username, password, email, and birthday are required!'});
    }

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) return res.status(500).json({ error: 'Error while hashing password :('});
        
        const query = `INSERT INTO users (username, password, email, birthday, displayName)
                        VALUES (?, ?, ?, ?, ?)`;
        db.run(query, [username, hashedPassword, email, birthday, username], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE')) {
                    return res.status(400).json({ error: 'username or email already exists' });
                }
                return res.status(500).json({ error: 'error with the database' });
            }

            const token = jwt.sign({ id: this.lastID, username }, SECRET_KEY, { expiresIn: '1h' });
            res.json({ token });
        });
    });
}
