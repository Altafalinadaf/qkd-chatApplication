import { QuantumRngSimulator } from "./quantumRngSimulator";
import { ErrorCorrectionModule } from "./errorCorrectionModule";

/**
 * Extremely simplified BB84-like simulation.
 * Returns a shared binary key as a string, e.g. "010101".
 */
export class BB84ProtocolEngine {
  private rng = new QuantumRngSimulator();
  private ec = new ErrorCorrectionModule();

  runProtocol(): string {
    const rawKeyA = this.rng.randomBits(64);
    const rawKeyB = this.rng.randomBits(64);

    // In real BB84, bases + sifting happen.
    // Here we just pretend that ~80% bits match and then run "error correction".
    const corrected = this.ec.correctErrors(rawKeyA, rawKeyB);
    // Use first 32 bits as final key
    return corrected.slice(0, 32);
  }
}
