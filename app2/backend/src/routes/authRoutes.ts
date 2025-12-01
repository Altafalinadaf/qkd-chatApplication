import { Router } from "express";
import { register, login } from "../core/authService";
import { getDb } from "../data/db";
import { requireAuth } from "../middleware/authMiddleware";

const router = Router();

// Corrected Routes ✅
router.post("/register", register);
router.post("/login", login);

// Get user/member count ✅
router.get("/count", async (_req, res) => {
  try {
    const row: any = await getDb().get("SELECT COUNT(*) as count FROM users");
    res.json({ count: row?.count || 0 });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Optional route to list members ✅
router.get("/members", requireAuth, async (_req, res) => {
  try {
    const members = await getDb().all("SELECT id, username, avatar FROM users");
    res.json({ members });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
