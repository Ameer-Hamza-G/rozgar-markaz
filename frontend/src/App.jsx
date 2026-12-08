// // import React, { useState, useEffect, useRef } from 'react';
// // import axios from 'axios';
// // import AuthScreen from './components/AuthScreen';
// // import AdminDashboard from './components/AdminDashboard';
// // import OrderRoom from './components/OrderRoom';
// // import Marketplace from './components/Marketplace';
// // import FreelancerHub from './components/FreelancerHub';
// // import TalentHub from './components/TalentHub';
// // import Modals from './components/Modals';
// // import { Navbar, Footer } from './components/NavbarAndFooter';

// // const API_URL = 'https://rozgar-markaz-api.vercel.app/api';
// // const CATEGORIES = [
// //   'All', 'Dev & IT', 'AI & Automation', 'Design & Creative', 
// //   'Marketing', 'Data & Analytics', 'Writing & Content'
// // ];

// // export default function App() {
// //   const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
// //   const sessionActiveRef = useRef(Boolean(localStorage.getItem('user')));
// //   const [isLogin, setIsLogin] = useState(true);
// //   const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'freelancer' });
// //   const [jobs, setJobs] = useState([]);
// //   const [talentList, setTalentList] = useState([]);
// //   const [adminData, setAdminData] = useState(null);
// //   const [activeTab, setActiveTab] = useState('marketplace');
// //   const [showProfileModal, setShowProfileModal] = useState(false);
// //   const [newJob, setNewJob] = useState({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
// //   const [aiLoading, setAiLoading] = useState(false);
// //   const [selectedJob, setSelectedJob] = useState(null);
// //   const [proposalText, setProposalText] = useState('');
// //   const [bidAmount, setBidAmount] = useState('');
// //   const [activeOrderJob, setActiveOrderJob] = useState(null);
// //   const [chatMessage, setChatMessage] = useState('');
// //   const [deliveryUrl, setDeliveryUrl] = useState('');
// //   const [paymentModalJob, setPaymentModalJob] = useState(null);

// //   const [seenMsgsByJob, setSeenMsgsByJob] = useState(() => {
// //     try { return JSON.parse(localStorage.getItem('seenMsgsByJob') || '{}'); } catch { return {}; }
// //   });
// //   const [seenPropCount, setSeenPropCount] = useState(() => Number(localStorage.getItem('seenPropCount') || 0));
// //   const [seenInviteCount, setSeenInviteCount] = useState(() => Number(localStorage.getItem('seenInviteCount') || 0));

// //   useEffect(() => {
// //     if (!user) return;
// //     sessionActiveRef.current = true;
// //     fetchJobs();
// //     fetchTalent();
// //     if (!user.isGuest) {
// //       refreshUserWallet();
// //       if (user.role === 'admin') fetchAdminData();
// //     }

// //     const liveSyncInterval = setInterval(() => {
// //       if (!sessionActiveRef.current) return;
// //       fetchJobs();
// //       if (!user.isGuest) {
// //         axios.put(`${API_URL}/jobs/messages/delivered`, { userId: user._id, userName: user.name }).catch(() => {});
// //         refreshUserWallet();
// //         if (user.role === 'admin') fetchAdminData();
// //       }
// //     }, 2500);

// //     const talentInterval = setInterval(() => {
// //       if (sessionActiveRef.current) fetchTalent();
// //     }, 8000);

// //     let heartbeatInterval;
// //     const markOffline = () => {
// //       if (user?._id && !user.isGuest) {
// //         navigator.sendBeacon(`${API_URL}/users/${user._id}/offline`);
// //       }
// //     };

// //     if (!user.isGuest && user._id) {
// //       axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
// //       heartbeatInterval = setInterval(() => {
// //         if (sessionActiveRef.current) {
// //           axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
// //         }
// //       }, 10000);
// //       window.addEventListener('beforeunload', markOffline);
// //     }

// //     return () => {
// //       clearInterval(liveSyncInterval);
// //       clearInterval(talentInterval);
// //       if (heartbeatInterval) clearInterval(heartbeatInterval);
// //       window.removeEventListener('beforeunload', markOffline);
// //     };
// //   }, [user?.role, user?._id, user?.isGuest]);

// //   useEffect(() => {
// //     if (activeTab === 'orders' && activeOrderJob?._id && user && !user.isGuest) {
// //       const hasUnreadFromOther = (activeOrderJob.messages || []).some(m => {
// //         const fromMe = m.senderId ? m.senderId === user._id : m.senderName === user.name;
// //         return !fromMe && m.status !== 'read';
// //       });
// //       if (hasUnreadFromOther) {
// //         axios.put(`${API_URL}/jobs/${activeOrderJob._id}/messages/read`, {
// //           readerId: user._id,
// //           readerName: user.name
// //         }).catch(() => {});
// //       }
// //     }
// //   }, [activeTab, activeOrderJob?._id, activeOrderJob?.messages?.length]);
// //   const refreshUserWallet = async () => {
// //     if (!user?._id || user.isGuest || !sessionActiveRef.current) return;
// //     try {
// //       const res = await axios.get(`${API_URL}/users/${user._id}`);
// //       if (res.data && sessionActiveRef.current && localStorage.getItem('user')) {
// //         setUser(prev => {
// //           if (!prev) return null;
// //           const updatedUser = { ...res.data, role: prev.role };
// //           localStorage.setItem('user', JSON.stringify(updatedUser));
// //           return updatedUser;
// //         });
// //       }
// //     } catch (e) {}
// //   };

// //   const fetchJobs = async () => {
// //     if (!sessionActiveRef.current) return;
// //     try {
// //       const res = await axios.get(`${API_URL}/jobs`);
// //       if (!sessionActiveRef.current) return;
// //       setJobs(res.data);
// //       setActiveOrderJob(prev => {
// //         if (!prev) return null;
// //         return res.data.find(j => j._id === prev._id) || prev;
// //       });
// //     } catch (e) {}
// //   };

// //   const fetchTalent = async () => {
// //     if (!sessionActiveRef.current) return;
// //     try { const res = await axios.get(`${API_URL}/talent`); if (sessionActiveRef.current) setTalentList(res.data); } catch (e) {}
// //   };

// //   const fetchAdminData = async () => {
// //     if (!sessionActiveRef.current) return;
// //     try { const res = await axios.get(`${API_URL}/admin/dashboard`); if (sessionActiveRef.current) setAdminData(res.data); } catch (e) {}
// //   };

// //   const handleAuth = async (e) => {
// //     e.preventDefault();
// //     const cleanEmail = (formData.email || '').trim().toLowerCase();
// //     const cleanName = (formData.name || '').trim() || cleanEmail.split('@')[0];

// //     try {
// //       if (isLogin) {
// //         const res = await axios.post(`${API_URL}/login`, {
// //           email: cleanEmail,
// //           password: formData.password,
// //           selectedRole: formData.role
// //         });
// //         sessionActiveRef.current = true;
// //         localStorage.setItem('user', JSON.stringify(res.data.user));
// //         setUser(res.data.user);
// //       } else {
// //         await axios.post(`${API_URL}/register`, {
// //           name: cleanName,
// //           email: cleanEmail,
// //           password: formData.password,
// //           role: formData.role
// //         });
// //         const loginRes = await axios.post(`${API_URL}/login`, {
// //           email: cleanEmail,
// //           password: formData.password,
// //           selectedRole: formData.role
// //         });
// //         sessionActiveRef.current = true;
// //         localStorage.setItem('user', JSON.stringify(loginRes.data.user));
// //         setUser(loginRes.data.user);
// //       }
// //     } catch (err) {
// //       alert(err.response?.data?.message || 'Authentication failed');
// //     }
// //   };

// //   const enterGuestMode = () => {
// //     sessionActiveRef.current = true;
// //     setUser({ _id: 'guest', name: 'Guest Visitor', email: 'guest@rozgarmarkaz.com', role: 'freelancer', isGuest: true, walletBalance: 0 });
// //   };

// //   const handleForgotPassword = async (email, newPassword) => {
// //     try {
// //       const res = await axios.post(`${API_URL}/forgot-password`, { email, newPassword });
// //       alert(res.data.message);
// //     } catch (err) { alert(err.response?.data?.message || 'Failed to reset password'); }
// //   };

// //   const changeAdminPassword = async (oldPassword, newPassword) => {
// //     try {
// //       const res = await axios.post(`${API_URL}/admin/change-password`, { adminId: user._id, oldPassword, newPassword });
// //       alert(res.data.message);
// //     } catch (err) { alert(err.response?.data?.message || 'Password update failed'); }
// //   };

