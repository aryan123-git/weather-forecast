import React from 'react';
import { AlertCircle } from 'lucide-react';

const AdvisoryBox = ({ advisories }) => {
    if (!advisories || advisories.length === 0) return null;

    return (
        <div className="card">
            <h2>
                <AlertCircle size={20} /> Farming Advisories
            </h2>
            <div className="advisory-list">
                {advisories.map((adv, index) => (
                    <div key={index} className={`advisory-item type-${adv.type}`}>
                        <strong>{adv.type.toUpperCase()}: </strong>
                        {adv.message}
                    </div>
                ))}
            </div>
            <button
                onClick={() => window.print()}
                style={{ marginTop: '1rem', background: '#444', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
                Download Advisory PDF
            </button>
        </div>
    );
};

export default AdvisoryBox;
