// // import React, { useState, useEffect, useRef } from 'react';
// // import axios from 'axios';
// // import { Video, PhoneOff, PhoneCall } from 'lucide-react';

// // const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

// // export default function VideoCallOverlay({ user, jobs, activeCallSession, setActiveCallSession, showToast, refreshJobs }) {
// //   const [declinedRoom, setDeclinedRoom] = useState('');
// //   const sawServerTrueRef = useRef(false);

// //   if (!user || user.isGuest || user.role === 'admin') return null;

// //   const myContracts = jobs.filter(
// //     j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
// //   );

// //   const incomingCallJob = myContracts.find(
// //     j => j.activeCall?.isActive &&
// //          j.activeCall?.callerId !== user._id &&
// //          j.activeCall?.roomName !== declinedRoom &&
// //          activeCallSession?.roomName !== j.activeCall?.roomName
// //   );

// //   useEffect(() => {
// //     if (!activeCallSession) {
// //       sawServerTrueRef.current = false;
// //       return;
// //     }
// //     const job = jobs.find(j => j._id === activeCallSession.jobId);
// //     if (!job || !job.activeCall) return;

// //     if (job.activeCall.isActive === true && job.activeCall.roomName === activeCallSession.roomName) {
// //       sawServerTrueRef.current = true;
// //     } else if (sawServerTrueRef.current && job.activeCall.isActive === false) {
// //       setActiveCallSession(null);
// //       if (showToast) showToast('Call ended by other user');
// //     }
// //   }, [jobs, activeCallSession]);

// //   const handleAccept = (job) => {
// //     sawServerTrueRef.current = true;
// //     setActiveCallSession({
// //       jobId: job._id,
// //       roomName: job.activeCall.roomName,
// //       title: job.title,
// //       otherName: job.activeCall.callerName,
// //       serverSynced: true
// //     });
// //   };

// //   const handleDecline = async (job) => {
// //     setDeclinedRoom(job.activeCall.roomName);
// //     try {
// //       await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
// //       if (refreshJobs) refreshJobs();
// //     } catch (e) {}
// //   };

// //   const handleEndCall = async () => {
// //     const jid = activeCallSession?.jobId;
// //     sawServerTrueRef.current = false;
// //     setActiveCallSession(null);
// //     if (jid) {
// //       try {
// //         await axios.post(`${API_URL}/jobs/${jid}/call/end`);
// //         if (refreshJobs) refreshJobs();
// //       } catch (e) {}
// //     }
// //     if (showToast) showToast('Video Call Ended');
// //   };
// //   const buildCallIframeUrl = () => {
// //     if (!activeCallSession) return '';
// //     const cleanRoom = encodeURIComponent(activeCallSession.roomName);
// //     const cleanLabel = encodeURIComponent(user.name || 'User');
// //     return 'https://' + 'vdo.ninja/?room=' + cleanRoom + '&label=' + cleanLabel + '&webcam&autostart&cleanoutput';
// //   };

