// // import React, { useState, useEffect, useRef } from 'react';
// // import axios from 'axios';
// // import { Send, ExternalLink, Upload, Download, FileText, Check, CheckCheck, Paperclip, X } from 'lucide-react';

// // const API_URL = 'https://vercel.app';

// // export default function OrderRoom({ 
// //   user, jobs, activeOrderJob, setActiveOrderJob, 
// //   chatMessage, setChatMessage, sendMessage, 
// //   deliveryUrl, setDeliveryUrl, deliverWork, setPaymentModalJob,
// //   seenMsgsByJob = {}, onMarkJobMsgsSeen
// // }) {
// //   const [selectedFile, setSelectedFile] = useState(null);
// //   const [chatAttachment, setChatAttachment] = useState(null);
// //   const [sendingAttachment, setSendingAttachment] = useState(false);
// //   const [liveBannerVisible, setLiveBannerVisible] = useState(false);
// //   const prevMsgCountRef = useRef(0);
// //   const chatContainerRef = useRef(null);
// //   const firstUnreadRef = useRef(null);
// //   const lastScrolledJobIdRef = useRef(null);

// //   const myContracts = jobs.filter(
// //     j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
// //   );

// //   const isFromMe = (m) => (m.senderId ? m.senderId === user._id : m.senderName === user.name);

// //   const getUnreadCountForJob = (job) => {
// //     const incoming = (job.messages || []).filter(m => !isFromMe(m));
// //     const seen = seenMsgsByJob[job._id] || 0;
// //     return Math.max(0, incoming.length - seen);
// //   };

// //   const handleSelectOrder = (job) => {
// //     lastScrolledJobIdRef.current = null;
// //     setLiveBannerVisible(false);
// //     setChatAttachment(null);
// //     setActiveOrderJob(job);
// //     prevMsgCountRef.current = (job.messages || []).length;
// //     if (onMarkJobMsgsSeen) {
// //       const incomingCount = (job.messages || []).filter(m => !isFromMe(m)).length;
// //       onMarkJobMsgsSeen(job._id, incomingCount);
// //     }
// //   };

// //   useEffect(() => {
// //     if (!activeOrderJob) return;
// //     const msgs = activeOrderJob.messages || [];
// //     if (msgs.length > prevMsgCountRef.current) {
// //       const latestMsg = msgs[msgs.length - 1];
// //       if (latestMsg && !isFromMe(latestMsg)) {
// //         setLiveBannerVisible(true);
// //         if (onMarkJobMsgsSeen) {
// //           const incomingCount = msgs.filter(m => !isFromMe(m)).length;
// //           onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
// //         }
// //         const timer = setTimeout(() => setLiveBannerVisible(false), 2000);
// //         prevMsgCountRef.current = msgs.length;
// //         return () => clearTimeout(timer);
// //       }
// //     }
// //     prevMsgCountRef.current = msgs.length;
// //   }, [activeOrderJob?.messages?.length, activeOrderJob?._id]);

// //   useEffect(() => {
// //     const container = chatContainerRef.current;
// //     if (!container || !activeOrderJob) return;

// //     if (firstUnreadRef.current && lastScrolledJobIdRef.current !== activeOrderJob._id) {
// //       const offsetTop = firstUnreadRef.current.offsetTop;
// //       const halfHeight = container.clientHeight / 2;
// //       container.scrollTop = Math.max(0, offsetTop - halfHeight);
// //       lastScrolledJobIdRef.current = activeOrderJob._id;
// //     } else {
// //       container.scrollTop = container.scrollHeight;
// //     }
// //   }, [activeOrderJob?._id, activeOrderJob?.messages?.length]);

// //   const formatMessageTime = (msg) => {
// //     if (msg.createdAt) {
// //       const d = new Date(msg.createdAt);
// //       if (!isNaN(d.getTime())) {
// //         return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
// //       }
// //     }
// //     return msg.time || '';
// //   };

// //   const renderTicks = (status) => {
// //     if (status === 'read') {
// //       return <CheckCheck className="w-4 h-4 text-cyan-300 inline ml-1 font-bold" title="Seen by receiver" />;
// //     }
// //     if (status === 'delivered') {
// //       return <CheckCheck className="w-4 h-4 text-emerald-200/80 inline ml-1" title="Delivered to receiver" />;
// //     }
// //     return <Check className="w-3.5 h-3.5 text-emerald-200/70 inline ml-1" title="Sent" />;
// //   };

