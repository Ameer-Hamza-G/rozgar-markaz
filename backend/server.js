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
app.use(express.json({ limit: '50mb' }));

let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;

  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Super Admin', email: 'admin@rozgarmarkaz.com', password: hashedPassword, role: 'admin', walletBalance: 0
    });
  }
};

app.use(async (req, res, next) => {
  try { await connectDB(); next(); }
  catch (err) { res.status(500).json({ error: 'Database connection failed' }); }
});

app.get('/', (req, res) => res.json({ status: 'Rozgar Markaz API is Live!' }));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email aur Password likhna zaroori hai!' });
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) return res.status(400).json({ message: 'Ye Email pehle se register hai! Sign In karein.' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name || email.split('@')[0],
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: role === 'admin' ? 'freelancer' : (role || 'freelancer')
    });
    const activeUser = user.toObject();
    activeUser.role = role === 'client' ? 'client' : 'freelancer';
    res.status(201).json({ message: 'Account created successfully', user: activeUser });
  } catch (err) { res.status(400).json({ message: err.message || 'Registration failed' }); }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password, selectedRole } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    if (user.isBanned) return res.status(403).json({ message: 'Your account has been suspended by Admin.' });
    if (selectedRole === 'admin' && user.role !== 'admin') return res.status(403).json({ message: 'Admin access denied.' });
    user.lastActive = new Date();
    await user.save();

    const activeUser = user.toObject();
    if (user.role !== 'admin' && selectedRole) activeUser.role = selectedRole;
    const token = jwt.sign({ id: user._id, role: activeUser.role }, process.env.JWT_SECRET);
    res.json({ token, user: activeUser });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
});
app.post('/api/forgot-password', async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(404).json({ message: 'No account found with this email.' });
    if (user.role === 'admin') return res.status(403).json({ message: 'Admin password can only be changed from Admin Panel.' });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password reset successful! You can now Sign In.' });
  } catch (err) { res.status(500).json({ message: 'Reset failed' }); }
});

app.post('/api/admin/change-password', async (req, res) => {
  try {
    const { adminId, oldPassword, newPassword } = req.body;
    const admin = await User.findById(adminId);
    if (!admin || admin.role !== 'admin') return res.status(403).json({ message: 'Unauthorized' });
    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) return res.status(400).json({ message: 'Purana password ghalat hai!' });
    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();
    res.json({ message: 'Admin password kamyabi se tabdeel ho gaya hai!' });
  } catch (err) { res.status(500).json({ message: 'Error changing password' }); }
});

app.post('/api/users/:id/heartbeat', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { lastActive: new Date(), $inc: { totalMinutesSpent: 0.25 } },
      { new: true }
    ).select('isBanned');
    res.json({ ok: true, isBanned: Boolean(user?.isBanned) });
  } catch (e) { res.json({ ok: false }); }
});

app.post('/api/users/:id/offline', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { lastActive: new Date(Date.now() - 60000) });
    res.json({ ok: true });
  } catch (e) { res.json({ ok: false }); }
});

app.put('/api/users/:id/profile', async (req, res) => {
  try {
    const { tagline, bio, hourlyRate, category, skills } = req.body;
    const updated = await User.findByIdAndUpdate(
      req.params.id, { tagline, bio, hourlyRate: Number(hourlyRate), category, skills }, { new: true }
    ).select('-password');
    res.json(updated);
  } catch (err) { res.status(400).json({ message: 'Profile update failed' }); }
});

app.post('/api/users/:id/invite', async (req, res) => {
  try {
    const { jobId, jobTitle, clientId, clientName, budget } = req.body;
    const freelancer = await User.findById(req.params.id);
    if (!freelancer) return res.status(404).json({ message: 'Freelancer not found' });
    const alreadyInvited = (freelancer.invitations || []).some(
      inv => inv.jobId?.toString() === jobId && inv.status === 'pending'
    );
    if (alreadyInvited) {
      return res.status(400).json({ message: `${freelancer.name} ko is job ki invite pehle se bheji ja chuki hai!` });
    }
    freelancer.invitations.push({ jobId, jobTitle, clientId, clientName, budget, status: 'pending' });
    await freelancer.save();
    res.json({ message: `Invitation sent to ${freelancer.name}!` });
  } catch (err) { res.status(400).json({ message: 'Failed to send invite' }); }
});
app.get('/api/clients/:clientId/invitations', async (req, res) => {
  try {
    const usersWithInvites = await User.find({ 'invitations.clientId': req.params.clientId }).select('name tagline rating invitations');
    const sentList = [];
    usersWithInvites.forEach(f => {
      (f.invitations || []).forEach(inv => {
        if (inv.clientId?.toString() === req.params.clientId) {
          sentList.push({
            inviteId: inv._id,
            freelancerId: f._id,
            freelancerName: f.name,
            freelancerTagline: f.tagline,
            jobId: inv.jobId,
            jobTitle: inv.jobTitle,
            budget: inv.budget,
            status: inv.status || 'pending',
            createdAt: inv.createdAt
          });
        }
      });
    });
    sentList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sentList);
  } catch (err) { res.status(500).json({ message: 'Failed to load sent invitations' }); }
});