// //   return (
// //     <>
// //       {incomingCallJob && (
// //         <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
// //           <div className="bg-slate-900 border border-emerald-500/40 text-white rounded-3xl p-7 max-w-sm w-full text-center space-y-5 shadow-2xl">
// //             <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto animate-bounce">
// //               <Video className="w-8 h-8 text-emerald-400" />
// //             </div>
// //             <div>
// //               <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Incoming Video Call</span>
// //               <h3 className="text-xl font-black mt-1">{incomingCallJob.activeCall.callerName}</h3>
// //               <p className="text-xs text-slate-400 mt-1">Order: {incomingCallJob.title}</p>
// //             </div>
// //             <div className="flex gap-3 pt-2">
// //               <button type="button" onClick={() => handleDecline(incomingCallJob)}
// //                 className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
// //                 <PhoneOff className="w-4 h-4" /> Decline
// //               </button>
// //               <button type="button" onClick={() => handleAccept(incomingCallJob)}
// //                 className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
// //                 <PhoneCall className="w-4 h-4" /> Accept
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {activeCallSession && (
// //         <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 z-50">
// //           <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
// //             <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
// //               <div className="flex items-center gap-2.5">
// //                 <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
// //                 <div>
// //                   <p className="text-sm font-black">{activeCallSession.otherName}</p>
// //                   <p className="text-[11px] text-emerald-400 font-bold">Live Video Call • {activeCallSession.title}</p>
// //                 </div>
// //               </div>
// //               <button type="button" onClick={handleEndCall}
// //                 className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
// //                 <PhoneOff className="w-4 h-4" /> End Call
// //               </button>
// //             </div>
// //             <iframe
// //               title="RozgarMarkaz Live Call"
// //               src={buildCallIframeUrl()}
// //               allow="camera; microphone; fullscreen; display-capture; autoplay"
// //               className="w-full h-[460px] sm:h-[520px] border-0 bg-black"
// //             />
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }







// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import { Video, PhoneOff, PhoneCall } from 'lucide-react';

// const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

// export default function VideoCallOverlay({ user, jobs, activeCallSession, setActiveCallSession, showToast, refreshJobs }) {
//   const [declinedRoom, setDeclinedRoom] = useState('');
//   const sawServerTrueRef = useRef(false);

//   const isEligible = Boolean(user && !user.isGuest && user.role !== 'admin');

//   const myContracts = isEligible
//     ? jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open')
//     : [];

//   const incomingCallJob = myContracts.find(
//     j => j.activeCall?.isActive &&
//          j.activeCall?.callerId !== user?._id &&
//          j.activeCall?.roomName !== declinedRoom &&
//          activeCallSession?.roomName !== j.activeCall?.roomName
//   );

//   useEffect(() => {
//     if (!activeCallSession) {
//       sawServerTrueRef.current = false;
//       return;
//     }
//     const job = jobs.find(j => j._id === activeCallSession.jobId);
//     if (!job || !job.activeCall) return;

//     if (job.activeCall.isActive === true && job.activeCall.roomName === activeCallSession.roomName) {
//       sawServerTrueRef.current = true;
//     } else if (sawServerTrueRef.current && job.activeCall.isActive === false) {
//       setActiveCallSession(null);
//       if (showToast) showToast('Call ended by other user');
//     }
//   }, [jobs, activeCallSession]);

//   if (!isEligible) return null;

//   const handleAccept = (job) => {
//     sawServerTrueRef.current = true;
//     setActiveCallSession({
//       jobId: job._id,
//       roomName: job.activeCall.roomName,
//       title: job.title,
//       otherName: job.activeCall.callerName,
//       serverSynced: true
//     });
//   };

//   const handleDecline = async (job) => {
//     setDeclinedRoom(job.activeCall.roomName);
//     try {
//       await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
//       if (refreshJobs) refreshJobs();
//     } catch (e) {}
//   };

//   const handleEndCall = async () => {
//     const jid = activeCallSession?.jobId;
//     sawServerTrueRef.current = false;
//     setActiveCallSession(null);
//     if (jid) {
//       try {
//         await axios.post(`${API_URL}/jobs/${jid}/call/end`);
//         if (refreshJobs) refreshJobs();
//       } catch (e) {}
//     }
//     if (showToast) showToast('Video Call Ended');
//   };
//   const buildCallIframeUrl = () => {
//     if (!activeCallSession) return '';
//     const cleanRoom = encodeURIComponent(activeCallSession.roomName);
//     const cleanLabel = encodeURIComponent(user.name || 'User');
//     return 'https://' + 'vdo.ninja/?room=' + cleanRoom + '&label=' + cleanLabel + '&webcam&autostart&cleanoutput';
//   };

//   return (
//     <>
//       {incomingCallJob && (
//         <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
//           <div className="bg-slate-900 border border-emerald-500/40 text-white rounded-3xl p-7 max-w-sm w-full text-center space-y-5 shadow-2xl">
//             <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto animate-bounce">
//               <Video className="w-8 h-8 text-emerald-400" />
//             </div>
//             <div>
//               <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Incoming Video Call</span>
//               <h3 className="text-xl font-black mt-1">{incomingCallJob.activeCall.callerName}</h3>
//               <p className="text-xs text-slate-400 mt-1">Order: {incomingCallJob.title}</p>
//             </div>
//             <div className="flex gap-3 pt-2">
//               <button type="button" onClick={() => handleDecline(incomingCallJob)}
//                 className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneOff className="w-4 h-4" /> Decline
//               </button>
//               <button type="button" onClick={() => handleAccept(incomingCallJob)}
//                 className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneCall className="w-4 h-4" /> Accept
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {activeCallSession && (
//         <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 z-50">
//           <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
//             <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
//               <div className="flex items-center gap-2.5">
//                 <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
//                 <div>
//                   <p className="text-sm font-black">{activeCallSession.otherName}</p>
//                   <p className="text-[11px] text-emerald-400 font-bold">Live Video Call • {activeCallSession.title}</p>
//                 </div>
//               </div>
//               <button type="button" onClick={handleEndCall}
//                 className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
//                 <PhoneOff className="w-4 h-4" /> End Call
//               </button>
//             </div>
//             <iframe
//               title="RozgarMarkaz Live Call"
//               src={buildCallIframeUrl()}
//               allow="camera; microphone; fullscreen; display-capture; autoplay"
//               className="w-full h-[460px] sm:h-[520px] border-0 bg-black"
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


























// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import { Video, PhoneOff, PhoneCall } from 'lucide-react';

// const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

// export default function VideoCallOverlay({ user, jobs, activeCallSession, setActiveCallSession, showToast, refreshJobs }) {
//   const [declinedRoom, setDeclinedRoom] = useState('');
//   const sawServerTrueRef = useRef(false);

//   const isEligible = Boolean(user && !user.isGuest && user.role !== 'admin');

//   const myContracts = isEligible
//     ? jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open')
//     : [];

//   const incomingCallJob = myContracts.find(
//     j => j.activeCall?.isActive &&
//          j.activeCall?.callerId !== user?._id &&
//          j.activeCall?.roomName !== declinedRoom &&
//          activeCallSession?.roomName !== j.activeCall?.roomName
//   );

//   useEffect(() => {
//     if (!activeCallSession) {
//       sawServerTrueRef.current = false;
//       return;
//     }
//     const job = jobs.find(j => j._id === activeCallSession.jobId);
//     if (!job || !job.activeCall) return;

//     if (job.activeCall.isActive === true && job.activeCall.roomName === activeCallSession.roomName) {
//       sawServerTrueRef.current = true;
//     } else if (sawServerTrueRef.current && job.activeCall.isActive === false) {
//       setActiveCallSession(null);
//       if (showToast) showToast('Call ended by other user');
//     }
//   }, [jobs, activeCallSession]);

//   if (!isEligible) return null;

//   const handleAccept = (job) => {
//     sawServerTrueRef.current = true;
//     setActiveCallSession({
//       jobId: job._id,
//       roomName: job.activeCall.roomName,
//       title: job.title,
//       otherName: job.activeCall.callerName,
//       serverSynced: true
//     });
//   };

//   const handleDecline = async (job) => {
//     setDeclinedRoom(job.activeCall.roomName);
//     try {
//       await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
//       if (refreshJobs) refreshJobs();
//     } catch (e) {}
//   };

//   const handleEndCall = async () => {
//     const jid = activeCallSession?.jobId;
//     sawServerTrueRef.current = false;
//     setActiveCallSession(null);
//     if (jid) {
//       try {
//         await axios.post(`${API_URL}/jobs/${jid}/call/end`);
//         if (refreshJobs) refreshJobs();
//       } catch (e) {}
//     }
//     if (showToast) showToast('Video Call Ended');
//   };
//   const buildCallIframeUrl = () => {
//     if (!activeCallSession) return '';
//     const cleanRoom = encodeURIComponent(activeCallSession.roomName);
//     const cleanLabel = encodeURIComponent(user.name || 'User');
//     return 'https://' + 'vdo.ninja/?room=' + cleanRoom + '&label=' + cleanLabel + '&webcam&autostart&pip&aec=1&ns=1&agc=1&noheader';
//   };

//   return (
//     <>
//       {incomingCallJob && (
//         <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
//           <div className="bg-slate-900 border border-emerald-500/40 text-white rounded-3xl p-7 max-w-sm w-full text-center space-y-5 shadow-2xl">
//             <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto animate-bounce">
//               <Video className="w-8 h-8 text-emerald-400" />
//             </div>
//             <div>
//               <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Incoming Video Call</span>
//               <h3 className="text-xl font-black mt-1">{incomingCallJob.activeCall.callerName}</h3>
//               <p className="text-xs text-slate-400 mt-1">Order: {incomingCallJob.title}</p>
//             </div>
//             <div className="flex gap-3 pt-2">
//               <button type="button" onClick={() => handleDecline(incomingCallJob)}
//                 className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneOff className="w-4 h-4" /> Decline
//               </button>
//               <button type="button" onClick={() => handleAccept(incomingCallJob)}
//                 className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneCall className="w-4 h-4" /> Accept
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {activeCallSession && (
//         <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 z-50">
//           <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
//             <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
//               <div className="flex items-center gap-2.5">
//                 <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
//                 <div>
//                   <p className="text-sm font-black">{activeCallSession.otherName}</p>
//                   <p className="text-[11px] text-emerald-400 font-bold">Live Video Call • {activeCallSession.title}</p>
//                 </div>
//               </div>
//               <button type="button" onClick={handleEndCall}
//                 className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
//                 <PhoneOff className="w-4 h-4" /> End Call
//               </button>
//             </div>
//             <iframe
//               title="RozgarMarkaz Live Call"
//               src={buildCallIframeUrl()}
//               allow="camera; microphone; fullscreen; display-capture; autoplay"
//               className="w-full h-[460px] sm:h-[520px] border-0 bg-black"
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
















import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Video, PhoneOff, PhoneCall } from 'lucide-react';

const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

export default function VideoCallOverlay({ user, jobs, activeCallSession, setActiveCallSession, showToast, refreshJobs }) {
  const [declinedRoom, setDeclinedRoom] = useState('');
  const sawServerTrueRef = useRef(false);

  const isEligible = Boolean(user && !user.isGuest && user.role !== 'admin');

  const myContracts = isEligible
    ? jobs.filter(j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open')
    : [];

  const incomingCallJob = myContracts.find(
    j => j.activeCall?.isActive &&
         j.activeCall?.callerId !== user?._id &&
         j.activeCall?.roomName !== declinedRoom &&
         activeCallSession?.roomName !== j.activeCall?.roomName
  );

  useEffect(() => {
    if (!activeCallSession) {
      sawServerTrueRef.current = false;
      return;
    }
    const job = jobs.find(j => j._id === activeCallSession.jobId);
    if (!job || !job.activeCall) return;

    if (job.activeCall.isActive === true && job.activeCall.roomName === activeCallSession.roomName) {
      sawServerTrueRef.current = true;
    } else if (sawServerTrueRef.current && job.activeCall.isActive === false) {
      setActiveCallSession(null);
      if (showToast) showToast('Call ended by other user');
    }
  }, [jobs, activeCallSession]);

  if (!isEligible) return null;

  const handleAccept = (job) => {
    sawServerTrueRef.current = true;
    setActiveCallSession({
      jobId: job._id,
      roomName: job.activeCall.roomName,
      title: job.title,
      otherName: job.activeCall.callerName,
      serverSynced: true
    });
  };

  const handleDecline = async (job) => {
    setDeclinedRoom(job.activeCall.roomName);
    try {
      await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
      if (refreshJobs) refreshJobs();
    } catch (e) {}
  };

  const handleEndCall = async () => {
    const jid = activeCallSession?.jobId;
    sawServerTrueRef.current = false;
    setActiveCallSession(null);
    if (jid) {
      try {
        await axios.post(`${API_URL}/jobs/${jid}/call/end`);
        if (refreshJobs) refreshJobs();
      } catch (e) {}
    }
    if (showToast) showToast('Video Call Ended');
  };
  // const buildCallIframeUrl = () => {
  //   if (!activeCallSession) return '';
  //   const cleanRoom = encodeURIComponent(activeCallSession.roomName);
  //   const cleanLabel = encodeURIComponent(user.name || 'User');
  //   return 'https://' + 'vdo.ninja/?room=' + cleanRoom + '&label=' + cleanLabel + '&webcam&autostart&pip&aec=1&ns=1&agc=1&noheader';
  // };
  const buildCallIframeUrl = () => {
    if (!activeCallSession) return '';
    const cleanRoom = encodeURIComponent(activeCallSession.roomName);
    const cleanLabel = encodeURIComponent(user.name || 'User');
  
    return 'https://jit.si' + cleanRoom + '#userInfo.displayName="' + cleanLabel + '"&config.prejoinPageEnabled=false&config.deeplinking.disabled=true';
  };


  return (
    <>
      {incomingCallJob && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-emerald-500/40 text-white rounded-3xl p-7 max-w-sm w-full text-center space-y-5 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <Video className="w-8 h-8 text-emerald-400" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Incoming Video Call</span>
              <h3 className="text-xl font-black mt-1">{incomingCallJob.activeCall.callerName}</h3>
              <p className="text-xs text-slate-400 mt-1">Order: {incomingCallJob.title}</p>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => handleDecline(incomingCallJob)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
                <PhoneOff className="w-4 h-4" /> Decline
              </button>
              <button type="button" onClick={() => handleAccept(incomingCallJob)}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
                <PhoneCall className="w-4 h-4" /> Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {activeCallSession && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-5 z-50">
          <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
            <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
                <div>
                  <p className="text-sm font-black">{activeCallSession.otherName}</p>
                  <p className="text-[11px] text-emerald-400 font-bold">Live Video Call • {activeCallSession.title}</p>
                </div>
              </div>
              <button type="button" onClick={handleEndCall}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
                <PhoneOff className="w-4 h-4" /> End Call
              </button>
            </div>
            <iframe
              title="RozgarMarkaz Live Call"
              src={buildCallIframeUrl()}
              allow="camera; microphone; fullscreen; display-capture; autoplay"
              className="w-full h-[460px] sm:h-[520px] border-0 bg-black"
            />
          </div>
        </div>
      )}
    </>
  );
}
