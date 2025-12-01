"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
exports.db = new sqlite3_1.default.Database("qkd-chatapp.db", (err) => {
    if (err)
        console.log("SQLite DB Init Failed ❌", err);
    else
        console.log("SQLite DB Initialized ✅🚀");
});
// ✔ Create users table
exports.db.run(`CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
)`);
// ✔ Create messages table
exports.db.run(`CREATE TABLE IF NOT EXISTS messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  senderId INTEGER,
  sessionId INTEGER,
  plaintext TEXT
)`);
