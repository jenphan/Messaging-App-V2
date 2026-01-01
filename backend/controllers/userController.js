// backend/controllers/userController.js - logic for user profiles

const db = require('../db/database');

exports.updateDisplayName = (req, res) => {
    const userId = req.user.id;
    const { displayName } = req.body;

    if (!displayName) return res.status(400).json({ error: 'display name is required!' });

    const query = `UPDATE users SET displayName = ? WHERE id = ?`;
    db.run(query, [displayName, userId], function(err) {
        if (err) return res.status(500).json({ error: 'error with database in userController' });
        res.json({ message: 'display name was updated successfully!' });
    });
}
