import { Router } from "express";
import { getDb } from "../data/db";
import { requireAuth, AuthedRequest } from "../middleware/authMiddleware";
import { mockBb84Key } from "../qkd/bb84";

const router = Router();

// ✅ Start new QKD session with peer
router.post("/start-session", requireAuth, async (req: AuthedRequest, res) => {
  try {
    const { peerId } = req.body;
    const db = getDb();
    const userA = req.userId!;
    const userB = Number(peerId);

    if (!peerId) return res.status(400).json({ error: "Peer ID is required" });

    const sharedKey = mockBb84Key(32); // 32-bit mock BB84 key

    const r = await db.run(
      "INSERT INTO sessions(userA, userB, sharedKey) VALUES (?,?,?)",
      [userA, userB, sharedKey]
    );

    res.json({ id: r.lastID, sharedKey });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Send secure chat
router.post("/send", requireAuth, async (req: AuthedRequest, res) => {
  try {
    const { sessionId, message } = req.body;
    const db = getDb();
    const senderId = req.userId!;
    const ciphertext = `ENC(${message})`;

    await db.run(
      "INSERT INTO messages(sessionId, senderId, ciphertext, plaintext) VALUES (?,?,?,?)",
      [sessionId, senderId, ciphertext, message]
    );

    res.json({ ciphertext, plaintext: message, senderId });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Load chat messages
router.get("/messages/:sessionId", requireAuth, async (_req, res) => {
  try {
    const rows = await getDb().all("SELECT senderId, plaintext, ciphertext FROM messages WHERE sessionId=?", [_req.params.sessionId]);
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