// //   const handleChatFilePick = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     if (file.size > 8 * 1024 * 1024) {
// //       alert('Chat file size 8MB se kam rakhein!');
// //       return;
// //     }
// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setChatAttachment({ name: file.name, dataUrl: reader.result });
// //     };
// //     reader.readAsDataURL(file);
// //     e.target.value = '';
// //   };

// //   const handleChatSubmit = async (e) => {
// //     e.preventDefault();
// //     firstUnreadRef.current = null;
// //     if (!activeOrderJob) return;

// //     if (chatAttachment) {
// //       if (sendingAttachment) return;
// //       setSendingAttachment(true);
// //       const fileToSend = chatAttachment;
// //       const caption = chatMessage.trim();
// //       setChatAttachment(null);
// //       setChatMessage('');

// //       const now = new Date();
// //       const packedText = `FILE:::${fileToSend.name}:::${fileToSend.dataUrl}:::${caption}`;
// //       const tempMsg = {
// //         senderId: user._id,
// //         senderName: user.name,
// //         senderRole: user.role,
// //         text: packedText,
// //         status: 'sent',
// //         time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
// //         createdAt: now.toISOString()
// //       };

// //       setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);

// //       try {
// //         await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
// //           senderId: user._id,
// //           senderName: user.name,
// //           senderRole: user.role,
// //           text: caption,
// //           fileName: fileToSend.name,
// //           fileData: fileToSend.dataUrl
// //         });
// //       } catch (err) {
// //         alert('File send karne mein masla aaya!');
// //       } finally {
// //         setSendingAttachment(false);
// //       }
// //     } else {
// //       if (!chatMessage.trim()) return;
// //       sendMessage(e);
// //     }

// //     if (onMarkJobMsgsSeen) {
// //       const incomingCount = (activeOrderJob.messages || []).filter(m => !isFromMe(m)).length;
// //       onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
// //     }
// //   };
// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     if (file.size > 10 * 1024 * 1024) { alert('File size 10MB se kam rakhein!'); return; }
// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setSelectedFile({ name: file.name, dataUrl: reader.result });
// //       setDeliveryUrl(reader.result);
// //     };
// //     reader.readAsDataURL(file);
// //   };

// //   const onDeliverSubmit = (e) => {
// //     e.preventDefault();
// //     deliverWork(e, activeOrderJob._id, selectedFile?.name);
// //     setSelectedFile(null);
// //   };

// //   const hasUploadedFile = activeOrderJob?.deliveryLink?.includes('|||');
// //   const [uploadedFileName, uploadedFileData] = hasUploadedFile
// //     ? activeOrderJob.deliveryLink.split('|||')
// //     : [null, activeOrderJob?.deliveryLink];

// //   const activeMsgs = activeOrderJob?.messages || [];
// //   const seenInActive = activeOrderJob ? (seenMsgsByJob[activeOrderJob._id] || 0) : 0;
// //   let incomingCounter = 0;
// //   const firstUnreadMsgIndex = activeMsgs.findIndex(m => {
// //     if (!isFromMe(m)) {
// //       incomingCounter += 1;
// //       return incomingCounter > seenInActive;
// //     }
// //     return false;
// //   });

// //   const renderMessageContent = (rawText, mine) => {
// //     if (typeof rawText === 'string' && rawText.startsWith('FILE:::')) {
// //       const parts = rawText.split(':::');
// //       const fName = parts[1] || 'Attachment';
// //       const fData = parts[2] || '#';
// //       const caption = parts.slice(3).join(':::');
// //       return (
// //         <div className="space-y-2">
// //           <a
// //             href={fData}
// //             download={fName}
// //             className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition ${
// //               mine
// //                 ? 'bg-emerald-700/80 border-emerald-400/40 text-white hover:bg-emerald-800'
// //                 : 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200'
// //             }`}
// //           >
// //             <Download className="w-4 h-4 shrink-0" />
// //             <span className="truncate max-w-[200px]">{fName}</span>
// //           </a>
// //           {caption && <p className="text-sm">{caption}</p>}
// //         </div>
// //       );
// //     }
// //     return <span>{rawText}</span>;
// //   };

