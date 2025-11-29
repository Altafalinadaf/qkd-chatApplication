export class QuantumRngSimulator {
  randomBits(length: number): string {
    let bits = "";
    for (let i = 0; i < length; i++) {
      bits += Math.random() < 0.5 ? "0" : "1";
    }
    return bits;
  }
}
