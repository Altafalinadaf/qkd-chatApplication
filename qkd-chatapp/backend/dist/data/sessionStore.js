"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSession = createSession;
exports.getSession = getSession;
const db_1 = require("./db");
async function createSession(userA, userB, sharedKey) {
    const db = (0, db_1.getDb)();
    const result = await db.run("INSERT INTO sessions (user_a, user_b, shared_key) VALUES (?, ?, ?)", userA, userB, sharedKey);
    return { id: result.lastID, userA, userB, sharedKey };
}
async function getSession(id) {
    const db = (0, db_1.getDb)();
    return db.get("SELECT * FROM sessions WHERE id = ?", id);
}
