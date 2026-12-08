// import React, { useState } from 'react';
// import { 
//   PlusCircle, Briefcase, UserPlus, Sparkles, TrendingDown, AlertTriangle, 
//   XCircle, MessageSquare, CheckCircle, Star, ShieldCheck, Search, Eye 
// } from 'lucide-react';

// const SUB_PROGRAMS = {
//   'Dev & IT': ['Full Stack Developers', 'WordPress Developers', 'Web & React Developers', 'Shopify & E-commerce', 'Mobile App Developers'],
//   'AI & Automation': ['LLM & Chatbot Engineers', 'Python AI Automation', 'Computer Vision & ML', 'Prompt Engineering'],
//   'Design & Creative': ['UI/UX & Figma Designers', 'Logo & Brand Identity', 'Video Editors & Reels', '3D & Motion Graphics'],
//   'Marketing': ['SEO & Google Ranking', 'Meta & TikTok Ads', 'Social Media Managers'],
//   'Data & Analytics': ['Data Scraping & Excel', 'PowerBI & Dashboards'],
//   'Writing & Content': ['Technical & Blog Writers', 'Copywriting & Scripts']
// };

// export default function Marketplace({
//   user, categories, newJob, setNewJob, createJob, handleAIHelper, aiLoading,
//   jobs, talentList, inviteFreelancer, hireFreelancer, cancelJobClient, setActiveOrderJob, setActiveTab, setPaymentModalJob,
//   unreadProposalsCount = 0, onMarkProposalsSeen
// }) {
//   const [clientView, setClientView] = useState('hub');
//   const [jobFilter, setJobFilter] = useState('active');
//   const [talentSearch, setTalentSearch] = useState('');
//   const [talentCatFilter, setTalentCatFilter] = useState('All');
//   const [selectedJobForInvite, setSelectedJobForInvite] = useState('');
//   const [previewFreelancer, setPreviewFreelancer] = useState(null);

//   const myJobs = jobs.filter(j => j.clientId?._id === user._id);
//   const openAndActiveJobs = myJobs.filter(j => j.status !== 'completed');
//   const completedJobs = myJobs.filter(j => j.status === 'completed');
//   const openJobsOnly = myJobs.filter(j => j.status === 'open');
//   const availableSubs = SUB_PROGRAMS[newJob.category] || SUB_PROGRAMS['Dev & IT'];

//   const filteredTalent = talentList.filter(t => 
//     t._id !== user._id &&
//     (talentCatFilter === 'All' || t.category === talentCatFilter) &&
//     (t.name.toLowerCase().includes(talentSearch.toLowerCase()) ||
//      (t.tagline || '').toLowerCase().includes(talentSearch.toLowerCase()) ||
//      (t.skills || []).some(s => s.toLowerCase().includes(talentSearch.toLowerCase())))
//   );

//   const getFreelancerProfile = (fId) => talentList.find(t => t._id === fId);

//   return (
//     <div className="space-y-6">
//       <div className="bg-white p-4 rounded-3xl border shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//         <button onClick={() => setClientView('hub')}
//           className={`p-4 rounded-2xl border text-left transition flex items-center gap-3 ${clientView === 'hub' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 hover:bg-slate-100 text-slate-800'}`}>
//           <Briefcase className="w-6 h-6 text-emerald-500" />
//           <div><p className="font-black text-sm">Client Overview</p><p className="text-[11px] opacity-75">Stats & Quick Actions</p></div>
//         </button>

//         <button onClick={() => setClientView('create')}
//           className={`p-4 rounded-2xl border text-left transition flex items-center gap-3 ${clientView === 'create' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50/70 hover:bg-emerald-100 text-emerald-950'}`}>
//           <PlusCircle className="w-6 h-6 text-emerald-600 bg-white rounded-full p-0.5" />
//           <div><p className="font-black text-sm">Create New Job</p><p className="text-[11px] opacity-80">Post with Gemini AI</p></div>
//         </button>

//         <button onClick={() => { setClientView('myjobs'); if (onMarkProposalsSeen) onMarkProposalsSeen(); }}
//           className={`relative p-4 rounded-2xl border text-left transition flex items-center gap-3 ${clientView === 'myjobs' ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50/70 hover:bg-blue-100 text-blue-950'}`}>
//           <CheckCircle className="w-6 h-6 text-blue-600 bg-white rounded-full p-0.5" />
//           <div><p className="font-black text-sm">Your Jobs ({myJobs.length})</p><p className="text-[11px] opacity-80">Active & Completed</p></div>
//           {unreadProposalsCount > 0 && (
//             <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-black min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
//               {unreadProposalsCount}
//             </span>
//           )}
//         </button>

