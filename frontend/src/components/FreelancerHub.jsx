// // import React, { useState } from 'react';
// // import { 
// //   Code2, Cpu, Palette, Megaphone, BarChart3, PenTool, 
// //   Search, ArrowRight, Clock, Briefcase, CheckCircle2, Send, ShieldAlert, Filter, Sparkles, Bell, Upload 
// // } from 'lucide-react';

// // const UPWORK_CATEGORIES = [
// //   {
// //     id: 'Dev & IT', label: 'Dev & IT', icon: Code2,
// //     subs: ['Full Stack Developers', 'WordPress Developers', 'Web & React Developers', 'Shopify & E-commerce', 'Mobile App Developers']
// //   },
// //   {
// //     id: 'AI & Automation', label: 'AI & Automation', icon: Cpu,
// //     subs: ['LLM & Chatbot Engineers', 'Python AI Automation', 'Computer Vision & ML', 'Prompt Engineering']
// //   },
// //   {
// //     id: 'Design & Creative', label: 'Design & Creative', icon: Palette,
// //     subs: ['UI/UX & Figma Designers', 'Logo & Brand Identity', 'Video Editors & Reels', '3D & Motion Graphics']
// //   },
// //   {
// //     id: 'Marketing', label: 'Marketing', icon: Megaphone,
// //     subs: ['SEO & Google Ranking', 'Meta & TikTok Ads', 'Social Media Managers']
// //   },
// //   {
// //     id: 'Data & Analytics', label: 'Data & Analytics', icon: BarChart3,
// //     subs: ['Data Scraping & Excel', 'PowerBI & Dashboards']
// //   },
// //   {
// //     id: 'Writing & Content', label: 'Writing & Content', icon: PenTool,
// //     subs: ['Technical & Blog Writers', 'Copywriting & Scripts']
// //   }
// // ];

// // export default function FreelancerHub({
// //   user, jobs, setSelectedJob, setActiveOrderJob, setActiveTab, deliverWork, deliveryUrl, setDeliveryUrl,
// //   sendSupportMessage, unreadInvitesCount = 0, onMarkInvitesSeen
// // }) {
// //   const [view, setView] = useState('explore');
// //   const [activeCat, setActiveCat] = useState('Dev & IT');
// //   const [selectedProgram, setSelectedProgram] = useState('');
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [maxDaysFilter, setMaxDaysFilter] = useState('all');
// //   const [minBudgetFilter, setMinBudgetFilter] = useState('');
// //   const [supportText, setSupportText] = useState('');
// //   const [pickedFile, setPickedFile] = useState(null);

// //   const openJobs = jobs.filter(j => j.status === 'open');
// //   const myInvites = user.invitations || [];

// //   const getRealJobCount = (subName) => {
// //     return openJobs.filter(j => 
// //       j.subCategory === subName || 
// //       j.title.toLowerCase().includes(subName.split(' ')[0].toLowerCase())
// //     ).length;
// //   };

// //   const filteredOpenJobs = openJobs.filter(job => {
// //     const matchProgram = !selectedProgram || job.subCategory === selectedProgram || job.title.toLowerCase().includes(selectedProgram.split(' ')[0].toLowerCase());
// //     const matchText = !searchQuery || 
// //       job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       (job.category || '').toLowerCase().includes(searchQuery.toLowerCase());
// //     const matchBudget = !minBudgetFilter || job.budget >= Number(minBudgetFilter);
// //     const matchDays = maxDaysFilter === 'all' || job.deliveryDays <= Number(maxDaysFilter);
// //     return matchProgram && matchText && matchBudget && matchDays;
// //   });

// //   const handleFileSelect = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     if (file.size > 10 * 1024 * 1024) { alert('File size 10MB se kam rakhein!'); return; }
// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setPickedFile({ name: file.name, data: reader.result });
// //       setDeliveryUrl(reader.result);
// //     };
// //     reader.readAsDataURL(file);
// //   };

// //   const myActiveJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && (j.status === 'in-progress' || j.status === 'delivered'));
// //   const myCompletedJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && j.status === 'completed');
// //   const currentCatObj = UPWORK_CATEGORIES.find(c => c.id === activeCat) || UPWORK_CATEGORIES[0];
// //   return (
// //     <div className="space-y-6">
// //       <div className="bg-white p-3.5 rounded-2xl border shadow-sm flex flex-wrap justify-between items-center gap-3">
// //         <div className="flex gap-2 flex-wrap">
// //           <button onClick={() => { setSelectedProgram(''); setView('explore'); }}
// //             className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'explore' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
// //             Explore Categories
// //           </button>
// //           <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); setView('browse'); }}
// //             className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'browse' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
// //             All Open Jobs ({openJobs.length})
// //           </button>
// //           <button onClick={() => { setView('mywork'); if (onMarkInvitesSeen) onMarkInvitesSeen(); }}
// //             className={`relative px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${view === 'mywork' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'}`}>
// //             My Projects & Invites ({myActiveJobs.length + myInvites.length})
// //             {unreadInvitesCount > 0 && (
// //               <span className="bg-red-600 text-white text-[10px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
// //                 {unreadInvitesCount}
// //               </span>
// //             )}
// //           </button>
// //         </div>

// //         <div className="relative w-full sm:w-72">
// //           <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
// //           <input type="text" placeholder="Search skills or keywords..." value={searchQuery}
// //             onChange={e => { setSearchQuery(e.target.value); setSelectedProgram(''); if (view === 'explore') setView('browse'); }}
// //             className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs bg-slate-50" />
// //         </div>
// //       </div>

