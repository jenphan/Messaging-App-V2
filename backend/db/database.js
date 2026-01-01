// backend/db/database.js - sets up sqlite database

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'messaging-app-v2.db'), (err) => {
    if (err) {
        console.log('error while opening database :( ', err.message);
    } else {
        console.log('connected to sqlite database!');
    }
});

db.serialize(() => {
    // users table
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            email TEXT UNIQUE,
            birthday TEXT,
            displayName TEXT,
            profilePicture TEXT,
            profileBio TEXT,
            statusText TEXT,
            statusEmoji TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME
        )
    `);

    // friends table
    db.run(`
        CREATE TABLE IF NOT EXISTS friends (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER,
            friendId INTEGER,
            status TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(userId) REFERENCES users(id),
            FOREIGN KEY(friendId) REFERENCES users(id)
        )
    `);

    // servers table
    db.run(`
        CREATE TABLE IF NOT EXISTS servers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            isPublic INTEGER,
            inviteCode TEXT,
            ownerId INTEGER,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(ownerId) REFERENCES users(id)
        )
    `);

    // server members table
    db.run(`
        CREATE TABLE IF NOT EXISTS serverMembers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            serverId INTEGER,
            userId INTEGER,
            role TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(serverId) REFERENCES servers(id),
            FOREIGN KEY(userId) REFERENCES users(id)
        )
    `);

    // channels table
    db.run(`
        CREATE TABLE IF NOT EXISTS channels (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            serverId INTEGER,
            name TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(serverId) REFERENCES servers(id)
        )
    `);

    // messages table
    db.run(`
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            channelId INTEGER,
            conversationId INTEGER,
            senderId INTEGER,
            content TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(channelId) REFERENCES channels(id),
            FOREIGN KEY(conversationId) REFERENCES conversations(id),
            FOREIGN KEY(senderId) REFERENCES users(id)
        )
    `);

    // conversation (group chat) table
    db.run(`
        CREATE TABLE IF NOT EXISTS conversations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            isGroup INTEGER,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME
        )
    `);

    // conversation (group chat) table
    db.run(`
        CREATE TABLE IF NOT EXISTS conversationMembers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            conversationId INTEGER,
            userId INTEGER,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME,
            FOREIGN KEY(conversationId) REFERENCES conversations(id),
            FOREIGN KEY(userId) REFERENCES users(id)
        )
    `);
});

module.exports = db;
