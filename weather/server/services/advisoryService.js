const generateAdvisories = (weather) => {
    const advisories = [];
    const { temp, humidity, windSpeed, pop, condition } = weather;

    // RULE 1: Rain Probability
    if (pop > 60 || condition.toLowerCase().includes('rain')) {
        advisories.push({
            type: 'danger',
            message: 'High chance of rain. Avoid irrigation and pesticide spraying today.'
        });
    }

    // RULE 2: High Temperature
    if (temp > 35) {
        advisories.push({
            type: 'warning',
            message: 'Heat stress expected. Increase irrigation frequency for heat-sensitive crops.'
        });
    }

    // RULE 3: Wind Speed
    if (windSpeed > 15) {
        advisories.push({
            type: 'danger',
            message: `High wind speed (${windSpeed} km/h). Do not spray pesticides to avoid drift.`
        });
    }

    // RULE 4: Humidity
    if (humidity > 80) {
        advisories.push({
            type: 'warning',
            message: 'High humidity detected. Monitor crops closely for fungal infections.'
        });
    }

    // RULE 5: Good Window
    if (windSpeed < 10 && pop < 20 && temp < 30) {
        advisories.push({
            type: 'success',
            message: 'Ideal conditions for spraying and fertilizer application.'
        });
    }

    // Default if no warnings
    if (advisories.length === 0) {
        advisories.push({
            type: 'info',
            message: 'Weather conditions are stable. Standard farming practices apply.'
        });
    }

    return advisories;
};

module.exports = { generateAdvisories };