// //   return (
// //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //       <div className="bg-white p-5 rounded-2xl shadow-sm border space-y-3 h-fit">
// //         <h2 className="font-black text-lg">Messages & Orders</h2>
// //         {myContracts.length === 0 && <p className="text-xs text-gray-400">No active orders yet.</p>}
// //         {myContracts.map(job => {
// //           const unreadCount = activeOrderJob?._id === job._id ? 0 : getUnreadCountForJob(job);
// //           return (
// //             <div key={job._id} onClick={() => handleSelectOrder(job)}
// //               className={`relative p-4 rounded-xl border cursor-pointer transition ${activeOrderJob?._id === job._id ? 'border-emerald-600 bg-emerald-50/50' : 'hover:bg-slate-50'}`}>
// //               <div className="flex justify-between items-start gap-2">
// //                 <h3 className="font-bold text-sm">{job.title}</h3>
// //                 <div className="flex items-center gap-1.5">
// //                   {unreadCount > 0 && (
// //                     <span className="bg-red-600 text-white text-[10px] font-black min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
// //                       {unreadCount}
// //                     </span>
// //                   )}
// //                   <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 text-white">{job.status}</span>
// //                 </div>
// //               </div>
// //               <p className="text-xs text-gray-500 mt-1">Agreed Budget: PKR {job.budget}</p>
// //             </div>
// //           );
// //         })}
// //       </div>

// //       <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
// //         {!activeOrderJob ? (
// //           <div className="text-center py-20 text-gray-400 text-sm">Select an order from the left to open Live Chat & File Sharing.</div>
// //         ) : (
// //           <div className="space-y-6">
// //             <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-2">
// //               <div>
// //                 <h2 className="text-xl font-black">{activeOrderJob.title}</h2>
// //                 <p className="text-xs text-gray-500">Client: {activeOrderJob.clientId?.name} • Freelancer: {activeOrderJob.assignedFreelancer?.name}</p>
// //               </div>
// //               <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
// //                 {activeOrderJob.status}
// //               </span>
// //             </div>

// //             {liveBannerVisible && (
// //               <div className="bg-emerald-600 text-white text-center py-1.5 rounded-xl text-xs font-bold animate-pulse">
// //                 ↓ New Message Received ↓
// //               </div>
// //             )}

// //             <div ref={chatContainerRef} className="relative bg-slate-50 rounded-xl p-4 h-72 overflow-y-auto space-y-3 border scroll-smooth">
// //               {activeMsgs.length === 0 && <p className="text-xs text-center text-gray-400 mt-28">Start chatting or share project files with your partner...</p>}
// //               {activeMsgs.map((m, i) => {
// //                 const isFirstUnread = i === firstUnreadMsgIndex;
// //                 const mine = isFromMe(m);
// //                 return (
// //                   <div key={i} ref={isFirstUnread ? firstUnreadRef : null}
// //                     className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
// //                     {isFirstUnread && (
// //                       <div className="w-full text-center my-2">
// //                         <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-3 py-0.5 rounded-full">
// //                           New Unread Messages ↓
// //                         </span>
// //                       </div>
// //                     )}
// //                     <span className="text-[10px] text-gray-400 mb-0.5">{m.senderName} ({m.senderRole})</span>
// //                     <div className={`px-4 py-2 rounded-2xl text-sm max-w-md ${mine ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-800'}`}>
// //                       {renderMessageContent(m.text, mine)}
// //                       <span className={`block text-[9px] text-right mt-1 ${mine ? 'text-emerald-100' : 'text-gray-400'}`}>
// //                         {formatMessageTime(m)}
// //                         {mine && renderTicks(m.status)}
// //                       </span>
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //             {chatAttachment && (
// //               <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs">
// //                 <span className="font-bold text-emerald-800 flex items-center gap-1.5 truncate">
// //                   <FileText className="w-4 h-4 shrink-0" /> Attached: {chatAttachment.name}
// //                 </span>
// //                 <button type="button" onClick={() => setChatAttachment(null)} className="text-red-600 hover:text-red-800 p-1">
// //                   <X className="w-4 h-4" />
// //                 </button>
// //               </div>
// //             )}

// //             <form onSubmit={handleChatSubmit} className="flex gap-2 items-center">
// //               <label title="Attach File (PDF, ZIP, Image, Docs)"
// //                 className="cursor-pointer bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-700 p-3 rounded-xl transition">
// //                 <Paperclip className="w-4 h-4" />
// //                 <input type="file" className="hidden" onChange={handleChatFilePick} />
// //               </label>
// //               <input type="text" placeholder={chatAttachment ? "Add a note with this file (optional)..." : "Type a message or attach a file..."}
// //                 className="flex-1 p-3 border rounded-xl text-sm"
// //                 value={chatMessage} onChange={e => setChatMessage(e.target.value)} />
// //               <button disabled={sendingAttachment || (!chatMessage.trim() && !chatAttachment)}
// //                 className="bg-slate-900 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-1 text-sm">
// //                 <Send className="w-4 h-4" /> {sendingAttachment ? 'Sending...' : 'Send'}
// //               </button>
// //             </form>

