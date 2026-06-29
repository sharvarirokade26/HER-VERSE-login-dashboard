import React from 'react';

function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="metric-card">
      <div className="card-top">
        <div className="card-label">{title}</div>
        <div className="card-icon">{icon}</div>
      </div>
      <div className="card-value">{value}</div>
      <div className="card-trend trend-positive">
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

export default StatCard;
