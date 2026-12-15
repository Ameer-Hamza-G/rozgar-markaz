import React, { useState } from 'react';
import { Shield, Trash2, Users, Briefcase, DollarSign, Activity, TrendingUp, Lock, Eye, EyeOff, MessageSquare, Send } from 'lucide-react';

export default function AdminDashboard({ adminData, deleteJobAdmin, toggleBanUser, deleteUserAdmin, changeAdminPassword, sendSupportMessage }) {
  const [tab, setTab] = useState('analytics');
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [selectedSupportUserId, setSelectedSupportUserId] = useState('');
  const [adminReplyText, setAdminReplyText] = useState('');

  if (!adminData) return <div className="p-10 text-center font-bold text-slate-500 animate-pulse">Loading Admin Command Center...</div>;

  const twentyFiveSecsAgo = new Date(Date.now() - 25 * 1000);
  const totalRev = Number(adminData.totalRevenue) || 0;
  const totalUsers = Number(adminData.totalUsers) || 1;
  const totalJobs = Number(adminData.totalJobs) || 1;
  const completedOrders = (adminData.transactions || []).length;
  // const completedOrders = (adminData.transactions || []).length;


  const usersWithSupport = (adminData.users || []).filter(u => (u.supportMessages || []).length > 0);
  // const usersWithSupport = (adminData.users || []).filter(u => (u.supportMessages || []).length > 0);

  const activeSupportUser = usersWithSupport.find(u => u._id === selectedSupportUserId) || usersWithSupport[0];
  // const activeSupportUser = usersWithSupport.find(u => u._id === selectedSupportUserId) || usersWithSupport[0];


  const growthBars = [
    { label: 'Users', value: totalUsers, heightPx: Math.min(150, Math.max(36, totalUsers * 18)), color: 'from-blue-600 to-cyan-400' },
    { label: 'Total Jobs', value: totalJobs, heightPx: Math.min(150, Math.max(36, totalJobs * 22)), color: 'from-purple-600 to-indigo-400' },
    { label: 'Completed', value: completedOrders, heightPx: Math.min(150, Math.max(32, completedOrders * 28)), color: 'from-amber-500 to-yellow-400' },
    { label: 'Online Now', value: adminData.onlineUsersCount || 0, heightPx: Math.min(150, Math.max(32, (adminData.onlineUsersCount || 1) * 30)), color: 'from-green-600 to-emerald-400' },
    { label: 'Revenue (PKR)', value: totalRev.toLocaleString(), heightPx: totalRev > 0 ? Math.min(155, Math.max(55, Math.round(totalRev / 100))) : 40, color: 'from-emerald-600 to-teal-400' }
  ];

  const onPassSubmit = (e) => {
    e.preventDefault();
    changeAdminPassword(oldPass, newPass);
    setOldPass('');
    setNewPass('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black flex items-center gap-2"><Shield className="text-emerald-400" /> Admin Control Center</h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">Real-time user status, support inbox, security & 20% commission ledger.</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-2xl flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-sm font-black text-emerald-300">{adminData.onlineUsersCount || 0} Users Online Now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border shadow-sm flex items-center gap-3">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700"><DollarSign className="w-5 h-5" /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase">Admin Earnings (20%)</p><p className="text-xl font-black">PKR {adminData.totalRevenue.toLocaleString()}</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border shadow-sm flex items-center gap-3">
          <div className="bg-green-100 p-3 rounded-xl text-green-700"><Activity className="w-5 h-5" /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase">Live Online Users</p><p className="text-xl font-black text-green-600">{adminData.onlineUsersCount || 0} Online</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border shadow-sm flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-700"><Users className="w-5 h-5" /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase">Registered Accounts</p><p className="text-xl font-black">{adminData.totalUsers}</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border shadow-sm flex items-center gap-3">
          <div className="bg-purple-100 p-3 rounded-xl text-purple-700"><Briefcase className="w-5 h-5" /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase">Total Orders</p><p className="text-xl font-black">{adminData.totalJobs}</p></div>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setTab('analytics')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${tab === 'analytics' ? 'bg-slate-900 text-white' : 'bg-white text-gray-600'}`}>Live Sessions & Growth</button>
        <button onClick={() => setTab('support')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 ${tab === 'support' ? 'bg-blue-600 text-white' : 'bg-white text-blue-700'}`}>
          <MessageSquare className="w-3.5 h-3.5" /> Support Inbox ({usersWithSupport.length})
        </button>
        <button onClick={() => setTab('users')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${tab === 'users' ? 'bg-slate-900 text-white' : 'bg-white text-gray-600'}`}>Manage Users ({adminData.users?.length})</button>
        <button onClick={() => setTab('orders')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${tab === 'orders' ? 'bg-slate-900 text-white' : 'bg-white text-gray-600'}`}>Manage Orders ({adminData.jobs?.length})</button>
        <button onClick={() => setTab('ledger')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${tab === 'ledger' ? 'bg-slate-900 text-white' : 'bg-white text-gray-600'}`}>80/20 Ledger</button>
        <button onClick={() => setTab('security')} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1 ${tab === 'security' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700'}`}>
          <Lock className="w-3.5 h-3.5" /> Admin Password
        </button>
      </div>

      {tab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-base mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-600" /> Website Traffic & Revenue Growth</h3>
            <div className="h-56 flex items-end justify-around gap-3 pt-6 px-2 border-b bg-slate-50/70 rounded-xl pb-3">
              {growthBars.map((b, idx) => (
                <div key={idx} className="group flex flex-col items-center justify-end gap-1.5 flex-1 h-full">
                  <span className="text-[11px] font-black text-slate-800 group-hover:scale-110 transition">{b.value}</span>
                  <div className={`w-full max-w-[46px] bg-gradient-to-t ${b.color} rounded-t-xl shadow-sm group-hover:opacity-90 transition-all duration-500`}
                    style={{ height: `${b.heightPx}px` }}></div>
                  <span className="text-[11px] font-bold text-gray-600 text-center">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border shadow-sm overflow-x-auto">
            <h3 className="font-bold text-base mb-4">Instant User Online / Offline Status</h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b text-gray-400 uppercase">
                  <th className="py-2">User</th>
                  <th className="py-2">Live Status</th>
                  <th className="py-2">Last Active</th>
                  <th className="py-2">Time Stayed</th>
                </tr>
              </thead>
              <tbody>
                {adminData.users.map(u => {
                  const isOnline = u.lastActive && new Date(u.lastActive) > twentyFiveSecsAgo;
                  return (
                    <tr key={u._id} className="border-b">
                      <td className="py-2.5 font-bold">{u.name}</td>
                      <td className="py-2.5">{isOnline ? <span className="text-emerald-600 font-black">● Online</span> : <span className="text-gray-400 font-bold">○ Offline</span>}</td>
                      <td className="py-2.5 text-gray-500">{u.lastActive ? new Date(u.lastActive).toLocaleTimeString() : 'Just now'}</td>
                      <td className="py-2.5 font-bold text-slate-800">{Math.round(u.totalMinutesSpent || 1)} mins</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-2 h-fit">
            <h3 className="font-black text-sm mb-3">Users Needing Help ({usersWithSupport.length})</h3>
            {usersWithSupport.length === 0 && <p className="text-xs text-gray-400">Abhi kisi user ka support message nahi aaya.</p>}
            {usersWithSupport.map(u => (
              <div key={u._id} onClick={() => setSelectedSupportUserId(u._id)}
                className={`p-3 rounded-xl border cursor-pointer ${activeSupportUser?._id === u._id ? 'border-blue-600 bg-blue-50' : 'hover:bg-slate-50'}`}>
                <p className="font-bold text-sm">{u.name}</p>
                <p className="text-[11px] text-gray-500 truncate">{u.supportMessages[u.supportMessages.length - 1]?.text}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border shadow-sm space-y-4">
            {!activeSupportUser ? (
              <p className="text-center text-xs text-gray-400 py-16">Select a user from left to reply to their support ticket.</p>
            ) : (
              <>
                <div className="border-b pb-3">
                  <h3 className="font-black text-base">{activeSupportUser.name} ({activeSupportUser.email})</h3>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl h-64 overflow-y-auto space-y-2.5 border text-xs">
                  {(activeSupportUser.supportMessages || []).map((m, idx) => (
                    <div key={idx} className={`p-3 rounded-xl border max-w-md ${m.senderRole === 'admin' ? 'ml-auto bg-emerald-600 text-white' : 'bg-white'}`}>
                      <p className={`font-bold text-[10px] ${m.senderRole === 'admin' ? 'text-emerald-100' : 'text-emerald-700'}`}>{m.sender} • {m.time}</p>
                      <p className="mt-1">{m.text}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={(e) => { e.preventDefault(); sendSupportMessage(adminReplyText, activeSupportUser._id, 'Super Admin', 'admin'); setAdminReplyText(''); }}
                  className="flex gap-2">
                  <input type="text" required placeholder="Write official Admin reply..." value={adminReplyText}
                    onChange={e => setAdminReplyText(e.target.value)} className="flex-1 p-3 border rounded-xl text-xs" />
                  <button className="bg-emerald-600 text-white px-5 rounded-xl font-bold text-xs flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5" /> Reply
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}


      {tab === 'users' && (
        <div className="bg-white p-6 rounded-2xl border shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase text-gray-400">
                <th className="p-3">User</th>
                <th className="p-3">Wallet</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {adminData.users.filter(u => u.role !== 'admin').map(u => (
                <tr key={u._id} className="border-b">
                  <td className="p-3"><p className="font-bold">{u.name}</p><p className="text-xs text-gray-500">{u.email}</p></td>
                  <td className="p-3 font-bold">PKR {u.walletBalance?.toLocaleString()}</td>
                  <td className="p-3">{u.isBanned ? <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold">Banned</span> : <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-xs font-bold">Active</span>}</td>
                  <td className="p-3 flex justify-end gap-2">
                    <button onClick={() => toggleBanUser(u._id)} className="bg-amber-500 text-white px-3 py-1 rounded-lg text-xs font-bold">{u.isBanned ? 'Unban' : 'Ban'}</button>
                    <button onClick={() => deleteUserAdmin(u._id)} className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-bold">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
          {adminData.jobs.map(job => (
            <div key={job._id} className="flex justify-between items-center border p-4 rounded-xl">
              <div>
                <p className="font-bold text-sm">{job.title} <span className="text-xs bg-slate-100 px-2 py-0.5 rounded uppercase ml-2">{job.status}</span></p>
                <p className="text-xs text-gray-500">Client: {job.clientId?.name} • PKR {job.budget}</p>
              </div>
              <button onClick={() => deleteJobAdmin(job._id)} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'ledger' && (
        <div className="bg-white p-6 rounded-2xl border shadow-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase text-gray-400">
                <th className="p-3">Project</th>
                <th className="p-3">Total</th>
                <th className="p-3 text-emerald-600">Admin (20%)</th>
                <th className="p-3 text-blue-600">Freelancer (80%)</th>
              </tr>
            </thead>
            <tbody>
              {adminData.transactions.map(t => (
                <tr key={t._id} className="border-b">
                  <td className="p-3 font-bold">{t.jobId?.title || 'Project'}</td>
                  <td className="p-3">PKR {t.totalAmount}</td>
                  <td className="p-3 font-bold text-emerald-600">PKR {t.adminCommission}</td>
                  <td className="p-3 font-bold text-blue-600">PKR {t.freelancerEarning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'security' && (
        <div className="max-w-md bg-white p-6 sm:p-8 rounded-2xl border shadow-sm space-y-4">
          <h3 className="text-lg font-black flex items-center gap-2"><Lock className="w-5 h-5 text-emerald-600" /> Change Admin Password</h3>
          <form onSubmit={onPassSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-600">Purana Password</label>
              <div className="relative mt-1">
                <input type={showPass ? 'text' : 'password'} required value={oldPass} onChange={e => setOldPass(e.target.value)}
                  placeholder="Enter old password" className="w-full p-3 pr-10 border rounded-xl text-sm" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-3 text-gray-400">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600">Naya Password</label>
              <input type={showPass ? 'text' : 'password'} required minLength="6" value={newPass} onChange={e => setNewPass(e.target.value)}
                placeholder="Enter new password" className="w-full p-3 border rounded-xl text-sm mt-1" />
            </div>
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-sm">
              Verify & Update Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
}


