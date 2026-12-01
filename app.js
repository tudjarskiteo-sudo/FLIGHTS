require('dotenv').config();
const express = require('express');
const path = require('path');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust Render's reverse proxy so rate limiting uses the client's IP.
app.set('trust proxy', 1);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', rateLimit({
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({ error: 'Too many requests, please try again later.' });
    }
}));
app.use('/api', require('./routes/api'));

app.listen(PORT, () => {
    console.log(`Serverot raboti na http://localhost:${PORT}`);
});