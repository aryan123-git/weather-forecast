import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const ForecastChart = ({ forecast }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="card" style={{ height: '400px' }}>
            <h2>
                <TrendingUp size={20} /> 5-Day Trend
            </h2>
            <ResponsiveContainer width="100%" height="85%">
                <LineChart data={forecast}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#333', border: 'none' }}
                    />
                    <Line type="monotone" dataKey="temp" stroke="#f4c430" activeDot={{ r: 8 }} name="Temp (°C)" strokeWidth={2} />
                    <Line type="monotone" dataKey="pop" stroke="#6ba4ff" name="Rain Prob (%)" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ForecastChart;
