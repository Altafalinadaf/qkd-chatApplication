import { getDb } from "./db";

export async function createSession(userA: number, userB: number, sharedKey: string) {
  const db = getDb();
  const result = await db.run(
    "INSERT INTO sessions (user_a, user_b, shared_key) VALUES (?, ?, ?)",
    userA,
    userB,
    sharedKey
  );
  return { id: result.lastID, userA, userB, sharedKey };
}

export async function getSession(id: number) {
  const db = getDb();
  return db.get("SELECT * FROM sessions WHERE id = ?", id);
}
