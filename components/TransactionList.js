import React from 'react';
import { format } from 'date-fns';

const TransactionList = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return <p>No transactions found.</p>;
  }

  return (
    <div className="transaction-list">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Merchant</th>
            <th>Subject</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx._id}>
              <td>{format(new Date(tx.date), 'MMM dd, yyyy')}</td>
              <td>{tx.merchant}</td>
              <td>{tx.subject}</td>
              <td>{tx.category}</td>
              <td className={tx.type === 'income' ? 'text-green' : 'text-red'}>
                {tx.type === 'income' ? '+' : '-'}{tx.currency} {tx.total}
              </td>
              <td>
                  <span className="status-badge">{tx.report ? 'Reported' : 'Pending'}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
