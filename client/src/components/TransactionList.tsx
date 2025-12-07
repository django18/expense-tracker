import React from 'react';
import { Transaction } from '../types';
import { transactionAPI } from '../services/api';
import './TransactionList.css';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList = ({ transactions, onDelete }: TransactionListProps) => {
  const handleDelete = async (id: string) => {
    try {
      await transactionAPI.delete(id);
      onDelete(id);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to delete transaction', error);
    }
  };

  if (transactions.length === 0) {
    return <div className="empty-state">No transactions yet. Add one to get started!</div>;
  }

  return (
    <div className="transaction-list">
      <h3>Transactions</h3>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id} className={`transaction-${t.type}`}>
              <td>{new Date(t.date).toLocaleDateString()}</td>
              <td>
                <span className={`badge badge-${t.type}`}>{t.type.toUpperCase()}</span>
              </td>
              <td>{t.category}</td>
              <td>{t.description || '-'}</td>
              <td className={`amount amount-${t.type}`}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
              </td>
              <td>
                <button className="btn-delete" onClick={() => handleDelete(t._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
