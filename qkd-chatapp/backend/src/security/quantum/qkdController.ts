import { BB84ProtocolEngine } from "./bb84ProtocolEngine";

export class QKDController {
  private bb84 = new BB84ProtocolEngine();

  establishSharedKey(userA: number, userB: number): string {
    // In reality you would use quantum + classical channels.
    // For this demo we just call BB84 simulation once.
    const sharedKeyBits = this.bb84.runProtocol();
    return sharedKeyBits;
  }
}
