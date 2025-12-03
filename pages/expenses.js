import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import { Plus } from 'lucide-react';

export default function Expenses() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/transactions');
      const data = await res.json();
      if (data.success) {
        setTransactions(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddExpense = async (formData) => {
    try {
        const res = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
            setShowForm(false);
            fetchTransactions();
        } else {
            alert('Failed to save transaction: ' + data.error);
        }
    } catch (error) {
        console.error('Error saving transaction:', error);
    }
  };

  return (
    <Layout title="Expenses - Expensio">
      <div className="page-header">
        <h1>Expenses</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={16} /> New expense
        </button>
      </div>

      <div className="filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Pending</button>
        <button className="filter-btn">Approved</button>
        <button className="filter-btn">Reported</button>
      </div>

      <div className="content-area">
        {loading ? <p>Loading...</p> : <TransactionList transactions={transactions} />}
      </div>

      {showForm && (
        <TransactionForm
            onSubmit={handleAddExpense}
            onCancel={() => setShowForm(false)}
        />
      )}
    </Layout>
  )
}
