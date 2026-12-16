// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import Peer from 'peerjs';
// import { 
//   Send, ExternalLink, Upload, Download, FileText, Check, CheckCheck, 
//   Paperclip, X, Video, VideoOff, Mic, MicOff, Trash2, MoreVertical, PhoneOff, PhoneCall 
// } from 'lucide-react';

// const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

// const PEER_CONFIG = {
//   config: {
//     iceServers: [
//       { urls: 'stun:https://google.com' },
//       { urls: 'stun:https://google.com' },
//       { urls: 'stun:https://google.com' }
//     ]
//   }
// };

// export default function OrderRoom({ 
//   user, jobs, activeOrderJob, setActiveOrderJob, 
//   chatMessage, setChatMessage, sendMessage, 
//   deliveryUrl, setDeliveryUrl, deliverWork, setPaymentModalJob,
//   seenMsgsByJob = {}, onMarkJobMsgsSeen, showToast, askConfirm, refreshJobs
// }) {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [chatAttachment, setChatAttachment] = useState(null);
//   const [sendingAttachment, setSendingAttachment] = useState(false);
//   const [liveBannerVisible, setLiveBannerVisible] = useState(false);
//   const [unreadSnapshotCount, setUnreadSnapshotCount] = useState(0);
//   const [msgMenu, setMsgMenu] = useState(null);

//   // WhatsApp-style Direct WebRTC Video Call States
//   const [inCallRoom, setInCallRoom] = useState(null);
//   const [declinedCallRoom, setDeclinedCallRoom] = useState('');
//   const [micMuted, setMicMuted] = useState(false);
//   const [camOff, setCamOff] = useState(false);
//   const [callStatusText, setCallStatusText] = useState('Calling...');
//   const [isRemoteConnected, setIsRemoteConnected] = useState(false);

//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const localStreamRef = useRef(null);
//   const remoteStreamRef = useRef(null);
//   const peerRef = useRef(null);
//   const retryIntervalRef = useRef(null);

//   const prevMsgCountRef = useRef(0);
//   const chatContainerRef = useRef(null);
//   const firstUnreadRef = useRef(null);
//   const lastScrolledJobIdRef = useRef(null);

//   const myContracts = jobs.filter(
//     j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
//   );

//   const incomingCallJob = myContracts.find(
//     j => j.activeCall?.isActive &&
//          j.activeCall?.callerId !== user._id &&
//          j.activeCall?.roomName !== declinedCallRoom &&
//          inCallRoom?.roomName !== j.activeCall?.roomName
//   );
//   const isFromMe = (m) => (m.senderId ? m.senderId === user._id : m.senderName === user.name);
//   const isVisibleToMe = (m) => !(m.deletedFor || []).includes(user._id);

//   const getUnreadCountForJob = (job) => {
//     const incoming = (job.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m));
//     const seen = seenMsgsByJob[job._id] || 0;
//     return Math.max(0, incoming.length - seen);
//   };

//   const cleanupMediaAndPeer = () => {
//     if (retryIntervalRef.current) {
//       clearInterval(retryIntervalRef.current);
//       retryIntervalRef.current = null;
//     }
//     if (localStreamRef.current) {
//       localStreamRef.current.getTracks().forEach(t => t.stop());
//       localStreamRef.current = null;
//     }
//     remoteStreamRef.current = null;
//     if (peerRef.current) {
//       peerRef.current.destroy();
//       peerRef.current = null;
//     }
//     setMicMuted(false);
//     setCamOff(false);
//     setIsRemoteConnected(false);
//   };

//   // Attach streams reliably whenever call modal renders
//   useEffect(() => {
//     if (!inCallRoom) return;
//     if (localVideoRef.current && localStreamRef.current) {
//       localVideoRef.current.srcObject = localStreamRef.current;
//     }
//     if (remoteVideoRef.current && remoteStreamRef.current) {
//       remoteVideoRef.current.srcObject = remoteStreamRef.current;
//     }
//   }, [inCallRoom, isRemoteConnected, callStatusText]);

//   // Auto-end call on this side if OTHER user cuts/declines
//   useEffect(() => {
//     if (!inCallRoom) return;
//     const syncedJob = jobs.find(j => j._id === inCallRoom.jobId);
//     if (syncedJob && syncedJob.activeCall && syncedJob.activeCall.isActive === false) {
//       cleanupMediaAndPeer();
//       setInCallRoom(null);
//       if (showToast) showToast('Call ended');
//     }
//   }, [jobs, inCallRoom]);

//   useEffect(() => {
//     return () => cleanupMediaAndPeer();
//   }, []);

//   const attachRemoteStream = (remoteStream) => {
//     remoteStreamRef.current = remoteStream;
//     setIsRemoteConnected(true);
//     setCallStatusText('Connected');
//     if (retryIntervalRef.current) {
//       clearInterval(retryIntervalRef.current);
//       retryIntervalRef.current = null;
//     }
//     setTimeout(() => {
//       if (remoteVideoRef.current) {
//         remoteVideoRef.current.srcObject = remoteStream;
//         remoteVideoRef.current.play().catch(() => {});
//       }
//     }, 100);
//   };
//   const setupWebRTCCall = async (roomName, isCaller) => {
//     try {
//       setCallStatusText(isCaller ? 'Ringing...' : 'Connecting camera & mic...');
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
//       localStreamRef.current = stream;
//       if (localVideoRef.current) {
//         localVideoRef.current.srcObject = stream;
//         localVideoRef.current.play().catch(() => {});
//       }

//       const myPeerId = `${roomName}_${isCaller ? 'caller' : 'callee'}`;
//       const targetPeerId = `${roomName}_${isCaller ? 'callee' : 'caller'}`;

//       const peer = new Peer(myPeerId, PEER_CONFIG);
//       peerRef.current = peer;

//       const tryCallingPeer = () => {
//         if (!peerRef.current || peerRef.current.destroyed) return;
//         const call = peerRef.current.call(targetPeerId, stream);
//         if (call) {
//           call.on('stream', (remoteStream) => attachRemoteStream(remoteStream));
//         }
//       };

//       peer.on('open', () => {
//         if (!isCaller) {
//           setCallStatusText('Connecting to caller...');
//           tryCallingPeer();
//           retryIntervalRef.current = setInterval(() => {
//             if (!remoteStreamRef.current) tryCallingPeer();
//           }, 2000);
//         }
//       });

//       peer.on('call', (incomingCall) => {
//         incomingCall.answer(stream);
//         incomingCall.on('stream', (remoteStream) => attachRemoteStream(remoteStream));
//       });
//     } catch (err) {
//       setCallStatusText('Camera/Mic Permission Blocked!');
//       if (showToast) showToast('Browser mein Camera & Mic permission allow karein!', 'error');
//     }
//   };

//   const startInAppVideoCall = async () => {
//     if (!activeOrderJob) return;
//     const otherPersonName = activeOrderJob.clientId?._id === user._id
//       ? (activeOrderJob.assignedFreelancer?.name || 'Freelancer')
//       : (activeOrderJob.clientId?.name || 'Client');