// //             <div className="border-t pt-4 space-y-3">
// //               {user.role === 'freelancer' && activeOrderJob.status === 'in-progress' && (
// //                 <form onSubmit={onDeliverSubmit} className="bg-slate-50 p-4 rounded-2xl border space-y-3">
// //                   <p className="text-xs font-bold text-slate-700 uppercase">Submit Completed Work (Upload File or Paste Link)</p>
// //                   <div className="flex flex-col sm:flex-row gap-3">
// //                     <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white hover:bg-emerald-50 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
// //                       <Upload className="w-4 h-4" />
// //                       {selectedFile ? selectedFile.name : 'Choose Project File (ZIP, PDF, PNG, Code)'}
// //                       <input type="file" className="hidden" onChange={handleFileChange} />
// //                     </label>
// //                     <input type="text" placeholder="Or paste GitHub / Drive URL..."
// //                       className="flex-1 p-3 border rounded-xl text-xs bg-white"
// //                       value={selectedFile ? '' : deliveryUrl}
// //                       onChange={e => { setSelectedFile(null); setDeliveryUrl(e.target.value); }} />
// //                   </div>
// //                   <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2.5 rounded-xl font-bold text-xs">
// //                     Deliver Completed Work Now
// //                   </button>
// //                 </form>
// //               )}

// //               {activeOrderJob.deliveryLink && (
// //                 <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
// //                   <div>
// //                     <p className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1">
// //                       <FileText className="w-4 h-4" /> Delivered Work Attachment
// //                     </p>
// //                     {hasUploadedFile ? (
// //                       <a href={uploadedFileData} download={uploadedFileName}
// //                         className="mt-1.5 inline-flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
// //                         <Download className="w-3.5 h-3.5" /> Download {uploadedFileName}
// //                       </a>
// //                     ) : (
// //                       <a href={uploadedFileData} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline flex items-center gap-1 mt-1">
// //                         {uploadedFileData} <ExternalLink className="w-3 h-3" />
// //                       </a>
// //                     )}
// //                   </div>
// //                   {user.role === 'client' && activeOrderJob.status !== 'completed' && (
// //                     <button onClick={() => setPaymentModalJob(activeOrderJob)}
// //                       className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
// //                       Approve, Pay & Rate (5★)
// //                     </button>
// //                   )}
// //                 </div>
// //               )}

// //               {user.role === 'client' && activeOrderJob.status === 'in-progress' && (
// //                 <button onClick={() => setPaymentModalJob(activeOrderJob)}
// //                   className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
// //                   Release Payment & Rate Early
// //                 </button>
// //               )}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }













// import React, { useState, useEffect, useRef } from 'react';
// import axios from 'axios';
// import { Send, ExternalLink, Upload, Download, FileText, Check, CheckCheck, Paperclip, X } from 'lucide-react';

// const API_URL = 'https://vercel.app';

// export default function OrderRoom({ 
//   user, jobs, activeOrderJob, setActiveOrderJob, 
//   chatMessage, setChatMessage, sendMessage, 
//   deliveryUrl, setDeliveryUrl, deliverWork, setPaymentModalJob,
//   seenMsgsByJob = {}, onMarkJobMsgsSeen
// }) {
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [chatAttachment, setChatAttachment] = useState(null);
//   const [sendingAttachment, setSendingAttachment] = useState(false);
//   const [liveBannerVisible, setLiveBannerVisible] = useState(false);
//   const [unreadSnapshotCount, setUnreadSnapshotCount] = useState(0);
//   const prevMsgCountRef = useRef(0);
//   const chatContainerRef = useRef(null);
//   const firstUnreadRef = useRef(null);
//   const lastScrolledJobIdRef = useRef(null);

//   const myContracts = jobs.filter(
//     j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
//   );

//   const isFromMe = (m) => (m.senderId ? m.senderId === user._id : m.senderName === user.name);

//   const getUnreadCountForJob = (job) => {
//     const incoming = (job.messages || []).filter(m => !isFromMe(m));
//     const seen = seenMsgsByJob[job._id] || 0;
//     return Math.max(0, incoming.length - seen);
//   };

//   const handleSelectOrder = (job) => {
//     lastScrolledJobIdRef.current = null;
//     firstUnreadRef.current = null;
//     setLiveBannerVisible(false);
//     setChatAttachment(null);

