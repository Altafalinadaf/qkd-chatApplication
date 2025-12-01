import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("✅ Client connected:", socket.id);

  // JOIN ROOM when both users click Start Session
  socket.on("join-room", (room) => {
    socket.join(room);
    console.log(`👥 User joined room: ${room}`);
  });

  // LISTEN for message from frontend
  socket.on("chat-message", (data) => {
    console.log("📩 Message received on server:", data);
    // SEND message to both users in that room
    io.to(data.room).emit("chat-message", data);
  });

  // Typing event (optional)
  socket.on("typing", (room) => {
    socket.to(room).emit("typing");
  });

  socket.on("disconnect", () => {
    console.log("❌ Disconnected:", socket.id);
  });
});

// START SERVER
server.listen(5000, () => {
  console.log("🚀 :contentReference[oaicite:0]{index=0} running on port 5000");
});