//     const roomName = `rmcall_${activeOrderJob._id.slice(-8)}_${Date.now().toString().slice(-5)}`;
//     setCallStatusText('Calling...');
//     setInCallRoom({
//       jobId: activeOrderJob._id,
//       roomName,
//       title: activeOrderJob.title,
//       otherName: otherPersonName,
//       isCaller: true
//     });

//     try {
//       await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/call/start`, {
//         callerId: user._id,
//         callerName: user.name,
//         roomName
//       });
//       await sendMessage(null, `📞 ${user.name} started a live video call.`);
//       if (refreshJobs) refreshJobs();
//       setupWebRTCCall(roomName, true);
//     } catch (e) {
//       cleanupMediaAndPeer();
//       setInCallRoom(null);
//       if (showToast) showToast('Could not start call', 'error');
//     }
//   };
//   const acceptIncomingCall = (job) => {
//     setActiveOrderJob(job);
//     const roomName = job.activeCall.roomName;
//     setCallStatusText('Connecting...');
//     setInCallRoom({
//       jobId: job._id,
//       roomName,
//       title: job.title,
//       otherName: job.activeCall.callerName,
//       isCaller: false
//     });
//     setupWebRTCCall(roomName, false);
//   };

//   const declineIncomingCall = async (job) => {
//     setDeclinedCallRoom(job.activeCall.roomName);
//     try {
//       await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
//       if (refreshJobs) refreshJobs();
//     } catch (e) {}
//   };

//   const endInAppVideoCall = async () => {
//     const currentJobId = inCallRoom?.jobId || activeOrderJob?._id;
//     cleanupMediaAndPeer();
//     setInCallRoom(null);
//     if (currentJobId) {
//       try {
//         await axios.post(`${API_URL}/jobs/${currentJobId}/call/end`);
//         if (refreshJobs) refreshJobs();
//       } catch (e) {}
//     }
//     if (showToast) showToast('Video Call Ended');
//   };

//   const toggleMic = () => {
//     if (!localStreamRef.current) return;
//     localStreamRef.current.getAudioTracks().forEach(track => {
//       track.enabled = !track.enabled;
//       setMicMuted(!track.enabled);
//     });
//   };

//   const toggleCamera = () => {
//     if (!localStreamRef.current) return;
//     localStreamRef.current.getVideoTracks().forEach(track => {
//       track.enabled = !track.enabled;
//       setCamOff(!track.enabled);
//     });
//   };

//   const handleSelectOrder = (job) => {
//     lastScrolledJobIdRef.current = null;
//     firstUnreadRef.current = null;
//     setLiveBannerVisible(false);
//     setChatAttachment(null);
//     setMsgMenu(null);

//     const incoming = (job.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m));
//     const seenBeforeOpen = seenMsgsByJob[job._id] || 0;
//     setUnreadSnapshotCount(seenBeforeOpen);

//     setActiveOrderJob(job);
//     prevMsgCountRef.current = (job.messages || []).filter(isVisibleToMe).length;

//     if (onMarkJobMsgsSeen && incoming.length > seenBeforeOpen) {
//       onMarkJobMsgsSeen(job._id, incoming.length);
//     }
//   };
//   useEffect(() => {
//     const closeMenu = () => setMsgMenu(null);
//     window.addEventListener('click', closeMenu);
//     return () => window.removeEventListener('click', closeMenu);
//   }, []);

//   useEffect(() => {
//     if (!activeOrderJob) return;
//     const msgs = (activeOrderJob.messages || []).filter(isVisibleToMe);
//     if (msgs.length > prevMsgCountRef.current) {
//       const latestMsg = msgs[msgs.length - 1];
//       if (latestMsg && !isFromMe(latestMsg)) {
//         setLiveBannerVisible(true);
//         if (onMarkJobMsgsSeen) {
//           const incomingCount = msgs.filter(m => !isFromMe(m)).length;
//           onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
//         }
//         const timer = setTimeout(() => setLiveBannerVisible(false), 2000);
//         prevMsgCountRef.current = msgs.length;
//         return () => clearTimeout(timer);
//       }
//     }
//     prevMsgCountRef.current = msgs.length;
//   }, [activeOrderJob?.messages?.length, activeOrderJob?._id]);

//   useEffect(() => {
//     const container = chatContainerRef.current;
//     if (!container || !activeOrderJob) return;
//     if (firstUnreadRef.current && lastScrolledJobIdRef.current !== activeOrderJob._id) {
//       container.scrollTop = Math.max(0, firstUnreadRef.current.offsetTop - 24);
//       lastScrolledJobIdRef.current = activeOrderJob._id;
//     } else {
//       container.scrollTop = container.scrollHeight;
//       lastScrolledJobIdRef.current = activeOrderJob._id;
//     }
//   }, [activeOrderJob?._id, activeOrderJob?.messages?.length]);

//   const handleDeleteMessage = async (msgId, mode) => {
//     setMsgMenu(null);
//     if (!activeOrderJob || !msgId) return;
//     try {
//       await axios.delete(`${API_URL}/jobs/${activeOrderJob._id}/messages/${msgId}?userId=${user._id}&mode=${mode}`);
//       if (refreshJobs) refreshJobs();
//       if (showToast) showToast(mode === 'everyone' ? 'Message deleted for everyone' : 'Message deleted for you');
//     } catch (err) {
//       if (showToast) showToast(err.response?.data?.message || 'Delete failed', 'error');
//     }
//   };

//   const handleClearChat = () => {
//     if (!activeOrderJob) return;
//     askConfirm('Clear Entire Chat?', 'Yeh chat sirf aap ki screen se clear ho jayegi.', async () => {
//       try {
//         await axios.delete(`${API_URL}/jobs/${activeOrderJob._id}/messages?userId=${user._id}`);
//         if (refreshJobs) refreshJobs();
//         if (showToast) showToast('Chat cleared for you!');
//       } catch (err) {
//         if (showToast) showToast('Failed to clear chat', 'error');
//       }
//     }, 'Clear Chat', true);
//   };

//   const formatMessageTime = (msg) => {
//     if (msg.createdAt) {
//       const d = new Date(msg.createdAt);
//       if (!isNaN(d.getTime())) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     }
//     return msg.time || '';
//   };

//   const getDateLabel = (msg) => {
//     const d = msg.createdAt ? new Date(msg.createdAt) : new Date();
//     if (isNaN(d.getTime())) return 'Today';
//     const today = new Date();
//     const yesterday = new Date();
//     yesterday.setDate(today.getDate() - 1);
//     if (d.toDateString() === today.toDateString()) return 'Today';
//     if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
//     return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
//   };

//   const renderTicks = (status) => {
//     if (status === 'read') return <CheckCheck className="w-4 h-4 text-cyan-300 inline ml-1 font-bold" />;
//     if (status === 'delivered') return <CheckCheck className="w-4 h-4 text-emerald-200/80 inline ml-1" />;
//     return <Check className="w-3.5 h-3.5 text-emerald-200/70 inline ml-1" />;
//   };

