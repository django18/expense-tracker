import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Summary } from './components/Summary';
import { useAuth } from './context/AuthContext';
import { transactionAPI } from './services/api';
import { Transaction, Summary as SummaryType } from './types';
import './App.css';

function App() {
  const { user, isAuthenticated, logout } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<SummaryType>({ income: 0, expenses: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  // Fetch transactions and summary when user logs in
  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      const [transRes, summaryRes] = await Promise.all([
        transactionAPI.getAll(),
        transactionAPI.getSummary(),
      ]);
      setTransactions(transRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
    // Refetch summary to get accurate balance
    transactionAPI.getSummary().then((res) => setSummary(res.data));
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t._id !== id));
    // Refetch summary
    transactionAPI.getSummary().then((res) => setSummary(res.data));
  };

  if (!isAuthenticated) {
    return <Auth />;
  }

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>💰 Expense Tracker</h1>
          <div className="header-user">
            <span>Welcome, {user?.username}!</span>
            <button className="btn-logout" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <Summary summary={summary} />

          <div className="dashboard">
            <div className="dashboard-left">
              <TransactionForm onAdd={handleAddTransaction} />
            </div>
            <div className="dashboard-right">
              <TransactionList
                transactions={transactions}
                onDelete={handleDeleteTransaction}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