//         <button onClick={() => setClientView('invite')}
//           className={`p-4 rounded-2xl border text-left transition flex items-center gap-3 ${clientView === 'invite' ? 'bg-purple-600 text-white border-purple-600' : 'bg-purple-50/70 hover:bg-purple-100 text-purple-950'}`}>
//           <UserPlus className="w-6 h-6 text-purple-600 bg-white rounded-full p-0.5" />
//           <div><p className="font-black text-sm">Invite Freelancer</p><p className="text-[11px] opacity-80">Search Skills & Request</p></div>
//         </button>
//       </div>

//       {clientView === 'hub' && (
//         <div className="bg-white rounded-3xl border shadow-sm p-8 space-y-8">
//           <div className="bg-slate-950 text-white p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
//             <div>
//               <span className="text-xs font-bold uppercase text-emerald-400">Client Workspace • Rozgar Markaz</span>
//               <h1 className="text-3xl font-black mt-1">Welcome back, {user.name}!</h1>
//               <p className="text-sm text-slate-400 mt-1">Create a new project, review freelancer profiles, or invite top talent directly.</p>
//             </div>
//             <div className="flex gap-3 flex-wrap">
//               <button onClick={() => setClientView('create')} className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-5 py-3 rounded-xl font-black text-xs">
//                 + Create New Job
//               </button>
//               <button onClick={() => setClientView('invite')} className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-xl font-bold text-xs">
//                 Search & Invite Talent
//               </button>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//             <div onClick={() => { setJobFilter('active'); setClientView('myjobs'); if (onMarkProposalsSeen) onMarkProposalsSeen(); }} className="cursor-pointer bg-slate-50 hover:border-blue-500 p-6 rounded-2xl border transition">
//               <p className="text-xs font-bold text-gray-400 uppercase">Open & Active Jobs</p>
//               <p className="text-3xl font-black text-blue-600 mt-1">{openAndActiveJobs.length}</p>
//               <p className="text-xs text-blue-600 font-bold mt-2">Click to view active jobs →</p>
//             </div>
//             <div onClick={() => { setJobFilter('completed'); setClientView('myjobs'); }} className="cursor-pointer bg-slate-50 hover:border-emerald-500 p-6 rounded-2xl border transition">
//               <p className="text-xs font-bold text-gray-400 uppercase">Completed Projects</p>
//               <p className="text-3xl font-black text-emerald-600 mt-1">{completedJobs.length}</p>
//               <p className="text-xs text-emerald-600 font-bold mt-2">Click to view history →</p>
//             </div>
//             <div className="bg-slate-50 p-6 rounded-2xl border">
//               <p className="text-xs font-bold text-gray-400 uppercase">Total Amount Spent</p>
//               <p className="text-3xl font-black text-slate-900 mt-1">
//                 PKR {completedJobs.reduce((s, j) => s + j.budget, 0).toLocaleString()}
//               </p>
//               <p className="text-xs text-gray-400 mt-2">100% Escrow Protected</p>
//             </div>
//           </div>
//         </div>
//       )}
//       {clientView === 'create' && (
//         <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border">
//           <h2 className="text-2xl font-black mb-1">Create a New Project</h2>
//           <p className="text-xs text-gray-500 mb-6">Select the exact program so matching freelancers receive your job immediately.</p>
//           <form onSubmit={(e) => { createJob(e); setClientView('myjobs'); }} className="space-y-4">
//             <input type="text" placeholder="Project Title (e.g. Build E-commerce Store)" required className="w-full p-3.5 border rounded-xl text-sm"
//               value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} />
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//               <select className="w-full p-3.5 border rounded-xl text-sm bg-slate-50 font-medium"
//                 value={newJob.category}
//                 onChange={e => { const cat = e.target.value; setNewJob({ ...newJob, category: cat, subCategory: SUB_PROGRAMS[cat][0] }); }}>
//                 {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
//               </select>
//               <select className="w-full p-3.5 border rounded-xl text-sm bg-slate-50"
//                 value={newJob.subCategory || availableSubs[0]}
//                 onChange={e => setNewJob({ ...newJob, subCategory: e.target.value })}>
//                 {availableSubs.map(sub => <option key={sub} value={sub}>{sub}</option>)}
//               </select>
//             </div>

