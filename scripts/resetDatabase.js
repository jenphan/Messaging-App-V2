// scripts/resetDatabase.js - recreates tables
const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '../backend/db/messaging-app-v2.db');

if (fs.existsSync(dbPath)) {
    fs.unlinkSync(dbPath);
    console.log('deleted old database file.');
}

require('../backend/db/database');
console.log('Database recreated!');