// //   const switchRoleInstantly = () => {
// //     if (user.isGuest) { alert('Please Sign In first to switch roles!'); logout(); return; }
// //     setUser(prev => {
// //       const nextRole = prev.role === 'client' ? 'freelancer' : 'client';
// //       const updated = { ...prev, role: nextRole };
// //       localStorage.setItem('user', JSON.stringify(updated));
// //       return updated;
// //     });
// //     setActiveTab('marketplace');
// //   };

// //   const logout = () => {
// //     sessionActiveRef.current = false;
// //     const uid = user?._id;
// //     const wasGuest = user?.isGuest;
// //     localStorage.removeItem('user');
// //     setFormData({ name: '', email: '', password: '', role: 'freelancer' });
// //     setIsLogin(true);
// //     setUser(null);
// //     if (uid && !wasGuest) {
// //       axios.post(`${API_URL}/users/${uid}/offline`).catch(() => {});
// //     }
// //   };

// //   const handleAIHelper = async (type) => {
// //     const title = type === 'job' ? newJob.title : selectedJob?.title;
// //     if (!title || !title.trim()) { alert('Pehle "Project Title" likhein!'); return; }
// //     setAiLoading(true);
// //     try {
// //       const prompt = type === 'job'
// //         ? `Write a professional 3-sentence Upwork job description for: ${title}`
// //         : `Write a winning 3-sentence Fiverr proposal for: ${title}`;
// //       const res = await axios.post(`${API_URL}/ai/generate`, { prompt, type, title }, { timeout: 6000 });
// //       const generatedText = res.data?.text || '';
// //       if (type === 'job') setNewJob(prev => ({ ...prev, description: generatedText }));
// //       else setProposalText(generatedText);
// //     } catch (err) {
// //       const fallbackText = type === 'job'
// //         ? `We are seeking a skilled professional for "${title}". Clean code, clear communication, and timely delivery are essential.`
// //         : `Hello! I have reviewed "${title}" and can deliver high-quality results on time with full revisions.`;
// //       if (type === 'job') setNewJob(prev => ({ ...prev, description: fallbackText }));
// //       else setProposalText(fallbackText);
// //     } finally { setAiLoading(false); }
// //   };
// //   const createJob = async (e) => {
// //     e.preventDefault();
// //     if (user.isGuest) { alert('Please Sign In to post a job!'); logout(); return; }
// //     await axios.post(`${API_URL}/jobs`, { ...newJob, clientId: user._id });
// //     setNewJob({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
// //     fetchJobs(); alert('Project Published!');
// //   };

// //   const cancelJobClient = async (jobId) => {
// //     if (!window.confirm('Cancel and remove this job?')) return;
// //     const res = await axios.delete(`${API_URL}/jobs/${jobId}/cancel`);
// //     alert(res.data.message); fetchJobs();
// //   };

// //   const inviteFreelancer = async (freelancerId, jobObj) => {
// //     const res = await axios.post(`${API_URL}/users/${freelancerId}/invite`, {
// //       jobId: jobObj._id, jobTitle: jobObj.title, clientName: user.name, budget: jobObj.budget
// //     });
// //     alert(res.data.message);
// //   };

// //   const updateProfile = async (profileData) => {
// //     if (user.isGuest) { alert('Please Sign In first!'); logout(); return; }
// //     const res = await axios.put(`${API_URL}/users/${user._id}/profile`, profileData);
// //     setUser(prev => {
// //       const updatedUser = { ...res.data, role: prev.role };
// //       localStorage.setItem('user', JSON.stringify(updatedUser));
// //       return updatedUser;
// //     });
// //     fetchTalent(); alert('Profile & Skills Updated!');
// //   };

// //   const submitProposal = async (e) => {
// //     e.preventDefault();
// //     if (user.isGuest) { alert('Please Sign In to submit a proposal!'); logout(); return; }
// //     await axios.post(`${API_URL}/jobs/${selectedJob._id}/apply`, {
// //       freelancerId: user._id, freelancerName: user.name, coverLetter: proposalText, bidAmount
// //     });
// //     setSelectedJob(null); setProposalText(''); setBidAmount('');
// //     fetchJobs(); alert('Proposal Submitted!');
// //   };

// //   const hireFreelancer = async (jobId, freelancerId, agreedBudget) => {
// //     await axios.post(`${API_URL}/jobs/${jobId}/hire`, { freelancerId, agreedBudget });
// //     fetchJobs(); setActiveTab('orders');
// //     alert(`Freelancer Hired at PKR ${agreedBudget}!`);
// //   };

// //   const sendMessage = async (e) => {
// //     e.preventDefault();
// //     if (!chatMessage.trim() || !activeOrderJob) return;
// //     const textToSend = chatMessage;
// //     setChatMessage('');

// //     const now = new Date();
// //     const tempMsg = {
// //       senderId: user._id,
// //       senderName: user.name,
// //       senderRole: user.role,
// //       text: textToSend,
// //       status: 'sent',
// //       time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
// //       createdAt: now.toISOString()
// //     };

// //     setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);
// //     setJobs(prev => prev.map(j => j._id === activeOrderJob._id ? { ...j, messages: [...(j.messages || []), tempMsg] } : j));

// //     await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
// //       senderId: user._id,
// //       senderName: user.name,
// //       senderRole: user.role,
// //       text: textToSend
// //     });
// //     fetchJobs();
// //   };

// //   const deliverWork = async (e, customJobId, fileName) => {
// //     e.preventDefault();
// //     const targetId = customJobId || activeOrderJob?._id;
// //     await axios.post(`${API_URL}/jobs/${targetId}/deliver`, { deliveryLink: deliveryUrl, fileName });
// //     setDeliveryUrl(''); fetchJobs(); alert('Work Delivered to Client!');
// //   };

// //   const sendSupportMessage = async (text) => {
// //     if (!text.trim() || user.isGuest) return;
// //     await axios.post(`${API_URL}/users/${user._id}/support`, { sender: user.name, text });
// //     refreshUserWallet();
// //   };

// //   const processDummyPayment = async (rating) => {
// //     const res = await axios.post(`${API_URL}/jobs/${paymentModalJob._id}/complete-and-pay`, { rating });
// //     alert(res.data.message);
// //     setPaymentModalJob(null); setActiveOrderJob(null);
// //     fetchJobs(); fetchTalent(); refreshUserWallet();
// //   };

// //   const handleWithdraw = async (amount, method) => {
// //     try {
// //       const res = await axios.post(`${API_URL}/users/${user._id}/withdraw`, { amount });
// //       alert(`${res.data.message} Sent to ${method}.`); refreshUserWallet();
// //     } catch (err) { alert(err.response?.data?.message || 'Withdrawal failed'); }
// //   };

// //   const deleteJobAdmin = async (id) => { await axios.delete(`${API_URL}/admin/jobs/${id}`); fetchAdminData(); };
// //   const toggleBanUser = async (id) => { await axios.put(`${API_URL}/admin/users/${id}/toggle-ban`); fetchAdminData(); };
// //   const deleteUserAdmin = async (id) => { await axios.delete(`${API_URL}/admin/users/${id}`); fetchAdminData(); };

// //   if (!user) return (
// //     <AuthScreen isLogin={isLogin} setIsLogin={setIsLogin} formData={formData} setFormData={setFormData}
// //       handleAuth={handleAuth} enterGuestMode={enterGuestMode} handleForgotPassword={handleForgotPassword} />
// //   );

// //   const myContracts = jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open');
// //   const threadsWithUnread = myContracts.filter(j => {
// //     if (activeTab === 'orders' && activeOrderJob?._id === j._id) return false;
// //     const incoming = (j.messages || []).filter(m => (m.senderId ? m.senderId !== user._id : m.senderName !== user.name)).length;
// //     const seen = seenMsgsByJob[j._id] || 0;
// //     return incoming > seen;
// //   }).length;

// //   const myClientOpenJobs = jobs.filter(j => j.clientId?._id === user._id && j.status === 'open');
// //   const totalClientProposals = myClientOpenJobs.reduce((sum, j) => sum + (j.proposals || []).length, 0);
// //   const unreadProposals = user.role === 'client' ? Math.max(0, totalClientProposals - seenPropCount) : 0;

// //   const totalInvites = (user.invitations || []).length;
// //   const unreadInvites = user.role === 'freelancer' ? Math.max(0, totalInvites - seenInviteCount) : 0;

// //   const markJobMsgsSeen = (jobId, count) => {
// //     setSeenMsgsByJob(prev => {
// //       const updated = { ...prev, [jobId]: count };
// //       localStorage.setItem('seenMsgsByJob', JSON.stringify(updated));
// //       return updated;
// //     });
// //     axios.put(`${API_URL}/jobs/${jobId}/messages/read`, { readerId: user._id, readerName: user.name }).catch(() => {});
// //   };

// //   const markProposalsSeen = () => {
// //     setSeenPropCount(totalClientProposals);
// //     localStorage.setItem('seenPropCount', String(totalClientProposals));
// //   };