//             <div>
//               <textarea placeholder="Describe your project requirements..." rows="4" required className="w-full p-3.5 border rounded-xl text-sm"
//                 value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} />
//               <button type="button" onClick={() => handleAIHelper('job')}
//                 className="mt-2 text-xs bg-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-1.5 font-bold">
//                 <Sparkles className="w-3.5 h-3.5" /> {aiLoading ? 'AI Generating...' : 'Auto-Write with Gemini AI'}
//               </button>
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               <input type="number" placeholder="Budget (PKR)" required className="w-full p-3.5 border rounded-xl text-sm"
//                 value={newJob.budget} onChange={e => setNewJob({ ...newJob, budget: e.target.value })} />
//               <input type="number" placeholder="Delivery Days (e.g. 3)" required className="w-full p-3.5 border rounded-xl text-sm"
//                 value={newJob.deliveryDays} onChange={e => setNewJob({ ...newJob, deliveryDays: e.target.value })} />
//             </div>
//             <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-black text-sm">
//               Publish Job to Marketplace
//             </button>
//           </form>
//         </div>
//       )}

//       {clientView === 'myjobs' && (
//         <div className="space-y-4">
//           <div className="flex justify-between items-center flex-wrap gap-3">
//             <div className="flex gap-2">
//               <button onClick={() => setJobFilter('active')}
//                 className={`px-4 py-2 rounded-xl text-xs font-bold ${jobFilter === 'active' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}>
//                 Active & Open Jobs ({openAndActiveJobs.length})
//               </button>
//               <button onClick={() => setJobFilter('completed')}
//                 className={`px-4 py-2 rounded-xl text-xs font-bold ${jobFilter === 'completed' ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 border'}`}>
//                 Completed Jobs ({completedJobs.length})
//               </button>
//             </div>
//             <button onClick={() => setClientView('invite')} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//               + Invite Freelancer to a Job
//             </button>
//           </div>

//           {(jobFilter === 'active' ? openAndActiveJobs : completedJobs).length === 0 && (
//             <div className="bg-white p-12 rounded-2xl border text-center text-gray-400 text-sm">
//               No jobs in this section yet.
//             </div>
//           )}

//           {(jobFilter === 'active' ? openAndActiveJobs : completedJobs).map(job => (
//             <div key={job._id} className="bg-white p-6 rounded-2xl shadow-sm border space-y-4">
//               <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
//                 <div>
//                   <div className="flex gap-2 flex-wrap">
//                     <span className="text-[10px] font-bold uppercase bg-slate-100 px-2.5 py-1 rounded-full">{job.category}</span>
//                     {job.subCategory && <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">{job.subCategory}</span>}
//                   </div>
//                   <h3 className="text-lg font-bold mt-2">{job.title}</h3>
//                   <p className="text-sm text-gray-600 mt-1">{job.description}</p>
//                 </div>
//                 <div className="text-left sm:text-right flex sm:flex-col items-center sm:items-end gap-3">
//                   <div>
//                     <p className="text-[10px] uppercase text-gray-400 font-bold">Budget</p>
//                     <span className="text-lg font-black text-slate-900">PKR {job.budget}</span>
//                   </div>
//                   {job.status !== 'completed' && (
//                     <button onClick={() => cancelJobClient(job._id)}
//                       className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1">
//                       <XCircle className="w-3.5 h-3.5" /> Cancel Job
//                     </button>
//                   )}
//                 </div>
//               </div>

//               {(job.status === 'in-progress' || job.status === 'delivered') && (
//                 <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
//                   <div>
//                     <p className="text-xs font-bold text-blue-900">Hired: {job.assignedFreelancer?.name}</p>
//                     <p className="text-[11px] text-blue-700 uppercase font-semibold">Status: {job.status}</p>
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     <button onClick={() => { setActiveOrderJob(job); setActiveTab('orders'); }}
//                       className="bg-slate-900 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
//                       <MessageSquare className="w-3.5 h-3.5" /> Chat & View Delivery
//                     </button>
//                     <button onClick={() => setPaymentModalJob(job)}
//                       className="bg-emerald-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
//                       <CheckCircle className="w-3.5 h-3.5" /> Complete & Pay (5★)
//                     </button>
//                   </div>
//                 </div>
//               )}

