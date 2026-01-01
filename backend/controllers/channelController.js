// backend/controllers/channelController.js - logic for channels

const db = require('../db/database');

exports.createChannel = (req, res) => {
    const { serverId, name } = req.body;
    const userId = req.user.id;

    if (!serverId || !name) return res.status(400).json({ error: 'field is missing!' });

    db.get(
        `SELECT role FROM serverMembers WHERE serverId = ? AND userId = ?`,
        [serverId, userId],
        (err, row) => {
            if (err || !row || row.role !== 'admin') {
                return res.status(403).json({ error: 'admin permissions are required!' });
            }

            db.run(
                `INSERT INTO channels (serverId, name) VALUES (?, ?)`,
                [serverId, name],
                () => res.json({ message: 'channel was created!' })
            );
        }
    );
};

exports.listChannels = (req, res) => {
    const serverId = req.params.serverId;
    db.all(
        `SELECT * FROM channels WHERE serverId = ?`,
        [serverId],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        }
    );
};
