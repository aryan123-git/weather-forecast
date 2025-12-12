import React from 'react';
import { CloudRain, Wind, Droplets, Thermometer } from 'lucide-react';

const WeatherCard = ({ data }) => {
    if (!data) return null;

    return (
        <div className="card">
            <h2>
                <Thermometer size={20} /> Current Weather: {data.condition}
            </h2>
            <div className="metrics-grid">
                <div className="metric-item">
                    <span className="metric-value">{data.temp}°C</span>
                    <span className="metric-label">Temperature</span>
                </div>
                <div className="metric-item">
                    <span className="metric-value">{data.humidity}%</span>
                    <span className="metric-label">Humidity</span>
                </div>
                <div className="metric-item">
                    <span className="metric-value">{data.windSpeed} km/h</span>
                    <span className="metric-label">Wind Speed</span>
                </div>
                <div className="metric-item">
                    <span className="metric-value">{data.pop}%</span>
                    <span className="metric-label">Rain Chance</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
