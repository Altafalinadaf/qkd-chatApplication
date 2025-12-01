"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../data/db");
const JWT_SECRET = "super-secret-key-change-me";
async function register(req, res) {
    try {
        const { username, password, avatar } = req.body;
        const db = (0, db_1.getDb)();
        if (!username || !password) {
            return res.status(400).json({ error: "Username and password required" });
        }
        const hash = await bcryptjs_1.default.hash(password, 10);
        const r = await db.run("INSERT INTO users(username, password_hash, avatar) VALUES (?,?,?)", [username, hash, avatar || ""]);
        const userId = r.lastID;
        const token = jsonwebtoken_1.default.sign({ userId }, JWT_SECRET, { expiresIn: "12h" });
        res.json({ token, user: { id: userId, username, avatar } });
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
}
async function login(req, res) {
    try {
        const { username, password } = req.body;
        const db = (0, db_1.getDb)();
        const user = await db.get("SELECT * FROM users WHERE username =?", [username]);
        if (!user)
            return res.status(401).json({ error: "Invalid credentials" });
        const ok = await bcryptjs_1.default.compare(password, user.password_hash);
        if (!ok)
            return res.status(401).json({ error: "Invalid credentials ❌" });
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "12h" });
        res.json({ token, user: { id: user.id, username, avatar: user.avatar } });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
}
