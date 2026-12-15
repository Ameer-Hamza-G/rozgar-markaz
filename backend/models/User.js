const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['client', 'freelancer', 'admin'], default: 'freelancer' },
  walletBalance: { type: Number, default: 0 },
  isBanned: { type: Boolean, default: false },
  tagline: { type: String, default: 'Full-Stack Developer & AI Specialist' },
  bio: { type: String, default: 'Passionate Pakistani freelancer delivering clean, high-quality digital solutions on time.' },
  hourlyRate: { type: Number, default: 2500 },
  category: { type: String, default: 'Dev & IT' },
  skills: { type: [String], default: ['React.js', 'Node.js', 'UI/UX', 'AI'] },
  rating: { type: Number, default: 5.0 },
  reviewsCount: { type: Number, default: 1 },
  lastActive: { type: Date, default: Date.now },
  totalMinutesSpent: { type: Number, default: 1 },
  invitations: [{
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    jobTitle: String,
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    clientName: String,
    budget: Number,
    status: { type: String, enum: ['pending', 'accepted', 'cancelled'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
  }],
  supportMessages: [{
    sender: String,
    senderRole: { type: String, default: 'user' },
    text: String,
    time: { type: String, default: () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
