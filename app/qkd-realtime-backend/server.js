import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "*" }
});

const sessions = {}; // Store QKD session keys

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Start secure session (room join + key)
  socket.on("start-session", ({ sessionId, userId, peerId }) => {
    socket.join(sessionId);

    if (!sessions[sessionId]) {
      sessions[sessionId] = {
        key: Math.random().toString(36).slice(2, 12), // Fake QKD key
        users: [userId, peerId]
      };
    }

    io.to(sessionId).emit("session-started", {
      sessionId,
      key: sessions[sessionId].key,
      systemMessage: `🔐 QKD Secure session established between ${userId} and ${peerId}`
    });
  });

  // Chat message handling
  socket.on("chat-send", ({ sessionId, from, text }) => {
    io.to(sessionId).emit("chat-receive", {
      sessionId,
      from,
      text,
      timestamp: new Date().toISOString()
    });
  });

  // Typing indicator
  socket.on("typing-send", ({ sessionId, from, isTyping }) => {
    io.to(sessionId).emit("typing-receive", { from, isTyping });
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start the server
httpServer.listen(5000, () => {
  console.log("Socket.IO running → http://localhost:5000");
});