//   const handleChatFilePick = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.size > 150 * 1024 * 1024) {
//       if (showToast) showToast('Chat file size 150MB se kam rakhein!', 'error');
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => setChatAttachment({ name: file.name, dataUrl: reader.result });
//     reader.readAsDataURL(file);
//     e.target.value = '';
//   };

//   const handleChatSubmit = async (e) => {
//     e.preventDefault();
//     firstUnreadRef.current = null;
//     if (!activeOrderJob) return;

//     if (chatAttachment) {
//       if (sendingAttachment) return;
//       setSendingAttachment(true);
//       const fileToSend = chatAttachment;
//       const caption = chatMessage.trim();
//       setChatAttachment(null);
//       setChatMessage('');

//       const now = new Date();
//       const packedText = `FILE:::${fileToSend.name}:::${fileToSend.dataUrl}:::${caption}`;
//       const tempMsg = {
//         senderId: user._id, senderName: user.name, senderRole: user.role,
//         text: packedText, status: 'sent',
//         time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//         createdAt: now.toISOString()
//       };
//       setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);

//       try {
//         await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
//           senderId: user._id, senderName: user.name, senderRole: user.role,
//           text: caption, fileName: fileToSend.name, fileData: fileToSend.dataUrl
//         });
//         if (refreshJobs) refreshJobs();
//       } catch (err) {
//         if (showToast) showToast('File send karne mein masla aaya!', 'error');
//       } finally {
//         setSendingAttachment(false);
//       }
//     } else {
//       if (!chatMessage.trim()) return;
//       sendMessage(e);
//     }

//     if (onMarkJobMsgsSeen) {
//       const incomingCount = (activeOrderJob.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m)).length;
//       setUnreadSnapshotCount(incomingCount);
//       onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.size > 150 * 1024 * 1024) {
//       if (showToast) showToast('File size 150MB se kam rakhein!', 'error');
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => {
//       setSelectedFile({ name: file.name, dataUrl: reader.result });
//       setDeliveryUrl(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };
//   const hasUploadedFile = activeOrderJob?.deliveryLink?.includes('|||');
//   const [uploadedFileName, uploadedFileData] = hasUploadedFile
//     ? activeOrderJob.deliveryLink.split('|||')
//     : [null, activeOrderJob?.deliveryLink];

//   const activeMsgs = (activeOrderJob?.messages || []).filter(isVisibleToMe);
//   let incomingCounter = 0;
//   const firstUnreadMsgIndex = activeMsgs.findIndex(m => {
//     if (!isFromMe(m)) {
//       incomingCounter += 1;
//       return incomingCounter > unreadSnapshotCount;
//     }
//     return false;
//   });

//   const renderMessageContent = (m, mine) => {
//     const rawText = m.text || '';
//     if (m.isDeletedForEveryone) return <span className="italic opacity-75 text-xs">🚫 This message was deleted</span>;
//     if (typeof rawText === 'string' && rawText.startsWith('FILE:::')) {
//       const parts = rawText.split(':::');
//       const fName = parts[1] || 'Attachment';
//       const fData = parts[2] || '#';
//       const caption = parts.slice(3).join(':::');
//       return (
//         <div className="space-y-2">
//           <a href={fData} download={fName}
//             className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition ${
//               mine ? 'bg-emerald-700/80 border-emerald-400/40 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
//             }`}>
//             <Download className="w-4 h-4 shrink-0" />
//             <span className="truncate max-w-[200px]">{fName}</span>
//           </a>
//           <span className={`block text-[9px] ${mine ? 'text-emerald-200' : 'text-gray-400'}`}>Auto-deletes after 3 days</span>
//           {caption && <p className="text-sm">{caption}</p>}
//         </div>
//       );
//     }
//     return <span>{rawText}</span>;
//   };

//   return (
//     <div className="space-y-4">
//       {/* RECEIVER INCOMING CALL POPUP */}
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
//               <button type="button" onClick={() => declineIncomingCall(incomingCallJob)}
//                 className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneOff className="w-4 h-4" /> Decline
//               </button>
//               <button type="button" onClick={() => acceptIncomingCall(incomingCallJob)}
//                 className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
//                 <PhoneCall className="w-4 h-4" /> Accept
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* CALLER & RECEIVER ACTIVE WHATSAPP CALL MODAL */}
//       {inCallRoom && (
//         <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 z-50">
//           <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
//             <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
//               <div className="flex items-center gap-2.5">
//                 <span className={`w-3 h-3 rounded-full ${isRemoteConnected ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`}></span>
//                 <div>
//                   <p className="text-sm font-black">{inCallRoom.otherName || inCallRoom.title}</p>
//                   <p className="text-[11px] text-emerald-400 font-bold">{callStatusText}</p>
//                 </div>
//               </div>
//               <span className="text-[11px] text-slate-400 hidden sm:inline">{inCallRoom.title}</span>
//             </div>

//             <div className="relative bg-black h-[380px] sm:h-[460px] flex items-center justify-center">
//               <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
//               {!isRemoteConnected && (
//                 <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-slate-950/70 space-y-3">
//                   <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center animate-pulse">
//                     <Video className="w-8 h-8 text-emerald-400" />
//                   </div>
//                   <p className="text-base font-black">{inCallRoom.otherName}</p>
//                   <p className="text-xs text-emerald-400 font-bold animate-pulse">{callStatusText}</p>
//                 </div>
//               )}

//               <div className="absolute bottom-4 right-4 w-32 h-24 sm:w-44 sm:h-32 rounded-2xl overflow-hidden border-2 border-emerald-400 bg-slate-900 shadow-2xl">
//                 <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
//               </div>
//             </div>

//             <div className="py-4 bg-slate-950 flex items-center justify-center gap-4">
//               <button type="button" onClick={toggleMic}
//                 className={`p-3.5 rounded-full text-xs font-bold transition ${micMuted ? 'bg-red-600 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}`}>
//                 {micMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
//               </button>
//               <button type="button" onClick={toggleCamera}
//                 className={`p-3.5 rounded-full text-xs font-bold transition ${camOff ? 'bg-red-600 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}`}>
//                 {camOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
//               </button>
//               <button type="button" onClick={endInAppVideoCall}
//                 className="bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-full text-xs font-black flex items-center gap-2 shadow-lg">
//                 <PhoneOff className="w-5 h-5" /> End Call
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="bg-white p-5 rounded-2xl shadow-sm border space-y-3 h-fit">
//           <h2 className="font-black text-lg">Messages & Orders</h2>
//           {myContracts.length === 0 && <p className="text-xs text-gray-400">No active orders yet.</p>}
//           {myContracts.map(job => {
//             const unreadCount = activeOrderJob?._id === job._id ? 0 : getUnreadCountForJob(job);
//             return (
//               <div key={job._id} onClick={() => handleSelectOrder(job)}
//                 className={`relative p-4 rounded-xl border cursor-pointer transition ${activeOrderJob?._id === job._id ? 'border-emerald-600 bg-emerald-50/50' : 'hover:bg-slate-50'}`}>
//                 <div className="flex justify-between items-start gap-2">
//                   <h3 className="font-bold text-sm">{job.title}</h3>
//                   <div className="flex items-center gap-1.5">
//                     {unreadCount > 0 && (
//                       <span className="bg-red-600 text-white text-[10px] font-black min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
//                         {unreadCount}
//                       </span>
//                     )}
//                     <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 text-white">{job.status}</span>
//                   </div>
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1">Agreed Budget: PKR {job.budget}</p>
//               </div>
//             );
//           })}
//         </div>

