import { getDb } from "./db";

export async function saveMessage(
  sessionId: number,
  senderId: number,
  ciphertext: string
) {
  const db = getDb();
  const result = await db.run(
    "INSERT INTO messages (session_id, sender_id, ciphertext) VALUES (?, ?, ?)",
    sessionId,
    senderId,
    ciphertext
  );
  return { id: result.lastID };
}

export async function getMessagesBySession(sessionId: number) {
  const db = getDb();
  return db.all(
    "SELECT * FROM messages WHERE session_id = ? ORDER BY created_at ASC",
    sessionId
  );
}
