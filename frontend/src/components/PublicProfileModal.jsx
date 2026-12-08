import React, { useState } from 'react';
import { X, Star, CheckCircle2, Briefcase, Award, Send, UserCheck } from 'lucide-react';

export default function PublicProfileModal({
  profileUser,
  onClose,
  currentUser,
  clientOpenJobs = [],
  onInviteToJob
}) {
  const [selectedJobId, setSelectedJobId] = useState('');

  if (!profileUser) return null;

  const isSelf = currentUser?._id === profileUser._id;
  const skillsList = Array.isArray(profileUser.skills)
    ? profileUser.skills
    : typeof profileUser.skills === 'string' && profileUser.skills.trim()
    ? profileUser.skills.split(',').map(s => s.trim())
    : ['Web Development', 'UI/UX Design', 'Problem Solving'];

  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!selectedJobId || !onInviteToJob) return;
    onInviteToJob(profileUser._id, selectedJobId);
    setSelectedJobId('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start border-b pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl font-black">
              {(profileUser.name || 'U')[0].toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">{profileUser.name}</h2>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <UserCheck className="w-3 h-3" /> Verified
                </span>
              </div>
              <p className="text-xs font-semibold text-gray-500 mt-0.5">
                {profileUser.title || (profileUser.role === 'client' ? 'Verified Client' : 'Full-Stack Specialist')}
              </p>
              <div className="flex items-center gap-3 mt-1 text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {profileUser.rating || '5.0'}
                </span>
                <span>•</span>
                <span className="text-emerald-700">{profileUser.completedJobs || 0} Projects Completed</span>
              </div>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>


        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-400">About & Overview</h3>
          <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border">
            {profileUser.bio || 'Experienced professional dedicated to delivering high-quality work on time and within budget.'}
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-emerald-600" /> Top Skills & Expertise
          </h3>
          <div className="flex flex-wrap gap-2">
            {skillsList.map((skill, index) => (
              <span
                key={index}
                className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-xl text-xs font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3.5 rounded-2xl border text-center">
            <p className="text-[10px] font-bold uppercase text-gray-400">Hourly / Base Rate</p>
            <p className="text-base font-black text-slate-900 mt-0.5">
              PKR {Number(profileUser.hourlyRate || 2500).toLocaleString()}
            </p>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-2xl border text-center">
            <p className="text-[10px] font-bold uppercase text-gray-400">Success Rate</p>
            <p className="text-base font-black text-emerald-600 mt-0.5 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> 100%
            </p>
          </div>
        </div>

        {!isSelf && currentUser?.role === 'client' && clientOpenJobs.length > 0 && (
          <form onSubmit={handleSendInvite} className="bg-purple-50 border border-purple-200 p-4 rounded-2xl space-y-2.5">
            <label className="text-xs font-black text-purple-900 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-purple-600" /> Invite {profileUser.name} to Your Open Job
            </label>
            <div className="flex gap-2">
              <select
                required
                value={selectedJobId}
                onChange={e => setSelectedJobId(e.target.value)}
                className="flex-1 p-2.5 border rounded-xl text-xs bg-white"
              >
                <option value="">Select an open job...</option>
                {clientOpenJobs.map(j => (
                  <option key={j._id} value={j._id}>
                    {j.title} (PKR {Number(j.budget).toLocaleString()})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" /> Invite
              </button>
            </div>
          </form>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}