//         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
//           {!activeOrderJob ? (
//             <div className="text-center py-20 text-gray-400 text-sm">Select an order from the left to open Live Chat, Video Call & File Sharing.</div>
//           ) : (
//             <div className="space-y-5">
//               <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-3">
//                 <div>
//                   <h2 className="text-xl font-black">{activeOrderJob.title}</h2>
//                   <p className="text-xs text-gray-500">Client: {activeOrderJob.clientId?.name} • Freelancer: {activeOrderJob.assignedFreelancer?.name}</p>
//                 </div>
//                 <div className="flex items-center gap-2 flex-wrap">
//                   <button type="button" onClick={startInAppVideoCall}
//                     className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition">
//                     <Video className="w-4 h-4" /> Video Call
//                   </button>
//                   <button type="button" onClick={handleClearChat}
//                     className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition">
//                     <Trash2 className="w-3.5 h-3.5" /> Clear Chat
//                   </button>
//                   <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl text-xs font-bold uppercase">{activeOrderJob.status}</span>
//                 </div>
//               </div>

//               {liveBannerVisible && (
//                 <div className="bg-emerald-600 text-white text-center py-1.5 rounded-xl text-xs font-bold animate-pulse">↓ New Message Received ↓</div>
//               )}

//               <div ref={chatContainerRef} className="relative bg-slate-50 rounded-xl p-4 h-80 overflow-y-auto space-y-3 border scroll-smooth">
//                 {activeMsgs.length === 0 && <p className="text-xs text-center text-gray-400 mt-32">Start chatting or tap Video Call...</p>}
//                 {activeMsgs.map((m, i) => {
//                   const isFirstUnread = i === firstUnreadMsgIndex;
//                   const mine = isFromMe(m);
//                   const currentDate = getDateLabel(m);
//                   const prevDate = i > 0 ? getDateLabel(activeMsgs[i - 1]) : null;
//                   const showDateStrip = i === 0 || currentDate !== prevDate;
//                   const menuOpen = msgMenu === (m._id || i);

//                   return (
//                     <React.Fragment key={m._id || i}>
//                       {showDateStrip && (
//                         <div className="w-full flex justify-center my-2">
//                           <span className="bg-slate-200/90 text-slate-700 text-[10px] font-bold px-3 py-1 rounded-full">{currentDate}</span>
//                         </div>
//                       )}
//                       <div ref={isFirstUnread ? firstUnreadRef : null}
//                         onContextMenu={(e) => { if (m._id) { e.preventDefault(); e.stopPropagation(); setMsgMenu(m._id); } }}
//                         className={`relative flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
//                         <span className="text-[10px] text-gray-400 mb-0.5">{m.senderName} ({m.senderRole})</span>
//                         <div className={`group relative px-4 py-2 rounded-2xl text-sm max-w-md ${mine ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-800'}`}>
//                           {m._id && (
//                             <button type="button" onClick={(e) => { e.stopPropagation(); setMsgMenu(menuOpen ? null : m._id); }}
//                               className={`opacity-60 hover:opacity-100 absolute top-1.5 ${mine ? '-left-6 text-slate-500' : '-right-6 text-slate-500'} p-1`}>
//                               <MoreVertical className="w-3.5 h-3.5" />
//                             </button>
//                           )}
//                           {renderMessageContent(m, mine)}
//                           <span className={`block text-[9px] text-right mt-1 ${mine ? 'text-emerald-100' : 'text-gray-400'}`}>
//                             {formatMessageTime(m)}
//                             {mine && renderTicks(m.status)}
//                           </span>
//                           {menuOpen && (
//                             <div onClick={e => e.stopPropagation()}
//                               className={`absolute z-30 top-7 ${mine ? 'right-0' : 'left-0'} bg-white text-slate-800 border shadow-xl rounded-xl py-1.5 w-44 text-xs font-bold`}>
//                               <button type="button" onClick={() => handleDeleteMessage(m._id, 'me')}
//                                 className="w-full text-left px-3.5 py-2 hover:bg-slate-100 flex items-center gap-2 text-slate-700">
//                                 <Trash2 className="w-3.5 h-3.5" /> Delete for Me
//                               </button>
//                               {mine && !m.isDeletedForEveryone && (
//                                 <button type="button" onClick={() => handleDeleteMessage(m._id, 'everyone')}
//                                   className="w-full text-left px-3.5 py-2 hover:bg-red-50 flex items-center gap-2 text-red-600">
//                                   <Trash2 className="w-3.5 h-3.5" /> Delete for Everyone
//                                 </button>
//                               )}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </React.Fragment>
//                   );
//                 })}
//               </div>
//               {chatAttachment && (
//                 <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs">
//                   <span className="font-bold text-emerald-800 flex items-center gap-1.5 truncate">
//                     <FileText className="w-4 h-4 shrink-0" /> Attached: {chatAttachment.name}
//                   </span>
//                   <button type="button" onClick={() => setChatAttachment(null)} className="text-red-600 p-1"><X className="w-4 h-4" /></button>
//                 </div>
//               )}

//               <form onSubmit={handleChatSubmit} className="flex gap-2 items-center">
//                 <label className="cursor-pointer bg-slate-100 hover:bg-emerald-50 border border-slate-200 text-slate-700 p-3 rounded-xl">
//                   <Paperclip className="w-4 h-4" />
//                   <input type="file" className="hidden" onChange={handleChatFilePick} />
//                 </label>
//                 <input type="text" placeholder="Type a message..." className="flex-1 p-3 border rounded-xl text-sm"
//                   value={chatMessage} onChange={e => setChatMessage(e.target.value)} />
//                 <button disabled={sendingAttachment || (!chatMessage.trim() && !chatAttachment)}
//                   className="bg-slate-900 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-1 text-sm">
//                   <Send className="w-4 h-4" /> Send
//                 </button>
//               </form>

//               <div className="border-t pt-4 space-y-3">
//                 {user.role === 'freelancer' && activeOrderJob.status === 'in-progress' && (
//                   <form onSubmit={(e) => { e.preventDefault(); deliverWork(e, activeOrderJob._id, selectedFile?.name); setSelectedFile(null); }}
//                     className="bg-slate-50 p-4 rounded-2xl border space-y-3">
//                     <p className="text-xs font-bold text-slate-700 uppercase">Submit Completed Work</p>
//                     <div className="flex flex-col sm:flex-row gap-3">
//                       <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
//                         <Upload className="w-4 h-4" />
//                         {selectedFile ? selectedFile.name : 'Choose Project File (Max 150MB)'}
//                         <input type="file" className="hidden" onChange={handleFileChange} />
//                       </label>
//                       <input type="text" placeholder="Or paste GitHub / Drive URL..." className="flex-1 p-3 border rounded-xl text-xs bg-white"
//                         value={selectedFile ? '' : deliveryUrl} onChange={e => { setSelectedFile(null); setDeliveryUrl(e.target.value); }} />
//                     </div>
//                     <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2.5 rounded-xl font-bold text-xs">
//                       Deliver Completed Work Now
//                     </button>
//                   </form>
//                 )}

