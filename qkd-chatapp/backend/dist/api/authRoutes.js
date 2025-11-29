"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authManager_1 = require("../core/authManager");
const userRepo_1 = require("../data/userRepo"); // ✅ fetch user after login
const router = (0, express_1.Router)();
const authManager = new authManager_1.AuthManager();
router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;
        const result = await authManager.register(username, password);
        res.json(result);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const token = await authManager.login(username, password);
        // ✅ FIX: After login, fetch full user object so frontend can use ID, avatar, etc.
        const user = await (0, userRepo_1.findUserByUsername)(username);
        if (!user)
            throw new Error("User not found after login");
        // ✅ FIX: Return consistent response
        res.json({
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });
    }
    catch (err) {
        res.status(401).json({ error: err.message });
    }
});
exports.default = router;