//     const incoming = (job.messages || []).filter(m => !isFromMe(m));
//     const seenBeforeOpen = seenMsgsByJob[job._id] || 0;
//     setUnreadSnapshotCount(seenBeforeOpen);

//     setActiveOrderJob(job);
//     prevMsgCountRef.current = (job.messages || []).length;

//     if (onMarkJobMsgsSeen && incoming.length > seenBeforeOpen) {
//       onMarkJobMsgsSeen(job._id, incoming.length);
//     }
//   };

//   useEffect(() => {
//     if (!activeOrderJob) return;
//     const msgs = activeOrderJob.messages || [];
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
//     } else if (lastScrolledJobIdRef.current !== activeOrderJob._id) {
//       container.scrollTop = container.scrollHeight;
//       lastScrolledJobIdRef.current = activeOrderJob._id;
//     } else {
//       container.scrollTop = container.scrollHeight;
//     }
//   }, [activeOrderJob?._id, activeOrderJob?.messages?.length]);

//   const formatMessageTime = (msg) => {
//     if (msg.createdAt) {
//       const d = new Date(msg.createdAt);
//       if (!isNaN(d.getTime())) {
//         return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//       }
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
//     if (status === 'read') {
//       return <CheckCheck className="w-4 h-4 text-cyan-300 inline ml-1 font-bold" title="Seen by receiver" />;
//     }
//     if (status === 'delivered') {
//       return <CheckCheck className="w-4 h-4 text-emerald-200/80 inline ml-1" title="Delivered to receiver" />;
//     }
//     return <Check className="w-3.5 h-3.5 text-emerald-200/70 inline ml-1" title="Sent" />;
//   };

//   const handleChatFilePick = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.size > 150 * 1024 * 1024) {
//       alert('Chat file size 150MB se kam rakhein!');
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => {
//       setChatAttachment({ name: file.name, dataUrl: reader.result });
//     };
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
//         senderId: user._id,
//         senderName: user.name,
//         senderRole: user.role,
//         text: packedText,
//         status: 'sent',
//         time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
//         createdAt: now.toISOString()
//       };

//       setActiveOrderJob(prev => prev ? { ...prev, messages: [...(prev.messages || []), tempMsg] } : null);

//       try {
//         await axios.post(`${API_URL}/jobs/${activeOrderJob._id}/message`, {
//           senderId: user._id,
//           senderName: user.name,
//           senderRole: user.role,
//           text: caption,
//           fileName: fileToSend.name,
//           fileData: fileToSend.dataUrl
//         });
//       } catch (err) {
//         alert('File send karne mein masla aaya! File size chota rakh kar try karein.');
//       } finally {
//         setSendingAttachment(false);
//       }
//     } else {
//       if (!chatMessage.trim()) return;
//       sendMessage(e);
//     }

//     if (onMarkJobMsgsSeen) {
//       const incomingCount = (activeOrderJob.messages || []).filter(m => !isFromMe(m)).length;
//       setUnreadSnapshotCount(incomingCount);
//       onMarkJobMsgsSeen(activeOrderJob._id, incomingCount);
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.size > 150 * 1024 * 1024) { alert('File size 150MB se kam rakhein!'); return; }
//     const reader = new FileReader();
//     reader.onload = () => {
//       setSelectedFile({ name: file.name, dataUrl: reader.result });
//       setDeliveryUrl(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   const onDeliverSubmit = (e) => {
//     e.preventDefault();
//     deliverWork(e, activeOrderJob._id, selectedFile?.name);
//     setSelectedFile(null);
//   };

//   const hasUploadedFile = activeOrderJob?.deliveryLink?.includes('|||');
//   const [uploadedFileName, uploadedFileData] = hasUploadedFile
//     ? activeOrderJob.deliveryLink.split('|||')
//     : [null, activeOrderJob?.deliveryLink];

//   const activeMsgs = activeOrderJob?.messages || [];
//   let incomingCounter = 0;
//   const firstUnreadMsgIndex = activeMsgs.findIndex(m => {
//     if (!isFromMe(m)) {
//       incomingCounter += 1;
//       return incomingCounter > unreadSnapshotCount;
//     }
//     return false;
//   });

