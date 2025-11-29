"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.findUserByUsername = findUserByUsername;
exports.findUserById = findUserById;
const db_1 = require("./db");
async function createUser(username, passwordHash) {
    const db = (0, db_1.getDb)();
    const result = await db.run("INSERT INTO users (username, password_hash) VALUES (?, ?)", username, passwordHash);
    return { id: result.lastID, username };
}
async function findUserByUsername(username) {
    const db = (0, db_1.getDb)();
    return db.get("SELECT * FROM users WHERE username = ?", username);
}
async function findUserById(id) {
    const db = (0, db_1.getDb)();
    return db.get("SELECT * FROM users WHERE id = ?", id);
}
