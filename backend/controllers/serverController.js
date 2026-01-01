// backend/controllers/serverController.js - logic for servers

const db = require('../db/database');
const crypto = require('crypto');

exports.createServer = (req, res) => {
    const { name, isPublic } = req.body;
    const ownerId = req.user.id;

    if (!name) return res.status(400).json({ error: 'server name is required!' });

    const inviteCode = crypto.randomBytes(4).toString('hex');

    db.run(
        `INSERT INTO servers (name, isPublic, inviteCode, ownerId)
        VALUES (?, ?, ?, ?)`,
        [name, isPublic ? 1 : 0, inviteCode, ownerId],
        function (err) {
            if (err) return res.status(500).json({ error: 'error with database in serverController' });

            const serverId = this.lastID;

            db.run(
                `INSERT INTO serverMembers (serverId, userId, role)
                VALUES (?, ?, 'admin')`,
                [serverId, ownerId]
            );

            res.json({ serverId, inviteCode });
        }
    )
}

exports.getUserServers = (req, res) => {
    const userId = req.user.id;
    db.all(
        `SELECT servers.id, servers.name
        FROM servers
        JOIN serverMembers ON servers.id = serverMembers.serverId
        WHERE serverMembers.userId = ?`,
        [userId],
        (err, rows) => {
            if(err) return res.status(500).json({ error: err.message });
            res.json(rows);
        }
    )
}

exports.getPublicServers = (req, res) => {
    db.all(
        `SELECT id, name FROM servers WHERE isPublic = 1`,
        [],
        (err, rows) => {
            if (err) {
                return res.status(500).json({ error: 'error with database in serverController 2' });
            }
            res.json(rows);
        }
    )
}

exports.joinServer = (req, res) => {
    const userId = req.user.id;
    const { serverId, inviteCode } = req.body;

    if (!serverId && !inviteCode) return res.status(400).json({ error: 'server or invite code is required' });
    const query = serverId
        ? `SELECT * FROM servers WHERE id = ?`
        : `SELECT * FROM servers WHERE inviteCode = ?`;
    
        db.get(query, [serverId || inviteCode], (err, server) => {
            if (err || !server) return res.status(404).json({ error: 'server not found' });

            db.get(
                `SELECT * FROM serverMembers WHERE serverId = ? AND userId = ?`, [server.id, userId],
                (err, member) => {
                    if (member) return res.status(400).json({ error: 'already a member of the server' });

                    db.run(
                        `INSERT INTO serverMembers (serverId, userId, role) VALUES (?, ?, 'member')`, [server.id, userId],
                        function(err) {
                            if (err) return res.status(500).json({ error: err.message });
                            res.json({ message: `joined server ${server.name}!`, name: server.name, id: server.id });
                        }
                    );
                }
            );
        }
    );
};
