// import React, { useState } from 'react';
// import { Briefcase, Eye, EyeOff, KeyRound } from 'lucide-react';

// export default function AuthScreen({
//   isLogin, setIsLogin, formData, setFormData, handleAuth, enterGuestMode, handleForgotPassword
// }) {
//   const [activeAuthTab, setActiveAuthTab] = useState('signin'); // 'signin' | 'signup' | 'admin'
//   const [showPassword, setShowPassword] = useState(false);
//   const [showForgotModal, setShowForgotModal] = useState(false);
//   const [resetEmail, setResetEmail] = useState('');
//   const [resetNewPass, setResetNewPass] = useState('');

//   const handleTabSwitch = (tab) => {
//     setActiveAuthTab(tab);
//     if (tab === 'signin') {
//       setIsLogin(true);
//       if (formData.role === 'admin') setFormData({ ...formData, role: 'freelancer' });
//     } else if (tab === 'signup') {
//       setIsLogin(false);
//       setFormData({ ...formData, role: 'freelancer' });
//     } else if (tab === 'admin') {
//       setIsLogin(true);
//       setFormData({ ...formData, role: 'admin' });
//     }
//   };

//   const onResetSubmit = (e) => {
//     e.preventDefault();
//     handleForgotPassword(resetEmail, resetNewPass);
//     setShowForgotModal(false);
//     setResetEmail('');
//     setResetNewPass('');
//   };
//   return (
//     <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-white">
//       <header className="border-b border-slate-800 px-6 sm:px-8 py-4 flex justify-between items-center">
//         <div className="flex items-center gap-2">
//           <div className="bg-emerald-500 p-2 rounded-lg text-slate-950"><Briefcase className="w-6 h-6" /></div>
//           <span className="text-2xl font-black">Rozgar<span className="text-emerald-400">Markaz</span></span>
//         </div>
//         <div className="text-xs sm:text-sm text-slate-400 hidden sm:block">Pakistan's #1 AI Freelancing Marketplace</div>
//       </header>

//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-6 sm:p-8">
//         <div className="space-y-6">
//           <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase">
//             One Account • Dual Mode Access
//           </span>
//           <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
//             Work as a <span className="text-emerald-400">Freelancer</span> or Hire as a <span className="text-teal-300">Client</span>.
//           </h1>
//           <p className="text-slate-400 text-base sm:text-lg">
//             Switch roles anytime with a single email. Smart bid negotiation, real-time order chat, AI proposals & secure escrow.
//           </p>
//         </div>

//         <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full mx-auto">
//           {/* 3 TOP TABS: SIGN IN | CREATE ACCOUNT | ADMIN */}
//           <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1.5 rounded-2xl mb-6">
//             <button type="button" onClick={() => handleTabSwitch('signin')}
//               className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'signin' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
//               Sign In
//             </button>
//             <button type="button" onClick={() => handleTabSwitch('signup')}
//               className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'signup' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
//               Create Account
//             </button>
//             <button type="button" onClick={() => handleTabSwitch('admin')}
//               className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'admin' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
//               Admin
//             </button>
//           </div>

//           <form onSubmit={handleAuth} className="space-y-4">
//             {activeAuthTab === 'signup' && (
//               <div>
//                 <label className="text-[11px] font-bold uppercase text-slate-500">Full Name</label>
//                 <input type="text" placeholder="Enter your full name" required
//                   className="w-full p-3.5 border rounded-xl bg-slate-50 text-sm mt-1"
//                   onChange={e => setFormData({ ...formData, name: e.target.value })} />
//               </div>
//             )}

//             {activeAuthTab !== 'admin' && (
//               <div>
//                 <label className="text-[11px] font-bold uppercase text-slate-500">Continue As</label>
//                 <div className="grid grid-cols-2 gap-2 mt-1">
//                   <button type="button" onClick={() => setFormData({ ...formData, role: 'freelancer' })}
//                     className={`py-2.5 rounded-xl text-xs font-bold border transition ${formData.role === 'freelancer' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-slate-50 text-slate-600'}`}>
//                     Freelancer (Work)
//                   </button>
//                   <button type="button" onClick={() => setFormData({ ...formData, role: 'client' })}
//                     className={`py-2.5 rounded-xl text-xs font-bold border transition ${formData.role === 'client' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-slate-50 text-slate-600'}`}>
//                     Client (Hire)
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className="text-[11px] font-bold uppercase text-slate-500">Email</label>
//               <input type="email" placeholder="example@gmail.com" required
//                 className="w-full p-3.5 border rounded-xl bg-slate-50 text-sm mt-1"
//                 onChange={e => setFormData({ ...formData, email: e.target.value })} />
//             </div>

