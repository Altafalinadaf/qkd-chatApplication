import React, { useState, useEffect } from "react";
import { axios } from "axios";

export const ChatPanel: React.FC = () => {
  const [peerId, setPeerId] = useState("");
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [sharedKey, setSharedKey] = useState<string | null>(null);

  const token = localStorage.getItem("token");

  const startSession = async () => {
    const res = await axios.post(
      "/api/chat/start-session",
      { peerId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setSessionId(res.data.id);
    setSharedKey(res.data.sharedKey);
  };

  const sendMessage = async () => {
    if (!sessionId) return;
    const res = await axios.post(
      "/api/chat/send",
      { sessionId, message },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("Cipher sent:", res.data.ciphertext);
    setMessage("");
  };

  const loadMessages = async () => {
    if (!sessionId) return;
    const res = await axios.get(`/api/chat/messages/${sessionId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setMessages(res.data);
  };

  useEffect(() => {
    const i = setInterval(loadMessages, 2000);
    return () => clearInterval(i);
  }, [sessionId]);

  return (
    <div className="p-4 bg-gray-900 text-white h-screen grid grid-rows-[auto,1fr,auto] gap-2">
      <div className="mb-2 flex gap-2">
        <input
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
          placeholder="Peer user ID"
          value={peerId}
          onChange={e => setPeerId(e.target.value)}
        />
        <button onClick={startSession} className="bg-purple-600 px-3 rounded">Start QKD Session</button>
      </div>

      {sessionId && (
        <div className="bg-gray-800 p-3 rounded-2xl overflow-y-auto">
          <h3 className="text-md mb-1">Session #{sessionId}</h3>
          {sharedKey && (
            <p className="text-xs break-all font-mono bg-black p-2 rounded">
              Shared Quantum Key: {sharedKey} ⚛️🔑
            </p>
          )}

          {messages.map(m => (
            <div key={m.id} className="border-b border-gray-700 py-1 text-sm">
              <b>{m.senderId === 1 ? "You" : "Peer"}:</b> {m.plaintext}
            </div>
          ))}
        </div>
      )}

      {sessionId && (
        <div className="flex gap-2 mt-2">
          <input
            className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
            placeholder="Type message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          <button onClick={sendMessage} className="bg-blue-500 px-3 rounded">Send</button>
        </div>
      )}
    </div>
  );
};
