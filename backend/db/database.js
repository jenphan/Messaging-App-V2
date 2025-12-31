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

db.seralize(() => {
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
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        )
    `);

    // friends table
    db.run(`
        CREATE TABLE IF NOT EXISTS friends (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            userId INTEGER,
            friendId INTEGER,
            status TEXT,
            FOREIGN KEY(userId) REFERENCES users(id),
            FOREIGN KEY(friendId) REFERENCES users(id),
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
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
            FOREIGN KEY(ownerId) REFERENCES users(id),
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        )
    `);

    // server members table
    db.run(`
        CREATE TABLE IF NOT EXISTS serverMembers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            serverId INTEGER,
            userId INTEGER,
            role TEXT,
            FOREIGN KEY(serverId) REFERENCES servers(id),
            FOREIGN KEY(userId) REFERENCES users(id),
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        )
    `);

    // channels table
    db.run(`
        CREATE TABLE IF NOT EXISTS channels (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            serverId INTEGER,
            name TEXT,
            FOREIGN KEY(serverId) REFERENCES servers(id),
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        )
    `);

    // messages table
    db.run(`
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            channelId INTEGER,
            senderId INTEGER,
            content TEXT,
            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(channelId) REFERENCES channels(id),
            FOREIGN KEY(senderId) REFERENCES users(id),
        )
    `);
});

module.exports = db;
