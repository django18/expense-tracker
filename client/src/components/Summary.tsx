import React from 'react';
import { Summary as SummaryType } from '../types';
import './Summary.css';

interface SummaryProps {
  summary: SummaryType;
}

export const Summary = ({ summary }: SummaryProps) => {
  return (
    <div className="summary-container">
      <div className="summary-card">
        <div className="summary-label">Total Income</div>
        <div className="summary-value income">${summary.income.toFixed(2)}</div>
      </div>

      <div className="summary-card">
        <div className="summary-label">Total Expenses</div>
        <div className="summary-value expense">${summary.expenses.toFixed(2)}</div>
      </div>

      <div className="summary-card highlight">
        <div className="summary-label">Balance</div>
        <div className={`summary-value ${summary.balance >= 0 ? 'balance-positive' : 'balance-negative'}`}>
          ${summary.balance.toFixed(2)}
        </div>
      </div>
    </div>
  );
};
