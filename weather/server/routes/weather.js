const express = require('express');
const router = express.Router();
const { getWeather } = require('../services/weatherService');
const { generateAdvisories } = require('../services/advisoryService');
const { saveSearch } = require('../services/dbService');

router.get('/:city', async (req, res) => {
    try {
        const city = req.params.city;
        const weatherData = await getWeather(city);
        const advisories = generateAdvisories(weatherData);

        // Result object
        const result = {
            ...weatherData,
            advisories
        };

        // Save to History (Non-blocking)
        saveSearch({
            location: weatherData.location,
            temperature: weatherData.temp,
            condition: weatherData.condition,
            advisorySummary: advisories.length > 0 ? advisories[0].message : 'Clear'
        }).catch(err => console.error("History Save Error:", err.message));

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching weather data' });
    }
});

module.exports = router;