// //   const markInvitesSeen = () => {
// //     setSeenInviteCount(totalInvites);
// //     localStorage.setItem('seenInviteCount', String(totalInvites));
// //   };
// //   const navItems = user.role === 'admin'
// //     ? [{ id: 'marketplace', label: 'Admin Dashboard', badge: 0 }]
// //     : [
// //         { id: 'marketplace', label: user.role === 'client' ? 'Client Hub' : 'Explore & Find Work', badge: user.role === 'client' ? unreadProposals : unreadInvites },
// //         { id: 'orders', label: 'Messages & Orders', badge: threadsWithUnread },
// //         { id: 'talent', label: user.role === 'client' ? 'Talent & Wallet' : 'My Profile & Wallet', badge: 0 }
// //       ];

// //   return (
// //     <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
// //       <div>
// //         <Navbar user={user} activeTab={activeTab} setActiveTab={setActiveTab}
// //           switchRoleInstantly={switchRoleInstantly} logout={logout} navItems={navItems}
// //           onOpenProfile={() => setShowProfileModal(true)} />

// //         <main className="max-w-7xl mx-auto p-4 sm:p-6">
// //           {user.role === 'admin' && (
// //             <AdminDashboard adminData={adminData} deleteJobAdmin={deleteJobAdmin} toggleBanUser={toggleBanUser}
// //               deleteUserAdmin={deleteUserAdmin} changeAdminPassword={changeAdminPassword} />
// //           )}

// //           {user.role !== 'admin' && activeTab === 'orders' && (
// //             <OrderRoom user={user} jobs={jobs} activeOrderJob={activeOrderJob} setActiveOrderJob={setActiveOrderJob}
// //               chatMessage={chatMessage} setChatMessage={setChatMessage} sendMessage={sendMessage}
// //               deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl} deliverWork={deliverWork} setPaymentModalJob={setPaymentModalJob}
// //               seenMsgsByJob={seenMsgsByJob} onMarkJobMsgsSeen={markJobMsgsSeen} />
// //           )}

// //           {user.role !== 'admin' && activeTab === 'talent' && (
// //             <TalentHub talentList={talentList} user={user} handleWithdraw={handleWithdraw} updateProfile={updateProfile} />
// //           )}

// //           {user.role === 'client' && activeTab === 'marketplace' && (
// //             <Marketplace user={user} categories={CATEGORIES} newJob={newJob} setNewJob={setNewJob} createJob={createJob}
// //               handleAIHelper={handleAIHelper} aiLoading={aiLoading} jobs={jobs} talentList={talentList}
// //               inviteFreelancer={inviteFreelancer} hireFreelancer={hireFreelancer} cancelJobClient={cancelJobClient}
// //               setActiveOrderJob={setActiveOrderJob} setActiveTab={setActiveTab} setPaymentModalJob={setPaymentModalJob}
// //               unreadProposalsCount={unreadProposals} onMarkProposalsSeen={markProposalsSeen} />
// //           )}

// //           {user.role === 'freelancer' && activeTab === 'marketplace' && (
// //             <FreelancerHub user={user} jobs={jobs} setSelectedJob={setSelectedJob} setActiveOrderJob={setActiveOrderJob}
// //               setActiveTab={setActiveTab} deliverWork={deliverWork} deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl}
// //               sendSupportMessage={sendSupportMessage} unreadInvitesCount={unreadInvites} onMarkInvitesSeen={markInvitesSeen} />
// //           )}
// //         </main>
// //       </div>

// //       <Footer />

// //       {showProfileModal && (
// //         <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
// //           <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
// //             <div className="flex items-center gap-3 border-b pb-4">
// //               <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-xl">
// //                 {user.name?.charAt(0).toUpperCase()}
// //               </div>
// //               <div>
// //                 <h3 className="text-lg font-black text-slate-900">{user.name}</h3>
// //                 <p className="text-xs text-gray-500">{user.email}</p>
// //               </div>
// //             </div>
// //             <div className="grid grid-cols-2 gap-3 text-xs">
// //               <div className="bg-slate-50 p-3 rounded-xl border">
// //                 <p className="text-gray-400">Active Mode</p>
// //                 <p className="font-black uppercase text-emerald-700 mt-0.5">{user.role}</p>
// //               </div>
// //               <div className="bg-slate-50 p-3 rounded-xl border">
// //                 <p className="text-gray-400">Wallet Balance</p>
// //                 <p className="font-black text-slate-900 mt-0.5">PKR {user.walletBalance?.toLocaleString() || 0}</p>
// //               </div>
// //             </div>
// //             <div className="bg-slate-50 p-3 rounded-xl border text-xs space-y-1">
// //               <p className="font-bold text-slate-800">{user.tagline || 'Verified Platform Member'}</p>
// //               <p className="text-gray-500">{user.bio || 'No bio added yet.'}</p>
// //               <div className="flex flex-wrap gap-1 pt-2">
// //                 {(user.skills || []).map((s, i) => (
// //                   <span key={i} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">{s}</span>
// //                 ))}
// //               </div>
// //             </div>
// //             <div className="flex gap-2">
// //               <button onClick={() => { setShowProfileModal(false); setActiveTab('talent'); }}
// //                 className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">
// //                 Edit Profile & Skills
// //               </button>
// //               <button onClick={() => setShowProfileModal(false)}
// //                 className="flex-1 bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">
// //                 Close
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       <Modals selectedJob={selectedJob} setSelectedJob={setSelectedJob} submitProposal={submitProposal}
// //         proposalText={proposalText} setProposalText={setProposalText} handleAIHelper={handleAIHelper}
// //         aiLoading={aiLoading} bidAmount={bidAmount} setBidAmount={setBidAmount}
// //         paymentModalJob={paymentModalJob} setPaymentModalJob={setPaymentModalJob} processDummyPayment={processDummyPayment} />
// //     </div>
// //   );
// // }








import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import AuthScreen from './components/AuthScreen';
import AdminDashboard from './components/AdminDashboard';
import OrderRoom from './components/OrderRoom';
import Marketplace from './components/Marketplace';
import FreelancerHub from './components/FreelancerHub';
import TalentHub from './components/TalentHub';
import Modals from './components/Modals';
import { Navbar, Footer } from './components/NavbarAndFooter';

const API_URL = 'https://rozgar-markaz-api.vercel.app/api';
const CATEGORIES = [
  'All', 'Dev & IT', 'AI & Automation', 'Design & Creative', 
  'Marketing', 'Data & Analytics', 'Writing & Content'
];

