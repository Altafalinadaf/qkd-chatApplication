import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { createUser, findUserByUsername } from "../data/userRepo";
import { Request, Response, NextFunction } from "express";

export class AuthManager {
  async register(username: string, password: string) {
    const existing = await findUserByUsername(username);
    if (existing) throw new Error("Username already taken");

    const hash = await bcrypt.hash(password, 10);
    const user = await createUser(username, hash);

    // ✅ FIX: ensure user.id exists
    if (typeof user.id !== "number") {
      throw new Error("User ID generation failed");
    }

    const token = this.issueToken(user.id);
    return { user, token };
  }

  async login(username: string, password: string) {
    const user = await findUserByUsername(username);
    if (!user) throw new Error("Invalid credentials");

    // ✅ FIX: ensure id exists before using it
    if (typeof user.id !== "number") {
      throw new Error("User ID not found");
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) throw new Error("Invalid credentials");

    return this.issueToken(user.id);
  }

  issueToken(userId: number) {
    return jwt.sign({ userId }, config.jwtSecret, { expiresIn: "12h" });
  }
}

export function verifyJwt(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Missing auth header" });

  const [, token] = header.split(" ");
  try {
    const payload = jwt.verify(token, config.jwtSecret) as any;
    (req as any).userId = payload.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}