// //       {view === 'explore' && (
// //         <div className="bg-white rounded-3xl border shadow-sm p-5 sm:p-10 space-y-8">
// //           <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// //             <div>
// //               <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
// //                 <Sparkles className="w-3.5 h-3.5" /> Real-Time Marketplace Engine
// //               </span>
// //               <h1 className="text-2xl sm:text-3xl font-black mt-1">Find work for every type of skill</h1>
// //               <p className="text-xs sm:text-sm text-slate-400 mt-1">Select a specialized program below to view matching open projects.</p>
// //             </div>
// //             <div className="flex gap-4 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl text-center">
// //               <div>
// //                 <p className="text-xl font-black text-emerald-400">{openJobs.length}</p>
// //                 <p className="text-[10px] text-slate-400 uppercase font-bold">Live Open Jobs</p>
// //               </div>
// //               <div className="border-l border-white/10 pl-4">
// //                 <p className="text-xl font-black text-amber-400">{myInvites.length}</p>
// //                 <p className="text-[10px] text-slate-400 uppercase font-bold">Job Invites</p>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="flex flex-nowrap overflow-x-auto gap-3 sm:gap-5 border-b pb-5 pt-2 justify-start lg:justify-center">
// //             {UPWORK_CATEGORIES.map(cat => {
// //               const Icon = cat.icon;
// //               const isSelected = activeCat === cat.id;
// //               const catCount = openJobs.filter(j => j.category === cat.id).length;
// //               return (
// //                 <button key={cat.id} onClick={() => setActiveCat(cat.id)}
// //                   className={`shrink-0 flex flex-col items-center gap-2 min-w-[110px] px-3.5 py-3 rounded-2xl border transition ${isSelected ? 'border-emerald-600 bg-emerald-50/70 text-emerald-800 shadow-sm' : 'border-slate-100 text-gray-500 hover:bg-slate-50'}`}>
// //                   <div className={`p-3 rounded-xl ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
// //                     <Icon className="w-5 h-5" />
// //                   </div>
// //                   <span className="text-xs font-bold whitespace-nowrap">{cat.label}</span>
// //                   <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border text-slate-600">
// //                     {catCount} {catCount === 1 ? 'job' : 'jobs'}
// //                   </span>
// //                 </button>
// //               );
// //             })}
// //           </div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// //             {currentCatObj.subs.map((subName, i) => {
// //               const realCount = getRealJobCount(subName);
// //               return (
// //                 <div key={i} onClick={() => { setSelectedProgram(subName); setView('browse'); }}
// //                   className="p-5 rounded-2xl border-2 border-slate-100 hover:border-emerald-600 cursor-pointer transition group bg-white shadow-sm flex flex-col justify-between">
// //                   <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 flex justify-between items-center">
// //                     {subName} <ArrowRight className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition" />
// //                   </h3>
// //                   <div className="mt-3">
// //                     <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${realCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-gray-500'}`}>
// //                       {realCount} {realCount === 1 ? 'open job available' : 'open jobs available'}
// //                     </span>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>

// //           <div className="text-center pt-2">
// //             <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); setView('browse'); }}
// //               className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-bold text-sm">
// //               Browse All Open Jobs ({openJobs.length})
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //       {view === 'browse' && (
// //         <div className="space-y-6">
// //           <div className="bg-white p-4 rounded-2xl border shadow-sm flex flex-wrap gap-3 items-center justify-between">
// //             <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
// //               <Filter className="w-4 h-4 text-emerald-600" />
// //               {selectedProgram ? <span>Program: <b className="text-emerald-700">{selectedProgram}</b></span> : 'All Open Jobs'}
// //             </div>
// //             <div className="flex flex-wrap gap-3 items-center">
// //               <input type="number" placeholder="Min Budget (PKR)" value={minBudgetFilter}
// //                 onChange={e => setMinBudgetFilter(e.target.value)} className="p-2 border rounded-xl text-xs w-36" />
// //               <select value={maxDaysFilter} onChange={e => setMaxDaysFilter(e.target.value)} className="p-2 border rounded-xl text-xs bg-slate-50">
// //                 <option value="all">Any Delivery Time</option>
// //                 <option value="3">Up to 3 Days</option>
// //                 <option value="7">Up to 7 Days</option>
// //                 <option value="15">Up to 15 Days</option>
// //               </select>
// //               {(searchQuery || selectedProgram) && (
// //                 <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); }} className="text-xs text-red-600 font-bold underline">
// //                   Show All ({openJobs.length})
// //                 </button>
// //               )}
// //             </div>
// //           </div>

// //           {filteredOpenJobs.length === 0 ? (
// //             <div className="bg-white p-12 rounded-2xl border text-center space-y-3">
// //               <p className="text-gray-500 font-bold text-sm">Abhi is program mein koi open job maujood nahi hai (0 jobs).</p>
// //               <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); }}
// //                 className="bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold">
// //                 View All Open Jobs ({openJobs.length})
// //               </button>
// //             </div>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //               {filteredOpenJobs.map(job => (
// //                 <div key={job._id} className="bg-white rounded-2xl border shadow-sm p-6 flex flex-col justify-between hover:border-emerald-500 transition">
// //                   <div>
// //                     <div className="flex justify-between items-center mb-2 gap-2 flex-wrap">
// //                       <div className="flex gap-1.5 flex-wrap">
// //                         <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{job.category}</span>
// //                         {job.subCategory && <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">{job.subCategory}</span>}
// //                       </div>
// //                       <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {job.deliveryDays} Days</span>
// //                     </div>
// //                     <h3 className="text-lg font-bold text-slate-900 mt-1">{job.title}</h3>
// //                     <p className="text-sm text-gray-600 mt-2">{job.description}</p>

// //                     <div className="mt-4 bg-slate-50 p-3 rounded-xl border text-[11px] grid grid-cols-3 gap-2 text-center">
// //                       <div><p className="text-gray-400">Client</p><p className="font-bold text-slate-800 truncate">{job.clientId?.name}</p></div>
// //                       <div><p className="text-gray-400">History</p><p className="font-bold text-emerald-700">{job.clientStats?.completed || 0} Done • {job.clientStats?.open || 1} Open</p></div>
// //                       <div><p className="text-gray-400">Total Spent</p><p className="font-bold text-slate-900">PKR {(job.clientStats?.spent || 0).toLocaleString()}</p></div>
// //                     </div>
// //                   </div>

// //                   <div className="mt-5 pt-4 border-t flex justify-between items-center">
// //                     <div>
// //                       <p className="text-[10px] uppercase font-bold text-gray-400">Client Budget</p>
// //                       <p className="text-lg font-black text-slate-900">PKR {job.budget.toLocaleString()}</p>
// //                     </div>
// //                     <button onClick={() => setSelectedJob(job)}
// //                       className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold">
// //                       Apply & Bid
// //                     </button>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       {view === 'mywork' && (
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //           <div className="lg:col-span-2 space-y-6">
// //             {myInvites.length > 0 && (
// //               <div className="bg-purple-50 border border-purple-200 p-6 rounded-2xl space-y-3">
// //                 <h2 className="text-base font-black text-purple-900 flex items-center gap-2"><Bell className="w-5 h-5 text-purple-600" /> Direct Client Job Invitations ({myInvites.length})</h2>
// //                 {myInvites.map((inv, idx) => {
// //                   const targetJob = openJobs.find(j => j._id === inv.jobId);
// //                   return (
// //                     <div key={idx} className="bg-white p-4 rounded-xl border flex flex-wrap justify-between items-center gap-3">
// //                       <div>
// //                         <p className="font-bold text-sm text-slate-900">{inv.jobTitle}</p>
// //                         <p className="text-xs text-gray-500">Invited by: <b>{inv.clientName}</b> • Budget: <b>PKR {inv.budget}</b></p>
// //                       </div>
// //                       {targetJob ? (
// //                         <button onClick={() => setSelectedJob(targetJob)} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
// //                           Accept & Send Proposal
// //                         </button>
// //                       ) : (
// //                         <span className="text-xs text-gray-400 font-bold">Job Closed</span>
// //                       )}
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             )}

