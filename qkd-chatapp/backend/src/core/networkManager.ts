import { SessionManager } from "./sessionManager";
import { CryptoController } from "../security/classical/cryptoController";
import { saveMessage, getMessagesBySession } from "../data/messageRepo";

export class NetworkManager {
  constructor(
    private sessionManager: SessionManager,
    private crypto = new CryptoController()
  ) {}

  async sendSecureMessage(sessionId: number, senderId: number, plaintext: string) {
    const session = await this.sessionManager.getSession(sessionId);
    if (!session) throw new Error("Session not found");

    const ciphertext = this.crypto.encryptMessage(
      session.shared_key,
      plaintext
    );
    const msg = await saveMessage(sessionId, senderId, ciphertext);
    return { id: msg.id, ciphertext };
  }

  async getMessages(sessionId: number) {
    const session = await this.sessionManager.getSession(sessionId);
    if (!session) throw new Error("Session not found");
    const ciphertexts = await getMessagesBySession(sessionId);

    return ciphertexts.map((m) => ({
      id: m.id,
      senderId: m.sender_id,
      plaintext: this.crypto.decryptMessage(session.shared_key, m.ciphertext)
    }));
  }
}
