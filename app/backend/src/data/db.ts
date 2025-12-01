import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";

let db: Database;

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

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userA INTEGER NOT NULL,
      userB INTEGER NOT NULL,
      sharedKey TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sessionId INTEGER NOT NULL,
      senderId INTEGER NOT NULL,
      ciphertext TEXT NOT NULL,
      plaintext TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("✅ SQLite Database Ready");
}

export function getDb() {
  return db;
}
