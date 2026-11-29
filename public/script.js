const form = document.getElementById('filter-form');
const message = document.getElementById('message');
const tbody = document.getElementById('flights-body');

function formatTime(iso) {
    if (!iso) return '-';
    return `${iso.slice(0, 10)} ${iso.slice(11, 16)}`;
}

function addCell(row, text) {
    const td = document.createElement('td');
    td.textContent = text ?? '-';
    row.appendChild(td);
}

function renderFlights(flights) {
    tbody.innerHTML = '';
    for (const f of flights) {
        const row = document.createElement('tr');
        addCell(row, f.flight);
        addCell(row, f.airline);
        addCell(row, `${f.from.airport} (${f.from.iata})`);
        addCell(row, `${f.to.airport} (${f.to.iata})`);
        addCell(row, formatTime(f.from.time));
        addCell(row, formatTime(f.to.time));
        const statusCell = document.createElement('td');
        const badge = document.createElement('span');
        badge.textContent = f.status;
        badge.className = `badge status-${f.status}`;
        statusCell.appendChild(badge);
        row.appendChild(statusCell);        tbody.appendChild(row);
    }
}

async function loadFlights() {
    const values = {
        dep: document.getElementById('dep').value.trim().toUpperCase(),
        arr: document.getElementById('arr').value.trim().toUpperCase(),
        flight: document.getElementById('flight').value.trim().toUpperCase(),
        status: document.getElementById('status').value,
    };

    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(values)) {
        if (value) params.set(key, value);
    }

    message.textContent = 'Se vchituvaat letovi...';
    tbody.innerHTML = '';

    try {
        const response = await fetch(`/api/flights?${params}`);
        const data = await response.json();

        if (!response.ok) throw new Error(data.error || 'Nepoznata greshka');

        if (data.length === 0) {
            message.textContent = 'Nema rezultati za ovie filteri.';
            return;
        }

        message.textContent = '';
        renderFlights(data);
    } catch (err) {
        message.textContent = `Greshka: ${err.message}`;
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    loadFlights();
});

loadFlights();