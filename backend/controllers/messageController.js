// backend/controllers/messageController.js - logic for sending messages

const db = require('../db/database');

exports.sendMessage = (req, res) => {
    const { channelId, conversationId, content } = req.body;
    const senderId = req.user.id;

    if (!content) return res.status(400).json({ error: 'the message is empty '});
    if (!channelId && !conversationId) return res.status(400).json({ error: 'no destination was specified' });

    db.run(
        `INSERT INTO messages (channelId, conversationId, senderId, content) VALUES (?, ?, ?, ?)`,
        [channelId || null, conversationId || null, senderId, content],
        function (err) {
            if (err) return res.status(500).json({ error: 'failed to send message' });
            res.json({ message: 'message was sent!', id: this.lastID });
        }
    );
}

exports.getChannelMessages = (req, res) => {
    const { channelId } = req.params;

    db.all(
        `SELECT messages.*, users.username, users.displayName
        FROM messages
        JOIN users ON messages.senderId = users.id
        WHERE channelId = ?
        ORDER BY messages.createdAt ASC`,
        [channelId], (err, rows) => {
            if (err) return res.status(500).json({ error: 'failed to fetch messages' });
            res.json(rows);
        }
    );
};