//               {job.status === 'open' && (
//                 <div className="pt-3 border-t">
//                   <p className="text-xs font-bold uppercase text-gray-400 mb-3">Proposals ({job.proposals.length})</p>
//                   {job.proposals.map((prop, idx) => {
//                     const bid = Number(prop.bidAmount);
//                     const fProfile = getFreelancerProfile(prop.freelancerId);
//                     return (
//                       <div key={idx} className="bg-slate-50 p-4 rounded-xl mb-2 flex flex-col sm:flex-row justify-between sm:items-center gap-3 border">
//                         <div className="space-y-1">
//                           <div className="flex items-center gap-2 flex-wrap">
//                             <span className="font-bold text-sm">{prop.freelancerName}</span>
//                             {fProfile && (
//                               <button type="button" onClick={() => setPreviewFreelancer(fProfile)}
//                                 className="text-[11px] bg-white border px-2 py-0.5 rounded-lg font-bold text-blue-600 flex items-center gap-1 hover:bg-blue-50">
//                                 <Eye className="w-3 h-3" /> Check Profile & Skills ({fProfile.rating || '5.0'}★)
//                               </button>
//                             )}
//                             <span className="font-black text-sm text-slate-900">Bid: PKR {bid}</span>
//                             {bid < job.budget && <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><TrendingDown className="w-3 h-3" /> Saves PKR {job.budget - bid}</span>}
//                             {bid > job.budget && <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> +PKR {bid - job.budget} Above</span>}
//                           </div>
//                           <p className="text-xs text-gray-600">{prop.coverLetter}</p>
//                         </div>
//                         <button onClick={() => hireFreelancer(job._id, prop.freelancerId, bid)}
//                           className="bg-slate-900 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap">
//                           Hire at PKR {bid}
//                         </button>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//       {clientView === 'invite' && (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
//             <h2 className="text-xl font-black">Search & Invite Top Freelancers</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//               <div className="relative">
//                 <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
//                 <input type="text" placeholder="Search name or skill (e.g. React, AI)..." value={talentSearch}
//                   onChange={e => setTalentSearch(e.target.value)} className="w-full pl-9 pr-3 py-2.5 border rounded-xl text-xs" />
//               </div>
//               <select value={talentCatFilter} onChange={e => setTalentCatFilter(e.target.value)} className="p-2.5 border rounded-xl text-xs bg-slate-50">
//                 {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
//               </select>
//               <select value={selectedJobForInvite} onChange={e => setSelectedJobForInvite(e.target.value)} className="p-2.5 border rounded-xl text-xs bg-emerald-50 font-bold text-emerald-900">
//                 <option value="">-- Select Your Open Job to Invite --</option>
//                 {openJobsOnly.map(j => <option key={j._id} value={j._id}>{j.title} (PKR {j.budget})</option>)}
//               </select>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredTalent.map(f => (
//               <div key={f._id} className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col justify-between space-y-4">
//                 <div>
//                   <div className="flex justify-between items-start">
//                     <div>
//                       <h3 className="font-bold text-slate-900 flex items-center gap-1">{f.name} <ShieldCheck className="w-4 h-4 text-emerald-600" /></h3>
//                       <p className="text-xs text-gray-500">{f.tagline}</p>
//                     </div>
//                     <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5"><Star className="w-3.5 h-3.5 fill-amber-400" /> {f.rating || '5.0'}</span>
//                   </div>
//                   <p className="text-xs text-gray-600 mt-3 line-clamp-2">{f.bio}</p>
//                   <div className="flex flex-wrap gap-1.5 mt-3">
//                     {(f.skills || []).map((s, i) => <span key={i} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-semibold">{s}</span>)}
//                   </div>
//                 </div>

