const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  totalAmount: { type: Number, required: true },
  adminCommission: { type: Number, required: true }, // 20%
  freelancerEarning: { type: Number, required: true }, // 80%
  paymentMethod: { type: String, default: 'RozgarPay Dummy Gateway' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);
