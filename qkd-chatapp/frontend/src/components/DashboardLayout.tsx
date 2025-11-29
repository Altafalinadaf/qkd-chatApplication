import React, { useState, useEffect } from "react";
import axios from "axios";
import ChatManager from "./ChatManager";
import { SessionUI } from "./SessionUI";
import { SettingsUI } from "./SettingsUI";

export const DashboardLayout: React.FC = () => {
  const [memberCount, setMemberCount] = useState(0);
  const [activeSession, setActiveSession] = useState<number|null>(null);
  const [sharedKey, setSharedKey] = useState<string|null>(null);

  const token = localStorage.getItem("token");

  const loadMembers = async()=>{
    try {
      const res = await axios.get("/api/chat/members", {
        headers: { Authorization:`Bearer ${token}` }
      });
      setMemberCount(res.data.count);
    } catch {}
  };

  useEffect(()=>{ loadMembers(); },[]);

  const handleStartSession = async(peerId:string)=>{
    try {
      const res = await axios.post("/api/chat/start-session", { peerId },{
        headers:{ Authorization:`Bearer ${token}` }
      });
      setActiveSession(res.data.id);
      setSharedKey(res.data.sharedKey);
    } catch {}
  };

  return (
    <div className="grid grid-cols-[1fr,300px] gap-3 p-3 bg-gray-950 h-screen text-white">
      {/* CHAT COLUMN */}
      <div className="bg-gray-900 p-3 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-2">QKD Chat App</h1>
        <p className="text-xs mb-3 text-gray-300">Registered members: {memberCount} 👤</p>

        <ChatManager onStartSession={handleStartSession} />
      </div>

      {/* INFO/SETTINGS COLUMN */}
      <div className="grid grid-rows-[auto,auto,1fr] gap-3">
        {/* Quantum Session Info */}
        <SessionUI sessionId={activeSession} sharedKey={sharedKey} />
        {/* Settings */}
        <SettingsUI />
        {/* Profile */}
        <div className="bg-gray-900 p-3 rounded-2xl shadow">
          <h3 className="text-md font-semibold">Your Profile</h3>
          <p className="text-xs text-gray-300">Welcome to quantum secure chat 🔑⚛️</p>
        </div>
      </div>
    </div>
  );
};
