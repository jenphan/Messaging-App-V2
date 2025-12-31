// backend/app.js - entry point for backend

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth');

const app = express();
const PORT = 3000;

app.use(cors());            
app.use(bodyParser.json())
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('the messaging app v2 api is running :D');
});

app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}!`);
});
