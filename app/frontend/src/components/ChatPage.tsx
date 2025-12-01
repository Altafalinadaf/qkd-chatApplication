import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { FiLock, FiLogOut, FiSend, FiUsers, FiKey } from "react-icons/fi";
import "../styles/chat.css"; // We’ll create this below

interface ChatMessage {
  id: number;
  from: "you" | "peer" | "system";
  text: string;
  cipherText?: string;
  timestamp: string;
  delivered?: boolean;
}

const simpleEncrypt = (text: string) =>
  text.split("").map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");

const getOrCreateUserId = () => {
  const key = "qkd-user-id";
  const e = localStorage.getItem(key);
  if (e) return e;
  const id = Math.random().toString(36).slice(2, 10);
  localStorage.setItem(key, id);
  return id;
};

const ChatPage = ({ onLogout }) => {
  const [peerId, setPeerId] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionKey, setSessionKey] = useState<string | null>(null);
  const [typingPeer, setTypingPeer] = useState(false);
  const sessionIdRef = useRef<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const userId = useRef<string>(getOrCreateUserId());

  // Connect socket only once
  useEffect(() => {
    const s = io("http://localhost:5000");
    socketRef.current = s;

    s.on("session-started", ({ key, systemMessage, sessionId }) => {
      setSessionKey(key);
      setSessionActive(true);
      sessionIdRef.current = sessionId;
      setMessages((prev) => [
        { id: Date.now(), from: "system", text: systemMessage, timestamp: new Date().toLocaleTimeString() },
        ...prev
      ]);
    });

    s.on("chat-receive", ({ from, text, timestamp }) => {
      if (from === userId.current) return; // Ignore self-echo here (optimistic UI already adds your msg)
      setMessages((prev) => [...prev, {
        id: Date.now(),
        from: "peer",
        text,
        cipherText: simpleEncrypt(text),
        timestamp: new Date(timestamp).toLocaleTimeString(),
        delivered: true
      }]);
    });

    s.on("typing-receive", ({ from, isTyping }) => {
      if (from === userId.current) return;
      setTypingPeer(isTyping);
      setTimeout(() => setTypingPeer(false), 1800);
    });

    return () => s.disconnect();
  }, []);

  const handleStartSession = () => {
    const peer = peerId.trim();
    if (!peer || !socketRef.current) return;
    const sid = [userId.current, peer].sort().join("_");
    sessionIdRef.current = sid;
    socketRef.current.emit("start-session", { sessionId: sid, userId: userId.current, peerId: peer });
  };

  const handleSend = () => {
    const text = message.trim();
    if (!text || !sessionActive || !socketRef.current || !sessionIdRef.current) return;
    const cipher = simpleEncrypt(text);

    // Add immediately to UI (optimistic)
    setMessages((prev) => [...prev, {
      id: Date.now(),
      from: "you",
      text,
      cipherText: cipher,
      timestamp: new Date().toLocaleTimeString(),
      delivered: true
    }]);

    socketRef.current.emit("chat-send", { sessionId: sessionIdRef.current, from: userId.current, text });
    setMessage("");
  };

  const handleTyping = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!socketRef.current || !sessionIdRef.current) return;
    socketRef.current.emit("typing-send", { sessionId: sessionIdRef.current, from: userId.current, isTyping: true });
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black to-blue-950">
      <div className="w-full max-w-5xl bg-black/40 backdrop-blur-xl p-5 rounded-3xl shadow-xl border border-white/10">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2 text-white">
            <FiKey className="text-cyan-400 text-xl"/>
            <span className="font-semibold">Your ID:</span>
            <span className="tracking-widest bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/20">
              {userId.current}
            </span>
          </div>
          <button onClick={onLogout} className="text-red-400 hover:text-red-500 flex items-center gap-1">
            <FiLogOut/> Logout
          </button>
        </div>

        {/* SESSION BAR */}
        <div className="flex justify-between items-center bg-blue-900/20 p-3 rounded-2xl border border-white/10 mb-4">
          <div className="flex items-center gap-2 text-white">
            <FiLock className="text-green-400 text-lg"/>
            <span className="font-medium">Session Key:</span>
            <span className="tracking-widest text-cyan-300">{sessionKey || "No active session"}</span>
          </div>
          <span className={sessionActive ? "text-green-500" : "text-orange-400"}>{sessionActive ? "Secure ✅" : "Not Connected ❌"}</span>
        </div>

        {/* PEER INPUT */}
        <div className="flex gap-2 mb-4">
          <input
            value={peerId}
            onChange={(e) => setPeerId(e.target.value)}
            placeholder="Enter peer user ID"
            className="flex-1 p-3 rounded-2xl bg-black/50 text-white border border-white/10 focus:outline-none focus:ring-2 ring-cyan-500"
          />
          <button
            onClick={handleStartSession}
            className="px-5 py-3 rounded-2xl bg-cyan-500 hover:brightness-110 transition-all flex items-center gap-1 text-black font-semibold"
          >
            <FiUsers/> Connect
          </button>
        </div>

        {/* CHAT WINDOW */}
        <div className="h-[420px] overflow-y-auto space-y-3 pr-2 custom-scroll">
          {messages.map((m) => (
            <div key={m.id} className={m.from === "you" ? "chat-bubble-you" : m.from === "peer" ? "chat-bubble-peer" : "chat-bubble-system"}>
              <div className="bubble-text">{m.text}</div>
              {m.cipherText && (
                <div className="bubble-enc">
                  <FiLock/> {m.cipherText}
                </div>
              )}
            </div>
          ))}

          {typingPeer && (
            <div className="text-gray-400 text-sm italic ml-1 animate-pulse">Peer is typing…</div>
          )}
        </div>

        {/* MESSAGE INPUT */}
        <div className="flex gap-2 mt-4">
          <input
            disabled={!sessionActive}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleTyping}
            placeholder="Type a message…"
            className="flex-1 p-3 rounded-2xl bg-black/50 text-white border border-white/10 focus:outline-none focus:ring-2 ring-cyan-500 disabled:opacity-50"
          />
          <button
            disabled={!sessionActive || !message.trim()}
            onClick={handleSend}
            className="p-4 bg-cyan-600 hover:brightness-125 rounded-2xl disabled:opacity-40"
          >
            <FiSend className="text-white text-lg"/>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ChatPage;