//   const renderMessageContent = (rawText, mine) => {
//     if (typeof rawText === 'string' && rawText.startsWith('FILE:::')) {
//       const parts = rawText.split(':::');
//       const fName = parts[1] || 'Attachment';
//       const fData = parts[2] || '#';
//       const caption = parts.slice(3).join(':::');
//       return (
//         <div className="space-y-2">
//           <a
//             href={fData}
//             download={fName}
//             className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition ${
//               mine
//                 ? 'bg-emerald-700/80 border-emerald-400/40 text-white hover:bg-emerald-800'
//                 : 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200'
//             }`}
//           >
//             <Download className="w-4 h-4 shrink-0" />
//             <span className="truncate max-w-[200px]">{fName}</span>
//           </a>
//           <span className={`block text-[9px] ${mine ? 'text-emerald-200' : 'text-gray-400'}`}>
//             Auto-deletes after 3 days
//           </span>
//           {caption && <p className="text-sm">{caption}</p>}
//         </div>
//       );
//     }
//     return <span>{rawText}</span>;
//   };
//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//       <div className="bg-white p-5 rounded-2xl shadow-sm border space-y-3 h-fit">
//         <h2 className="font-black text-lg">Messages & Orders</h2>
//         {myContracts.length === 0 && <p className="text-xs text-gray-400">No active orders yet.</p>}
//         {myContracts.map(job => {
//           const unreadCount = activeOrderJob?._id === job._id ? 0 : getUnreadCountForJob(job);
//           return (
//             <div key={job._id} onClick={() => handleSelectOrder(job)}
//               className={`relative p-4 rounded-xl border cursor-pointer transition ${activeOrderJob?._id === job._id ? 'border-emerald-600 bg-emerald-50/50' : 'hover:bg-slate-50'}`}>
//               <div className="flex justify-between items-start gap-2">
//                 <h3 className="font-bold text-sm">{job.title}</h3>
//                 <div className="flex items-center gap-1.5">
//                   {unreadCount > 0 && (
//                     <span className="bg-red-600 text-white text-[10px] font-black min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
//                       {unreadCount}
//                     </span>
//                   )}
//                   <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-900 text-white">{job.status}</span>
//                 </div>
//               </div>
//               <p className="text-xs text-gray-500 mt-1">Agreed Budget: PKR {job.budget}</p>
//             </div>
//           );
//         })}
//       </div>

//       <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">
//         {!activeOrderJob ? (
//           <div className="text-center py-20 text-gray-400 text-sm">Select an order from the left to open Live Chat & File Sharing.</div>
//         ) : (
//           <div className="space-y-6">
//             <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-2">
//               <div>
//                 <h2 className="text-xl font-black">{activeOrderJob.title}</h2>
//                 <p className="text-xs text-gray-500">Client: {activeOrderJob.clientId?.name} • Freelancer: {activeOrderJob.assignedFreelancer?.name}</p>
//               </div>
//               <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
//                 {activeOrderJob.status}
//               </span>
//             </div>

//             {liveBannerVisible && (
//               <div className="bg-emerald-600 text-white text-center py-1.5 rounded-xl text-xs font-bold animate-pulse">
//                 ↓ New Message Received ↓
//               </div>
//             )}

//             <div ref={chatContainerRef} className="relative bg-slate-50 rounded-xl p-4 h-72 overflow-y-auto space-y-3 border scroll-smooth">
//               {activeMsgs.length === 0 && <p className="text-xs text-center text-gray-400 mt-28">Start chatting or share project files (up to 150MB)...</p>}
//               {activeMsgs.map((m, i) => {
//                 const isFirstUnread = i === firstUnreadMsgIndex;
//                 const mine = isFromMe(m);
//                 const currentDate = getDateLabel(m);
//                 const prevDate = i > 0 ? getDateLabel(activeMsgs[i - 1]) : null;
//                 const showDateStrip = i === 0 || currentDate !== prevDate;

//                 return (
//                   <React.Fragment key={i}>
//                     {showDateStrip && (
//                       <div className="w-full flex justify-center my-2">
//                         <span className="bg-slate-200/90 text-slate-700 text-[10px] font-bold px-3 py-1 rounded-full shadow-xs">
//                           {currentDate}
//                         </span>
//                       </div>
//                     )}
//                     <div ref={isFirstUnread ? firstUnreadRef : null}
//                       className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}>
//                       {isFirstUnread && (
//                         <div className="w-full text-center my-2">
//                           <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-3 py-0.5 rounded-full">
//                             New Unread Messages ↓
//                           </span>
//                         </div>
//                       )}
//                       <span className="text-[10px] text-gray-400 mb-0.5">{m.senderName} ({m.senderRole})</span>
//                       <div className={`px-4 py-2 rounded-2xl text-sm max-w-md ${mine ? 'bg-emerald-600 text-white' : 'bg-white border text-slate-800'}`}>
//                         {renderMessageContent(m.text, mine)}
//                         <span className={`block text-[9px] text-right mt-1 ${mine ? 'text-emerald-100' : 'text-gray-400'}`}>
//                           {formatMessageTime(m)}
//                           {mine && renderTicks(m.status)}
//                         </span>
//                       </div>
//                     </div>
//                   </React.Fragment>
//                 );
//               })}
//             </div>
//             {chatAttachment && (
//               <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs">
//                 <span className="font-bold text-emerald-800 flex items-center gap-1.5 truncate">
//                   <FileText className="w-4 h-4 shrink-0" /> Attached: {chatAttachment.name} (Auto-deletes in 3 days)
//                 </span>
//                 <button type="button" onClick={() => setChatAttachment(null)} className="text-red-600 hover:text-red-800 p-1">
//                   <X className="w-4 h-4" />
//                 </button>
//               </div>
//             )}

