import React from 'react';
import { History } from 'lucide-react';

const HistoryList = ({ history, onLoadHistory }) => {
    if (!history || history.length === 0) return null;

    return (
        <div className="card">
            <h2>
                <History size={20} /> Recent Searches
            </h2>
            <div className="history-list">
                {history.map((item, index) => (
                    <div
                        key={index}
                        className="metric-item"
                        style={{ textAlign: 'left', marginBottom: '10px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        onClick={() => onLoadHistory(item.location)}
                    >
                        <div>
                            <div style={{ fontWeight: 'bold' }}>{item.location}</div>
                            <div style={{ fontSize: '0.8rem', color: '#888' }}>{new Date(item.createdAt).toLocaleDateString()}</div>
                        </div>
                        <div style={{ fontSize: '1.2rem' }}>{item.temperature}°C</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HistoryList;
