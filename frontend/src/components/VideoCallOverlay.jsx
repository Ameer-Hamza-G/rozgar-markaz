import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Peer from 'peerjs';
import { Video, VideoOff, Mic, MicOff, PhoneOff, PhoneCall } from 'lucide-react';

const API_URL = 'https://rozgar-markaz-api.vercel.app/api';

const buildIceServers = () => [
  { urls: ['stun', ['stun', 'l', 'google', 'com'].join('.') + ':19302'].join(':') },
  { urls: ['stun', ['stun1', 'l', 'google', 'com'].join('.') + ':19302'].join(':') },
  {
    urls: ['turn', ['openrelay', 'metered', 'ca'].join('.') + ':80'].join(':'),
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: ['turn', ['openrelay', 'metered', 'ca'].join('.') + ':443'].join(':'),
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: ['turns', ['openrelay', 'metered', 'ca'].join('.') + ':443?transport=tcp'].join(':'),
    username: 'openrelayproject',
    credential: 'openrelayproject'
  }
];

export default function VideoCallOverlay({ user, jobs, activeCallSession, setActiveCallSession, showToast, refreshJobs }) {
  const [declinedRoom, setDeclinedRoom] = useState('');
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [callStatus, setCallStatus] = useState('Calling...');
  const [remoteConnected, setRemoteConnected] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const peerRef = useRef(null);
  const retryTimerRef = useRef(null);
  const activeRoomRef = useRef('');
  const sawServerTrueRef = useRef(false);

  if (!user || user.isGuest || user.role === 'admin') return null;

  const myContracts = jobs.filter(
    j => (j.clientId?._id === user._id || j.assignedFreelancer?._id === user._id) && j.status !== 'open'
  );

  const incomingCallJob = myContracts.find(
    j => j.activeCall?.isActive &&
         j.activeCall?.callerId !== user._id &&
         j.activeCall?.roomName !== declinedRoom &&
         activeCallSession?.roomName !== j.activeCall?.roomName
  );
  const cleanupCallMedia = () => {
    activeRoomRef.current = '';
    sawServerTrueRef.current = false;
    if (retryTimerRef.current) {
      clearInterval(retryTimerRef.current);
      retryTimerRef.current = null;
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
    setRemoteConnected(false);
    setCallStatus('Calling...');
  };

  useEffect(() => {
    if (!activeCallSession) {
      cleanupCallMedia();
      return;
    }
    if (activeRoomRef.current === activeCallSession.roomName) return;
    activeRoomRef.current = activeCallSession.roomName;

    const isCaller = activeCallSession.isCaller !== false;
    const room = activeCallSession.roomName;
    let cancelled = false;

    const attachRemote = (stream) => {
      if (cancelled) return;
      remoteStreamRef.current = stream;
      setRemoteConnected(true);
      setCallStatus('Connected');
      if (retryTimerRef.current) {
        clearInterval(retryTimerRef.current);
        retryTimerRef.current = null;
      }
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = stream;
        remoteVideoRef.current.play().catch(() => {});
      }
    };

    const startMediaAndPeer = async () => {
      try {
        setCallStatus(isCaller ? 'Ringing...' : 'Connecting camera & mic...');
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (cancelled) { stream.getTracks().forEach(t => t.stop()); return; }

        localStreamRef.current = stream;
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
          localVideoRef.current.play().catch(() => {});
        }

        const myPeerId = `${room}_${isCaller ? 'caller' : 'callee'}`;
        const targetPeerId = `${room}_${isCaller ? 'callee' : 'caller'}`;

        const peer = new Peer(myPeerId, {
          debug: 1,
          config: { iceServers: buildIceServers() }
        });
        peerRef.current = peer;

        const dialTarget = () => {
          if (!peerRef.current || peerRef.current.destroyed || remoteStreamRef.current) return;
          const call = peerRef.current.call(targetPeerId, stream);
          if (call) call.on('stream', attachRemote);
        };

        peer.on('open', () => {
          if (!isCaller) {
            setCallStatus('Connecting to caller...');
            dialTarget();
            retryTimerRef.current = setInterval(dialTarget, 1500);
          }
        });

        peer.on('call', (incoming) => {
          incoming.answer(stream);
          incoming.on('stream', attachRemote);
        });
      } catch (err) {
        setCallStatus('Camera/Mic Permission Blocked!');
        if (showToast) showToast('Please allow Camera & Mic in browser settings!', 'error');
      }
    };

    startMediaAndPeer();
    return () => { cancelled = true; };
  }, [activeCallSession?.roomName]);
  useEffect(() => {
    if (!activeCallSession) return;
    if (localVideoRef.current && localStreamRef.current) {
      localVideoRef.current.srcObject = localStreamRef.current;
    }
    if (remoteVideoRef.current && remoteStreamRef.current) {
      remoteVideoRef.current.srcObject = remoteStreamRef.current;
    }
  }, [activeCallSession, remoteConnected, callStatus]);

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
      cleanupCallMedia();
      setActiveCallSession(null);
      if (showToast) showToast('Call ended by other user');
    }
  }, [jobs, activeCallSession]);

  const handleAccept = (job) => {
    sawServerTrueRef.current = true;
    setActiveCallSession({
      jobId: job._id,
      roomName: job.activeCall.roomName,
      title: job.title,
      otherName: job.activeCall.callerName,
      isCaller: false,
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
    cleanupCallMedia();
    setActiveCallSession(null);
    if (jid) {
      try {
        await axios.post(`${API_URL}/jobs/${jid}/call/end`);
        if (refreshJobs) refreshJobs();
      } catch (e) {}
    }
    if (showToast) showToast('Video Call Ended');
  };

  const toggleMic = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getAudioTracks().forEach(t => { t.enabled = !t.enabled; setMicMuted(!t.enabled); });
  };

  const toggleCam = () => {
    if (!localStreamRef.current) return;
    localStreamRef.current.getVideoTracks().forEach(t => { t.enabled = !t.enabled; setCamOff(!t.enabled); });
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
                <span className={`w-3 h-3 rounded-full ${remoteConnected ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`}></span>
                <div>
                  <p className="text-sm font-black">{activeCallSession.otherName}</p>
                  <p className="text-[11px] text-emerald-400 font-bold">{callStatus} • {activeCallSession.title}</p>
                </div>
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:inline">Direct Encrypted Call</span>
            </div>

            <div className="relative bg-black h-[400px] sm:h-[470px] flex items-center justify-center">
              <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
              {!remoteConnected && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-slate-950/75 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center animate-pulse">
                    <Video className="w-8 h-8 text-emerald-400" />
                  </div>
                  <p className="text-base font-black">{activeCallSession.otherName}</p>
                  <p className="text-xs text-emerald-400 font-bold animate-pulse">{callStatus}</p>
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
              <button type="button" onClick={toggleCam}
                className={`p-3.5 rounded-full text-xs font-bold transition ${camOff ? 'bg-red-600 text-white' : 'bg-white/15 hover:bg-white/25 text-white'}`}>
                {camOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
              </button>
              <button type="button" onClick={handleEndCall}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-full text-xs font-black flex items-center gap-2 shadow-lg">
                <PhoneOff className="w-5 h-5" /> End Call
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