//             <div>
//               <label className="text-[11px] font-bold uppercase text-slate-500">Password</label>
//               <div className="relative mt-1">
//                 <input type={showPassword ? 'text' : 'password'} placeholder="••••••••••••" required
//                   className="w-full p-3.5 pr-11 border rounded-xl bg-slate-50 text-sm"
//                   onChange={e => setFormData({ ...formData, password: e.target.value })} />
//                 <button type="button" onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700">
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 rounded-xl text-sm transition shadow-lg shadow-emerald-600/20">
//               {activeAuthTab === 'signup' ? 'Create Account' : activeAuthTab === 'admin' ? 'Sign In as Admin' : 'Sign In'}
//             </button>
//           </form>

//           {activeAuthTab === 'signin' && (
//             <div className="text-center mt-4">
//               <button type="button" onClick={() => setShowForgotModal(true)}
//                 className="text-xs font-bold text-emerald-600 hover:underline">
//                 Forgot your password?
//               </button>
//             </div>
//           )}

//           {activeAuthTab === 'admin' && (
//             <div className="mt-4 p-2.5 bg-slate-100 rounded-xl text-xs text-center text-slate-500">
//               Default Admin: <b>admin@rozgarmarkaz.com</b>
//             </div>
//           )}

//           {activeAuthTab !== 'admin' && (
//             <>
//               <div className="flex items-center gap-3 my-5">
//                 <div className="h-px bg-slate-200 flex-1"></div>
//                 <span className="text-[11px] font-bold text-slate-400 uppercase">OR</span>
//                 <div className="h-px bg-slate-200 flex-1"></div>
//               </div>

//               <button type="button" onClick={enterGuestMode}
//                 className="w-full border-2 border-slate-200 hover:border-emerald-600 text-slate-800 font-bold py-3 rounded-xl text-xs transition">
//                 Continue in Guest Mode (Browse Only)
//               </button>
//               <p className="text-[11px] text-center text-slate-400 mt-2">
//                 Guests can browse everything. Signing in is required to apply or post jobs.
//               </p>
//             </>
//           )}
//         </div>
//       </div>

//       {showForgotModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 text-slate-900">
//           <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
//             <h3 className="text-lg font-black flex items-center gap-2"><KeyRound className="w-5 h-5 text-emerald-600" /> Reset Password</h3>
//             <form onSubmit={onResetSubmit} className="space-y-3">
//               <input type="email" placeholder="Enter your registered email" required value={resetEmail}
//                 onChange={e => setResetEmail(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
//               <input type="password" placeholder="Enter new password" required value={resetNewPass}
//                 onChange={e => setResetNewPass(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
//               <div className="flex justify-end gap-2 pt-2">
//                 <button type="button" onClick={() => setShowForgotModal(false)} className="px-4 py-2 text-xs text-gray-500 font-bold">Cancel</button>
//                 <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Update Password</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       <footer className="text-center py-4 text-xs text-slate-600 border-t border-slate-900">
//         © 2026 Rozgar Markaz — Enterprise Freelancing Platform
//       </footer>
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { Briefcase, Eye, EyeOff, KeyRound } from 'lucide-react';

