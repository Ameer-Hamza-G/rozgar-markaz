import React from 'react';
import { Briefcase, UserCheck, Shield } from 'lucide-react';

export default function AuthScreen({ isLogin, setIsLogin, formData, setFormData, handleAuth }) {
  const roles = [
    { id: 'freelancer', label: 'Freelancer', icon: Briefcase },
    { id: 'client', label: 'Client', icon: UserCheck },
    { id: 'admin', label: 'Admin', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-white">
      <header className="border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-2 rounded-lg text-slate-950"><Briefcase className="w-6 h-6" /></div>
          <span className="text-2xl font-black">Rozgar<span className="text-emerald-400">Markaz</span></span>
        </div>
        <div className="text-sm text-slate-400">Dual-Role AI Freelancing Marketplace</div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-8">
        <div className="space-y-6">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase">
            One Account • Dual Mode Access
          </span>
          <h1 className="text-5xl font-extrabold leading-tight">
            Work as a <span className="text-emerald-400">Freelancer</span> or Hire as a <span className="text-teal-300">Client</span>.
          </h1>
          <p className="text-slate-400 text-lg">
            Switch roles anytime with a single email. Smart bid negotiation, live order chat, AI proposals & secure escrow.
          </p>
        </div>

        <div className="bg-white text-slate-900 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-auto">
          <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-xl mb-6">
            {roles.map(r => {
              const Icon = r.icon;
              const active = formData.role === r.id;
              return (
                <button key={r.id} type="button" onClick={() => { setFormData({ ...formData, role: r.id }); if (r.id === 'admin') setIsLogin(true); }}
                  className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${active ? 'bg-emerald-600 text-white shadow' : 'text-slate-600 hover:bg-white'}`}>
                  <Icon className="w-3.5 h-3.5" /> {r.label}
                </button>
              );
            })}
          </div>

          <h2 className="text-2xl font-bold mb-1">
            {isLogin ? `Login as ${formData.role.toUpperCase()}` : `Register as ${formData.role.toUpperCase()}`}
          </h2>
          <p className="text-xs text-gray-500 mb-5">
            {formData.role === 'admin' ? 'Restricted to Platform Administrators' : 'Use the same email to login as Client or Freelancer anytime!'}
          </p>
          
          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && formData.role !== 'admin' && (
              <input type="text" placeholder="Full Name" required className="w-full p-3 border rounded-xl bg-slate-50"
                onChange={e => setFormData({ ...formData, name: e.target.value })} />
            )}
            <input type="email" placeholder="Email Address" required className="w-full p-3 border rounded-xl bg-slate-50"
              onChange={e => setFormData({ ...formData, email: e.target.value })} />
            <input type="password" placeholder="Password" required className="w-full p-3 border rounded-xl bg-slate-50"
              onChange={e => setFormData({ ...formData, password: e.target.value })} />
            
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl">
              {isLogin ? `Continue as ${formData.role.toUpperCase()}` : 'Create Free Account'}
            </button>
          </form>

          {formData.role !== 'admin' && (
            <p className="text-center text-sm text-gray-600 mt-5">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => setIsLogin(!isLogin)} className="text-emerald-600 font-bold hover:underline">
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          )}
          <div className="mt-4 p-2.5 bg-slate-100 rounded-lg text-xs text-center text-slate-500">
            Admin Demo: <b>admin@rozgarmarkaz.com</b> | <b>admin123</b>
          </div>
        </div>
      </div>
      <footer className="text-center py-4 text-xs text-slate-600 border-t border-slate-900">
        © 2026 Rozgar Markaz — Enterprise Freelancing System
      </footer>
    </div>
  );
}
