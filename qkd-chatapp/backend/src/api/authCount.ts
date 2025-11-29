import { Router } from "express";
import { getDb } from "../data/db";

const router = Router();

router.get("/count", async (req, res) => {
  try {
    const db = getDb();
    const row = await db.get("SELECT COUNT(*) as count FROM users");
    res.json({ count: row?.count || 0 });
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch user count" });
  }
});

export default router;
