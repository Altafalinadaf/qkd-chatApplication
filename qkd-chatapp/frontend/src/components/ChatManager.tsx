import React, { useState, useEffect } from "react";
import api from "../api";

export const ChatManager: React.FC = () => {
  const [peerId, setPeerId] = useState("");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  const startSession = async () => {
    try {
      const res = await api.post("/chat/start-session", { peerId });
      setSessionId(res.data.id);
    } catch {
      alert("Session start failed ❌");
    }
  };

  const sendMessage = async () => {
    if (!sessionId) return alert("Start session first ❗");
    try {
      const res = await api.post("/chat/send", { sessionId, message }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessages(p => [...p, res.data]);
      setMessage("");
    } catch {
      alert("Send Failed ❌");
    }
  };

  const fetchMessages = async () => {
    if (!sessionId) return;
    const res = await api.get(`/chat/messages/${sessionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setMessages(res.data);
  };

  useEffect(() => {
    const i = setInterval(fetchMessages, 1200);
    return () => clearInterval(i);
  }, [sessionId]);

  return (
    <div className="h-screen bg-[#0F172A] grid grid-rows-[60px,1fr,70px] text-white">

      {/* Session box */}
      <div className="bg-slate-800 p-4 flex gap-2">
        <input className="flex-1 p-2 rounded bg-slate-900 border"
          placeholder="Enter peer id..."
          value={peerId}
          onChange={e => setPeerId(e.target.value)}
        />
        <button className="bg-emerald-500 p-2 rounded"
          onClick={startSession}
        >
          Start Session
        </button>
      </div>

      {/* Chat */}
      <div className="overflow-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className="bg-blue-600 my-1 p-2 rounded max-w-xl ml-auto">
            {m.plaintext}
          </div>
        ))}
      </div>

      {/* Send */}
      <div className="bg-slate-800 px-4 flex gap-2 items-center">
        <input className="flex-1 p-2 rounded bg-slate-900 border"
          placeholder="Type message..."
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <button className="bg-emerald-500 px-4 py-2 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatManager;
