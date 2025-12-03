import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const TransactionForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    subject: '',
    merchant: '',
    date: new Date().toISOString().split('T')[0],
    total: '',
    currency: 'USD',
    reimbursable: false,
    category: '',
    description: '',
    employee: '',
    report: false,
    type: 'expense'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="transaction-form-overlay">
      <div className="transaction-form-container">
        <div className="form-header">
          <h2>New expense</h2>
          <button type="button" className="close-btn" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-content">
            <div className="fields-column">
              <div className="form-group">
                <label>Subject*</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Merchant*</label>
                <input
                  type="text"
                  name="merchant"
                  value={formData.merchant}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date*</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group total-group">
                <label>Total*</label>
                <div className="input-with-suffix">
                  <input
                    type="number"
                    name="total"
                    value={formData.total}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="currency-select"
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="reimbursable"
                    checked={formData.reimbursable}
                    onChange={handleChange}
                  />
                  Reimbursable
                </label>
              </div>

              <div className="form-group">
                <label>Type*</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div className="form-group">
                <label>Category*</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Office">Office</option>
                  <option value="Travel">Travel</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Employee*</label>
                <input
                  type="text"
                  name="employee"
                  value={formData.employee}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group checkbox-group">
                <span>Add to report</span>
                <label>
                   <input
                    type="checkbox"
                    name="report"
                    checked={formData.report}
                    onChange={handleChange}
                  />
                  Yes
                </label>
                 <label>
                   <input
                    type="checkbox"
                    name="report"
                    checked={!formData.report}
                    onChange={(e) => handleChange({target: {name: 'report', type: 'checkbox', checked: !e.target.checked}})}
                  />
                  No
                </label>
              </div>
            </div>

            <div className="upload-column">
              <div className="upload-area">
                <Plus size={40} />
                <span>Upload an invoice</span>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>Save draft</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
