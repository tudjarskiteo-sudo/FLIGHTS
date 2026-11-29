const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 });

const BASE_URL = 'https://api.apilayer.net/aviationstack/v1';

async function getFlights({ depIata, arrIata, flightIata, status, limit = 10 } = {}) {

    const cacheKey = `flights:${depIata || 'all'}:${arrIata || 'all'}:${flightIata || 'all'}:${status || 'all'}:${limit}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const params = new URLSearchParams({
        access_key: process.env.API_KEY,
        limit: String(limit),
    });
    if (depIata) params.set('dep_iata', depIata);
    if (arrIata) params.set('arr_iata', arrIata);
    if (flightIata) params.set('flight_iata', flightIata);
    if (status) params.set('flight_status', status);

    const response = await fetch(`${BASE_URL}/flights?${params}`);
    const data = await response.json();

    if (data.error) {
        throw new Error(data.error.message || data.error.code);
    }

    const result =  data.data.map((f) => ({
        flight: f.flight.iata,
        status: f.flight_status,
        airline: f.airline.name,
        from: { airport: f.departure.airport, iata: f.departure.iata, time: f.departure.scheduled, terminal: f.departure.terminal, gate: f.departure.gate, delay: f.departure.delay },
        to: { airport: f.arrival.airport, iata: f.arrival.iata, time: f.arrival.scheduled, terminal: f.arrival.terminal, gate: f.arrival.gate },
    }));

    cache.set(cacheKey, result);
    return result;
}

module.exports = { getFlights };