//             <form onSubmit={handleChatSubmit} className="flex gap-2 items-center">
//               <label title="Attach File up to 150MB (Auto-removed after 3 days)"
//                 className="cursor-pointer bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-700 p-3 rounded-xl transition">
//                 <Paperclip className="w-4 h-4" />
//                 <input type="file" className="hidden" onChange={handleChatFilePick} />
//               </label>
//               <input type="text" placeholder={chatAttachment ? "Add a note with this file (optional)..." : "Type a message or attach a file (max 150MB)..."}
//                 className="flex-1 p-3 border rounded-xl text-sm"
//                 value={chatMessage} onChange={e => setChatMessage(e.target.value)} />
//               <button disabled={sendingAttachment || (!chatMessage.trim() && !chatAttachment)}
//                 className="bg-slate-900 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-bold flex items-center gap-1 text-sm">
//                 <Send className="w-4 h-4" /> {sendingAttachment ? 'Sending...' : 'Send'}
//               </button>
//             </form>

//             <div className="border-t pt-4 space-y-3">
//               {user.role === 'freelancer' && activeOrderJob.status === 'in-progress' && (
//                 <form onSubmit={onDeliverSubmit} className="bg-slate-50 p-4 rounded-2xl border space-y-3">
//                   <p className="text-xs font-bold text-slate-700 uppercase">Submit Completed Work (Upload File up to 150MB or Paste Link)</p>
//                   <div className="flex flex-col sm:flex-row gap-3">
//                     <label className="flex-1 cursor-pointer border-2 border-dashed border-emerald-400 bg-white hover:bg-emerald-50 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-emerald-700">
//                       <Upload className="w-4 h-4" />
//                       {selectedFile ? selectedFile.name : 'Choose Project File (Max 150MB)'}
//                       <input type="file" className="hidden" onChange={handleFileChange} />
//                     </label>
//                     <input type="text" placeholder="Or paste GitHub / Drive URL..."
//                       className="flex-1 p-3 border rounded-xl text-xs bg-white"
//                       value={selectedFile ? '' : deliveryUrl}
//                       onChange={e => { setSelectedFile(null); setDeliveryUrl(e.target.value); }} />
//                   </div>
//                   <button disabled={!deliveryUrl} className="w-full bg-emerald-600 disabled:bg-gray-300 text-white py-2.5 rounded-xl font-bold text-xs">
//                     Deliver Completed Work Now
//                   </button>
//                 </form>
//               )}

//               {activeOrderJob.deliveryLink && (
//                 <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3">
//                   <div>
//                     <p className="text-xs font-bold text-blue-800 uppercase flex items-center gap-1">
//                       <FileText className="w-4 h-4" /> Delivered Work Attachment
//                     </p>
//                     {hasUploadedFile ? (
//                       <a href={uploadedFileData} download={uploadedFileName}
//                         className="mt-1.5 inline-flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
//                         <Download className="w-3.5 h-3.5" /> Download {uploadedFileName}
//                       </a>
//                     ) : (
//                       <a href={uploadedFileData} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline flex items-center gap-1 mt-1">
//                         {uploadedFileData} <ExternalLink className="w-3 h-3" />
//                       </a>
//                     )}
//                   </div>
//                   {user.role === 'client' && activeOrderJob.status !== 'completed' && (
//                     <button onClick={() => setPaymentModalJob(activeOrderJob)}
//                       className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//                       Approve, Pay & Rate (5★)
//                     </button>
//                   )}
//                 </div>
//               )}

