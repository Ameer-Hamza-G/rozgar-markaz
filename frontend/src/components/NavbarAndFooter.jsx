import React, { useState } from 'react';
import { Briefcase, LogOut, Repeat, Menu, X, User, LogIn } from 'lucide-react';

export function Navbar({ user, activeTab, setActiveTab, switchRoleInstantly, logout, navItems, onOpenProfile }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white border-b sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <div onClick={() => setActiveTab(navItems[0]?.id || 'marketplace')} className="flex items-center gap-2 cursor-pointer">
            <div className="bg-emerald-600 p-1.5 rounded-xl text-white"><Briefcase className="w-5 h-5" /></div>
            <span className="text-xl font-black text-slate-900">Rozgar<span className="text-emerald-600">Markaz</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${activeTab === item.id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                {item.label}
                {item.badge > 0 && (
                  <span className="bg-red-600 text-white text-[10px] font-black min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center animate-bounce">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          {user.role !== 'admin' && !user.isGuest && (
            <>
              <button onClick={switchRoleInstantly} className="bg-slate-900 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition">
                <Repeat className="w-3.5 h-3.5" /> Switch to {user.role === 'client' ? 'Freelancer' : 'Client'}
              </button>

              <button onClick={onOpenProfile} className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition">
                <User className="w-3.5 h-3.5 text-emerald-600" /> {user.name}
              </button>
            </>
          )}

          {!user.isGuest && (
            <div className="bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl text-right">
              <p className="text-[9px] uppercase font-bold text-emerald-600">{user.role} Wallet</p>
              <p className="text-xs font-black text-slate-900">PKR {user.walletBalance?.toLocaleString() || 0}</p>
            </div>
          )}

          {user.isGuest ? (
            <button onClick={logout} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition">
              <LogIn className="w-3.5 h-3.5" /> Sign In / Sign Up
            </button>
          ) : (
            <button onClick={logout} title="Logout" className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-2.5 rounded-xl transition">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden relative p-2 rounded-xl bg-slate-100 text-slate-800">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          {navItems.reduce((sum, n) => sum + (n.badge || 0), 0) > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {navItems.reduce((sum, n) => sum + (n.badge || 0), 0)}
            </span>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t px-4 py-4 space-y-2 shadow-lg">
          <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl mb-2">
            <div>
              <p className="text-xs font-bold text-slate-900">{user.name}</p>
              <p className="text-[11px] text-emerald-600 font-bold uppercase">
                {user.isGuest ? 'Guest Mode' : `${user.role} • PKR ${user.walletBalance?.toLocaleString() || 0}`}
              </p>
            </div>
            {user.role !== 'admin' && !user.isGuest && (
              <div className="flex gap-1.5">
                <button onClick={() => { onOpenProfile(); setMobileOpen(false); }}
                  className="bg-white border text-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-bold">
                  Profile
                </button>
                <button onClick={() => { switchRoleInstantly(); setMobileOpen(false); }}
                  className="bg-slate-900 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1">
                  <Repeat className="w-3 h-3" /> {user.role === 'client' ? 'Freelancer' : 'Client'}
                </button>
              </div>
            )}
          </div>
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold flex justify-between items-center ${activeTab === item.id ? 'bg-emerald-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          {user.isGuest ? (
            <button onClick={logout} className="w-full text-center px-4 py-2.5 rounded-xl text-sm font-black bg-emerald-600 text-white">
              Sign In / Sign Up
            </button>
          ) : (
            <button onClick={logout} className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50">
              Logout Account
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white mb-3">
            <div className="bg-emerald-500 p-1.5 rounded-lg text-slate-950"><Briefcase className="w-5 h-5" /></div>
            <span className="text-xl font-black">Rozgar<span className="text-emerald-400">Markaz</span></span>
          </div>
          <p className="text-xs leading-relaxed">Pakistan's premier AI-powered freelancing marketplace connecting businesses with verified digital talent.</p>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-3">For Clients</h4>
          <ul className="space-y-2 text-xs">
            <li>Post a Project</li>
            <li>AI Scope Generator</li>
            <li>Escrow Payment Protection</li>
            <li>Verified Pakistani Talent</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-3">For Freelancers</h4>
          <ul className="space-y-2 text-xs">
            <li>Explore Categories</li>
            <li>AI Proposal Assistant</li>
            <li>80% Instant Payouts</li>
            <li>Direct Admin Support</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-3">Trust & Security</h4>
          <p className="text-xs">24/7 Escrow Monitoring • Transparent 80/20 Split • JazzCash, EasyPaisa & Bank IBFT Supported.</p>
        </div>
      </div>
      <div className="border-t border-slate-900 py-4 text-center text-xs text-slate-600">
        © 2026 Rozgar Markaz Marketplace — Software Engineering Project
      </div>
    </footer>
  );
}
