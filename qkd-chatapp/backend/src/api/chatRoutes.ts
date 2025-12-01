import express from "express";
import { db } from "../data/db";

const router = express.Router();

// ✔ Session start
router.post("/start-session", (req, res) => {
  const { peerId } = req.body;
  if (!peerId) return res.status(400).json({ message: "Peer ID required ❌" });

  return res.json({
    id: Math.floor(Math.random() * 10000),
    sharedKey: "BB84-KEY-" + Math.random().toString(36).slice(2,9)
  });
});

// ✔ Send message
router.post("/send", (req, res) => {
  const { sessionId, message } = req.body;
  if (!sessionId || !message) return res.status(400).json({ message: "Invalid data ❌" });

  db.run("INSERT INTO messages(senderId, sessionId, plaintext) VALUES(?,?,?)", [1, sessionId, message]);

  return res.json({ senderId: 1, plaintext: message });
});

// ✔ Fetch messages
router.get("/messages/:sessionId", (req, res) => {
  const sessionId = Number(req.params.sessionId);
  db.all("SELECT * FROM messages WHERE sessionId = ?", [sessionId], (err, rows) => {
    if (err) return res.json([]);
    res.json(rows);
  });
});

// ✔ Backend test
router.get("/chat-test", (req, res) => res.json({ status: "Chat API live ✅🚀" }));

export default router;