//                 {activeOrderJob.deliveryLink && (
//                   <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
//                     <div>
//                       <p className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1"><FileText className="w-4 h-4" /> Delivered Work Attachment</p>
//                       {hasUploadedFile ? (
//                         <a href={uploadedFileData} download={uploadedFileName} className="mt-1.5 inline-flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
//                           <Download className="w-3.5 h-3.5" /> Download {uploadedFileName}
//                         </a>
//                       ) : (
//                         <a href={uploadedFileData} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline flex items-center gap-1 mt-1">
//                           {uploadedFileData} <ExternalLink className="w-3 h-3" />
//                         </a>
//                       )}
//                     </div>
//                     {user.role === 'client' && activeOrderJob.status !== 'completed' && (
//                       <button onClick={() => setPaymentModalJob(activeOrderJob)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//                         Approve, Pay & Rate (5★)
//                       </button>
//                     )}
//                   </div>
//                 )}

//                 {user.role === 'client' && activeOrderJob.status === 'in-progress' && (
//                   <button onClick={() => setPaymentModalJob(activeOrderJob)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//                     Release Payment & Rate Early
//                   </button>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }












import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Peer from 'peerjs';
import { 
  Send, ExternalLink, Upload, Download, FileText, Check, CheckCheck, 
  Paperclip, X, Video, VideoOff, Mic, MicOff, Trash2, MoreVertical, PhoneOff, PhoneCall 
} from 'lucide-react';

const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

