import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import DashboardChart from '../components/DashboardChart';
import TransactionList from '../components/TransactionList';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({ income: 0, expenses: 0, balance: 0 });

  const fetchTransactions = async () => {
    try {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      if (data.success) {
        setTransactions(data.data);
        calculateSummary(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateSummary = (txs) => {
      let income = 0;
      let expenses = 0;
      txs.forEach(tx => {
          if (tx.type === 'income') {
              income += tx.total;
          } else {
              expenses += tx.total;
          }
      });
      setSummary({
          income,
          expenses,
          balance: income - expenses
      });
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <Layout>
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <Link href="/expenses" className="btn-primary">
            <Plus size={16} /> New Expense
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="card chart-card">
           <DashboardChart transactions={transactions} />
        </div>
        <div className="card summary-card">
            <h3>Summary</h3>
            <div className="summary-item">
                <span>Total Income</span>
                <span className="amount text-green">${summary.income.toLocaleString()}</span>
            </div>
            <div className="summary-item">
                <span>Total Expenses</span>
                <span className="amount text-red">${summary.expenses.toLocaleString()}</span>
            </div>
            <div className="summary-item">
                <span>Balance</span>
                <span className="amount">${summary.balance.toLocaleString()}</span>
            </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        {loading ? <p>Loading...</p> : <TransactionList transactions={transactions.slice(0, 5)} />}
      </div>
    </Layout>
  )
}
