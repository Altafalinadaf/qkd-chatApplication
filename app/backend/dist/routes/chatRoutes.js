"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../data/db");
const authMiddleware_1 = require("../middleware/authMiddleware");
const bb84_1 = require("../qkd/bb84");
const router = (0, express_1.Router)();
// ✅ Start new QKD session with peer
router.post("/start-session", authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const { peerId } = req.body;
        const db = (0, db_1.getDb)();
        const userA = req.userId;
        const userB = Number(peerId);
        if (!peerId)
            return res.status(400).json({ error: "Peer ID is required" });
        const sharedKey = (0, bb84_1.mockBb84Key)(32); // 32-bit mock BB84 key
        const r = await db.run("INSERT INTO sessions(userA, userB, sharedKey) VALUES (?,?,?)", [userA, userB, sharedKey]);
        res.json({ id: r.lastID, sharedKey });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ✅ Send secure chat
router.post("/send", authMiddleware_1.requireAuth, async (req, res) => {
    try {
        const { sessionId, message } = req.body;
        const db = (0, db_1.getDb)();
        const senderId = req.userId;
        const ciphertext = `ENC(${message})`;
        await db.run("INSERT INTO messages(sessionId, senderId, ciphertext, plaintext) VALUES (?,?,?,?)", [sessionId, senderId, ciphertext, message]);
        res.json({ ciphertext, plaintext: message, senderId });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ✅ Load chat messages
router.get("/messages/:sessionId", authMiddleware_1.requireAuth, async (_req, res) => {
    try {
        const rows = await (0, db_1.getDb)().all("SELECT senderId, plaintext, ciphertext FROM messages WHERE sessionId=?", [_req.params.sessionId]);
        res.json(rows);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
