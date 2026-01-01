// backend/app.js - entry point for backend

require("dotenv").config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const serverRoutes = require('./routes/server');
const channelRoutes = require('./routes/channel');
const messageRoutes = require('./routes/message');
const userRoutes = require('./routes/user');

const app = express();
const PORT = 3000;

app.use(cors());            
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/server', serverRoutes);
app.use('/api/channel', channelRoutes);
app.use('/api/message', messageRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
    res.send('messaging app api is running!');
})

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT} !`);
});
