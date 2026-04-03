import React from 'react';
import { calculateSummary } from '../data';

const SummaryCards = ({ transactions }) => {
  const { totalBalance, income, expenses } = calculateSummary(transactions);

  const cards = [
    { label: 'Total Balance', value: totalBalance },
    { label: 'Income', value: income },
    { label: 'Expenses', value: expenses },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div key={card.label} className="card">
          <h3>{card.label}</h3>
          <p>${card.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
