"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthManager = void 0;
exports.verifyJwt = verifyJwt;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config");
const userRepo_1 = require("../data/userRepo");
class AuthManager {
    async register(username, password) {
        const existing = await (0, userRepo_1.findUserByUsername)(username);
        if (existing)
            throw new Error("Username already taken");
        const hash = await bcryptjs_1.default.hash(password, 10);
        const user = await (0, userRepo_1.createUser)(username, hash);
        // ✅ FIX: ensure user.id exists
        if (typeof user.id !== "number") {
            throw new Error("User ID generation failed");
        }
        const token = this.issueToken(user.id);
        return { user, token };
    }
    async login(username, password) {
        const user = await (0, userRepo_1.findUserByUsername)(username);
        if (!user)
            throw new Error("Invalid credentials");
        // ✅ FIX: ensure id exists before using it
        if (typeof user.id !== "number") {
            throw new Error("User ID not found");
        }
        const ok = await bcryptjs_1.default.compare(password, user.password_hash);
        if (!ok)
            throw new Error("Invalid credentials");
        return this.issueToken(user.id);
    }
    issueToken(userId) {
        return jsonwebtoken_1.default.sign({ userId }, config_1.config.jwtSecret, { expiresIn: "12h" });
    }
}
exports.AuthManager = AuthManager;
function verifyJwt(req, res, next) {
    const header = req.headers.authorization;
    if (!header)
        return res.status(401).json({ error: "Missing auth header" });
    const [, token] = header.split(" ");
    try {
        const payload = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        req.userId = payload.userId;
        next();
    }
    catch {
        res.status(401).json({ error: "Invalid token" });
    }
}
