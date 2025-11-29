"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../data/db");
const router = (0, express_1.Router)();
router.get("/count", async (req, res) => {
    try {
        const db = (0, db_1.getDb)();
        const row = await db.get("SELECT COUNT(*) as count FROM users");
        res.json({ count: row?.count || 0 });
    }
    catch (err) {
        res.status(500).json({ error: "Failed to fetch user count" });
    }
});
exports.default = router;
