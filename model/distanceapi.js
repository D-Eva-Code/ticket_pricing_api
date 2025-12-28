const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function getDistanceInKm(start, end) {
    const apiKey = process.env.GOOGLE_MAPS_KEY;
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(start)}&destinations=${encodeURIComponent(end)}&key=${apiKey}`;

    try {
        const response = await axios.get(url);
        const data = response.data;
        const element = data.rows[0].elements[0];

        const distanceKm = element.distance.value / 1000; // convert meters to km
        const durationText = element.duration.text;

        return { distanceKm, duration: durationText };
    } catch (err) {
        console.error("Distance API error:", err.message);
        return null;
    }
}

// Example usage
// getDistanceInKm('Lagos, Nigeria', 'Nairobi, Kenya').then(result => {
//     console.log(`Distance: ${result.distanceKm} km, Duration: ${result.duration}`);
// });

module.exports = { getDistanceInKm };
