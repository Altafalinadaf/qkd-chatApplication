"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authService_1 = require("../core/authService");
const db_1 = require("../data/db");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
// Corrected Routes ✅
router.post("/register", authService_1.register);
router.post("/login", authService_1.login);
// Get user/member count ✅
router.get("/count", async (_req, res) => {
    try {
        const row = await (0, db_1.getDb)().get("SELECT COUNT(*) as count FROM users");
        res.json({ count: row?.count || 0 });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Optional route to list members ✅
router.get("/members", authMiddleware_1.requireAuth, async (_req, res) => {
    try {
        const members = await (0, db_1.getDb)().all("SELECT id, username, avatar FROM users");
        res.json({ members });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
exports.default = router;
