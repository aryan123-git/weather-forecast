import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import AdvisoryBox from './components/AdvisoryBox';
import ForecastChart from './components/ForecastChart';
import HistoryList from './components/HistoryList';
import { Leaf } from 'lucide-react';

function App() {
    const [weather, setWeather] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch history on mount
    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/history');
            if (res.ok) {
                const data = await res.json();
                setHistory(data);
            }
        } catch (err) {
            console.log('History API unavailable (Server might be down)');
        }
    };

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`http://localhost:5000/api/weather/${city}`);
            if (!res.ok) throw new Error('City not found or Server Error');
            const data = await res.json();
            setWeather(data);
            fetchHistory(); // Refresh history
        } catch (err) {
            setError(err.message);
            // Fallback for demonstration if server is not running
            if (err.message.includes('Failed to fetch')) {
                setError("Error: Cannot connect to Backend Server. Please ensure 'npm start' is running in the server folder.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <header className="header">
                <h1>
                    <Leaf style={{ display: 'inline', marginRight: '10px' }} color="#6bc96b" />
                    Sammunnata Kisan
                </h1>
                <p>Advanced Weather Analytics & Advisory System for Farmers</p>
            </header>

            <SearchBar onSearch={handleSearch} />

            {loading && <div style={{ textAlign: 'center', margin: '2rem' }}>Scanning satellite data...</div>}

            {error && (
                <div style={{ textAlign: 'center', color: '#ff6b6b', margin: '2rem', background: 'rgba(255,0,0,0.1)', padding: '1rem', borderRadius: '8px' }}>
                    {error}
                </div>
            )}

            {weather && (
                <div className="dashboard-grid">
                    <div className="main-col">
                        <WeatherCard data={weather} />
                        <ForecastChart forecast={weather.forecast} />
                    </div>
                    <div className="side-col">
                        <AdvisoryBox advisories={weather.advisories} />
                    </div>
                </div>
            )}

            <HistoryList history={history} onLoadHistory={handleSearch} />
        </div>
    );
}

export default App;
