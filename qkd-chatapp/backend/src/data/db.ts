import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";

let db: Database | null = null;

// ✅ Initialize SQLite DB + Users Table
export async function initDb() {
  db = await open({
    filename: "qkd-chatapp.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      avatar TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sessionId INTEGER NOT NULL,
      senderId INTEGER NOT NULL,
      ciphertext TEXT NOT NULL,
      plaintext TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userA INTEGER NOT NULL,
      userB INTEGER NOT NULL,
      sharedKey TEXT NOT NULL
    );
  `);

  console.log("SQLite DB Initialized ✅ Tables Ready 🚀");
}

// ✅ Get DB instance safely
export function getDb(): Database {
  if (!db) {
    throw new Error("❌ DB not initialized. Call initDb() first");
  }
  return db;
}

// Optional: initialize on import if needed
initDb().catch(err => console.error("SQLite init failed:", err));
