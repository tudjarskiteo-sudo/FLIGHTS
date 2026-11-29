const express = require('express');
const { getFlights } = require('../services/flightService');

const router = express.Router();

router.get('/flights', async (req, res) => {
    try {
        const flights = await getFlights({
            depIata: req.query.dep,
            arrIata: req.query.arr,
            flightIata: req.query.flight,
            status: req.query.status,
            limit: 10,
        });
        res.json(flights);
    } catch (err) {
        res.status(502).json({ error: err.message });
    }
});

module.exports = router;