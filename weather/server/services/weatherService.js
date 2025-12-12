const axios = require('axios');

// Mock data generator for fallback
const getMockData = (city) => {
    const baseTemp = 15 + Math.random() * 10; // 15-25C (Winter-like)
    return {
        location: city,
        temp: Math.round(baseTemp),
        humidity: Math.round(40 + Math.random() * 50), // 40-90%
        windSpeed: Math.round(5 + Math.random() * 20), // 5-25 km/h
        pop: Math.round(Math.random() * 100), // 0-100%
        condition: Math.random() > 0.5 ? 'Clear' : 'Rain',
        forecast: Array.from({ length: 5 }, (_, i) => ({
            day: new Date(Date.now() + i * 86400000).toLocaleDateString('en-US', { weekday: 'short' }),
            temp: Math.round(baseTemp + (Math.random() * 5 - 2.5)),
            pop: Math.round(Math.random() * 80)
        }))
    };
};

const getWeather = async (city) => {
    const apiKey = process.env.OPENWEATHER_API_KEY;

    // Fallback to mock if no key or key is placeholder
    if (!apiKey || apiKey === 'your_api_key_here') {
        console.log('Using Mock Data (No API Key provided)');
        return getMockData(city);
    }

    try {
        // Fetch Current Weather
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        const weatherRes = await axios.get(weatherUrl);

        // Fetch Forecast (5 day / 3 hour)
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;
        const forecastRes = await axios.get(forecastUrl);

        const current = weatherRes.data;
        const forecastList = forecastRes.data.list;

        // Process 5-day forecast (taking one reading per day, approx noon)
        const dailyForecast = forecastList
            .filter(reading => reading.dt_txt.includes("12:00:00"))
            .slice(0, 5)
            .map(day => ({
                day: new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
                temp: Math.round(day.main.temp),
                pop: Math.round(day.pop * 100) // pop is 0-1 in api
            }));

        return {
            location: current.name,
            temp: Math.round(current.main.temp),
            humidity: current.main.humidity,
            windSpeed: Math.round(current.wind.speed * 3.6), // m/s to km/h
            pop: 0, // Current rain prob not in 'weather' endpoint usually, user 0 or estimate
            condition: current.weather[0].main,
            forecast: dailyForecast
        };

    } catch (error) {
        console.error("API Error, falling back to mock: ", error.message);
        return getMockData(city);
    }
};

module.exports = { getWeather };
