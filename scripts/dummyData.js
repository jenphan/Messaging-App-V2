// scripts/dummyData.js - insert fake users, servers, and channels
const db = require('../backend/db/database');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

async function setup() {
    const hashPassword = await bcrypt.hash('password123', 10);

    db.run(`INSERT INTO users (username, password, email, birthday, displayName) VALUES (?, ?, ?, ?, ?)`,
        ['wangyixiang', hashPassword, 'wangyixiang@andteam.com', '07-09-2002', 'Nico']);
    db.run(`INSERT INTO users (username, password, email, birthday, displayName) VALUES (?, ?, ?, ?, ?)`,
        ['byuneuijoo', hashPassword, 'byunuijoo@andteam.com', '09-07-2002', 'Euijoo']);
    
    const inviteCode = crypto.randomBytes(4).toString('hex');
    db.run(`INSERT INTO servers (name, isPublic, inviteCode, ownerId) VALUES (?, ?, ?, ?)`,
        ['AndTEAM', 1, inviteCode, 1], function(err) {
            const serverId = this.lastID;
            db.run(`INSERT INTO serverMembers (serverId, userId, role) VALUES (?, ?, ?)`, [serverId, 1, 'admin']);
            db.run(`INSERT INTO serverMembers (serverId, userId, role) VALUES (?, ?, ?)`, [serverId, 2, 'member']);
        }
    );
    
    console.log('dummy data inserted!');
}

setup();
