"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const sessionManager_1 = require("../core/sessionManager");
const networkManager_1 = require("../core/networkManager");
const authManager_1 = require("../core/authManager");
const router = (0, express_1.Router)();
const sessionManager = new sessionManager_1.SessionManager();
const networkManager = new networkManager_1.NetworkManager(sessionManager);
router.use(authManager_1.verifyJwt); // protect all chat routes
router.post("/start-session", async (req, res) => {
    const userId = req.userId;
    const peerId = Number(req.body.peerId);
    const session = await sessionManager.createSession(userId, peerId);
    res.json(session);
});
router.post("/send", async (req, res) => {
    const userId = req.userId;
    const { sessionId, message } = req.body;
    const result = await networkManager.sendSecureMessage(sessionId, userId, message);
    res.json(result);
});
router.get("/messages/:sessionId", async (req, res) => {
    const sessionId = Number(req.params.sessionId);
    const messages = await networkManager.getMessages(sessionId);
    res.json(messages);
});
exports.default = router;
