import sqlite3 from "sqlite3";

export const db = new sqlite3.Database("qkd-chatapp.db", (err) => {
  if (err) console.log("SQLite DB Init Failed ❌", err);
  else console.log("SQLite DB Initialized ✅🚀");
});

// ✔ Create users table
db.run(`CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
)`);

// ✔ Create messages table
db.run(`CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  senderId INTEGER,
  sessionId INTEGER,
  plaintext TEXT
)`);