app.delete('/api/users/:freelancerId/invitations/:inviteId', async (req, res) => {
  try {
    const freelancer = await User.findById(req.params.freelancerId);
    if (!freelancer) return res.status(404).json({ message: 'Freelancer not found' });
    freelancer.invitations = (freelancer.invitations || []).filter(
      inv => inv._id.toString() !== req.params.inviteId
    );
    await freelancer.save();
    res.json({ message: 'Invitation cancelled & removed!' });
  } catch (err) { res.status(500).json({ message: 'Failed to cancel invitation' }); }
});

app.get('/api/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password').lean();
  res.json(user);
});

app.post('/api/users/:id/support', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.supportMessages.push({
    sender: req.body.sender,
    senderRole: req.body.senderRole || 'user',
    text: req.body.text
  });
  await user.save();
  res.json(user);
});

app.get('/api/talent', async (req, res) => {
  const freelancers = await User.find({ role: { $ne: 'admin' }, isBanned: false }).select('-password').lean();
  res.json(freelancers);
});

app.post('/api/users/:id/withdraw', async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.params.id);
  if (!user || user.walletBalance < amount) return res.status(400).json({ message: 'Insufficient balance' });
  user.walletBalance -= Number(amount);
  await user.save();
  res.json({ message: `PKR ${amount} withdrawal initiated!`, walletBalance: user.walletBalance });
});

app.post('/api/jobs', async (req, res) => {
  const job = await Job.create({
    ...req.body,
    deliveryDays: Number(req.body.deliveryDays) || 3,
    budget: Number(req.body.budget) || 0
  });
  res.status(201).json(job);
});
app.get('/api/jobs', async (req, res) => {
  const threeDaysMs = 3 * 24 * 60 * 60 * 1000;
  const cutoffDate = new Date(Date.now() - threeDaysMs);

  const jobs = await Job.find()
    .populate('clientId', 'name')
    .populate('assignedFreelancer', 'name')
    .sort({ createdAt: -1 });

  for (const job of jobs) {
    let modified = false;
    (job.messages || []).forEach(m => {
      if (typeof m.text === 'string' && m.text.startsWith('FILE:::')) {
        const msgTime = m.createdAt ? new Date(m.createdAt) : new Date();
        if (msgTime < cutoffDate) {
          const parts = m.text.split(':::');
          const oldFileName = parts[1] || 'Attachment';
          const caption = parts.slice(3).join(':::');
          m.text = `[Expired File: ${oldFileName} — Auto-removed after 3 days]${caption ? `\n${caption}` : ''}`;
          modified = true;
        }
      }
    });
    if (modified) await job.save();
  }

  const plainJobs = jobs.map(j => j.toObject());
  const enrichedJobs = plainJobs.map(job => {
    const cId = job.clientId?._id?.toString();
    const clientJobs = plainJobs.filter(j => j.clientId?._id?.toString() === cId);
    const clientStats = {
      completed: clientJobs.filter(j => j.status === 'completed').length,
      open: clientJobs.filter(j => j.status === 'open').length,
      spent: clientJobs.filter(j => j.status === 'completed').reduce((s, j) => s + j.budget, 0)
    };
    return { ...job, clientStats };
  });
  res.json(enrichedJobs);
});

app.delete('/api/jobs/:id/cancel', async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job || job.status === 'completed') return res.status(400).json({ message: 'Cannot cancel' });
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: 'Job cancelled and removed.' });
});

app.post('/api/jobs/:id/apply', async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  if (job.clientId.toString() === req.body.freelancerId) {
    return res.status(400).json({ message: 'Aap apni hi post ki hui job par apply nahi kar sakte!' });
  }
  const alreadyApplied = (job.proposals || []).some(p => p.freelancerId?.toString() === req.body.freelancerId);
  if (alreadyApplied) {
    return res.status(400).json({ message: 'Aap is job par pehle hi proposal bhej chuke hain!' });
  }
  job.proposals.push(req.body);
  await job.save();

  await User.updateOne(
    { _id: req.body.freelancerId, 'invitations.jobId': job._id },
    { $set: { 'invitations.$.status': 'accepted' } }
  );

  res.json(job);
});

