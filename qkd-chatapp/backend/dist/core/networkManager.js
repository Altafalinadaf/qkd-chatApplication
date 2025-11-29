"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkManager = void 0;
const cryptoController_1 = require("../security/classical/cryptoController");
const messageRepo_1 = require("../data/messageRepo");
class NetworkManager {
    constructor(sessionManager, crypto = new cryptoController_1.CryptoController()) {
        this.sessionManager = sessionManager;
        this.crypto = crypto;
    }
    async sendSecureMessage(sessionId, senderId, plaintext) {
        const session = await this.sessionManager.getSession(sessionId);
        if (!session)
            throw new Error("Session not found");
        const ciphertext = this.crypto.encryptMessage(session.shared_key, plaintext);
        const msg = await (0, messageRepo_1.saveMessage)(sessionId, senderId, ciphertext);
        return { id: msg.id, ciphertext };
    }
    async getMessages(sessionId) {
        const session = await this.sessionManager.getSession(sessionId);
        if (!session)
            throw new Error("Session not found");
        const ciphertexts = await (0, messageRepo_1.getMessagesBySession)(sessionId);
        return ciphertexts.map((m) => ({
            id: m.id,
            senderId: m.sender_id,
            plaintext: this.crypto.decryptMessage(session.shared_key, m.ciphertext)
        }));
    }
}
exports.NetworkManager = NetworkManager;
