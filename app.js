require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', require('./routes/api'));

app.listen(PORT, () => {
    console.log(`Serverot raboti na http://localhost:${PORT}`);
});