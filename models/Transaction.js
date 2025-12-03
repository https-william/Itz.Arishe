import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: [true, 'Please provide a subject for this transaction.'],
    maxlength: [60, 'Subject cannot be more than 60 characters'],
  },
  merchant: {
    type: String,
    required: [true, 'Please provide a merchant.'],
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date.'],
    default: Date.now,
  },
  total: {
    type: Number,
    required: [true, 'Please provide a total amount.'],
  },
  currency: {
    type: String,
    default: 'USD',
  },
  reimbursable: {
    type: Boolean,
    default: false,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category.'],
  },
  description: {
    type: String,
  },
  employee: {
    type: String,
  },
  report: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    enum: ['expense', 'income'],
    default: 'expense',
  },
}, { timestamps: true });

export default mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);
