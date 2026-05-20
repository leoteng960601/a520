import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import '../styles/StatCard.css';

const StatCard = ({ title, value, change, isPositive, icon: Icon, color }) => {
    return (
        <div className="glass-card stat-card">
            <div className="stat-card-header">
                <div className="stat-icon-box" style={{ backgroundColor: `rgba(${color}, 0.1)`, color: `rgb(${color})` }}>
                    <Icon size={24} />
                </div>
                <div className={`stat-trend ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    <span>{change}%</span>
                </div>
            </div>
            <div className="stat-card-body">
                <p className="stat-title">{title}</p>
                <h3 className="stat-value">{value}</h3>
            </div>
        </div>
    );
};

export default StatCard;
