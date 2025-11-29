"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionManager = void 0;
const sessionStore_1 = require("../data/sessionStore");
const qkdController_1 = require("../security/quantum/qkdController");
class SessionManager {
    constructor() {
        this.qkd = new qkdController_1.QKDController();
    }
    async createSession(userA, userB) {
        // Quantum key distribution simulation
        const sharedKey = this.qkd.establishSharedKey(userA, userB);
        const session = await (0, sessionStore_1.createSession)(userA, userB, sharedKey);
        return session;
    }
    async getSession(id) {
        return (0, sessionStore_1.getSession)(id);
    }
}
exports.SessionManager = SessionManager;