export default function OrderRoom({ 
  user, jobs, activeOrderJob, setActiveOrderJob, 
  chatMessage, setChatMessage, sendMessage, 
  deliveryUrl, setDeliveryUrl, deliverWork, setPaymentModalJob,
  seenMsgsByJob = {}, onMarkJobMsgsSeen, showToast, askConfirm, refreshJobs
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [chatAttachment, setChatAttachment] = useState(null);
  const [sendingAttachment, setSendingAttachment] = useState(false);
  const [liveBannerVisible, setLiveBannerVisible] = useState(false);
  const [unreadSnapshotCount, setUnreadSnapshotCount] = useState(0);
  const [msgMenu, setMsgMenu] = useState(null);

  // WhatsApp-style Direct WebRTC Video Call States
  const [inCallRoom, setInCallRoom] = useState(null);
  const [declinedCallRoom, setDeclinedCallRoom] = useState('');
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [callStatusText, setCallStatusText] = useState('Calling...');
  const [isRemoteConnected, setIsRemoteConnected] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const peerRef = useRef(null);
  const retryIntervalRef = useRef(null);
  const serverConfirmedCallRef = useRef(false);

  const prevMsgCountRef = useRef(0);
  const chatContainerRef = useRef(null);
  const firstUnreadRef = useRef(null);
  const lastScrolledJobIdRef = useRef(null);

  const myContracts = jobs.filter(
    j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
  );

  const incomingCallJob = myContracts.find(
    j => j.activeCall?.isActive &&
         j.activeCall?.callerId !== user._id &&
         j.activeCall?.roomName !== declinedCallRoom &&
         inCallRoom?.roomName !== j.activeCall?.roomName
  );
  const isFromMe = (m) => (m.senderId ? m.senderId === user._id : m.senderName === user.name);
  const isVisibleToMe = (m) => !(m.deletedFor || []).includes(user._id);

  const getUnreadCountForJob = (job) => {
    const incoming = (job.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m));
    const seen = seenMsgsByJob[job._id] || 0;
    return Math.max(0, incoming.length - seen);
  };

  const cleanupMediaAndPeer = () => {
    serverConfirmedCallRef.current = false;
    if (retryIntervalRef.current) {
      clearInterval(retryIntervalRef.current);
      retryIntervalRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(t => t.stop());
      localStreamRef.current = null;
    }
    remoteStreamRef.current = null;
    if (peerRef.current) {
      peerRef.current.destroy();
      peerRef.current = null;
    }
    setMicMuted(false);
    setCamOff(false);
    setIsRemoteConnected(false);
  };

  // Attach streams reliably whenever call modal renders
  useEffect(() => {
    if (!inCallRoom) return;
    if (localVideoRef.current && localStreamRef.current) {
      localVideoRef.current.srcObject = localStreamRef.current;
      localVideoRef.current.play().catch(() => {});
    }
    if (remoteVideoRef.current && remoteStreamRef.current) {
      remoteVideoRef.current.srcObject = remoteStreamRef.current;
      remoteVideoRef.current.play().catch(() => {});
    }
  }, [inCallRoom, isRemoteConnected, callStatusText]);

  // Fixed Race-Condition-Free Auto-End Sync
  useEffect(() => {
    if (!inCallRoom) return;
    const syncedJob = jobs.find(j => j._id === inCallRoom.jobId);
    if (!syncedJob || !syncedJob.activeCall) return;

    if (syncedJob.activeCall.isActive && syncedJob.activeCall.roomName === inCallRoom.roomName) {
      serverConfirmedCallRef.current = true;
    } else if (serverConfirmedCallRef.current && syncedJob.activeCall.isActive === false) {
      cleanupMediaAndPeer();
      setInCallRoom(null);
      if (showToast) showToast('Call ended');
    }
  }, [jobs, inCallRoom]);

  useEffect(() => {
    return () => cleanupMediaAndPeer();
  }, []);

  const attachRemoteStream = (remoteStream) => {
    remoteStreamRef.current = remoteStream;
    setIsRemoteConnected(true);
    setCallStatusText('Connected');
    if (retryIntervalRef.current) {
      clearInterval(retryIntervalRef.current);
      retryIntervalRef.current = null;
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
      remoteVideoRef.current.play().catch(() => {});
    }
  };
  const setupWebRTCCall = async (roomName, isCaller) => {
    try {
      setCallStatusText(isCaller ? 'Ringing...' : 'Starting camera & mic...');
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
        localVideoRef.current.play().catch(() => {});
      }

      const myPeerId = `${roomName}_${isCaller ? 'caller' : 'callee'}`;
      const targetPeerId = `${roomName}_${isCaller ? 'callee' : 'caller'}`;

      const peer = new Peer(myPeerId);
      peerRef.current = peer;

      const tryCallingPeer = () => {
        if (!peerRef.current || peerRef.current.destroyed || remoteStreamRef.current) return;
        const call = peerRef.current.call(targetPeerId, stream);
        if (call) {
          call.on('stream', (remoteStream) => attachRemoteStream(remoteStream));
        }
      };

      peer.on('open', () => {
        if (!isCaller) {
          setCallStatusText('Connecting to caller...');
          tryCallingPeer();
          retryIntervalRef.current = setInterval(tryCallingPeer, 1800);
        }
      });

      peer.on('call', (incomingCall) => {
        incomingCall.answer(stream);
        incomingCall.on('stream', (remoteStream) => attachRemoteStream(remoteStream));
      });
    } catch (err) {
      setCallStatusText('Camera/Mic Permission Blocked!');
      if (showToast) showToast('Camera/Mic allow karein ya HTTPS link use karein!', 'error');
    }
  };

  const startInAppVideoCall = async () => {
    if (!activeOrderJob) return;
    const otherPersonName = activeOrderJob.clientId?._id === user._id
      ? (activeOrderJob.assignedFreelancer?.name || 'Freelancer')
      : (activeOrderJob.clientId?.name || 'Client');

    const roomName = `rmcall_${activeOrderJob._id.slice(-8)}_${Date.now().toString().slice(-5)}`;
    serverConfirmedCallRef.current = false;
    setCallStatusText('Calling...');
    setInCallRoom({
      jobId: activeOrderJob._id,
      roomName,
      title: activeOrderJob.title,
      otherName: otherPersonName,
      isCaller: true
    });

    setupWebRTCCall(roomName, true);

    try {
      await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/call/start`, {
        callerId: user._id,
        callerName: user.name,
        roomName
      });
      serverConfirmedCallRef.current = true;
      await sendMessage(null, `📞 ${user.name} started a live video call.`);
      if (refreshJobs) refreshJobs();
    } catch (e) {
      cleanupMediaAndPeer();
      setInCallRoom(null);
      if (showToast) showToast('Could not start call', 'error');
    }
  };
  const acceptIncomingCall = (job) => {
    setActiveOrderJob(job);
    const roomName = job.activeCall.roomName;
    serverConfirmedCallRef.current = true;
    setCallStatusText('Connecting...');
    setInCallRoom({
      jobId: job._id,
      roomName,
      title: job.title,
      otherName: job.activeCall.callerName,
      isCaller: false
    });
    setupWebRTCCall(roomName, false);
  };

  const declineIncomingCall = async (job) => {
    setDeclinedCallRoom(job.activeCall.roomName);
    try {
      await axios.post(`${API_URL}/jobs/${job._id}/call/end`);
      if (refreshJobs) refreshJobs();
    } catch (e) {}
  };

  const endInAppVideoCall = async () => {
    const currentJobId = inCallRoom?.jobId || activeOrderJob?._id;
    cleanupMediaAndPeer();
    setInCallRoom(null);
    if (currentJobId) {
      try {
        await axios.post(`${API_URL}/jobs/${currentJobId}/call/end`);
        if (refreshJobs) refreshJobs();
      } catch (e) {}
    }
    if (showToast) showToast('Video Call Ended');
  };

  const toggleMic = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getAudioTracks().forEach(track => {
      track.enabled = !track.enabled;
      setMicMuted(!track.enabled);
    });
  };

  const toggleCamera = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getVideoTracks().forEach(track => {
      track.enabled = !track.enabled;
      setCamOff(!track.enabled);
    });
  };

  const handleSelectOrder = (job) => {
    lastScrolledJobIdRef.current = null;
    firstUnreadRef.current = null;
    setLiveBannerVisible(false);
    setChatAttachment(null);
    setMsgMenu(null);

    const incoming = (job.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m));
    const seenBeforeOpen = seenMsgsByJob[job._id] || 0;
    setUnreadSnapshotCount(seenBeforeOpen);

    setActiveOrderJob(job);
    prevMsgCountRef.current = (job.messages || []).filter(isVisibleToMe).length;

    if (onMarkJobMsgsSeen && incoming.length > seenBeforeOpen) {
      onMarkJobMsgsSeen(job._id, incoming.length);
    }
  };
  useEffect(() => {
    const closeMenu = () => setMsgMenu(null);
    window.addEventListener('click', closeMenu);
    return () => window.removeEventListener('click', closeMenu);
  }, []);

  useEffect(() => {
    if (!activeOrderJob) return;
    const msgs = (activeOrderJob.messages || []).filter(isVisibleToMe);
    if (msgs.length > prevMsgCountRef.current) {
      const latestMsg = msgs[msgs.length - 1];
      if (latestMsg && !isFromMe(latestMsg)) {
        setLiveBannerVisible(true);
        if (onMarkJobMsgsSeen) {
          const incomingCount = msgs.filter(m => !isFromMe(m)).length;
          onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
        }
        const timer = setTimeout(() => setLiveBannerVisible(false), 2000);
        prevMsgCountRef.current = msgs.length;
        return () => clearTimeout(timer);
      }
    }
    prevMsgCountRef.current = msgs.length;
  }, [activeOrderJob?.messages?.length, activeOrderJob?._id]);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container || !activeOrderJob) return;
    if (firstUnreadRef.current && lastScrolledJobIdRef.current !== activeOrderJob._id) {
      container.scrollTop = Math.max(0, firstUnreadRef.current.offsetTop - 24);
      lastScrolledJobIdRef.current = activeOrderJob._id;
    } else {
      container.scrollTop = container.scrollHeight;
      lastScrolledJobIdRef.current = activeOrderJob._id;
    }
  }, [activeOrderJob?._id, activeOrderJob?.messages?.length]);

  const handleDeleteMessage = async (msgId, mode) => {
    setMsgMenu(null);
    if (!activeOrderJob || !msgId) return;
    try {
      await axios.delete(`${API_URL}/jobs/${activeOrderJob._id}/messages/${msgId}?userId=${user._id}&mode=${mode}`);
      if (refreshJobs) refreshJobs();
      if (showToast) showToast(mode === 'everyone' ? 'Message deleted for everyone' : 'Message deleted for you');
    } catch (err) {
      if (showToast) showToast(err.response?.data?.message || 'Delete failed', 'error');
    }
  };

  const handleClearChat = () => {
    if (!activeOrderJob) return;
    askConfirm('Clear Entire Chat?', 'Yeh chat sirf aap ki screen se clear ho jayegi.', async () => {
      try {
        await axios.delete(`${API_URL}/jobs/${activeOrderJob._id}/messages?userId=${user._id}`);
        if (refreshJobs) refreshJobs();
        if (showToast) showToast('Chat cleared for you!');
      } catch (err) {
        if (showToast) showToast('Failed to clear chat', 'error');
      }
    }, 'Clear Chat', true);
  };

  const formatMessageTime = (msg) => {
    if (msg.createdAt) {
      const d = new Date(msg.createdAt);
      if (!isNaN(d.getTime())) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return msg.time || '';
  };

  const getDateLabel = (msg) => {
    const d = msg.createdAt ? new Date(msg.createdAt) : new Date();
    if (isNaN(d.getTime())) return 'Today';
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const renderTicks = (status) => {
    if (status === 'read') return <CheckCheck className="w-4 h-4 text-cyan-300 inline ml-1 font-bold" />;
    if (status === 'delivered') return <CheckCheck className="w-4 h-4 text-emerald-200/80 inline ml-1" />;
    return <Check className="w-3.5 h-3.5 text-emerald-200/70 inline ml-1" />;
  };

  const handleChatFilePick = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 150 * 1024 * 1024) {
      if (showToast) showToast('Chat file size 150MB se kam rakhein!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setChatAttachment({ name: file.name, dataUrl: reader.result });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    firstUnreadRef.current = null;
    if (!activeOrderJob) return;

    if (chatAttachment) {
      if (sendingAttachment) return;
      setSendingAttachment(true);
      const fileToSend = chatAttachment;
      const caption = chatMessage.trim();
      setChatAttachment(null);
      setChatMessage('');

      const now = new Date();
      const packedText = `FILE:::${fileToSend.name}:::${fileToSend.dataUrl}:::${caption}`;
      const tempMsg = {
        senderId: user._id, senderName: user.name, senderRole: user.role,
        text: packedText, status: 'sent',
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        createdAt: now.toISOString()
      };
      setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);

      try {
        await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
          senderId: user._id, senderName: user.name, senderRole: user.role,
          text: caption, fileName: fileToSend.name, fileData: fileToSend.dataUrl
        });
        if (refreshJobs) refreshJobs();
      } catch (err) {
        if (showToast) showToast('File send karne mein masla aaya!', 'error');
      } finally {
        setSendingAttachment(false);
      }
    } else {
      if (!chatMessage.trim()) return;
      sendMessage(e);
    }

    if (onMarkJobMsgsSeen) {
      const incomingCount = (activeOrderJob.messages || []).filter(m => isVisibleToMe(m) && !isFromMe(m)).length;
      setUnreadSnapshotCount(incomingCount);
      onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 150 * 1024 * 1024) {
      if (showToast) showToast('File size 150MB se kam rakhein!', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setSelectedFile({ name: file.name, dataUrl: reader.result });
      setDeliveryUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };
  const hasUploadedFile = activeOrderJob?.deliveryLink?.includes('|||');
  const [uploadedFileName, uploadedFileData] = hasUploadedFile
    ? activeOrderJob.deliveryLink.split('|||')
    : [null, activeOrderJob?.deliveryLink];

  const activeMsgs = (activeOrderJob?.messages || []).filter(isVisibleToMe);
  let incomingCounter = 0;
  const firstUnreadMsgIndex = activeMsgs.findIndex(m => {
    if (!isFromMe(m)) {
      incomingCounter += 1;
      return incomingCounter > unreadSnapshotCount;
    }
    return false;
  });

  const renderMessageContent = (m, mine) => {
    const rawText = m.text || '';
    if (m.isDeletedForEveryone) return <span className="italic opacity-75 text-xs">🚫 This message was deleted</span>;
    if (typeof rawText === 'string' && rawText.startsWith('FILE:::')) {
      const parts = rawText.split(':::');
      const fName = parts[1] || 'Attachment';
      const fData = parts[2] || '#';
      const caption = parts.slice(3).join(':::');
      return (
        <div className="space-y-2">
          <a href={fData} download={fName}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition ${
              mine ? 'bg-emerald-700/80 border-emerald-400/40 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
            }`}>
            <Download className="w-4 h-4 shrink-0" />
            <span className="truncate max-w-[200px]">{fName}</span>
          </a>
          <span className={`block text-[9px] ${mine ? 'text-emerald-200' : 'text-gray-400'}`}>Auto-deletes after 3 days</span>
          {caption && <p className="text-sm">{caption}</p>}
        </div>
      );
    }
    return <span>{rawText}</span>;
  };

  return (
    <div className="space-y-4">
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
              <button type="button" onClick={() => declineIncomingCall(incomingCallJob)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
                <PhoneOff className="w-4 h-4" /> Decline
              </button>
              <button type="button" onClick={() => acceptIncomingCall(incomingCallJob)}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5">
                <PhoneCall className="w-4 h-4" /> Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {inCallRoom && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 z-50">
          <div className="bg-slate-900 rounded-3xl border border-emerald-500/40 max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col">
            <div className="px-5 py-3.5 bg-slate-950 text-white flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full ${isRemoteConnected ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`}></span>
                <div>
                  <p className="text-sm font-black">{inCallRoom.otherName || inCallRoom.title}</p>
                  <p className="text-[11px] text-emerald-400 font-bold">{callStatusText}</p>
                </div>
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:inline">{inCallRoom.title}</span>
            </div>

            <div className="relative bg-black h-[380px] sm:h-[460px] flex items-center justify-center">
              <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
              {!isRemoteConnected && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-slate-950/70 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center animate-pulse">
                    <Video className="w-8 h-8 text-emerald-400" />
                  </div>
                  <p className="text-base font-black">{inCallRoom.otherName}</p>
                  <p className="text-xs text-emerald-400 font-bold animate-pulse">{callStatusText}</p>
                </div>
              )}

              <div className="absolute bottom-4 right-4 w-32 h-24 sm:w-44 sm:h-32 rounded-2xl overflow-hidden border-2 border-emerald-400 bg-slate-900 shadow-2xl">
                <video ref={localVideoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="py-4 bg-slate-950 flex items-center justify-center gap-4">
              <button type="button" onClick={toggleMic}
                className={`p-3.5 rounded-full text-xs font-bold transition ${micMuted ? 'bg-red-600 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}`}>
                {micMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <button type="button" onClick={toggleCamera}
                className={`p-3.5 rounded-full text-xs font-bold transition ${camOff ? 'bg-red-600 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}`}>
                {camOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
              </button>
              <button type="button" onClick={endInAppVideoCall}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-full text-xs font-black flex items-center gap-2 shadow-lg">
                <PhoneOff className="w-5 h-5" /> End Call
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl shadow-sm border space-y-3 h-fit">
          <h2 className="font-black text-lg">Messages & Orders</h2>
          {myContracts.length === 0 && <p className="text-xs text-gray-400">No active orders yet.</p>}
          {myContracts.map(job => {
            const unreadCount = activeOrderJob?._id === job._id ? 0 : getUnreadCountForJob(job);
            return (
              <div key={job._id} onClick={() => handleSelectOrder(job)}
                className={`relative p-4 rounded-xl border cursor-pointer transition ${activeOrderJob?._id === job._id ? 'border-emerald-600 bg-emerald-50/50' : 'hover:bg-slate-50'}`}>
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-sm">{job.title}</h3>
                  <div className="flex items-center gap-1.5">
                    {unreadCount > 0 && (
                      <span className="bg-red-600 text-white text-[10px] font-black min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 text-white">{job.status}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1">Agreed Budget: PKR {job.budget}</p>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
          {!activeOrderJob ? (
            <div className="text-center py-20 text-gray-400 text-sm">Select an order from the left to open Live Chat, Video Call & File Sharing.</div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-3">
                <div>
                  <h2 className="text-xl font-black">{activeOrderJob.title}</h2>
                  <p className="text-xs text-gray-500">Client: {activeOrderJob.clientId?.name} • Freelancer: {activeOrderJob.assignedFreelancer?.name}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button type="button" onClick={startInAppVideoCall}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition">
                    <Video className="w-4 h-4" /> Video Call
                  </button>
                  <button type="button" onClick={handleClearChat}
                    className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition">
                    <Trash2 className="w-3.5 h-3.5" /> Clear Chat
                  </button>
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl text-xs font-bold uppercase">{activeOrderJob.status}</span>
                </div>
              </div>

              {liveBannerVisible && (
                <div className="bg-emerald-600 text-white text-center py-1.5 rounded-xl text-xs font-bold animate-pulse">↓ New Message Received ↓</div>
              )}

              <div ref={chatContainerRef} className="relative bg-slate-50 rounded-xl p-4 h-80 overflow-y-auto space-y-3 border scroll-smooth">
                {activeMsgs.length === 0 && <p className="text-xs text-center text-gray-400 mt-32">Start chatting or tap Video Call...</p>}
                {activeMsgs.map((m, i) => {
                  const isFirstUnread = i === firstUnreadMsgIndex;
                  const mine = isFromMe(m);
                  const currentDate = getDateLabel(m);
                  const prevDate = i > 0 ? getDateLabel(activeMsgs[i - 1]) : null;
                  const showDateStrip = i === 0 || currentDate !== prevDate;
                  const menuOpen = msgMenu === (m._id || i);

                  return (
                    <React.Fragment key={m._id || i}>
                      {showDateStrip && (
                        <div className="w-full flex justify-center my-2">
                          <span className="bg-slate-200/90 text-slate-700 text-[10px] font-bold px-3 py-1 rounded-full">{currentDate}</span>
                        </div>
                      )}
                      <div ref={isFirstUnread ? firstUnreadRef : null}
                        onContextMenu={(e) => { if (m._id) { e.preventDefault(); e.stopPropagation(); setMsgMenu(m._id); } }}
                        className={`relative flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
                        <span className="text-[10px] text-gray-400 mb-0.5">{m.senderName} ({m.senderRole})</span>
                        <div className={`group relative px-4 py-2 rounded-2xl text-sm max-w-md ${mine ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-800'}`}>
                          {m._id && (
                            <button type="button" onClick={(e) => { e.stopPropagation(); setMsgMenu(menuOpen ? null : m._id); }}
                              className={`opacity-60 hover:opacity-100 absolute top-1.5 ${mine ? '-left-6 text-slate-500' : '-right-6 text-slate-500'} p-1`}>
                              <MoreVertical className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {renderMessageContent(m, mine)}
                          <span className={`block text-[9px] text-right mt-1 ${mine ? 'text-emerald-100' : 'text-gray-400'}`}>
                            {formatMessageTime(m)}
                            {mine && renderTicks(m.status)}
                          </span>
                          {menuOpen && (
                            <div onClick={e => e.stopPropagation()}
                              className={`absolute z-30 top-7 ${mine ? 'right-0' : 'left-0'} bg-white text-slate-800 border shadow-xl rounded-xl py-1.5 w-44 text-xs font-bold`}>
                              <button type="button" onClick={() => handleDeleteMessage(m._id, 'me')}
                                className="w-full text-left px-3.5 py-2 hover:bg-slate-100 flex items-center gap-2 text-slate-700">
                                <Trash2 className="w-3.5 h-3.5" /> Delete for Me
                              </button>
                              {mine && !m.isDeletedForEveryone && (
                                <button type="button" onClick={() => handleDeleteMessage(m._id, 'everyone')}
                                  className="w-full text-left px-3.5 py-2 hover:bg-red-50 flex items-center gap-2 text-red-600">
                                  <Trash2 className="w-3.5 h-3.5" /> Delete for Everyone
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
              {chatAttachment && (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs">
                  <span className="font-bold text-emerald-800 flex items-center gap-1.5 truncate">
                    <FileText className="w-4 h-4 shrink-0" /> Attached: {chatAttachment.name}
                  </span>
                  <button type="button" onClick={() => setChatAttachment(null)} className="text-red-600 p-1"><X className="w-4 h-4" /></button>
                </div>
              )}

              <form onSubmit={handleChatSubmit} className="flex gap-2 items-center">
                <label className="cursor-pointer bg-slate-100 hover:bg-emerald-50 border border-slate-200 text-slate-700 p-3 rounded-xl">
                  <Paperclip className="w-4 h-4" />
                  <input type="file" className="hidden" onChange={handleChatFilePick} />
                </label>
                <input type="text" placeholder="Type a message..." className="flex-1 p-3 border rounded-xl text-sm"
                  value={chatMessage} onChange={e => setChatMessage(e.target.value)} />
                <button disabled={sendingAttachment || (!chatMessage.trim() && !chatAttachment)}
                  className="bg-slate-900 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-1 text-sm">
                  <Send className="w-4 h-4" /> Send
                </button>
              </form>

              <div className="border-t pt-4 space-y-3">
                {user.role === 'freelancer' && activeOrderJob.status === 'in-progress' && (
                  <form onSubmit={(e) => { e.preventDefault(); deliverWork(e, activeOrderJob._id, selectedFile?.name); setSelectedFile(null); }}
                    className="bg-slate-50 p-4 rounded-2xl border space-y-3">
                    <p className="text-xs font-bold text-slate-700 uppercase">Submit Completed Work</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
                        <Upload className="w-4 h-4" />
                        {selectedFile ? selectedFile.name : 'Choose Project File (Max 150MB)'}
                        <input type="file" className="hidden" onChange={handleFileChange} />
                      </label>
                      <input type="text" placeholder="Or paste GitHub / Drive URL..." className="flex-1 p-3 border rounded-xl text-xs bg-white"
                        value={selectedFile ? '' : deliveryUrl} onChange={e => { setSelectedFile(null); setDeliveryUrl(e.target.value); }} />
                    </div>
                    <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2.5 rounded-xl font-bold text-xs">
                      Deliver Completed Work Now
                    </button>
                  </form>
                )}

                {activeOrderJob.deliveryLink && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <p className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1"><FileText className="w-4 h-4" /> Delivered Work Attachment</p>
                      {hasUploadedFile ? (
                        <a href={uploadedFileData} download={uploadedFileName} className="mt-1.5 inline-flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                          <Download className="w-3.5 h-3.5" /> Download {uploadedFileName}
                        </a>
                      ) : (
                        <a href={uploadedFileData} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline flex items-center gap-1 mt-1">
                          {uploadedFileData} <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    {user.role === 'client' && activeOrderJob.status !== 'completed' && (
                      <button onClick={() => setPaymentModalJob(activeOrderJob)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
                        Approve, Pay & Rate (5★)
                      </button>
                    )}
                  </div>
                )}

                {user.role === 'client' && activeOrderJob.status === 'in-progress' && (
                  <button onClick={() => setPaymentModalJob(activeOrderJob)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
                    Release Payment & Rate Early
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
