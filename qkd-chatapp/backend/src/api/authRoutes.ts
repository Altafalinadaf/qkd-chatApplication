import { Router } from "express";
import { AuthManager } from "../core/authManager";
import { findUserByUsername } from "../data/userRepo"; // ✅ fetch user after login

const router = Router();
const authManager = new AuthManager();

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await authManager.register(username, password);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const token = await authManager.login(username, password);

    // ✅ FIX: After login, fetch full user object so frontend can use ID, avatar, etc.
    const user = await findUserByUsername(username);
    if (!user) throw new Error("User not found after login");

    // ✅ FIX: Return consistent response
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username
      }
    });

  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
});

export default router;
