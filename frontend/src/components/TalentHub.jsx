import React, { useState } from 'react';
import { Star, ShieldCheck, Wallet, ArrowUpRight, UserCog, Save, Search } from 'lucide-react';

export default function TalentHub({ talentList, user, handleWithdraw, updateProfile, initialLoading }) {
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [method, setMethod] = useState('JazzCash');
  const [dirSearch, setDirSearch] = useState('');

  const [tagline, setTagline] = useState(user.tagline || 'Full-Stack Developer & AI Specialist');
  const [bio, setBio] = useState(user.bio || '');
  const [hourlyRate, setHourlyRate] = useState(user.hourlyRate || 2500);
  const [category, setCategory] = useState(user.category || 'Dev & IT');
  const [skillsInput, setSkillsInput] = useState((user.skills || []).join(', '));
  

  const onSaveProfile = (e) => {
    e.preventDefault();
    const skillsArray = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
    updateProfile({ tagline, bio, hourlyRate, category, skills: skillsArray });
  };

  const filteredDirectory = talentList.filter(p =>
    p.name.toLowerCase().includes(dirSearch.toLowerCase()) ||
    (p.tagline || '').toLowerCase().includes(dirSearch.toLowerCase()) ||
    (p.skills || []).some(s => s.toLowerCase().includes(dirSearch.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-3xl border shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <UserCog className="w-6 h-6 text-emerald-600" />
          <h2 className="text-xl font-black text-slate-900">Your Freelancer Profile & Skills Portfolio</h2>
        </div>
        <p className="text-xs text-gray-500 mb-6">Clients view this profile & skills before hiring or sending you direct job invitations.</p>

        <form onSubmit={onSaveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-600">Professional Headline / Tagline</label>
            <input type="text" required value={tagline} onChange={e => setTagline(e.target.value)}
              placeholder="e.g. Senior React & Node.js Developer" className="w-full p-3 border rounded-xl text-sm mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600">Primary Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-3 border rounded-xl text-sm mt-1 bg-slate-50">
                <option value="Dev & IT">Dev & IT</option>
                <option value="AI & Automation">AI & Automation</option>
                <option value="Design & Creative">Design & Creative</option>
                <option value="Marketing">Marketing</option>
                <option value="Data & Analytics">Data & Analytics</option>
                <option value="Writing & Content">Writing & Content</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600">Starting Rate (PKR)</label>
              <input type="number" required value={hourlyRate} onChange={e => setHourlyRate(e.target.value)}
                className="w-full p-3 border rounded-xl text-sm mt-1" />
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-gray-600">Skills (Comma separated: React, Python, Figma, SEO)</label>
            <input type="text" required value={skillsInput} onChange={e => setSkillsInput(e.target.value)}
              className="w-full p-3 border rounded-xl text-sm mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-gray-600">About You & Experience Bio</label>
            <textarea rows="3" required value={bio} onChange={e => setBio(e.target.value)}
              className="w-full p-3 border rounded-xl text-sm mt-1" />
          </div>
          <div className="md:col-span-2">
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Profile & Skills
            </button>
          </div>
        </form>
      </div>


      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase">RozgarPay Instant Payouts</span>
          <h2 className="text-3xl font-black mt-3 flex items-center gap-2"><Wallet className="text-emerald-400" /> Available Balance</h2>
          <p className="text-4xl font-black text-emerald-400 mt-2">PKR {user.walletBalance?.toLocaleString() || 0}</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleWithdraw(withdrawAmount, method); setWithdrawAmount(''); }}
          className="bg-white/10 p-5 rounded-2xl border border-white/10 space-y-3">
          <p className="text-sm font-bold">Withdraw Earnings</p>
          <div className="grid grid-cols-2 gap-3">
            <select value={method} onChange={e => setMethod(e.target.value)} className="p-3 rounded-xl bg-slate-950 text-white text-sm border border-slate-700">
              <option value="JazzCash">JazzCash</option>
              <option value="EasyPaisa">EasyPaisa</option>
              <option value="Bank IBFT">Bank Transfer</option>
            </select>
            <input type="number" placeholder="Amount (PKR)" required min="500" max={user.walletBalance || 0}
              value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)}
              className="p-3 rounded-xl bg-slate-950 text-white text-sm border border-slate-700" />
          </div>
          <button disabled={!user.walletBalance || user.walletBalance < 500}
            className="w-full bg-emerald-500 disabled:bg-slate-700 text-slate-950 font-black py-3 rounded-xl text-sm flex items-center justify-center gap-1">
            Withdraw Funds <ArrowUpRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div>
        <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
          <h2 className="text-xl font-black text-slate-900">Verified Freelancers Directory</h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input type="text" placeholder="Search talent or skills..." value={dirSearch}
              onChange={e => setDirSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 bg-white border rounded-xl text-xs" />
          </div>
        </div>

        {initialLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => <div key={n} className="bg-white p-6 rounded-2xl border animate-pulse h-44"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDirectory.map(person => (
              <div key={person._id} className="bg-white p-6 rounded-2xl border shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg">
                    {person.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 flex items-center gap-1">{person.name} <ShieldCheck className="w-4 h-4 text-emerald-600" /></h3>
                    <p className="text-xs text-gray-500">{person.tagline}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 line-clamp-2">{person.bio}</p>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t text-xs">
                  <span className="flex items-center gap-1 font-bold text-amber-500"><Star className="w-3.5 h-3.5 fill-amber-400" /> {person.rating || '5.0'}</span>
                  <span className="text-gray-400">• Rate: <b>PKR {person.hourlyRate || 2500}</b></span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {(person.skills || []).map((s, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-semibold">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