app.post('/api/jobs/:id/hire', async (req, res) => {
  const { freelancerId, agreedBudget } = req.body;
  const updateData = { assignedFreelancer: freelancerId, status: 'in-progress' };
  if (agreedBudget) updateData.budget = Number(agreedBudget);
  const job = await Job.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json(job);
});

app.post('/api/jobs/:id/call/start', async (req, res) => {
  try {
    const { callerId, callerName, roomName } = req.body;
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { activeCall: { isActive: true, roomName, callerId, callerName, startedAt: new Date() } },
      { new: true }
    );
    res.json(job);
  } catch (err) { res.status(500).json({ message: 'Failed to start call' }); }
});

app.post('/api/jobs/:id/call/end', async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { activeCall: { isActive: false, roomName: '', callerId: '', callerName: '', startedAt: null } },
      { new: true }
    );
    res.json(job);
  } catch (err) { res.status(500).json({ message: 'Failed to end call' }); }
});
app.post('/api/jobs/:id/message', async (req, res) => {
  const job = await Job.findById(req.params.id);
  const now = new Date();
  let messageText = req.body.text || '';
  if (req.body.fileName && req.body.fileData) {
    messageText = `FILE:::${req.body.fileName}:::${req.body.fileData}:::${messageText}`;
  }
  job.messages.push({
    senderId: req.body.senderId,
    senderName: req.body.senderName,
    senderRole: req.body.senderRole,
    text: messageText,
    status: 'sent',
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    createdAt: now.toISOString()
  });
  await job.save();
  res.json(job);
});

app.delete('/api/jobs/:id/messages/:msgId', async (req, res) => {
  try {
    const { userId, mode } = req.query;
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Order not found' });

    const msg = job.messages.id(req.params.msgId);
    if (!msg) return res.status(404).json({ message: 'Message not found' });

    if (mode === 'everyone') {
      if (msg.senderId && msg.senderId !== userId) {
        return res.status(403).json({ message: 'Sirf apna bheja hua message sab ke liye delete kar sakte hain!' });
      }
      msg.isDeletedForEveryone = true;
      msg.text = '🚫 This message was deleted';
      msg.fileData = '';
      msg.fileName = '';
    } else {
      if (!msg.deletedFor.includes(userId)) {
        msg.deletedFor.push(userId);
      }
    }
    await job.save();
    res.json({ message: 'Message deleted', job });
  } catch (err) { res.status(500).json({ message: 'Failed to delete message' }); }
});

app.delete('/api/jobs/:id/messages', async (req, res) => {
  try {
    const { userId } = req.query;
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Order not found' });

    job.messages.forEach(m => {
      if (!m.deletedFor.includes(userId)) {
        m.deletedFor.push(userId);
      }
    });
    await job.save();
    res.json({ message: 'Chat cleared for you!', job });
  } catch (err) { res.status(500).json({ message: 'Failed to clear chat' }); }
});

app.put('/api/jobs/messages/delivered', async (req, res) => {
  try {
    const { userId, userName } = req.body;
    const jobs = await Job.find({
      $or: [{ clientId: userId }, { assignedFreelancer: userId }],
      'messages.status': 'sent'
    });
    for (const job of jobs) {
      let changed = false;
      job.messages.forEach(m => {
        const isFromOther = m.senderId ? m.senderId !== userId : m.senderName !== userName;
        if (isFromOther && m.status === 'sent') {
          m.status = 'delivered';
          changed = true;
        }
      });
      if (changed) await job.save();
    }
    res.json({ ok: true });
  } catch (e) { res.json({ ok: false }); }
});

app.put('/api/jobs/:id/messages/read', async (req, res) => {
  try {
    const { readerId, readerName } = req.body;
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ ok: false });
    let changed = false;
    job.messages.forEach(m => {
      const isFromOther = m.senderId ? m.senderId !== readerId : m.senderName !== readerName;
      if (isFromOther && m.status !== 'read') {
        m.status = 'read';
        changed = true;
      }
    });
    if (changed) await job.save();
    res.json({ ok: true });
  } catch (e) { res.json({ ok: false }); }
});
app.post('/api/jobs/:id/deliver', async (req, res) => {
  const { deliveryLink, fileName } = req.body;
  const label = fileName ? `${fileName}|||${deliveryLink}` : deliveryLink;
  const job = await Job.findByIdAndUpdate(req.params.id, { status: 'delivered', deliveryLink: label }, { new: true });
  res.json(job);
});