//                 <div className="pt-3 border-t flex gap-2">
//                   <button onClick={() => setPreviewFreelancer(f)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2 rounded-xl text-xs font-bold">
//                     Full Profile
//                   </button>
//                   <button onClick={() => {
//                     if (!selectedJobForInvite) { alert('Pehle upar dropdown se apni koi Open Job select karein!'); return; }
//                     const jobObj = openJobsOnly.find(j => j._id === selectedJobForInvite);
//                     inviteFreelancer(f._id, jobObj);
//                   }} className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl text-xs font-bold">
//                     Send Invite
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {previewFreelancer && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
//             <div className="flex justify-between items-start">
//               <div>
//                 <h3 className="text-xl font-black flex items-center gap-1.5">{previewFreelancer.name} <ShieldCheck className="w-5 h-5 text-emerald-600" /></h3>
//                 <p className="text-xs text-emerald-700 font-bold">{previewFreelancer.tagline}</p>
//               </div>
//               <span className="bg-amber-50 text-amber-600 px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1">
//                 <Star className="w-3.5 h-3.5 fill-amber-400" /> {previewFreelancer.rating || '5.0'} ({previewFreelancer.reviewsCount || 1})
//               </span>
//             </div>
//             <p className="text-xs text-gray-600 bg-slate-50 p-3 rounded-xl border">{previewFreelancer.bio}</p>
//             <div>
//               <p className="text-[11px] font-bold uppercase text-gray-400 mb-1.5">Verified Skills</p>
//               <div className="flex flex-wrap gap-1.5">
//                 {(previewFreelancer.skills || []).map((s, i) => <span key={i} className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg text-xs font-bold">{s}</span>)}
//               </div>
//             </div>
//             <button onClick={() => setPreviewFreelancer(null)} className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-xs font-bold">
//               Close Profile
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useState } from 'react';
import { Search, Star, Clock, Sparkles, CheckCircle2, ShoppingBag, User } from 'lucide-react';

export default function Marketplace({ user, gigs = [], onOrderGig, setViewProfileUser }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [activeGig, setActiveGig] = useState(null);
  const [requirements, setRequirements] = useState('');

  const categories = ['All', 'Dev & IT', 'AI & Automation', 'Design & Creative', 'Marketing', 'Data & Analytics', 'Writing & Content'];

  const filteredGigs = gigs.filter(gig => {
    const matchCat = selectedCat === 'All' || gig.category === selectedCat;
    const matchSearch = !searchTerm ||
      (gig.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (gig.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (gig.sellerId?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!activeGig) return;
    if (onOrderGig) {
      onOrderGig(activeGig, requirements);
    }
    setActiveGig(null);
    setRequirements('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Fixed-Price Talent Catalog
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">Browse Ready-to-Order Services</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Hire verified specialists with clear pricing and fast delivery timelines.</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search gigs, skills, or freelancers..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              selectedCat === cat ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredGigs.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border text-center space-y-2">
          <p className="font-bold text-slate-700 text-sm">Is category ya search ke mutabiq koi service nahi mili.</p>
          <button
            onClick={() => { setSelectedCat('All'); setSearchTerm(''); }}
            className="text-xs font-bold text-emerald-600 underline"
          >
            Reset Search & Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGigs.map(gig => {
            const isOwnGig = gig.sellerId?._id === user?._id || gig.sellerId === user?._id;
            return (
              <div key={gig._id} className="bg-white rounded-2xl border shadow-sm p-5 flex flex-col justify-between hover:border-emerald-500 transition">
                <div>
                  <div className="flex justify-between items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                      {gig.category || 'Service'}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {gig.deliveryDays || 3} Days
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 line-clamp-2">{gig.title}</h3>
                  <p className="text-xs text-gray-600 mt-2 line-clamp-3">{gig.description}</p>

                  <div
                    onClick={() => setViewProfileUser && gig.sellerId && setViewProfileUser(gig.sellerId)}
                    className="mt-4 pt-3 border-t flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-black">
                        {(gig.sellerId?.name || 'F')[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">
                          {gig.sellerId?.name || 'Freelancer'}
                        </p>
                        <p className="text-[10px] text-gray-400">{gig.sellerId?.title || 'Verified Specialist'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {gig.rating || '5.0'}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t flex justify-between items-center">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Starting At</p>
                    <p className="text-base font-black text-slate-900">PKR {Number(gig.price || 0).toLocaleString()}</p>
                  </div>
                  {isOwnGig ? (
                    <span className="bg-slate-100 text-slate-500 px-3.5 py-2 rounded-xl text-xs font-bold">Your Service</span>
                  ) : (
                    <button
                      onClick={() => setActiveGig(gig)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Order Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeGig && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h2 className="text-lg font-black text-slate-900">Order Service: {activeGig.title}</h2>
            <p className="text-xs text-gray-600">
              Seller: <b>{activeGig.sellerId?.name}</b> • Price: <b>PKR {Number(activeGig.price).toLocaleString()}</b> • Delivery: <b>{activeGig.deliveryDays || 3} Days</b>
            </p>
            <form onSubmit={handlePlaceOrder} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Project Requirements & Instructions</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Apne project ki tafseelat aur requirements likhein..."
                  value={requirements}
                  onChange={e => setRequirements(e.target.value)}
                  className="w-full p-3 border rounded-xl text-xs"
                />
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveGig(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Confirm & Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
