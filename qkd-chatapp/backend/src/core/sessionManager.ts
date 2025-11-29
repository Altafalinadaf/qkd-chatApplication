import { createSession, getSession } from "../data/sessionStore";
import { QKDController } from "../security/quantum/qkdController";

export class SessionManager {
  private qkd = new QKDController();

  async createSession(userA: number, userB: number) {
    // Quantum key distribution simulation
    const sharedKey = this.qkd.establishSharedKey(userA, userB);
    const session = await createSession(userA, userB, sharedKey);
    return session;
  }

  async getSession(id: number) {
    return getSession(id);
  }
}