app.post('/api/jobs/:id/complete-and-pay', async (req, res) => {
  try {
    const { rating = 5 } = req.body;
    const job = await Job.findById(req.params.id);
    if (!job || job.status === 'completed') return res.status(400).json({ message: 'Already paid' });

    const totalAmount = job.budget;
    const adminCommission = totalAmount * 0.20;
    const freelancerEarning = totalAmount * 0.80;

    job.status = 'completed';
    await job.save();

    const freelancer = await User.findById(job.assignedFreelancer);
    if (freelancer) {
      const newCount = (freelancer.reviewsCount || 1) + 1;
      const newRating = (((freelancer.rating || 5) * (freelancer.reviewsCount || 1)) + Number(rating)) / newCount;
      freelancer.walletBalance += freelancerEarning;
      freelancer.reviewsCount = newCount;
      freelancer.rating = Number(newRating.toFixed(1));
      await freelancer.save();
    }

    const admin = await User.findOne({ role: 'admin' });
    if (admin) { admin.walletBalance += adminCommission; await admin.save(); }

    const transaction = await Transaction.create({
      jobId: job._id, clientId: job.clientId, freelancerId: job.assignedFreelancer,
      totalAmount, adminCommission, freelancerEarning
    });

    res.json({ message: `Payment Released & ${rating}-Star Rating Given!`, transaction });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/admin/dashboard', async (req, res) => {
  const users = await User.find().select('-password').lean();
  const jobs = await Job.find().populate('clientId', 'name').lean();
  const transactions = await Transaction.find().populate('jobId', 'title').lean();
  const admin = await User.findOne({ role: 'admin' }).lean();
  const twentyFiveSecsAgo = new Date(Date.now() - 25 * 1000);
  const onlineUsersCount = users.filter(u => u.lastActive && new Date(u.lastActive) > twentyFiveSecsAgo).length;

  res.json({
    totalRevenue: admin ? admin.walletBalance : 0,
    totalUsers: users.length, onlineUsersCount, totalJobs: jobs.length,
    users, jobs, transactions
  });
});

app.put('/api/admin/users/:id/toggle-ban', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user && user.role !== 'admin') { user.isBanned = !user.isBanned; await user.save(); }
  res.json({ message: 'User status updated', user });
});

app.delete('/api/admin/users/:id', async (req, res) => { await User.findByIdAndDelete(req.params.id); res.json({ message: 'User deleted' }); });
app.delete('/api/admin/jobs/:id', async (req, res) => { await Job.findByIdAndDelete(req.params.id); res.json({ message: 'Order deleted' }); });

app.post('/api/ai/generate', async (req, res) => {
  const { prompt, type, title, category, budget } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const detailedPrompt = type === 'job'
      ? `Write a detailed, realistic 5 to 6 sentence professional freelancing project description for "${title}"${category ? ` in the ${category} category` : ''}${budget ? ` with a budget of PKR ${budget}` : ''}. Clearly describe the project scope, required technical skills, key deliverables, quality expectations, and timeline without using markdown headings or bullet points.`
      : `Write a detailed, persuasive 5 to 6 sentence freelancing cover letter proposal for the project "${title}"${category ? ` (${category})` : ''}. Explain relevant hands-on experience, a step-by-step approach to completing this specific project accurately, commitment to clean work, and timely delivery without using markdown headings or bullet points.`;

    const result = await model.generateContent(detailedPrompt || prompt);
    const text = result.response.text().trim();
    if (text) return res.json({ text });
    throw new Error('Empty AI response');
  } catch (err) {
    const topic = title || 'this project';
    const fallbackText = type === 'job'
      ? `We are looking for a dedicated and experienced specialist to complete "${topic}" with high attention to detail and professional standards. The selected freelancer will be responsible for planning, developing, and testing all required features according to our specifications. Strong problem-solving skills, clean structure, and regular progress updates throughout the project lifecycle are essential. You will also ensure smooth performance, responsiveness, and thorough quality checks before final submission. Please review the budget and delivery timeline carefully and share your relevant experience in your proposal.`
      : `Hello! I have carefully reviewed your requirements for "${topic}" and would love the opportunity to deliver an outstanding solution tailored to your exact needs. With strong hands-on experience in similar projects, I will start by breaking down your goals into clear milestones and keeping you updated at every stage. My focus is always on building clean, reliable, and user-friendly results that meet modern quality standards. I am fully comfortable with your timeline and will provide prompt revisions until you are 100% satisfied with the final delivery. Let's connect in the order room to discuss the finer details and get started right away!`;
    return res.json({ text: fallbackText });
  }
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Rozgar Markaz Pro Server running on port ${PORT}`));
}
module.exports = app;