// //             <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
// //               <h2 className="text-lg font-black flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-600" /> Active Hired Projects ({myActiveJobs.length})</h2>
// //               {myActiveJobs.length === 0 && <p className="text-xs text-gray-400">You have no active hired contracts yet.</p>}
// //               {myActiveJobs.map(job => (
// //                 <div key={job._id} className="border p-4 rounded-xl space-y-3 bg-slate-50">
// //                   <div className="flex justify-between items-start">
// //                     <div>
// //                       <h3 className="font-bold text-slate-900">{job.title}</h3>
// //                       <p className="text-xs text-gray-500">Client: {job.clientId?.name} • Agreed Pay: <b>PKR {job.budget}</b></p>
// //                     </div>
// //                     <button onClick={() => { setActiveOrderJob(job); setActiveTab('orders'); }}
// //                       className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
// //                       Open Client Chat
// //                     </button>
// //                   </div>
// //                   {job.status === 'in-progress' && (
// //                     <form onSubmit={(e) => { e.preventDefault(); deliverWork(e, job._id, pickedFile?.name); setPickedFile(null); }} className="space-y-2">
// //                       <div className="flex flex-col sm:flex-row gap-2">
// //                         <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white p-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700">
// //                           <Upload className="w-4 h-4" />
// //                           {pickedFile ? pickedFile.name : 'Upload Project File (ZIP/PDF/Code)'}
// //                           <input type="file" className="hidden" onChange={handleFileSelect} />
// //                         </label>
// //                         <input type="text" placeholder="Or paste GitHub/Drive Link..."
// //                           value={pickedFile ? '' : deliveryUrl} onChange={e => { setPickedFile(null); setDeliveryUrl(e.target.value); }}
// //                           className="flex-1 p-2.5 border rounded-xl text-xs bg-white" />
// //                       </div>
// //                       <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2 rounded-xl text-xs font-bold">
// //                         Deliver Completed Work
// //                       </button>
// //                     </form>
// //                   )}
// //                   {job.status === 'delivered' && (
// //                     <p className="text-xs text-emerald-700 font-bold">Work Submitted! Waiting for Client approval & payment.</p>
// //                   )}
// //                 </div>
// //               ))}
// //             </div>

// //             <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
// //               <h2 className="text-lg font-black flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Completed Projects ({myCompletedJobs.length})</h2>
// //               {myCompletedJobs.map(job => (
// //                 <div key={job._id} className="border p-4 rounded-xl flex justify-between items-center">
// //                   <div>
// //                     <p className="font-bold text-sm">{job.title}</p>
// //                     <p className="text-xs text-gray-500">Client: {job.clientId?.name}</p>
// //                   </div>
// //                   <span className="text-xs font-black text-emerald-600">+ PKR {(job.budget * 0.80).toLocaleString()} (Net 80%)</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           <div className="bg-white p-6 rounded-2xl border shadow-sm h-fit space-y-4">
// //             <h3 className="font-black text-base flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-emerald-600" /> Contact Platform Admin</h3>
// //             <div className="bg-slate-50 p-3 rounded-xl h-48 overflow-y-auto space-y-2 border text-xs">
// //               {(user.supportMessages || []).length === 0 && <p className="text-gray-400 text-center mt-16">Need help with an order? Message Admin directly.</p>}
// //               {(user.supportMessages || []).map((m, i) => (
// //                 <div key={i} className="bg-white p-2.5 rounded-lg border">
// //                   <p className="font-bold text-[10px] text-emerald-700">{m.sender} • {m.time}</p>
// //                   <p className="text-slate-800 mt-0.5">{m.text}</p>
// //                 </div>
// //               ))}
// //             </div>
// //             <form onSubmit={(e) => { e.preventDefault(); sendSupportMessage(supportText); setSupportText(''); }} className="flex gap-2">
// //               <input type="text" placeholder="Message Admin..." required value={supportText} onChange={e => setSupportText(e.target.value)}
// //                 className="flex-1 p-2.5 border rounded-xl text-xs" />
// //               <button className="bg-slate-900 text-white px-3.5 rounded-xl"><Send className="w-4 h-4" /></button>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }





import React, { useState } from 'react';
import { 
  Code2, Cpu, Palette, Megaphone, BarChart3, PenTool, 
  Search, ArrowRight, Clock, Briefcase, CheckCircle2, Send, ShieldAlert, Filter, Sparkles, Bell, Upload 
} from 'lucide-react';

const UPWORK_CATEGORIES = [
  {
    id: 'Dev & IT', label: 'Dev & IT', icon: Code2,
    subs: ['Full Stack Developers', 'WordPress Developers', 'Web & React Developers', 'Shopify & E-commerce', 'Mobile App Developers']
  },
  {
    id: 'AI & Automation', label: 'AI & Automation', icon: Cpu,
    subs: ['LLM & Chatbot Engineers', 'Python AI Automation', 'Computer Vision & ML', 'Prompt Engineering']
  },
  {
    id: 'Design & Creative', label: 'Design & Creative', icon: Palette,
    subs: ['UI/UX & Figma Designers', 'Logo & Brand Identity', 'Video Editors & Reels', '3D & Motion Graphics']
  },
  {
    id: 'Marketing', label: 'Marketing', icon: Megaphone,
    subs: ['SEO & Google Ranking', 'Meta & TikTok Ads', 'Social Media Managers']
  },
  {
    id: 'Data & Analytics', label: 'Data & Analytics', icon: BarChart3,
    subs: ['Data Scraping & Excel', 'PowerBI & Dashboards']
  },
  {
    id: 'Writing & Content', label: 'Writing & Content', icon: PenTool,
    subs: ['Technical & Blog Writers', 'Copywriting & Scripts']
  }
];

