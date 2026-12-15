const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  category: { type: String, default: 'Dev & IT' },
  subCategory: { type: String, default: 'Full Stack Developers' },
  deliveryDays: { type: Number, default: 3 },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedFreelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: { type: String, enum: ['open', 'in-progress', 'delivered', 'completed'], default: 'open' },
  deliveryLink: { type: String, default: '' },
  activeCall: {
    isActive: { type: Boolean, default: false },
    roomName: { type: String, default: '' },
    callerId: { type: String, default: '' },
    callerName: { type: String, default: '' },
    startedAt: { type: Date, default: null }
  },
  proposals: [{
    freelancerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    freelancerName: String,
    coverLetter: String,
    bidAmount: Number,
    createdAt: { type: Date, default: Date.now }
  }],
  messages: [{
    senderId: String,
    senderName: String,
    senderRole: String,
    text: String,
    fileName: { type: String, default: '' },
    fileData: { type: String, default: '' },
    fileSizeMB: { type: Number, default: 0 },
    fileExpiresAt: { type: Date, default: null },
    deletedFor: { type: [String], default: [] },
    isDeletedForEveryone: { type: Boolean, default: false },
    status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'sent' },
    time: { type: String, default: () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', jobSchema);