//               {user.role === 'client' && activeOrderJob.status === 'in-progress' && (
//                 <button onClick={() => setPaymentModalJob(activeOrderJob)}
//                   className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold">
//                   Release Payment & Rate Early
//                 </button>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









import React, { useState } from 'react';
import { Send, CheckCircle2, Clock, FileText, ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';

export default function OrderRoom({
  user,
  job,
  onBack,
  onSendMessage,
  onApproveDelivery,
  deliverWork,
  deliveryUrl,
  setDeliveryUrl
}) {
  const [msgText, setMsgText] = useState('');

  if (!job) {
    return (
      <div className="bg-white p-10 rounded-2xl border text-center space-y-3">
        <p className="text-sm font-bold text-gray-500">Koi active order select nahi kiya gaya.</p>
        {onBack && (
          <button onClick={onBack} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold">
            Go Back
          </button>
        )}
      </div>
    );
  }

  const isClient = job.clientId?._id === user?._id || job.clientId === user?._id;
  const messages = job.messages || [];

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    if (onSendMessage) {
      onSendMessage(job._id, msgText.trim());
    }
    setMsgText('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button onClick={onBack} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700">
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-slate-900">{job.title}</h1>
              <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                job.status === 'completed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : job.status === 'delivered'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {job.status}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Client: <b>{job.clientId?.name}</b> • Freelancer: <b>{job.assignedFreelancer?.name || 'Assigned'}</b> • Budget: <b>PKR {Number(job.budget || 0).toLocaleString()}</b>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4" /> Escrow Protected Order
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border shadow-sm flex flex-col h-[500px]">
          <div className="p-4 border-b font-black text-sm text-slate-800 flex justify-between items-center">
            <span>Order Discussion & Live Chat</span>
            <span className="text-[11px] font-normal text-gray-400">{messages.length} messages</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
            {messages.length === 0 ? (
              <p className="text-xs text-gray-400 text-center mt-24">
                Start chatting here to share project updates, files, or questions.
              </p>
            ) : (
              messages.map((m, idx) => {
                const isMine = m.senderId === user?._id || m.senderName === user?.name;
                return (
                  <div key={idx} className={`flex flex-col max-w-[80%] ${isMine ? 'ml-auto items-end' : 'items-start'}`}>
                    <span className="text-[10px] text-gray-400 mb-1">
                      {m.senderName || 'User'} • {m.time || ''}
                    </span>
                    <div className={`px-4 py-2.5 rounded-2xl text-xs ${
                      isMine ? 'bg-slate-900 text-white rounded-br-none' : 'bg-white border text-slate-800 rounded-bl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleChatSubmit} className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              placeholder="Write a message..."
              value={msgText}
              onChange={e => setMsgText(e.target.value)}
              className="flex-1 px-3.5 py-2.5 border rounded-xl text-xs bg-slate-50"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Send
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-3">
            <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" /> Delivery & Approval Status
            </h3>

            {job.deliveryUrl && (
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1.5">
                <p className="text-[11px] font-bold text-blue-900">Submitted Deliverable:</p>
                <a
                  href={job.deliveryUrl}
                  target="_blank"
                  rel="noreferrer"
                  download={job.deliveryFileName || 'project-delivery'}
                  className="text-xs font-bold text-blue-700 underline flex items-center gap-1 break-all"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  {job.deliveryFileName || 'Open / Download Submitted Work'}
                </a>
              </div>
            )}

            {isClient ? (
              <div className="space-y-3">
                {job.status === 'in-progress' && (
                  <p className="text-xs text-gray-500 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-500" /> Freelancer is currently working on your order.
                  </p>
                )}
                {job.status === 'delivered' && (
                  <button
                    onClick={() => onApproveDelivery && onApproveDelivery(job._id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve Delivery & Release Payment
                  </button>
                )}
                {job.status === 'completed' && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                    Order Completed! Escrow funds have been released to the freelancer.
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {job.status === 'in-progress' && deliverWork && (
                  <form onSubmit={(e) => deliverWork(e, job._id)} className="space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="Paste delivery link (GitHub/Drive)..."
                      value={deliveryUrl || ''}
                      onChange={e => setDeliveryUrl && setDeliveryUrl(e.target.value)}
                      className="w-full p-2.5 border rounded-xl text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold"
                    >
                      Submit Final Delivery
                    </button>
                  </form>
                )}
                {job.status === 'delivered' && (
                  <p className="text-xs font-bold text-blue-700">
                    Work delivered! Waiting for client review and approval.
                  </p>
                )}
                {job.status === 'completed' && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                    Payment Released! Net earnings added to your wallet.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
