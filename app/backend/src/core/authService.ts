import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import { getDb } from "../data/db";

const JWT_SECRET = "super-secret-key-change-me";

export async function register(req: Request, res: Response) {
  try {
    const { username, password, avatar } = req.body;
    const db = getDb();

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const hash = await bcrypt.hash(password, 10);
    const r = await db.run(
      "INSERT INTO users(username, password_hash, avatar) VALUES (?,?,?)",
      [username, hash, avatar || ""]
    );

    const userId = r.lastID;
    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "12h" });

    res.json({ token, user: { id: userId, username, avatar } });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;
    const db = getDb();

    const user: any = await db.get("SELECT * FROM users WHERE username =?", [username]);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials ❌" });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "12h" });

    res.json({ token, user: { id: user.id, username, avatar: user.avatar } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
