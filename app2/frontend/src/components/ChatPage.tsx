import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { FiLock, FiLogOut, FiSend, FiUsers, FiKey } from "react-icons/fi";
import { Users, ShieldCheck, Zap } from "lucide-react";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";

interface ChatMessage {
  id: number;
  from: "you" | "peer" | "system";
  text: string;
  cipherText?: string;
  timestamp: string;
  delivered?: boolean;
}

const encryptToBinary = (text: string) =>
  text.split("").map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");

const userId = crypto.randomUUID().slice(0,8); // or keep your localStorage ID
let sessionId: string|null = null;

const ChatPage = ({ onLogout }) => {
  const [peerId, setPeerId] = useState("");
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionKey, setSessionKey] = useState<string|null>("None");
  const [showPicker, setShowPicker] = useState(false);
  const socketRef = useRef<Socket|null>(null);

  useEffect(() => {
    const s = io("http://localhost:5000");
    socketRef.current = s;

    // Receive chat
    s.on("chat-receive", ({ from, text }) => {
      setMessages(prev => [...prev, {
        id: Date.now(),
        from: from===userId ? "you":"peer",
        text,
        cipherText: encryptToBinary(text),
        timestamp: new Date().toLocaleTimeString(),
        delivered: true
      }]);
    });

    // Receive typing
    s.on("typing-receive", ({ from, isTyping }) => {
      if(from===userId) return;
      setTyping(isTyping);
    });

    // Receive online users
    s.on("onlineUsers", (list) => {
      setOnline(list);
    });

    return () => s.disconnect();
  }, []);

  const startSession = () => {
    const peer = peerId.trim();
    if(!peer) return;
    sessionId = [userId, peer].sort().join("_");
    setSessionKey(generate32BitKey());
    setSessionActive(true);
  };

  const sendMessage = () => {
    if(!sessionActive) {
      alert("Start session first!");
      return;
    }
    const text = msg.trim();
    if(!text) return;

    const cipher = encryptToBinary(text);
    setMessages(prev => [...prev, {
      id: Date.now(),
      from: "you",
      text,
      cipherText: cipher,
      timestamp: new Date().toLocaleTimeString(),
      delivered: true
    }]);

    socketRef.current?.emit("chat-send", { sessionId, from:userId, text });
    setMsg("");
  };

 return (
  <div className="chat-wrapper">

    {/* SIDE PANEL */}
    <aside className="side-panel">
      <div className="logo-title">
        <FiKey className="cyan"/> <h2>Quantum Key Chat</h2>
      </div>

      <div className="id-box">🆔 {userId}</div>

      <div className="session-box">
        <FiLock className="green"/>
        <span className="key-text">{sessionKey||"No QKD key"}</span>
      </div>

      <div className="status">
        {sessionActive ? <ShieldCheck className="green"/> : <FiUsers className="red"/> }
        {sessionActive?"Secure Chat":"Not connected"}
      </div>

      <input
        placeholder="Enter Peer ID..."
        value={peerId}
        onChange={(e)=> setPeerId(e.target.value)}
        className="peer-input"
      />

      <button onClick={startSession} className="btn-glow">
        <Users/> Connect
      </button>

      <button onClick={onLogout} className="btn-red">
        <FiLogOut/> Logout
      </button>
    </aside>

    {/* CHAT BOX */}
    <section className="chat-box">
      <div className="chat-window">
        {messages.map(m=> (
          <div key={m.id} className={m.from==="you"?"bubble-you":"bubble-peer"}>
            <small>{m.timestamp}</small>
            <p>{m.text}</p>
            {m.cipherText && <div className="binary">🔐 {m.cipherText}</div>}
          </div>
        ))}
      </div>

      {/* INPUT AREA */}
      <div className="input-bar">
        <button onClick={()=> setShowPicker(!showPicker)}>😊</button>
        {showPicker && (
          <div className="emoji-popup">
            <Picker data={data} onEmojiSelect={(e:any)=> setMsg(p=>p+e.native)} />
          </div>
        )}

        <input
          placeholder="Type a message..."
          className="msg-input"
          disabled={!sessionActive}
          value={msg}
          onChange={(e)=> setMsg(e.target.value)}
          onKeyDown={(e)=> e.key==="Enter" && sendMessage()}
        />

        <button onClick={sendMessage} className="send-btn"><FiSend/></button>
      </div>
    </section>

  </div>
 );
};

export default ChatPage;
