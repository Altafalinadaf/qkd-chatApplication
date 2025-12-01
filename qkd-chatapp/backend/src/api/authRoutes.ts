import express from "express";
import { db } from "../data/db";

const router = express.Router();



// ✔ FIXED register route
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Missing fields ❌" });

  db.run(
    "INSERT INTO users(name, email, password) VALUES(?,?,?)",
    [name, email, password],
    (err) => {
      if (err) return res.status(500).json({ message: "User exists or DB issue ❌" });
      return res.status(200).json({ message: "Register successful ✅🚀" });
    }
  );
});

// ✔ FIXED login route
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(401).json({ message: "Invalid credentials ❌" });

  db.get(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, row) => {
      if (err) return res.status(500).json({ message: "Login failed ❌" });
      if (!row) return res.status(401).json({ message: "User not found ❌" });

      return res.json({
        token: "qkd-token-" + Math.random().toString(36).slice(2),
        senderId: 1,
        user: { id: row.id, name: row.name, email: row.email }
      });
    }
  );
});

export default router;
