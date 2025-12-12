import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
        }
    };

    return (
        <form className="search-container" onSubmit={handleSubmit}>
            <input
                type="text" // Changed from 'text' to just standard input
                className="search-input"
                placeholder="Enter location (e.g., Delhi, Punjab)..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" className="btn-primary">
                <Search size={20} />
            </button>
        </form>
    );
};

export default SearchBar;
