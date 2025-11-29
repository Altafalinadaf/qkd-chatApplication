import { getDb } from "./db";

export async function createUser(username: string, passwordHash: string) {
  const db = getDb();
  const result = await db.run(
    "INSERT INTO users (username, password_hash) VALUES (?, ?)",
    username,
    passwordHash
  );
  return { id: result.lastID, username };
}

export async function findUserByUsername(username: string) {
  const db = getDb();
  return db.get("SELECT * FROM users WHERE username = ?", username);
}

export async function findUserById(id: number) {
  const db = getDb();
  return db.get("SELECT * FROM users WHERE id = ?", id);
}
