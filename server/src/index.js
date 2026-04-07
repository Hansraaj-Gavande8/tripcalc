require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // VERY IMPORTANT: Allows React to talk to Node
app.use(express.json()); // Allows the server to read the JSON you send from React

// --- THE CALCULATION ROUTE ---
app.post('/api/calculate', async (req, res) => {
    try {
        const { origin, destination, mileage, fuelPrice } = req.body;

        console.log(`Calculating trip: ${origin} to ${destination}`);

        // STEP 1: Get Coordinates from City Names (Geocoding)
        // Using Nominatim (OpenStreetMap) - FREE, NO KEY NEEDED
        const geoUrl1 = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(origin)}&limit=1`;
        const geoUrl2 = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1`;

        const [originRes, destRes] = await Promise.all([
            axios.get(geoUrl1, { headers: { 'User-Agent': 'TripCalcApp' } }),
            axios.get(geoUrl2, { headers: { 'User-Agent': 'TripCalcApp' } })
        ]);

        if (originRes.data.length === 0 || destRes.data.length === 0) {
            return res.status(400).json({ error: "Could not find one of the locations." });
        }

        const startCoords = { lon: originRes.data[0].lon, lat: originRes.data[0].lat };
        const endCoords = { lon: destRes.data[0].lon, lat: destRes.data[0].lat };

        // STEP 2: Get Distance from Coordinates (Routing)
        // Using OSRM - FREE, NO KEY NEEDED
        const osrmUrl = `http://router.project-osrm.org/route/v1/driving/${startCoords.lon},${startCoords.lat};${endCoords.lon},${endCoords.lat}?overview=false`;
        
        const routeRes = await axios.get(osrmUrl);
        
        // OSRM returns distance in METERS. We need Kilometers.
        const distanceKm = routeRes.data.routes[0].distance / 1000;

        // STEP 3: The Math
        const fuelNeeded = distanceKm / parseFloat(mileage);
        const totalCost = fuelNeeded * parseFloat(fuelPrice);

        // Send the final data back to React
        res.json({
            distance: distanceKm.toFixed(2),
            totalCost: totalCost.toFixed(0) // Rounded to nearest Rupee
        });

    } catch (error) {
        console.error("Error details:", error.message);
        res.status(500).json({ error: "Server error during calculation." });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});