export default function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const sessionActiveRef = useRef(Boolean(localStorage.getItem('user')));
  const isPoppingHistoryRef = useRef(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'freelancer' });
  const [jobs, setJobs] = useState([]);
  const [talentList, setTalentList] = useState([]);
  const [adminData, setAdminData] = useState(null);
  const [activeTab, setActiveTab] = useState('marketplace');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
  const [aiLoading, setAiLoading] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [proposalText, setProposalText] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [activeOrderJob, setActiveOrderJob] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [deliveryUrl, setDeliveryUrl] = useState('');
  const [paymentModalJob, setPaymentModalJob] = useState(null);

  const [seenMsgsByJob, setSeenMsgsByJob] = useState(() => {
    try { return JSON.parse(localStorage.getItem('seenMsgsByJob') || '{}'); } catch { return {}; }
  });
  const [seenPropCount, setSeenPropCount] = useState(() => Number(localStorage.getItem('seenPropCount') || 0));
  const [seenInviteCount, setSeenInviteCount] = useState(() => Number(localStorage.getItem('seenInviteCount') || 0));

  // Browser Back Button Support (Prevents closing website on back arrow)
  useEffect(() => {
    if (!user) return;
    window.history.replaceState({ tab: activeTab, orderId: activeOrderJob?._id || null }, '');
    const handlePopState = (e) => {
      if (e.state && e.state.tab) {
        isPoppingHistoryRef.current = true;
        setActiveTab(e.state.tab);
        if (!e.state.orderId) setActiveOrderJob(null);
      } else {
        window.history.pushState({ tab: 'marketplace', orderId: null }, '');
        setActiveTab('marketplace');
        setActiveOrderJob(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [Boolean(user)]);

  const navigateTab = (nextTab) => {
    if (nextTab !== activeTab) {
      if (!isPoppingHistoryRef.current) {
        window.history.pushState({ tab: nextTab, orderId: null }, '');
      }
      isPoppingHistoryRef.current = false;
      setActiveTab(nextTab);
    }
  };
  useEffect(() => {
    if (!user) return;
    sessionActiveRef.current = true;
    fetchJobs();
    fetchTalent();
    if (!user.isGuest) {
      refreshUserWallet();
      if (user.role === 'admin') fetchAdminData();
    }

    const liveSyncInterval = setInterval(() => {
      if (!sessionActiveRef.current) return;
      fetchJobs();
      if (!user.isGuest) {
        axios.put(`${API_URL}/jobs/messages/delivered`, { userId: user._id, userName: user.name }).catch(() => {});
        refreshUserWallet();
        if (user.role === 'admin') fetchAdminData();
      }
    }, 2500);

    const talentInterval = setInterval(() => {
      if (sessionActiveRef.current) fetchTalent();
    }, 8000);

    let heartbeatInterval;
    const markOffline = () => {
      if (user?._id && !user.isGuest) {
        navigator.sendBeacon(`${API_URL}/users/${user._id}/offline`);
      }
    };

    if (!user.isGuest && user._id) {
      axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
      heartbeatInterval = setInterval(() => {
        if (sessionActiveRef.current) {
          axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
        }
      }, 10000);
      window.addEventListener('beforeunload', markOffline);
    }

    return () => {
      clearInterval(liveSyncInterval);
      clearInterval(talentInterval);
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      window.removeEventListener('beforeunload', markOffline);
    };
  }, [user?.role, user?._id, user?.isGuest]);

  useEffect(() => {
    if (activeTab === 'orders' && activeOrderJob?._id && user && !user.isGuest) {
      const hasUnreadFromOther = (activeOrderJob.messages || []).some(m => {
        const fromMe = m.senderId ? m.senderId === user._id : m.senderName === user.name;
        return !fromMe && m.status !== 'read';
      });
      if (hasUnreadFromOther) {
        axios.put(`${API_URL}/jobs/${activeOrderJob._id}/messages/read`, {
          readerId: user._id,
          readerName: user.name
        }).catch(() => {});
      }
    }
  }, [activeTab, activeOrderJob?._id, activeOrderJob?.messages?.length]);

  const forceLogoutNow = () => {
    sessionActiveRef.current = false;
    const uid = user?._id;
    const wasGuest = user?.isGuest;
    localStorage.removeItem('user');
    setFormData({ name: '', email: '', password: '', role: 'freelancer' });
    setIsLogin(true);
    setUser(null);
    if (uid && !wasGuest) {
      axios.post(`${API_URL}/users/${uid}/offline`).catch(() => {});
    }
  };

  // Instant Ban Detection: Immediately logs out user when Admin bans them
  const refreshUserWallet = async () => {
    if (!user?._id || user.isGuest || !sessionActiveRef.current) return;
    try {
      const res = await axios.get(`${API_URL}/users/${user._id}`);
      if (res.data && res.data.isBanned) {
        alert('Account suspended by Admin! Aap ka account ban kar diya gaya hai.');
        forceLogoutNow();
        return;
      }
      if (res.data && sessionActiveRef.current && localStorage.getItem('user')) {
        setUser(prev => {
          if (!prev) return null;
          const updatedUser = { ...res.data, role: prev.role };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          return updatedUser;
        });
      }
    } catch (e) {}
  };

  const fetchJobs = async () => {
    if (!sessionActiveRef.current) return;
    try {
      const res = await axios.get(`${API_URL}/jobs`);
      if (!sessionActiveRef.current) return;
      setJobs(res.data);
      setActiveOrderJob(prev => {
        if (!prev) return null;
        return res.data.find(j => j._id === prev._id) || prev;
      });
    } catch (e) {}
  };

  const fetchTalent = async () => {
    if (!sessionActiveRef.current) return;
    try { const res = await axios.get(`${API_URL}/talent`); if (sessionActiveRef.current) setTalentList(res.data); } catch (e) {}
  };

  const fetchAdminData = async () => {
    if (!sessionActiveRef.current) return;
    try { const res = await axios.get(`${API_URL}/admin/dashboard`); if (sessionActiveRef.current) setAdminData(res.data); } catch (e) {}
  };
  const handleAuth = async (e) => {
    e.preventDefault();
    const cleanEmail = (formData.email || '').trim().toLowerCase();
    const cleanName = (formData.name || '').trim() || cleanEmail.split('@')[0];

    try {
      if (isLogin) {
        const res = await axios.post(`${API_URL}/login`, {
          email: cleanEmail, password: formData.password, selectedRole: formData.role
        });
        sessionActiveRef.current = true;
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
      } else {
        await axios.post(`${API_URL}/register`, {
          name: cleanName, email: cleanEmail, password: formData.password, role: formData.role
        });
        const loginRes = await axios.post(`${API_URL}/login`, {
          email: cleanEmail, password: formData.password, selectedRole: formData.role
        });
        sessionActiveRef.current = true;
        localStorage.setItem('user', JSON.stringify(loginRes.data.user));
        setUser(loginRes.data.user);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Authentication failed');
    }
  };

  const enterGuestMode = () => {
    sessionActiveRef.current = true;
    setUser({ _id: 'guest', name: 'Guest Visitor', email: 'guest@rozgarmarkaz.com', role: 'freelancer', isGuest: true, walletBalance: 0 });
  };

  const handleForgotPassword = async (email, newPassword) => {
    try {
      const res = await axios.post(`${API_URL}/forgot-password`, { email, newPassword });
      alert(res.data.message);
    } catch (err) { alert(err.response?.data?.message || 'Failed to reset password'); }
  };

  const changeAdminPassword = async (oldPassword, newPassword) => {
    try {
      const res = await axios.post(`${API_URL}/admin/change-password`, { adminId: user._id, oldPassword, newPassword });
      alert(res.data.message);
    } catch (err) { alert(err.response?.data?.message || 'Password update failed'); }
  };

  const switchRoleInstantly = () => {
    if (user.isGuest) { alert('Please Sign In first to switch roles!'); forceLogoutNow(); return; }
    setUser(prev => {
      const nextRole = prev.role === 'client' ? 'freelancer' : 'client';
      const updated = { ...prev, role: nextRole };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
    navigateTab('marketplace');
  };

  // Logout Confirmation (Skipped for Guest Mode)
  const logout = () => {
    if (!user?.isGuest) {
      const confirmed = window.confirm('Kya aap waqai apna account logout karna chahte hain?');
      if (!confirmed) return;
    }
    forceLogoutNow();
  };

  const handleAIHelper = async (type) => {
    const title = type === 'job' ? newJob.title : selectedJob?.title;
    const category = type === 'job' ? newJob.category : selectedJob?.category;
    const budget = type === 'job' ? newJob.budget : selectedJob?.budget;
    if (!title || !title.trim()) { alert('Pehle "Project Title" likhein!'); return; }
    setAiLoading(true);
    try {
      const res = await axios.post(`${API_URL}/ai/generate`, { type, title, category, budget }, { timeout: 10000 });
      const generatedText = res.data?.text || '';
      if (type === 'job') setNewJob(prev => ({ ...prev, description: generatedText }));
      else setProposalText(generatedText);
    } catch (err) {
      const fallbackText = type === 'job'
        ? `We are seeking a skilled professional to complete "${title}" with high quality and clear communication. Please share your experience and timeline.`
        : `Hello! I have carefully reviewed "${title}" and can deliver accurate, clean, and timely results tailored to your project requirements.`;
      if (type === 'job') setNewJob(prev => ({ ...prev, description: fallbackText }));
      else setProposalText(fallbackText);
    } finally { setAiLoading(false); }
  };

  const createJob = async (e) => {
    e.preventDefault();
    if (user.isGuest) { alert('Please Sign In to post a job!'); forceLogoutNow(); return; }
    await axios.post(`${API_URL}/jobs`, {
      ...newJob,
      budget: Number(newJob.budget),
      deliveryDays: Number(newJob.deliveryDays) || 3,
      clientId: user._id
    });
    setNewJob({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
    fetchJobs(); alert('Project Published!');
  };

  const cancelJobClient = async (jobId) => {
    if (!window.confirm('Cancel and remove this job?')) return;
    const res = await axios.delete(`${API_URL}/jobs/${jobId}/cancel`);
    alert(res.data.message); fetchJobs();
  };

  const inviteFreelancer = async (freelancerId, jobObj) => {
    const res = await axios.post(`${API_URL}/users/${freelancerId}/invite`, {
      jobId: jobObj._id, jobTitle: jobObj.title, clientName: user.name, budget: jobObj.budget
    });
    alert(res.data.message);
  };

  const updateProfile = async (profileData) => {
    if (user.isGuest) { alert('Please Sign In first!'); forceLogoutNow(); return; }
    const res = await axios.put(`${API_URL}/users/${user._id}/profile`, profileData);
    setUser(prev => {
      const updatedUser = { ...res.data, role: prev.role };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });
    fetchTalent(); alert('Profile & Skills Updated!');
  };
  const submitProposal = async (e) => {
    e.preventDefault();
    if (user.isGuest) { alert('Please Sign In to submit a proposal!'); forceLogoutNow(); return; }
    if (selectedJob?.clientId?._id === user._id || selectedJob?.clientId === user._id) {
      alert('Aap apni hi post ki hui job par apply nahi kar sakte!');
      setSelectedJob(null);
      return;
    }
    try {
      await axios.post(`${API_URL}/jobs/${selectedJob._id}/apply`, {
        freelancerId: user._id, freelancerName: user.name, coverLetter: proposalText, bidAmount
      });
      setSelectedJob(null); setProposalText(''); setBidAmount('');
      fetchJobs(); alert('Proposal Submitted!');
    } catch (err) {
      alert(err.response?.data?.message || 'Proposal submit nahi ho saka');
    }
  };

  const hireFreelancer = async (jobId, freelancerId, agreedBudget) => {
    await axios.post(`${API_URL}/jobs/${jobId}/hire`, { freelancerId, agreedBudget });
    fetchJobs(); navigateTab('orders');
    alert(`Freelancer Hired at PKR ${agreedBudget}!`);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim() || !activeOrderJob) return;
    const textToSend = chatMessage;
    setChatMessage('');

    const now = new Date();
    const tempMsg = {
      senderId: user._id, senderName: user.name, senderRole: user.role, text: textToSend,
      status: 'sent', time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), createdAt: now.toISOString()
    };

    setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);
    setJobs(prev => prev.map(j => j._id === activeOrderJob._id ? { ...j, messages: [...(j.messages || []), tempMsg] } : j));

    await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
      senderId: user._id, senderName: user.name, senderRole: user.role, text: textToSend
    });
    fetchJobs();
  };

  const deliverWork = async (e, customJobId, fileName) => {
    e.preventDefault();
    const targetId = customJobId || activeOrderJob?._id;
    await axios.post(`${API_URL}/jobs/${targetId}/deliver`, { deliveryLink: deliveryUrl, fileName });
    setDeliveryUrl(''); fetchJobs(); alert('Work Delivered to Client!');
  };

  const sendSupportMessage = async (text) => {
    if (!text.trim() || user.isGuest) return;
    await axios.post(`${API_URL}/users/${user._id}/support`, { sender: user.name, text });
    refreshUserWallet();
  };

  const processDummyPayment = async (rating) => {
    const res = await axios.post(`${API_URL}/jobs/${paymentModalJob._id}/complete-and-pay`, { rating });
    alert(res.data.message);
    setPaymentModalJob(null); setActiveOrderJob(null);
    fetchJobs(); fetchTalent(); refreshUserWallet();
  };

  const handleWithdraw = async (amount, method) => {
    try {
      const res = await axios.post(`${API_URL}/users/${user._id}/withdraw`, { amount });
      alert(`${res.data.message} Sent to ${method}.`); refreshUserWallet();
    } catch (err) { alert(err.response?.data?.message || 'Withdrawal failed'); }
  };

  const deleteJobAdmin = async (id) => { await axios.delete(`${API_URL}/admin/jobs/${id}`); fetchAdminData(); };
  const toggleBanUser = async (id) => { await axios.put(`${API_URL}/admin/users/${id}/toggle-ban`); fetchAdminData(); };
  const deleteUserAdmin = async (id) => { await axios.delete(`${API_URL}/admin/users/${id}`); fetchAdminData(); };

  if (!user) return (
    <AuthScreen isLogin={isLogin} setIsLogin={setIsLogin} formData={formData} setFormData={setFormData}
      handleAuth={handleAuth} enterGuestMode={enterGuestMode} handleForgotPassword={handleForgotPassword} />
  );

  const myContracts = jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open');
  const threadsWithUnread = myContracts.filter(j => {
    if (activeTab === 'orders' && activeOrderJob?._id === j._id) return false;
    const incoming = (j.messages || []).filter(m => (m.senderId ? m.senderId !== user._id : m.senderName !== user.name)).length;
    const seen = seenMsgsByJob[j._id] || 0;
    return incoming > seen;
  }).length;

  const myClientOpenJobs = jobs.filter(j => j.clientId?._id === user._id && j.status === 'open');
  const totalClientProposals = myClientOpenJobs.reduce((sum, j) => sum + (j.proposals || []).length, 0);
  const unreadProposals = user.role === 'client' ? Math.max(0, totalClientProposals - seenPropCount) : 0;

  const totalInvites = (user.invitations || []).length;
  const unreadInvites = user.role === 'freelancer' ? Math.max(0, totalInvites - seenInviteCount) : 0;

  const markJobMsgsSeen = (jobId, count) => {
    setSeenMsgsByJob(prev => {
      const updated = { ...prev, [jobId]: count };
      localStorage.setItem('seenMsgsByJob', JSON.stringify(updated));
      return updated;
    });
    axios.put(`${API_URL}/jobs/${jobId}/messages/read`, { readerId: user._id, readerName: user.name }).catch(() => {});
  };

  const markProposalsSeen = () => {
    setSeenPropCount(totalClientProposals);
    localStorage.setItem('seenPropCount', String(totalClientProposals));
  };

  const markInvitesSeen = () => {
    setSeenInviteCount(totalInvites);
    localStorage.setItem('seenInviteCount', String(totalInvites));
  };
  const navItems = user.role === 'admin'
    ? [{ id: 'marketplace', label: 'Admin Dashboard', badge: 0 }]
    : [
        { id: 'marketplace', label: user.role === 'client' ? 'Client Hub' : 'Explore & Find Work', badge: user.role === 'client' ? unreadProposals : unreadInvites },
        { id: 'orders', label: 'Messages & Orders', badge: threadsWithUnread },
        { id: 'talent', label: user.role === 'client' ? 'Talent & Wallet' : 'My Profile & Wallet', badge: 0 }
      ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
      <div>
        <Navbar user={user} activeTab={activeTab} setActiveTab={navigateTab}
          switchRoleInstantly={switchRoleInstantly} logout={logout} navItems={navItems}
          onOpenProfile={() => setShowProfileModal(true)} />

        <main className="max-w-7xl mx-auto p-4 sm:p-6">
          {user.role === 'admin' && (
            <AdminDashboard adminData={adminData} deleteJobAdmin={deleteJobAdmin} toggleBanUser={toggleBanUser}
              deleteUserAdmin={deleteUserAdmin} changeAdminPassword={changeAdminPassword} />
          )}

          {user.role !== 'admin' && activeTab === 'orders' && (
            <OrderRoom user={user} jobs={jobs} activeOrderJob={activeOrderJob} setActiveOrderJob={setActiveOrderJob}
              chatMessage={chatMessage} setChatMessage={setChatMessage} sendMessage={sendMessage}
              deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl} deliverWork={deliverWork} setPaymentModalJob={setPaymentModalJob}
              seenMsgsByJob={seenMsgsByJob} onMarkJobMsgsSeen={markJobMsgsSeen} />
          )}

          {user.role !== 'admin' && activeTab === 'talent' && (
            <TalentHub talentList={talentList} user={user} handleWithdraw={handleWithdraw} updateProfile={updateProfile} />
          )}

          {user.role === 'client' && activeTab === 'marketplace' && (
            <Marketplace user={user} categories={CATEGORIES} newJob={newJob} setNewJob={setNewJob} createJob={createJob}
              handleAIHelper={handleAIHelper} aiLoading={aiLoading} jobs={jobs} talentList={talentList}
              inviteFreelancer={inviteFreelancer} hireFreelancer={hireFreelancer} cancelJobClient={cancelJobClient}
              setActiveOrderJob={setActiveOrderJob} setActiveTab={navigateTab} setPaymentModalJob={setPaymentModalJob}
              unreadProposalsCount={unreadProposals} onMarkProposalsSeen={markProposalsSeen} />
          )}

          {user.role === 'freelancer' && activeTab === 'marketplace' && (
            <FreelancerHub user={user} jobs={jobs} setSelectedJob={setSelectedJob} setActiveOrderJob={setActiveOrderJob}
              setActiveTab={navigateTab} deliverWork={deliverWork} deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl}
              sendSupportMessage={sendSupportMessage} unreadInvitesCount={unreadInvites} onMarkInvitesSeen={markInvitesSeen} />
          )}
        </main>
      </div>

      <Footer />

      {showProfileModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-3 border-b pb-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-xl">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{user.name}</h3>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-xl border">
                <p className="text-gray-400">Active Mode</p>
                <p className="font-black uppercase text-emerald-700 mt-0.5">{user.role}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border">
                <p className="text-gray-400">Wallet Balance</p>
                <p className="font-black text-slate-900 mt-0.5">PKR {user.walletBalance?.toLocaleString() || 0}</p>
              </div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border text-xs space-y-1">
              <p className="font-bold text-slate-800">{user.tagline || 'Verified Platform Member'}</p>
              <p className="text-gray-500">{user.bio || 'No bio added yet.'}</p>
              <div className="flex flex-wrap gap-1 pt-2">
                {(user.skills || []).map((s, i) => (
                  <span key={i} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">{s}</span>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setShowProfileModal(false); navigateTab('talent'); }}
                className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">
                Edit Profile & Skills
              </button>
              <button onClick={() => setShowProfileModal(false)}
                className="flex-1 bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Modals selectedJob={selectedJob} setSelectedJob={setSelectedJob} submitProposal={submitProposal}
        proposalText={proposalText} setProposalText={setProposalText} handleAIHelper={handleAIHelper}
        aiLoading={aiLoading} bidAmount={bidAmount} setBidAmount={setBidAmount}
        paymentModalJob={paymentModalJob} setPaymentModalJob={setPaymentModalJob} processDummyPayment={processDummyPayment} />
    </div>
  );
}







// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import AuthScreen from './components/AuthScreen';
// import AdminDashboard from './components/AdminDashboard';
// import OrderRoom from './components/OrderRoom';
// import Marketplace from './components/Marketplace';
// import FreelancerHub from './components/FreelancerHub';
// import TalentHub from './components/TalentHub';
// import Modals from './components/Modals';
// import { Navbar, Footer } from './components/NavbarAndFooter';

// const API_URL = 'https://rozgar-markaz-api.vercel.app/api';
// const CATEGORIES = [
//   'All', 'Dev & IT', 'AI & Automation', 'Design & Creative', 
//   'Marketing', 'Data & Analytics', 'Writing & Content'
// ];

// export default function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
//   const sessionActiveRef = useRef(Boolean(localStorage.getItem('user')));
//   const isPoppingHistoryRef = useRef(false);
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'freelancer' });
//   const [jobs, setJobs] = useState([]);
//   const [talentList, setTalentList] = useState([]);
//   const [adminData, setAdminData] = useState(null);
//   const [activeTab, setActiveTab] = useState('marketplace');
//   const [subView, setSubView] = useState('default');
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [newJob, setNewJob] = useState({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
//   const [aiLoading, setAiLoading] = useState(false);
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [proposalText, setProposalText] = useState('');
//   const [bidAmount, setBidAmount] = useState('');
//   const [activeOrderJob, setActiveOrderJob] = useState(null);
//   const [chatMessage, setChatMessage] = useState('');
//   const [deliveryUrl, setDeliveryUrl] = useState('');
//   const [paymentModalJob, setPaymentModalJob] = useState(null);

//   const [seenMsgsByJob, setSeenMsgsByJob] = useState(() => {
//     try { return JSON.parse(localStorage.getItem('seenMsgsByJob') || '{}'); } catch { return {}; }
//   });
//   const [seenPropCount, setSeenPropCount] = useState(() => Number(localStorage.getItem('seenPropCount') || 0));
//   const [seenInviteCount, setSeenInviteCount] = useState(() => Number(localStorage.getItem('seenInviteCount') || 0));

//   // Complete Browser Back Button History Management (Step-by-Step Back Navigation)
//   const pushAppHistory = (nextTab, nextSubView = 'default', nextOrderId = null) => {
//     if (isPoppingHistoryRef.current) {
//       isPoppingHistoryRef.current = false;
//       return;
//     }
//     window.history.pushState(
//       { rozgarApp: true, tab: nextTab, subView: nextSubView, orderId: nextOrderId },
//       ''
//     );
//   };

//   useEffect(() => {
//     if (!user) return;
//     window.history.replaceState({ rozgarApp: true, tab: 'marketplace', subView: 'default', orderId: null }, '');
//     window.history.pushState({ rozgarApp: true, tab: 'marketplace', subView: 'default', orderId: null }, '');

//     const handlePopState = (e) => {
//       if (showProfileModal || selectedJob || paymentModalJob) {
//         setShowProfileModal(false);
//         setSelectedJob(null);
//         setPaymentModalJob(null);
//         window.history.pushState({ rozgarApp: true, tab: activeTab, subView, orderId: activeOrderJob?._id || null }, '');
//         return;
//       }

//       if (e.state && e.state.rozgarApp) {
//         isPoppingHistoryRef.current = true;
//         setActiveTab(e.state.tab || 'marketplace');
//         setSubView(e.state.subView || 'default');
//         if (!e.state.orderId) {
//           setActiveOrderJob(null);
//         }
//         setTimeout(() => { isPoppingHistoryRef.current = false; }, 50);
//       } else {
//         setActiveTab('marketplace');
//         setSubView('default');
//         setActiveOrderJob(null);
//         window.history.pushState({ rozgarApp: true, tab: 'marketplace', subView: 'default', orderId: null }, '');
//       }
//     };

//     window.addEventListener('popstate', handlePopState);
//     return () => window.removeEventListener('popstate', handlePopState);
//   }, [Boolean(user), showProfileModal, selectedJob, paymentModalJob, activeTab, subView, activeOrderJob?._id]);

//   const navigateTab = (nextTab) => {
//     setActiveTab(nextTab);
//     setSubView('default');
//     if (nextTab !== 'orders') setActiveOrderJob(null);
//     pushAppHistory(nextTab, 'default', null);
//   };

//   const navigateSubView = (nextSub) => {
//     setSubView(nextSub);
//     pushAppHistory(activeTab, nextSub, activeOrderJob?._id || null);
//   };

//   const selectOrderWithHistory = (job) => {
//     setActiveOrderJob(job);
//     pushAppHistory('orders', 'default', job?._id || null);
//   };
//   useEffect(() => {
//     if (!user) return;
//     sessionActiveRef.current = true;
//     fetchJobs();
//     fetchTalent();
//     if (!user.isGuest) {
//       refreshUserWallet();
//       if (user.role === 'admin') fetchAdminData();
//     }

//     const liveSyncInterval = setInterval(() => {
//       if (!sessionActiveRef.current) return;
//       fetchJobs();
//       if (!user.isGuest) {
//         axios.put(`${API_URL}/jobs/messages/delivered`, { userId: user._id, userName: user.name }).catch(() => {});
//         refreshUserWallet();
//         if (user.role === 'admin') fetchAdminData();
//       }
//     }, 2500);

//     const talentInterval = setInterval(() => {
//       if (sessionActiveRef.current) fetchTalent();
//     }, 8000);

//     let heartbeatInterval;
//     const markOffline = () => {
//       if (user?._id && !user.isGuest) {
//         navigator.sendBeacon(`${API_URL}/users/${user._id}/offline`);
//       }
//     };

//     if (!user.isGuest && user._id) {
//       axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
//       heartbeatInterval = setInterval(() => {
//         if (sessionActiveRef.current) {
//           axios.post(`${API_URL}/users/${user._id}/heartbeat`).catch(() => {});
//         }
//       }, 10000);
//       window.addEventListener('beforeunload', markOffline);
//     }

//     return () => {
//       clearInterval(liveSyncInterval);
//       clearInterval(talentInterval);
//       if (heartbeatInterval) clearInterval(heartbeatInterval);
//       window.removeEventListener('beforeunload', markOffline);
//     };
//   }, [user?.role, user?._id, user?.isGuest]);

//   useEffect(() => {
//     if (activeTab === 'orders' && activeOrderJob?._id && user && !user.isGuest) {
//       const hasUnreadFromOther = (activeOrderJob.messages || []).some(m => {
//         const fromMe = m.senderId ? m.senderId === user._id : m.senderName === user.name;
//         return !fromMe && m.status !== 'read';
//       });
//       if (hasUnreadFromOther) {
//         axios.put(`${API_URL}/jobs/${activeOrderJob._id}/messages/read`, {
//           readerId: user._id,
//           readerName: user.name
//         }).catch(() => {});
//       }
//     }
//   }, [activeTab, activeOrderJob?._id, activeOrderJob?.messages?.length]);

//   const forceLogoutNow = () => {
//     sessionActiveRef.current = false;
//     const uid = user?._id;
//     const wasGuest = user?.isGuest;
//     localStorage.removeItem('user');
//     setFormData({ name: '', email: '', password: '', role: 'freelancer' });
//     setIsLogin(true);
//     setActiveTab('marketplace');
//     setSubView('default');
//     setActiveOrderJob(null);
//     setUser(null);
//     if (uid && !wasGuest) {
//       axios.post(`${API_URL}/users/${uid}/offline`).catch(() => {});
//     }
//   };

//   const refreshUserWallet = async () => {
//     if (!user?._id || user.isGuest || !sessionActiveRef.current) return;
//     try {
//       const res = await axios.get(`${API_URL}/users/${user._id}`);
//       if (res.data && res.data.isBanned) {
//         alert('Account suspended by Admin! Aap ka account ban kar diya gaya hai.');
//         forceLogoutNow();
//         return;
//       }
//       if (res.data && sessionActiveRef.current && localStorage.getItem('user')) {
//         setUser(prev => {
//           if (!prev) return null;
//           const updatedUser = { ...res.data, role: prev.role };
//           localStorage.setItem('user', JSON.stringify(updatedUser));
//           return updatedUser;
//         });
//       }
//     } catch (e) {}
//   };

//   const fetchJobs = async () => {
//     if (!sessionActiveRef.current) return;
//     try {
//       const res = await axios.get(`${API_URL}/jobs`);
//       if (!sessionActiveRef.current) return;
//       setJobs(res.data);
//       setActiveOrderJob(prev => {
//         if (!prev) return null;
//         return res.data.find(j => j._id === prev._id) || prev;
//       });
//     } catch (e) {}
//   };

//   const fetchTalent = async () => {
//     if (!sessionActiveRef.current) return;
//     try { const res = await axios.get(`${API_URL}/talent`); if (sessionActiveRef.current) setTalentList(res.data); } catch (e) {}
//   };

//   const fetchAdminData = async () => {
//     if (!sessionActiveRef.current) return;
//     try { const res = await axios.get(`${API_URL}/admin/dashboard`); if (sessionActiveRef.current) setAdminData(res.data); } catch (e) {}
//   };
//   const handleAuth = async (e) => {
//     e.preventDefault();
//     const cleanEmail = (formData.email || '').trim().toLowerCase();
//     const cleanName = (formData.name || '').trim() || cleanEmail.split('@')[0];

//     try {
//       if (isLogin) {
//         const res = await axios.post(`${API_URL}/login`, {
//           email: cleanEmail, password: formData.password, selectedRole: formData.role
//         });
//         sessionActiveRef.current = true;
//         localStorage.setItem('user', JSON.stringify(res.data.user));
//         setUser(res.data.user);
//       } else {
//         await axios.post(`${API_URL}/register`, {
//           name: cleanName, email: cleanEmail, password: formData.password, role: formData.role
//         });
//         const loginRes = await axios.post(`${API_URL}/login`, {
//           email: cleanEmail, password: formData.password, selectedRole: formData.role
//         });
//         sessionActiveRef.current = true;
//         localStorage.setItem('user', JSON.stringify(loginRes.data.user));
//         setUser(loginRes.data.user);
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || 'Authentication failed');
//     }
//   };

//   const enterGuestMode = () => {
//     sessionActiveRef.current = true;
//     setUser({ _id: 'guest', name: 'Guest Visitor', email: 'guest@rozgarmarkaz.com', role: 'freelancer', isGuest: true, walletBalance: 0 });
//   };

//   const handleForgotPassword = async (email, newPassword) => {
//     try {
//       const res = await axios.post(`${API_URL}/forgot-password`, { email, newPassword });
//       alert(res.data.message);
//     } catch (err) { alert(err.response?.data?.message || 'Failed to reset password'); }
//   };

//   const changeAdminPassword = async (oldPassword, newPassword) => {
//     try {
//       const res = await axios.post(`${API_URL}/admin/change-password`, { adminId: user._id, oldPassword, newPassword });
//       alert(res.data.message);
//     } catch (err) { alert(err.response?.data?.message || 'Password update failed'); }
//   };

//   const switchRoleInstantly = () => {
//     if (user.isGuest) { alert('Please Sign In first to switch roles!'); forceLogoutNow(); return; }
//     setUser(prev => {
//       const nextRole = prev.role === 'client' ? 'freelancer' : 'client';
//       const updated = { ...prev, role: nextRole };
//       localStorage.setItem('user', JSON.stringify(updated));
//       return updated;
//     });
//     navigateTab('marketplace');
//   };

//   const logout = () => {
//     if (!user?.isGuest) {
//       const confirmed = window.confirm('Kya aap waqai apna account logout karna chahte hain?');
//       if (!confirmed) return;
//     }
//     forceLogoutNow();
//   };

//   const handleAIHelper = async (type) => {
//     const title = type === 'job' ? newJob.title : selectedJob?.title;
//     const category = type === 'job' ? newJob.category : selectedJob?.category;
//     const budget = type === 'job' ? newJob.budget : selectedJob?.budget;
//     if (!title || !title.trim()) { alert('Pehle "Project Title" likhein!'); return; }
//     setAiLoading(true);
//     try {
//       const res = await axios.post(`${API_URL}/ai/generate`, { type, title, category, budget }, { timeout: 10000 });
//       const generatedText = res.data?.text || '';
//       if (type === 'job') setNewJob(prev => ({ ...prev, description: generatedText }));
//       else setProposalText(generatedText);
//     } catch (err) {
//       const fallbackText = type === 'job'
//         ? `We are seeking a skilled professional to complete "${title}" with high quality and clear communication. Please share your experience and timeline.`
//         : `Hello! I have carefully reviewed "${title}" and can deliver accurate, clean, and timely results tailored to your project requirements.`;
//       if (type === 'job') setNewJob(prev => ({ ...prev, description: fallbackText }));
//       else setProposalText(fallbackText);
//     } finally { setAiLoading(false); }
//   };

//   const createJob = async (e) => {
//     e.preventDefault();
//     if (user.isGuest) { alert('Please Sign In to post a job!'); forceLogoutNow(); return; }
//     await axios.post(`${API_URL}/jobs`, {
//       ...newJob,
//       budget: Number(newJob.budget),
//       deliveryDays: Number(newJob.deliveryDays) || 3,
//       clientId: user._id
//     });
//     setNewJob({ title: '', description: '', budget: '', category: 'Dev & IT', subCategory: 'Full Stack Developers', deliveryDays: 3 });
//     fetchJobs(); alert('Project Published!');
//   };

//   const cancelJobClient = async (jobId) => {
//     if (!window.confirm('Cancel and remove this job?')) return;
//     const res = await axios.delete(`${API_URL}/jobs/${jobId}/cancel`);
//     alert(res.data.message); fetchJobs();
//   };

//   const inviteFreelancer = async (freelancerId, jobObj) => {
//     const res = await axios.post(`${API_URL}/users/${freelancerId}/invite`, {
//       jobId: jobObj._id, jobTitle: jobObj.title, clientName: user.name, budget: jobObj.budget
//     });
//     alert(res.data.message);
//     fetchTalent();
//   };

//   const updateProfile = async (profileData) => {
//     if (user.isGuest) { alert('Please Sign In first!'); forceLogoutNow(); return; }
//     const res = await axios.put(`${API_URL}/users/${user._id}/profile`, profileData);
//     setUser(prev => {
//       const updatedUser = { ...res.data, role: prev.role };
//       localStorage.setItem('user', JSON.stringify(updatedUser));
//       return updatedUser;
//     });
//     fetchTalent(); alert('Profile & Skills Updated!');
//   };

//   const submitProposal = async (e) => {
//     e.preventDefault();
//     if (user.isGuest) { alert('Please Sign In to submit a proposal!'); forceLogoutNow(); return; }
//     if (selectedJob?.clientId?._id === user._id || selectedJob?.clientId === user._id) {
//       alert('Aap apni hi post ki hui job par apply nahi kar sakte!');
//       setSelectedJob(null);
//       return;
//     }
//     try {
//       await axios.post(`${API_URL}/jobs/${selectedJob._id}/apply`, {
//         freelancerId: user._id, freelancerName: user.name, coverLetter: proposalText, bidAmount
//       });
//       setSelectedJob(null); setProposalText(''); setBidAmount('');
//       fetchJobs(); alert('Proposal Submitted!');
//     } catch (err) {
//       alert(err.response?.data?.message || 'Proposal submit nahi ho saka');
//     }
//   };
//   const hireFreelancer = async (jobId, freelancerId, agreedBudget) => {
//     await axios.post(`${API_URL}/jobs/${jobId}/hire`, { freelancerId, agreedBudget });
//     fetchJobs(); navigateTab('orders');
//     alert(`Freelancer Hired at PKR ${agreedBudget}!`);
//   };

//   const sendMessage = async (e) => {
//     e.preventDefault();
//     if (!chatMessage.trim() || !activeOrderJob) return;
//     const textToSend = chatMessage;
//     setChatMessage('');

//     const now = new Date();
//     const tempMsg = {
//       senderId: user._id, senderName: user.name, senderRole: user.role, text: textToSend,
//       status: 'sent', time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), createdAt: now.toISOString()
//     };

//     setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);
//     setJobs(prev => prev.map(j => j._id === activeOrderJob._id ? { ...j, messages: [...(j.messages || []), tempMsg] } : j));

//     await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
//       senderId: user._id, senderName: user.name, senderRole: user.role, text: textToSend
//     });
//     fetchJobs();
//   };

//   const deliverWork = async (e, customJobId, fileName) => {
//     e.preventDefault();
//     const targetId = customJobId || activeOrderJob?._id;
//     await axios.post(`${API_URL}/jobs/${targetId}/deliver`, { deliveryLink: deliveryUrl, fileName });
//     setDeliveryUrl(''); fetchJobs(); alert('Work Delivered to Client!');
//   };

//   const sendSupportMessage = async (text) => {
//     if (!text.trim() || user.isGuest) return;
//     await axios.post(`${API_URL}/users/${user._id}/support`, { sender: user.name, text });
//     refreshUserWallet();
//   };

//   const processDummyPayment = async (rating) => {
//     const res = await axios.post(`${API_URL}/jobs/${paymentModalJob._id}/complete-and-pay`, { rating });
//     alert(res.data.message);
//     setPaymentModalJob(null); setActiveOrderJob(null);
//     fetchJobs(); fetchTalent(); refreshUserWallet();
//   };

//   const handleWithdraw = async (amount, method) => {
//     try {
//       const res = await axios.post(`${API_URL}/users/${user._id}/withdraw`, { amount });
//       alert(`${res.data.message} Sent to ${method}.`); refreshUserWallet();
//     } catch (err) { alert(err.response?.data?.message || 'Withdrawal failed'); }
//   };

//   const deleteJobAdmin = async (id) => { await axios.delete(`${API_URL}/admin/jobs/${id}`); fetchAdminData(); };
//   const toggleBanUser = async (id) => { await axios.put(`${API_URL}/admin/users/${id}/toggle-ban`); fetchAdminData(); };
//   const deleteUserAdmin = async (id) => { await axios.delete(`${API_URL}/admin/users/${id}`); fetchAdminData(); };

//   if (!user) return (
//     <AuthScreen isLogin={isLogin} setIsLogin={setIsLogin} formData={formData} setFormData={setFormData}
//       handleAuth={handleAuth} enterGuestMode={enterGuestMode} handleForgotPassword={handleForgotPassword} />
//   );

//   const myContracts = jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open');
//   const threadsWithUnread = myContracts.filter(j => {
//     if (activeTab === 'orders' && activeOrderJob?._id === j._id) return false;
//     const incoming = (j.messages || []).filter(m => (m.senderId ? m.senderId !== user._id : m.senderName !== user.name)).length;
//     const seen = seenMsgsByJob[j._id] || 0;
//     return incoming > seen;
//   }).length;

//   const myClientOpenJobs = jobs.filter(j => j.clientId?._id === user._id && j.status === 'open');
//   const totalClientProposals = myClientOpenJobs.reduce((sum, j) => sum + (j.proposals || []).length, 0);
//   const unreadProposals = user.role === 'client' ? Math.max(0, totalClientProposals - seenPropCount) : 0;

//   const totalInvites = (user.invitations || []).length;
//   const unreadInvites = user.role === 'freelancer' ? Math.max(0, totalInvites - seenInviteCount) : 0;

//   const markJobMsgsSeen = (jobId, count) => {
//     setSeenMsgsByJob(prev => {
//       const updated = { ...prev, [jobId]: count };
//       localStorage.setItem('seenMsgsByJob', JSON.stringify(updated));
//       return updated;
//     });
//     axios.put(`${API_URL}/jobs/${jobId}/messages/read`, { readerId: user._id, readerName: user.name }).catch(() => {});
//   };

//   const markProposalsSeen = () => {
//     setSeenPropCount(totalClientProposals);
//     localStorage.setItem('seenPropCount', String(totalClientProposals));
//   };

//   const markInvitesSeen = () => {
//     setSeenInviteCount(totalInvites);
//     localStorage.setItem('seenInviteCount', String(totalInvites));
//   };
//   const navItems = user.role === 'admin'
//     ? [{ id: 'marketplace', label: 'Admin Dashboard', badge: 0 }]
//     : [
//         { id: 'marketplace', label: user.role === 'client' ? 'Client Hub' : 'Explore & Find Work', badge: user.role === 'client' ? unreadProposals : unreadInvites },
//         { id: 'orders', label: 'Messages & Orders', badge: threadsWithUnread },
//         { id: 'talent', label: user.role === 'client' ? 'Talent & Wallet' : 'My Profile & Wallet', badge: 0 }
//       ];

//   return (
//     <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
//       <div>
//         <Navbar user={user} activeTab={activeTab} setActiveTab={navigateTab}
//           switchRoleInstantly={switchRoleInstantly} logout={logout} navItems={navItems}
//           onOpenProfile={() => setShowProfileModal(true)} />

//         <main className="max-w-7xl mx-auto p-4 sm:p-6">
//           {user.role === 'admin' && (
//             <AdminDashboard adminData={adminData} deleteJobAdmin={deleteJobAdmin} toggleBanUser={toggleBanUser}
//               deleteUserAdmin={deleteUserAdmin} changeAdminPassword={changeAdminPassword} />
//           )}

//           {user.role !== 'admin' && activeTab === 'orders' && (
//             <OrderRoom user={user} jobs={jobs} activeOrderJob={activeOrderJob} setActiveOrderJob={selectOrderWithHistory}
//               chatMessage={chatMessage} setChatMessage={setChatMessage} sendMessage={sendMessage}
//               deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl} deliverWork={deliverWork} setPaymentModalJob={setPaymentModalJob}
//               seenMsgsByJob={seenMsgsByJob} onMarkJobMsgsSeen={markJobMsgsSeen} />
//           )}

//           {user.role !== 'admin' && activeTab === 'talent' && (
//             <TalentHub talentList={talentList} user={user} handleWithdraw={handleWithdraw} updateProfile={updateProfile} />
//           )}

//           {user.role === 'client' && activeTab === 'marketplace' && (
//             <Marketplace user={user} categories={CATEGORIES} newJob={newJob} setNewJob={setNewJob} createJob={createJob}
//               handleAIHelper={handleAIHelper} aiLoading={aiLoading} jobs={jobs} talentList={talentList}
//               inviteFreelancer={inviteFreelancer} hireFreelancer={hireFreelancer} cancelJobClient={cancelJobClient}
//               setActiveOrderJob={selectOrderWithHistory} setActiveTab={navigateTab} setPaymentModalJob={setPaymentModalJob}
//               unreadProposalsCount={unreadProposals} onMarkProposalsSeen={markProposalsSeen}
//               externalView={subView} onNavigateSubView={navigateSubView} />
//           )}

//           {user.role === 'freelancer' && activeTab === 'marketplace' && (
//             <FreelancerHub user={user} jobs={jobs} setSelectedJob={setSelectedJob} setActiveOrderJob={selectOrderWithHistory}
//               setActiveTab={navigateTab} deliverWork={deliverWork} deliveryUrl={deliveryUrl} setDeliveryUrl={setDeliveryUrl}
//               sendSupportMessage={sendSupportMessage} unreadInvitesCount={unreadInvites} onMarkInvitesSeen={markInvitesSeen}
//               externalView={subView} onNavigateSubView={navigateSubView} />
//           )}
//         </main>
//       </div>

//       <Footer />

//       {showProfileModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
//             <div className="flex items-center gap-3 border-b pb-4">
//               <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-xl">
//                 {user.name?.charAt(0).toUpperCase()}
//               </div>
//               <div>
//                 <h3 className="text-lg font-black text-slate-900">{user.name}</h3>
//                 <p className="text-xs text-gray-500">{user.email}</p>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-3 text-xs">
//               <div className="bg-slate-50 p-3 rounded-xl border">
//                 <p className="text-gray-400">Active Mode</p>
//                 <p className="font-black uppercase text-emerald-700 mt-0.5">{user.role}</p>
//               </div>
//               <div className="bg-slate-50 p-3 rounded-xl border">
//                 <p className="text-gray-400">Wallet Balance</p>
//                 <p className="font-black text-slate-900 mt-0.5">PKR {user.walletBalance?.toLocaleString() || 0}</p>
//               </div>
//             </div>
//             <div className="bg-slate-50 p-3 rounded-xl border text-xs space-y-1">
//               <p className="font-bold text-slate-800">{user.tagline || 'Verified Platform Member'}</p>
//               <p className="text-gray-500">{user.bio || 'No bio added yet.'}</p>
//               <div className="flex flex-wrap gap-1 pt-2">
//                 {(user.skills || []).map((s, i) => (
//                   <span key={i} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">{s}</span>
//                 ))}
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <button onClick={() => { setShowProfileModal(false); navigateTab('talent'); }}
//                 className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">
//                 Edit Profile & Skills
//               </button>
//               <button onClick={() => setShowProfileModal(false)}
//                 className="flex-1 bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <Modals selectedJob={selectedJob} setSelectedJob={setSelectedJob} submitProposal={submitProposal}
//         proposalText={proposalText} setProposalText={setProposalText} handleAIHelper={handleAIHelper}
//         aiLoading={aiLoading} bidAmount={bidAmount} setBidAmount={setBidAmount}
//         paymentModalJob={paymentModalJob} setPaymentModalJob={setPaymentModalJob} processDummyPayment={processDummyPayment} />
//     </div>
//   );
// }
