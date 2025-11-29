"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDb = initDb;
exports.getDb = getDb;
const sqlite3_1 = __importDefault(require("sqlite3"));
const sqlite_1 = require("sqlite");
let db = null;
// ✅ Initialize SQLite DB + Users Table
async function initDb() {
    db = await (0, sqlite_1.open)({
        filename: "qkd-chatapp.db",
        driver: sqlite3_1.default.Database,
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
function getDb() {
    if (!db) {
        throw new Error("❌ DB not initialized. Call initDb() first");
    }
    return db;
}
// Optional: initialize on import if needed
initDb().catch(err => console.error("SQLite init failed:", err));