export default function AuthScreen({
  isLogin, setIsLogin, formData, setFormData, handleAuth, enterGuestMode, handleForgotPassword
}) {
  const [activeAuthTab, setActiveAuthTab] = useState(isLogin ? 'signin' : 'signup');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');

  useEffect(() => {
    if (isLogin && activeAuthTab === 'signup') {
      setActiveAuthTab('signin');
    }
  }, [isLogin, activeAuthTab]);

  const handleTabSwitch = (tab) => {
    setActiveAuthTab(tab);
    if (tab === 'signin') {
      setIsLogin(true);
      if (formData.role === 'admin') setFormData({ ...formData, role: 'freelancer' });
    } else if (tab === 'signup') {
      setIsLogin(false);
      setFormData({ ...formData, role: 'freelancer' });
    } else if (tab === 'admin') {
      setIsLogin(true);
      setFormData({ ...formData, role: 'admin' });
    }
  };

  const onResetSubmit = (e) => {
    e.preventDefault();
    handleForgotPassword(resetEmail, resetNewPass);
    setShowForgotModal(false);
    setResetEmail('');
    setResetNewPass('');
  };
    return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-white">
      <header className="border-b border-slate-800 px-6 sm:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-2 rounded-lg text-slate-950"><Briefcase className="w-6 h-6" /></div>
          <span className="text-2xl font-black">Rozgar<span className="text-emerald-400">Markaz</span></span>
        </div>
        <div className="text-xs sm:text-sm text-slate-400 hidden sm:block">Pakistan's #1 AI Freelancing Marketplace</div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center p-6 sm:p-8">
        <div className="space-y-6">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase">
            One Account • Dual Mode Access
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            Work as a <span className="text-emerald-400">Freelancer</span> or Hire as a <span className="text-teal-300">Client</span>.
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Switch roles anytime with a single email. Smart bid negotiation, real-time order chat, AI proposals & secure escrow.
          </p>
        </div>

        <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full mx-auto">
          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1.5 rounded-2xl mb-6">
            <button type="button" onClick={() => handleTabSwitch('signin')}
              className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'signin' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
              Sign In
            </button>
            <button type="button" onClick={() => handleTabSwitch('signup')}
              className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'signup' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
              Create Account
            </button>
            <button type="button" onClick={() => handleTabSwitch('admin')}
              className={`py-2.5 rounded-xl text-xs font-black transition ${activeAuthTab === 'admin' ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'}`}>
              Admin
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {activeAuthTab === 'signup' && (
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Full Name</label>
                <input type="text" placeholder="Enter your full name" required
                  className="w-full p-3.5 border rounded-xl bg-slate-50 text-sm mt-1"
                  onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
            )}

            {activeAuthTab !== 'admin' && (
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500">Continue As</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button type="button" onClick={() => setFormData({ ...formData, role: 'freelancer' })}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition ${formData.role === 'freelancer' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-slate-50 text-slate-600'}`}>
                    Freelancer (Work)
                  </button>
                  <button type="button" onClick={() => setFormData({ ...formData, role: 'client' })}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition ${formData.role === 'client' ? 'bg-emerald-50 border-emerald-600 text-emerald-800' : 'bg-slate-50 text-slate-600'}`}>
                    Client (Hire)
                  </button>
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Email</label>
              <input type="email" placeholder="example@gmail.com" required
                className="w-full p-3.5 border rounded-xl bg-slate-50 text-sm mt-1"
                onChange={e => setFormData({ ...formData, email: e.target.value })} />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase text-slate-500">Password</label>
              <div className="relative mt-1">
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••••••" required
                  className="w-full p-3.5 pr-11 border rounded-xl bg-slate-50 text-sm"
                  onChange={e => setFormData({ ...formData, password: e.target.value })} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-700">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 rounded-xl text-sm transition shadow-lg shadow-emerald-600/20">
              {activeAuthTab === 'signup' ? 'Create Account' : activeAuthTab === 'admin' ? 'Sign In as Admin' : 'Sign In'}
            </button>
          </form>

          {activeAuthTab === 'signin' && (
            <div className="text-center mt-4">
              <button type="button" onClick={() => setShowForgotModal(true)}
                className="text-xs font-bold text-emerald-600 hover:underline">
                Forgot your password?
              </button>
            </div>
          )}

          {activeAuthTab === 'admin' && (
            <div className="mt-4 p-2.5 bg-slate-100 rounded-xl text-xs text-center text-slate-500">
              Default Admin: <b>admin@rozgarmarkaz.com</b>
            </div>
          )}

          {activeAuthTab !== 'admin' && (
            <>
              <div className="flex items-center gap-3 my-5">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-[11px] font-bold text-slate-400 uppercase">OR</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              <button type="button" onClick={enterGuestMode}
                className="w-full border-2 border-slate-200 hover:border-emerald-600 text-slate-800 font-bold py-3 rounded-xl text-xs transition">
                Continue in Guest Mode (Browse Only)
              </button>
              <p className="text-[11px] text-center text-slate-400 mt-2">
                Guests can browse everything. Signing in is required to apply or post jobs.
              </p>
            </>
          )}
        </div>
      </div>

      {showForgotModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 text-slate-900">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-black flex items-center gap-2"><KeyRound className="w-5 h-5 text-emerald-600" /> Reset Password</h3>
            <form onSubmit={onResetSubmit} className="space-y-3">
              <input type="email" placeholder="Enter your registered email" required value={resetEmail}
                onChange={e => setResetEmail(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
              <input type="password" placeholder="Enter new password" required value={resetNewPass}
                onChange={e => setResetNewPass(e.target.value)} className="w-full p-3 border rounded-xl text-sm" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowForgotModal(false)} className="px-4 py-2 text-xs text-gray-500 font-bold">Cancel</button>
                <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Update Password</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center py-4 text-xs text-slate-600 border-t border-slate-900">
        © 2026 Rozgar Markaz — Enterprise Freelancing Platform
      </footer>
    </div>
  );
}
