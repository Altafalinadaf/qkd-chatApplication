import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";
import crypto from "crypto";

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*"} });

// In-memory users DB (demo)
const users = {
  "altaf123": "pass@123",
  "peer888": "hello@2025"
};

// Generate QKD style 32bit key
const generate32BitKey = () => crypto.randomBytes(4).toString("hex");

// Online users
let onlineUsers = {};

// Active chat sessions
let activeSessions = {};

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  /* ===== LOGIN VALIDATION ===== */
  socket.on("login", ({ userId, password }, cb) => {
    if (!userId || !password) {
      cb({ success: false, error: "Missing credentials ❌" });
      return;
    }

    const saved = users[userId];
    if (saved && saved === password) {
      onlineUsers[userId] = socket.id;
      cb({ success: true });
      io.emit("onlineUsers", Object.keys(onlineUsers));
    } else {
      cb({ success: false, error: "Invalid User ID or Password ❌" });
    }
  });

  /* ===== START SESSION (connect 2 peers + generate QKD key) ===== */
  socket.on("start-session", ({ userId, peerId }, cb) => {
    if (!users[userId] || !users[peerId]) {
      cb({ success:false, error:"User does not exist ❌"});
      return;
    }

    const sessionId = [userId, peerId].sort().join("_");
    const key = generate32BitKey();

    activeSessions[sessionId] = { userA: userId, userB: peerId, key };

    // Join both users to a private chat room
    socket.join(sessionId);

    const peerSocketId = onlineUsers[peerId];
    if (peerSocketId) {
      io.to(peerSocketId).socketsJoin(sessionId);
    }

    cb({ success:true, sessionId, key, systemMessage:`🔐 Secure session started between ${userId} & ${peerId}`});
  });

  /* ===== SEND MESSAGE ONLY IN ROOM ===== */
  socket.on("chat-send", ({ sessionId, from, text }) => {
    if (!sessionId || !from || !text) return;

    const session = activeSessions[sessionId];
    if (!session) return;

    io.to(sessionId).emit("chat-receive", {
      from,
      text,
      cipherText: text.split("").map(c => c.charCodeAt(0).toString(2).padStart(8,"0")).join(" "),
      key: session.key,
      timestamp: new Date().toISOString(),
      sessionId
    });
  });

  /* ===== TYPING INDICATOR ONLY IN ROOM ===== */
  socket.on("typing-send", ({ sessionId, from, isTyping }) => {
    io.to(sessionId).emit("typing-receive", { from, isTyping });
  });

  /* ===== LOGOUT ===== */
  socket.on("logout", ({ userId }, cb) => {
    const sid = activeSessions[Object.keys(activeSessions).find(s => s.includes(userId))];
    if (sid) socket.leave(sid);
    delete onlineUsers[userId];
    io.emit("onlineUsers", Object.keys(onlineUsers));
    cb({ success:false });
  });

  socket.on("disconnect", () => {
    const userLeft = Object.keys(onlineUsers).find(k => onlineUsers[k] === socket.id);
    if (userLeft) {
      delete onlineUsers[userLeft];
      io.emit("onlineUsers", Object.keys(onlineUsers));
    }
  });
});

app.get("/", (req, res) => res.send("QKD Secure socket server running"));

server.listen(5000, () => console.log("Server running on port 5000"));