export default function FreelancerHub({
  user, jobs, setSelectedJob, setActiveOrderJob, setActiveTab, deliverWork, deliveryUrl, setDeliveryUrl,
  sendSupportMessage, unreadInvitesCount = 0, onMarkInvitesSeen
}) {
  const [view, setView] = useState('explore');
  const [activeCat, setActiveCat] = useState('Dev & IT');
  const [selectedProgram, setSelectedProgram] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxDaysFilter, setMaxDaysFilter] = useState('all');
  const [minBudgetFilter, setMinBudgetFilter] = useState('');
  const [supportText, setSupportText] = useState('');
  const [pickedFile, setPickedFile] = useState(null);

  const openJobs = jobs.filter(j => j.status === 'open');
  const myInvites = user.invitations || [];

  const getRealJobCount = (subName) => {
    return openJobs.filter(j => 
      j.subCategory === subName || 
      j.title.toLowerCase().includes(subName.split(' ')[0].toLowerCase())
    ).length;
  };

  const filteredOpenJobs = openJobs.filter(job => {
    const matchProgram = !selectedProgram || job.subCategory === selectedProgram || job.title.toLowerCase().includes(selectedProgram.split(' ')[0].toLowerCase());
    const matchText = !searchQuery || 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.category || '').toLowerCase().includes(searchQuery.toLowerCase());
    const jobBudgetNum = Number(job.budget) || 0;
    const jobDaysNum = Number(job.deliveryDays) || 3;
    const matchBudget = !minBudgetFilter || jobBudgetNum >= Number(minBudgetFilter);
    const matchDays = maxDaysFilter === 'all' || jobDaysNum <= Number(maxDaysFilter);
    return matchProgram && matchText && matchBudget && matchDays;
  });

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 150 * 1024 * 1024) { alert('File size 150MB se kam rakhein!'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      setPickedFile({ name: file.name, data: reader.result });
      setDeliveryUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const myActiveJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && (j.status === 'in-progress' || j.status === 'delivered'));
  const myCompletedJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && j.status === 'completed');
  const currentCatObj = UPWORK_CATEGORIES.find(c => c.id === activeCat) || UPWORK_CATEGORIES[0];
  return (
    <div className="space-y-6">
      <div className="bg-white p-3.5 rounded-2xl border shadow-sm flex flex-wrap justify-between items-center gap-3">
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => { setSelectedProgram(''); setView('explore'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'explore' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
            Explore Categories
          </button>
          <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); setView('browse'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'browse' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
            All Open Jobs ({openJobs.length})
          </button>
          <button onClick={() => { setView('mywork'); if (onMarkInvitesSeen) onMarkInvitesSeen(); }}
            className={`relative px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${view === 'mywork' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'}`}>
            My Projects & Invites ({myActiveJobs.length + myInvites.length})
            {unreadInvitesCount > 0 && (
              <span className="bg-red-600 text-white text-[10px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                {unreadInvitesCount}
              </span>
            )}
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          <input type="text" placeholder="Search skills or keywords..." value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setSelectedProgram(''); if (view === 'explore') setView('browse'); }}
            className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs bg-slate-50" />
        </div>
      </div>

      {view === 'explore' && (
        <div className="bg-white rounded-3xl border shadow-sm p-5 sm:p-10 space-y-8">
          <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Real-Time Marketplace Engine
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">Find work for every type of skill</h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Select a specialized program below to view matching open projects.</p>
            </div>
            <div className="flex gap-4 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl text-center">
              <div>
                <p className="text-xl font-black text-emerald-400">{openJobs.length}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Live Open Jobs</p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="text-xl font-black text-amber-400">{myInvites.length}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Job Invites</p>
              </div>
            </div>
          </div>

          <div className="flex flex-nowrap overflow-x-auto gap-3 sm:gap-5 border-b pb-5 pt-2 justify-start lg:justify-center">
            {UPWORK_CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const isSelected = activeCat === cat.id;
              const catCount = openJobs.filter(j => j.category === cat.id).length;
              return (
                <button key={cat.id} onClick={() => setActiveCat(cat.id)}
                  className={`shrink-0 flex flex-col items-center gap-2 min-w-[110px] px-3.5 py-3 rounded-2xl border transition ${isSelected ? 'border-emerald-600 bg-emerald-50/70 text-emerald-800 shadow-sm' : 'border-slate-100 text-gray-500 hover:bg-slate-50'}`}>
                  <div className={`p-3 rounded-xl ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold whitespace-nowrap">{cat.label}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border text-slate-600">
                    {catCount} {catCount === 1 ? 'job' : 'jobs'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentCatObj.subs.map((subName, i) => {
              const realCount = getRealJobCount(subName);
              return (
                <div key={i} onClick={() => { setSelectedProgram(subName); setView('browse'); }}
                  className="p-5 rounded-2xl border-2 border-slate-100 hover:border-emerald-600 cursor-pointer transition group bg-white shadow-sm flex flex-col justify-between">
                  <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 flex justify-between items-center">
                    {subName} <ArrowRight className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition" />
                  </h3>
                  <div className="mt-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${realCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-gray-500'}`}>
                      {realCount} {realCount === 1 ? 'open job available' : 'open jobs available'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); setView('browse'); }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-bold text-sm">
              Browse All Open Jobs ({openJobs.length})
            </button>
          </div>
        </div>
      )}
      {view === 'browse' && (
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-2xl border shadow-sm flex flex-wrap gap-3 items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Filter className="w-4 h-4 text-emerald-600" />
              {selectedProgram ? <span>Program: <b className="text-emerald-700">{selectedProgram}</b></span> : 'All Open Jobs'}
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <input type="number" placeholder="Min Budget (PKR)" value={minBudgetFilter}
                onChange={e => setMinBudgetFilter(e.target.value)} className="p-2 border rounded-xl text-xs w-36" />
              <select value={maxDaysFilter} onChange={e => setMaxDaysFilter(e.target.value)} className="p-2 border rounded-xl text-xs bg-slate-50">
                <option value="all">Any Delivery Time</option>
                <option value="3">Up to 3 Days</option>
                <option value="7">Up to 7 Days</option>
                <option value="15">Up to 15 Days</option>
              </select>
              {(searchQuery || selectedProgram || minBudgetFilter || maxDaysFilter !== 'all') && (
                <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); setMinBudgetFilter(''); setMaxDaysFilter('all'); }}
                  className="text-xs text-red-600 font-bold underline">
                  Reset Filters ({openJobs.length})
                </button>
              )}
            </div>
          </div>

          {filteredOpenJobs.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border text-center space-y-3">
              <p className="text-gray-500 font-bold text-sm">Is filter ke mutabiq abhi koi open job maujood nahi hai.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); setMinBudgetFilter(''); setMaxDaysFilter('all'); }}
                className="bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold">
                View All Open Jobs ({openJobs.length})
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredOpenJobs.map(job => {
                const isOwnJob = job.clientId?._id === user._id || job.clientId === user._id;
                return (
                  <div key={job._id} className="bg-white rounded-2xl border shadow-sm p-6 flex flex-col justify-between hover:border-emerald-500 transition">
                    <div>
                      <div className="flex justify-between items-center mb-2 gap-2 flex-wrap">
                        <div className="flex gap-1.5 flex-wrap">
                          <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{job.category}</span>
                          {job.subCategory && <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">{job.subCategory}</span>}
                          {isOwnJob && <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">Your Own Post</span>}
                        </div>
                        <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {job.deliveryDays || 3} Days</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-1">{job.title}</h3>
                      <p className="text-sm text-gray-600 mt-2">{job.description}</p>

                      <div className="mt-4 bg-slate-50 p-3 rounded-xl border text-[11px] grid grid-cols-3 gap-2 text-center">
                        <div><p className="text-gray-400">Client</p><p className="font-bold text-slate-800 truncate">{job.clientId?.name}</p></div>
                        <div><p className="text-gray-400">History</p><p className="font-bold text-emerald-700">{job.clientStats?.completed || 0} Done • {job.clientStats?.open || 1} Open</p></div>
                        <div><p className="text-gray-400">Total Spent</p><p className="font-bold text-slate-900">PKR {(job.clientStats?.spent || 0).toLocaleString()}</p></div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t flex justify-between items-center">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400">Client Budget</p>
                        <p className="text-lg font-black text-slate-900">PKR {Number(job.budget).toLocaleString()}</p>
                      </div>
                      {isOwnJob ? (
                        <span className="bg-slate-100 text-slate-500 px-4 py-2.5 rounded-xl text-xs font-bold cursor-not-allowed">
                          Cannot Apply (Own Job)
                        </span>
                      ) : (
                        <button onClick={() => setSelectedJob(job)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold">
                          Apply & Bid
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      {view === 'mywork' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {myInvites.length > 0 && (
              <div className="bg-purple-50 border border-purple-200 p-6 rounded-2xl space-y-3">
                <h2 className="text-base font-black text-purple-900 flex items-center gap-2"><Bell className="w-5 h-5 text-purple-600" /> Direct Client Job Invitations ({myInvites.length})</h2>
                {myInvites.map((inv, idx) => {
                  const targetJob = openJobs.find(j => j._id === inv.jobId);
                  return (
                    <div key={idx} className="bg-white p-4 rounded-xl border flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <p className="font-bold text-sm text-slate-900">{inv.jobTitle}</p>
                        <p className="text-xs text-gray-500">Invited by: <b>{inv.clientName}</b> • Budget: <b>PKR {inv.budget}</b></p>
                      </div>
                      {targetJob ? (
                        <button onClick={() => setSelectedJob(targetJob)} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
                          Accept & Send Proposal
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 font-bold">Job Closed</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
              <h2 className="text-lg font-black flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-600" /> Active Hired Projects ({myActiveJobs.length})</h2>
              {myActiveJobs.length === 0 && <p className="text-xs text-gray-400">You have no active hired contracts yet.</p>}
              {myActiveJobs.map(job => (
                <div key={job._id} className="border p-4 rounded-xl space-y-3 bg-slate-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-900">{job.title}</h3>
                      <p className="text-xs text-gray-500">Client: {job.clientId?.name} • Agreed Pay: <b>PKR {job.budget}</b></p>
                    </div>
                    <button onClick={() => { setActiveOrderJob(job); setActiveTab('orders'); }}
                      className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                      Open Client Chat
                    </button>
                  </div>
                  {job.status === 'in-progress' && (
                    <form onSubmit={(e) => { e.preventDefault(); deliverWork(e, job._id, pickedFile?.name); setPickedFile(null); }} className="space-y-2">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white p-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700">
                          <Upload className="w-4 h-4" />
                          {pickedFile ? pickedFile.name : 'Upload Project File (Max 150MB)'}
                          <input type="file" className="hidden" onChange={handleFileSelect} />
                        </label>
                        <input type="text" placeholder="Or paste GitHub/Drive Link..."
                          value={pickedFile ? '' : deliveryUrl} onChange={e => { setPickedFile(null); setDeliveryUrl(e.target.value); }}
                          className="flex-1 p-2.5 border rounded-xl text-xs bg-white" />
                      </div>
                      <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2 rounded-xl text-xs font-bold">
                        Deliver Completed Work
                      </button>
                    </form>
                  )}
                  {job.status === 'delivered' && (
                    <p className="text-xs text-emerald-700 font-bold">Work Submitted! Waiting for Client approval & payment.</p>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
              <h2 className="text-lg font-black flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Completed Projects ({myCompletedJobs.length})</h2>
              {myCompletedJobs.map(job => (
                <div key={job._id} className="border p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="font-bold text-sm">{job.title}</p>
                    <p className="text-xs text-gray-500">Client: {job.clientId?.name}</p>
                  </div>
                  <span className="text-xs font-black text-emerald-600">+ PKR {(job.budget * 0.80).toLocaleString()} (Net 80%)</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border shadow-sm h-fit space-y-4">
            <h3 className="font-black text-base flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-emerald-600" /> Contact Platform Admin</h3>
            <div className="bg-slate-50 p-3 rounded-xl h-48 overflow-y-auto space-y-2 border text-xs">
              {(user.supportMessages || []).length === 0 && <p className="text-gray-400 text-center mt-16">Need help with an order? Message Admin directly.</p>}
              {(user.supportMessages || []).map((m, i) => (
                <div key={i} className="bg-white p-2.5 rounded-lg border">
                  <p className="font-bold text-[10px] text-emerald-700">{m.sender} • {m.time}</p>
                  <p className="text-slate-800 mt-0.5">{m.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); sendSupportMessage(supportText); setSupportText(''); }} className="flex gap-2">
              <input type="text" placeholder="Message Admin..." required value={supportText} onChange={e => setSupportText(e.target.value)}
                className="flex-1 p-2.5 border rounded-xl text-xs" />
              <button className="bg-slate-900 text-white px-3.5 rounded-xl"><Send className="w-4 h-4" /></button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



// import React, { useState, useEffect } from 'react';
// import { 
//   Code2, Cpu, Palette, Megaphone, BarChart3, PenTool, 
//   Search, ArrowRight, Clock, Briefcase, CheckCircle2, Send, ShieldAlert, Filter, Sparkles, Bell, Upload 
// } from 'lucide-react';

// const UPWORK_CATEGORIES = [
//   {
//     id: 'Dev & IT', label: 'Dev & IT', icon: Code2,
//     subs: ['Full Stack Developers', 'WordPress Developers', 'Web & React Developers', 'Shopify & E-commerce', 'Mobile App Developers']
//   },
//   {
//     id: 'AI & Automation', label: 'AI & Automation', icon: Cpu,
//     subs: ['LLM & Chatbot Engineers', 'Python AI Automation', 'Computer Vision & ML', 'Prompt Engineering']
//   },
//   {
//     id: 'Design & Creative', label: 'Design & Creative', icon: Palette,
//     subs: ['UI/UX & Figma Designers', 'Logo & Brand Identity', 'Video Editors & Reels', '3D & Motion Graphics']
//   },
//   {
//     id: 'Marketing', label: 'Marketing', icon: Megaphone,
//     subs: ['SEO & Google Ranking', 'Meta & TikTok Ads', 'Social Media Managers']
//   },
//   {
//     id: 'Data & Analytics', label: 'Data & Analytics', icon: BarChart3,
//     subs: ['Data Scraping & Excel', 'PowerBI & Dashboards']
//   },
//   {
//     id: 'Writing & Content', label: 'Writing & Content', icon: PenTool,
//     subs: ['Technical & Blog Writers', 'Copywriting & Scripts']
//   }
// ];

// export default function FreelancerHub({
//   user, jobs, setSelectedJob, setActiveOrderJob, setActiveTab, deliverWork, deliveryUrl, setDeliveryUrl,
//   sendSupportMessage, unreadInvitesCount = 0, onMarkInvitesSeen,
//   externalView, onNavigateSubView
// }) {
//   const [view, setView] = useState('explore');
//   const [activeCat, setActiveCat] = useState('Dev & IT');
//   const [selectedProgram, setSelectedProgram] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [maxDaysFilter, setMaxDaysFilter] = useState('all');
//   const [minBudgetFilter, setMinBudgetFilter] = useState('');
//   const [supportText, setSupportText] = useState('');
//   const [pickedFile, setPickedFile] = useState(null);

//   useEffect(() => {
//     if (!externalView || externalView === 'default') {
//       setView('explore');
//     } else if (['explore', 'browse', 'mywork'].includes(externalView)) {
//       setView(externalView);
//     }
//   }, [externalView]);

//   const changeSubView = (nextView) => {
//     setView(nextView);
//     if (onNavigateSubView) onNavigateSubView(nextView);
//   };

//   const openJobs = jobs.filter(j => j.status === 'open');
//   const myInvites = user.invitations || [];

//   const getRealJobCount = (subName) => {
//     return openJobs.filter(j => 
//       j.subCategory === subName || 
//       j.title.toLowerCase().includes(subName.split(' ')[0].toLowerCase())
//     ).length;
//   };

//   const filteredOpenJobs = openJobs.filter(job => {
//     const matchProgram = !selectedProgram || job.subCategory === selectedProgram || job.title.toLowerCase().includes(selectedProgram.split(' ')[0].toLowerCase());
//     const matchText = !searchQuery || 
//       job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (job.category || '').toLowerCase().includes(searchQuery.toLowerCase());
//     const jobBudgetNum = Number(job.budget) || 0;
//     const jobDaysNum = Number(job.deliveryDays) || 3;
//     const matchBudget = !minBudgetFilter || jobBudgetNum >= Number(minBudgetFilter);
//     const matchDays = maxDaysFilter === 'all' || jobDaysNum <= Number(maxDaysFilter);
//     return matchProgram && matchText && matchBudget && matchDays;
//   });

//   const handleFileSelect = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.size > 150 * 1024 * 1024) { alert('File size 150MB se kam rakhein!'); return; }
//     const reader = new FileReader();
//     reader.onload = () => {
//       setPickedFile({ name: file.name, data: reader.result });
//       setDeliveryUrl(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   const myActiveJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && (j.status === 'in-progress' || j.status === 'delivered'));
//   const myCompletedJobs = jobs.filter(j => j.assignedFreelancer?._id === user._id && j.status === 'completed');
//   const currentCatObj = UPWORK_CATEGORIES.find(c => c.id === activeCat) || UPWORK_CATEGORIES[0];
//   return (
//     <div className="space-y-6">
//       <div className="bg-white p-3.5 rounded-2xl border shadow-sm flex flex-wrap justify-between items-center gap-3">
//         <div className="flex gap-2 flex-wrap">
//           <button onClick={() => { setSelectedProgram(''); changeSubView('explore'); }}
//             className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'explore' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
//             Explore Categories
//           </button>
//           <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); changeSubView('browse'); }}
//             className={`px-4 py-2 rounded-xl text-xs font-bold transition ${view === 'browse' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
//             All Open Jobs ({openJobs.length})
//           </button>
//           <button onClick={() => { changeSubView('mywork'); if (onMarkInvitesSeen) onMarkInvitesSeen(); }}
//             className={`relative px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${view === 'mywork' ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'}`}>
//             My Projects & Invites ({myActiveJobs.length + myInvites.length})
//             {unreadInvitesCount > 0 && (
//               <span className="bg-red-600 text-white text-[10px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
//                 {unreadInvitesCount}
//               </span>
//             )}
//           </button>
//         </div>

//         <div className="relative w-full sm:w-72">
//           <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
//           <input type="text" placeholder="Search skills or keywords..." value={searchQuery}
//             onChange={e => { setSearchQuery(e.target.value); setSelectedProgram(''); if (view === 'explore') changeSubView('browse'); }}
//             className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs bg-slate-50" />
//         </div>
//       </div>

//       {view === 'explore' && (
//         <div className="bg-white rounded-3xl border shadow-sm p-5 sm:p-10 space-y-8">
//           <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
//                 <Sparkles className="w-3.5 h-3.5" /> Real-Time Marketplace Engine
//               </span>
//               <h1 className="text-2xl sm:text-3xl font-black mt-1">Find work for every type of skill</h1>
//               <p className="text-xs sm:text-sm text-slate-400 mt-1">Select a specialized program below to view matching open projects.</p>
//             </div>
//             <div className="flex gap-4 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl text-center">
//               <div>
//                 <p className="text-xl font-black text-emerald-400">{openJobs.length}</p>
//                 <p className="text-[10px] text-slate-400 uppercase font-bold">Live Open Jobs</p>
//               </div>
//               <div className="border-l border-white/10 pl-4">
//                 <p className="text-xl font-black text-amber-400">{myInvites.length}</p>
//                 <p className="text-[10px] text-slate-400 uppercase font-bold">Job Invites</p>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-nowrap overflow-x-auto gap-3 sm:gap-5 border-b pb-5 pt-2 justify-start lg:justify-center">
//             {UPWORK_CATEGORIES.map(cat => {
//               const Icon = cat.icon;
//               const isSelected = activeCat === cat.id;
//               const catCount = openJobs.filter(j => j.category === cat.id).length;
//               return (
//                 <button key={cat.id} onClick={() => setActiveCat(cat.id)}
//                   className={`shrink-0 flex flex-col items-center gap-2 min-w-[110px] px-3.5 py-3 rounded-2xl border transition ${isSelected ? 'border-emerald-600 bg-emerald-50/70 text-emerald-800 shadow-sm' : 'border-slate-100 text-gray-500 hover:bg-slate-50'}`}>
//                   <div className={`p-3 rounded-xl ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <span className="text-xs font-bold whitespace-nowrap">{cat.label}</span>
//                   <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border text-slate-600">
//                     {catCount} {catCount === 1 ? 'job' : 'jobs'}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//             {currentCatObj.subs.map((subName, i) => {
//               const realCount = getRealJobCount(subName);
//               return (
//                 <div key={i} onClick={() => { setSelectedProgram(subName); changeSubView('browse'); }}
//                   className="p-5 rounded-2xl border-2 border-slate-100 hover:border-emerald-600 cursor-pointer transition group bg-white shadow-sm flex flex-col justify-between">
//                   <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 flex justify-between items-center">
//                     {subName} <ArrowRight className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition" />
//                   </h3>
//                   <div className="mt-3">
//                     <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${realCount > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-gray-500'}`}>
//                       {realCount} {realCount === 1 ? 'open job available' : 'open jobs available'}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="text-center pt-2">
//             <button onClick={() => { setSelectedProgram(''); setSearchQuery(''); changeSubView('browse'); }}
//               className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-bold text-sm">
//               Browse All Open Jobs ({openJobs.length})
//             </button>
//           </div>
//         </div>
//       )}
//       {view === 'browse' && (
//         <div className="space-y-6">
//           <div className="bg-white p-4 rounded-2xl border shadow-sm flex flex-wrap gap-3 items-center justify-between">
//             <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
//               <Filter className="w-4 h-4 text-emerald-600" />
//               {selectedProgram ? <span>Program: <b className="text-emerald-700">{selectedProgram}</b></span> : 'All Open Jobs'}
//             </div>
//             <div className="flex flex-wrap gap-3 items-center">
//               <input type="number" placeholder="Min Budget (PKR)" value={minBudgetFilter}
//                 onChange={e => setMinBudgetFilter(e.target.value)} className="p-2 border rounded-xl text-xs w-36" />
//               <select value={maxDaysFilter} onChange={e => setMaxDaysFilter(e.target.value)} className="p-2 border rounded-xl text-xs bg-slate-50">
//                 <option value="all">Any Delivery Time</option>
//                 <option value="3">Up to 3 Days</option>
//                 <option value="7">Up to 7 Days</option>
//                 <option value="15">Up to 15 Days</option>
//               </select>
//               {(searchQuery || selectedProgram || minBudgetFilter || maxDaysFilter !== 'all') && (
//                 <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); setMinBudgetFilter(''); setMaxDaysFilter('all'); }}
//                   className="text-xs text-red-600 font-bold underline">
//                   Reset Filters ({openJobs.length})
//                 </button>
//               )}
//             </div>
//           </div>

//           {filteredOpenJobs.length === 0 ? (
//             <div className="bg-white p-12 rounded-2xl border text-center space-y-3">
//               <p className="text-gray-500 font-bold text-sm">Is filter ke mutabiq abhi koi open job maujood nahi hai.</p>
//               <button onClick={() => { setSearchQuery(''); setSelectedProgram(''); setMinBudgetFilter(''); setMaxDaysFilter('all'); }}
//                 className="bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold">
//                 View All Open Jobs ({openJobs.length})
//               </button>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {filteredOpenJobs.map(job => {
//                 const isOwnJob = job.clientId?._id === user._id || job.clientId === user._id;
//                 return (
//                   <div key={job._id} className="bg-white rounded-2xl border shadow-sm p-6 flex flex-col justify-between hover:border-emerald-500 transition">
//                     <div>
//                       <div className="flex justify-between items-center mb-2 gap-2 flex-wrap">
//                         <div className="flex gap-1.5 flex-wrap">
//                           <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{job.category}</span>
//                           {job.subCategory && <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">{job.subCategory}</span>}
//                           {isOwnJob && <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">Your Own Post</span>}
//                         </div>
//                         <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {job.deliveryDays || 3} Days</span>
//                       </div>
//                       <h3 className="text-lg font-bold text-slate-900 mt-1">{job.title}</h3>
//                       <p className="text-sm text-gray-600 mt-2">{job.description}</p>

//                       <div className="mt-4 bg-slate-50 p-3 rounded-xl border text-[11px] grid grid-cols-3 gap-2 text-center">
//                         <div><p className="text-gray-400">Client</p><p className="font-bold text-slate-800 truncate">{job.clientId?.name}</p></div>
//                         <div><p className="text-gray-400">History</p><p className="font-bold text-emerald-700">{job.clientStats?.completed || 0} Done • {job.clientStats?.open || 1} Open</p></div>
//                         <div><p className="text-gray-400">Total Spent</p><p className="font-bold text-slate-900">PKR {(job.clientStats?.spent || 0).toLocaleString()}</p></div>
//                       </div>
//                     </div>

//                     <div className="mt-5 pt-4 border-t flex justify-between items-center">
//                       <div>
//                         <p className="text-[10px] uppercase font-bold text-gray-400">Client Budget</p>
//                         <p className="text-lg font-black text-slate-900">PKR {Number(job.budget).toLocaleString()}</p>
//                       </div>
//                       {isOwnJob ? (
//                         <span className="bg-slate-100 text-slate-500 px-4 py-2.5 rounded-xl text-xs font-bold cursor-not-allowed">
//                           Cannot Apply (Own Job)
//                         </span>
//                       ) : (
//                         <button onClick={() => setSelectedJob(job)}
//                           className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold">
//                           Apply & Bid
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       )}
//       {view === 'mywork' && (() => {
//         const myApplications = jobs.reduce((acc, job) => {
//           const myProp = (job.proposals || []).find(
//             p => p.freelancerId === user._id || p.freelancerId?._id === user._id
//           );
//           if (myProp) {
//             const assignedId = job.assignedFreelancer?._id || job.assignedFreelancer;
//             let appStatus = 'Pending Review';
//             if (job.status !== 'open') {
//               appStatus = assignedId === user._id ? 'Accepted' : 'Rejected';
//             }
//             acc.push({ job, proposal: myProp, appStatus });
//           }
//           return acc;
//         }, []);

//         return (
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//             <div className="lg:col-span-2 space-y-6">
//               <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
//                 <h2 className="text-lg font-black flex items-center gap-2 text-slate-900">
//                   <Send className="w-5 h-5 text-emerald-600" /> My Applied Jobs & Proposal Status ({myApplications.length})
//                 </h2>
//                 {myApplications.length === 0 ? (
//                   <p className="text-xs text-gray-400">You have not applied to any jobs yet.</p>
//                 ) : (
//                   <div className="space-y-2.5">
//                     {myApplications.map(({ job, proposal, appStatus }, idx) => (
//                       <div key={idx} className="p-4 rounded-xl border bg-slate-50 flex flex-wrap justify-between items-center gap-3">
//                         <div className="space-y-1">
//                           <p className="font-bold text-sm text-slate-900">{job.title}</p>
//                           <p className="text-xs text-gray-500">
//                             Client: <b>{job.clientId?.name}</b> • Your Bid: <b>PKR {Number(proposal.bidAmount).toLocaleString()}</b>
//                           </p>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           {appStatus === 'Pending Review' && (
//                             <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-black">● Pending Review</span>
//                           )}
//                           {appStatus === 'Accepted' && (
//                             <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">✓ Accepted (Hired)</span>
//                           )}
//                           {appStatus === 'Rejected' && (
//                             <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-black">✕ Rejected (Another Hired)</span>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {myInvites.length > 0 && (
//                 <div className="bg-purple-50 border border-purple-200 p-6 rounded-2xl space-y-3">
//                   <h2 className="text-base font-black text-purple-900 flex items-center gap-2">
//                     <Bell className="w-5 h-5 text-purple-600" /> Direct Client Job Invitations ({myInvites.length})
//                   </h2>
//                   {myInvites.map((inv, idx) => {
//                     const relatedJob = jobs.find(j => j._id === inv.jobId);
//                     const alreadyApplied = (relatedJob?.proposals || []).some(
//                       p => p.freelancerId === user._id || p.freelancerId?._id === user._id
//                     );
//                     const assignedId = relatedJob?.assignedFreelancer?._id || relatedJob?.assignedFreelancer;

//                     return (
//                       <div key={idx} className="bg-white p-4 rounded-xl border flex flex-wrap justify-between items-center gap-3">
//                         <div>
//                           <p className="font-bold text-sm text-slate-900">{inv.jobTitle}</p>
//                           <p className="text-xs text-gray-500">Invited by: <b>{inv.clientName}</b> • Budget: <b>PKR {inv.budget}</b></p>
//                         </div>
//                         {!relatedJob ? (
//                           <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">Job Removed</span>
//                         ) : relatedJob.status !== 'open' ? (
//                           assignedId === user._id ? (
//                             <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">✓ Accepted & Hired</span>
//                           ) : (
//                             <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-black">✕ Rejected / Closed</span>
//                           )
//                         ) : alreadyApplied ? (
//                           <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-black">✓ Proposal Sent (Pending)</span>
//                         ) : (
//                           <button onClick={() => setSelectedJob(relatedJob)} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//                             Accept & Send Proposal
//                           </button>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//               <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
//                 <h2 className="text-lg font-black flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-600" /> Active Hired Projects ({myActiveJobs.length})</h2>
//                 {myActiveJobs.length === 0 && <p className="text-xs text-gray-400">You have no active hired contracts yet.</p>}
//                 {myActiveJobs.map(job => (
//                   <div key={job._id} className="border p-4 rounded-xl space-y-3 bg-slate-50">
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <h3 className="font-bold text-slate-900">{job.title}</h3>
//                         <p className="text-xs text-gray-500">Client: {job.clientId?.name} • Agreed Pay: <b>PKR {job.budget}</b></p>
//                       </div>
//                       <button onClick={() => { setActiveOrderJob(job); setActiveTab('orders'); }}
//                         className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
//                         Open Client Chat
//                       </button>
//                     </div>
//                     {job.status === 'in-progress' && (
//                       <form onSubmit={(e) => { e.preventDefault(); deliverWork(e, job._id, pickedFile?.name); setPickedFile(null); }} className="space-y-2">
//                         <div className="flex flex-col sm:flex-row gap-2">
//                           <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white p-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700">
//                             <Upload className="w-4 h-4" />
//                             {pickedFile ? pickedFile.name : 'Upload Project File (Max 150MB)'}
//                             <input type="file" className="hidden" onChange={handleFileSelect} />
//                           </label>
//                           <input type="text" placeholder="Or paste GitHub/Drive Link..."
//                             value={pickedFile ? '' : deliveryUrl} onChange={e => { setPickedFile(null); setDeliveryUrl(e.target.value); }}
//                             className="flex-1 p-2.5 border rounded-xl text-xs bg-white" />
//                         </div>
//                         <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2 rounded-xl text-xs font-bold">
//                           Deliver Completed Work
//                         </button>
//                       </form>
//                     )}
//                     {job.status === 'delivered' && (
//                       <p className="text-xs text-emerald-700 font-bold">Work Submitted! Waiting for Client approval & payment.</p>
//                     )}
//                   </div>
//                 ))}
//               </div>

//               <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
//                 <h2 className="text-lg font-black flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Completed Projects ({myCompletedJobs.length})</h2>
//                 {myCompletedJobs.map(job => (
//                   <div key={job._id} className="border p-4 rounded-xl flex justify-between items-center">
//                     <div>
//                       <p className="font-bold text-sm">{job.title}</p>
//                       <p className="text-xs text-gray-500">Client: {job.clientId?.name}</p>
//                     </div>
//                     <span className="text-xs font-black text-emerald-600">+ PKR {(job.budget * 0.80).toLocaleString()} (Net 80%)</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-white p-6 rounded-2xl border shadow-sm h-fit space-y-4">
//               <h3 className="font-black text-base flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-emerald-600" /> Contact Platform Admin</h3>
//               <div className="bg-slate-50 p-3 rounded-xl h-48 overflow-y-auto space-y-2 border text-xs">
//                 {(user.supportMessages || []).length === 0 && <p className="text-gray-400 text-center mt-16">Need help with an order? Message Admin directly.</p>}
//                 {(user.supportMessages || []).map((m, i) => (
//                   <div key={i} className="bg-white p-2.5 rounded-lg border">
//                     <p className="font-bold text-[10px] text-emerald-700">{m.sender} • {m.time}</p>
//                     <p className="text-slate-800 mt-0.5">{m.text}</p>
//                   </div>
//                 ))}
//               </div>
//               <form onSubmit={(e) => { e.preventDefault(); sendSupportMessage(supportText); setSupportText(''); }} className="flex gap-2">
//                 <input type="text" placeholder="Message Admin..." required value={supportText} onChange={e => setSupportText(e.target.value)}
//                   className="flex-1 p-2.5 border rounded-xl text-xs" />
//                 <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1">
//                   <Send className="w-3.5 h-3.5" /> Send
//                 </button>
//               </form>
//             </div>
//           </div>
//         );
//       })()}
//     </div>
//   );
// }
