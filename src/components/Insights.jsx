import React from 'react';
import { getInsights } from '../data';

const Insights = ({ transactions }) => {
  const insights = getInsights(transactions);

  return (
    <div className="insights-section">
      <h2>Financial Insights</h2>
      <div className="insight-cards">
        {insights.map((insight, idx) => (
          <div key={idx} className="card">
            <h3>{insight.title}</h3>
            <p>{insight.value}</p>
            <small>{insight.detail}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
