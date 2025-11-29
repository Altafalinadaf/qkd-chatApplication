"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveMessage = saveMessage;
exports.getMessagesBySession = getMessagesBySession;
const db_1 = require("./db");
async function saveMessage(sessionId, senderId, ciphertext) {
    const db = (0, db_1.getDb)();
    const result = await db.run("INSERT INTO messages (session_id, sender_id, ciphertext) VALUES (?, ?, ?)", sessionId, senderId, ciphertext);
    return { id: result.lastID };
}
async function getMessagesBySession(sessionId) {
    const db = (0, db_1.getDb)();
    return db.all("SELECT * FROM messages WHERE session_id = ? ORDER BY created_at ASC", sessionId);
}
