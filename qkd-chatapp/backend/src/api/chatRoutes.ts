import { Router } from "express";
import { SessionManager } from "../core/sessionManager";
import { NetworkManager } from "../core/networkManager";
import { verifyJwt } from "../core/authManager";

const router = Router();
const sessionManager = new SessionManager();
const networkManager = new NetworkManager(sessionManager);

router.use(verifyJwt); // protect all chat routes

router.post("/start-session", async (req, res) => {
  const userId = (req as any).userId as number;
  const peerId = Number(req.body.peerId);

  const session = await sessionManager.createSession(userId, peerId);
  res.json(session);
});

router.post("/send", async (req, res) => {
  const userId = (req as any).userId as number;
  const { sessionId, message } = req.body;

  const result = await networkManager.sendSecureMessage(sessionId, userId, message);
  res.json(result);
});

router.get("/messages/:sessionId", async (req, res) => {
  const sessionId = Number(req.params.sessionId);
  const messages = await networkManager.getMessages(sessionId);
  res.json(messages);
});

export default router;
