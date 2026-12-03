const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const User = require('./models/User');
const Job = require('./models/Job');
const Transaction = require('./models/Transaction');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.log('DB Error:', err));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const createDefaultAdmin = async () => {
  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Super Admin',
      email: 'admin@rozgarmarkaz.com',
      password: hashedPassword,
      role: 'admin',
      walletBalance: 0
    });
  }
};
createDefaultAdmin();

// Auth APIs
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (role === 'admin') return res.status(403).json({ message: 'Admin signup not allowed' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role });
    res.status(201).json({ message: 'Account created successfully', user });
  } catch (err) {
    res.status(400).json({ message: 'Email already exists' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Latest User Wallet Info
app.get('/api/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  res.json(user);
});

// Jobs APIs
app.post('/api/jobs', async (req, res) => {
  const job = await Job.create(req.body);
  res.status(201).json(job);
});

app.get('/api/jobs', async (req, res) => {
  const jobs = await Job.find()
    .populate('clientId', 'name')
    .populate('assignedFreelancer', 'name')
    .sort({ createdAt: -1 });
  res.json(jobs);
});

app.post('/api/jobs/:id/apply', async (req, res) => {
  const job = await Job.findById(req.params.id);
  job.proposals.push(req.body);
  await job.save();
  res.json(job);
});

app.post('/api/jobs/:id/hire', async (req, res) => {
  const { freelancerId } = req.body;
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    { assignedFreelancer: freelancerId, status: 'in-progress' },
    { new: true }
  );
  res.json(job);
});

// Live Chat in Order Room
app.post('/api/jobs/:id/message', async (req, res) => {
  const job = await Job.findById(req.params.id);
  job.messages.push(req.body);
  await job.save();
  res.json(job);
});

// Freelancer Delivers Work
app.post('/api/jobs/:id/deliver', async (req, res) => {
  const { deliveryLink } = req.body;
  const job = await Job.findByIdAndUpdate(
    req.params.id,
    { status: 'delivered', deliveryLink },
    { new: true }
  );
  res.json(job);
});

// Complete & 80/20 Split Payment
app.post('/api/jobs/:id/complete-and-pay', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job || job.status === 'completed') return res.status(400).json({ message: 'Already paid' });

    const totalAmount = job.budget;
    const adminCommission = totalAmount * 0.20;
    const freelancerEarning = totalAmount * 0.80;

    job.status = 'completed';
    await job.save();

    await User.findByIdAndUpdate(job.assignedFreelancer, { $inc: { walletBalance: freelancerEarning } });
    const admin = await User.findOne({ role: 'admin' });
    if (admin) {
      admin.walletBalance += adminCommission;
      await admin.save();
    }

    const transaction = await Transaction.create({
      jobId: job._id,
      clientId: job.clientId,
      freelancerId: job.assignedFreelancer,
      totalAmount,
      adminCommission,
      freelancerEarning
    });

    res.json({ message: 'Payment Released! 80% Freelancer, 20% Admin.', transaction });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Dashboard
app.get('/api/admin/dashboard', async (req, res) => {
  const users = await User.find().select('-password');
  const jobs = await Job.find().populate('clientId', 'name');
  const transactions = await Transaction.find().populate('jobId', 'title');
  const admin = await User.findOne({ role: 'admin' });

  res.json({
    totalRevenue: admin ? admin.walletBalance : 0,
    totalUsers: users.length,
    totalJobs: jobs.length,
    users,
    jobs,
    transactions
  });
});

app.delete('/api/admin/jobs/:id', async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: 'Job deleted' });
});

// FIXED AI ROUTE (Using gemini-2.5-flash + Smart Fallback)
app.post('/api/ai/generate', async (req, res) => {
  const { prompt, type, title } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return res.json({ text });
  } catch (err) {
    console.log("Gemini API Fallback triggered:", err.message);
    // Smart Fallback agar API key limit ya region issue ho to bhi user ko error na aaye
    const fallbackText = type === 'job'
      ? `We are looking for a highly skilled professional for "${title || 'this project'}". The ideal candidate should have strong experience, clean communication skills, and a proven track record of delivering high-quality work on time. Please share your portfolio and estimated timeline in your proposal.`
      : `Hello! I have carefully reviewed your project "${title || 'requirements'}" and I am confident I can deliver outstanding results. I have extensive experience in this domain and will ensure clean, responsive, and timely delivery with unlimited revisions until you are 100% satisfied.`;
    return res.json({ text: fallbackText });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Rozgar Markaz Pro Server running on port ${PORT}`));
