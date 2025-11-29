"use strict";
/**
 * Simple Quantum Channel Simulator
 * Simulates noise and eavesdropper interference for QKD demo.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuantumChannelSimulator = void 0;
class QuantumChannelSimulator {
    /**
     * Simulate transmission with noise & optional interception.
     * @param bits input bit string e.g. "01011..."
     * @param eavesdrop probability of interception (0 to 1)
     * @param noise probability of bit flip (0 to 1)
     */
    transmit(bits, eavesdrop = 0.05, noise = 0.02) {
        let intercepted = false;
        if (Math.random() < eavesdrop) {
            intercepted = true;
            // randomly toggle some bits to simulate Eve interference
            bits = this.injectEavesdropperNoise(bits);
        }
        const originalLen = bits.length;
        const transmitted = bits
            .split("")
            .map(bit => (Math.random() < noise ? (bit === "0" ? "1" : "0") : bit))
            .join("");
        const errors = transmitted.split("").reduce((acc, b, i) => acc + (b !== bits[i] ? 1 : 0), 0);
        const errorRate = originalLen > 0 ? parseFloat((errors / originalLen).toFixed(4)) : 0;
        intercepted = intercepted; // marking that packet was intercepted
        return { transmitted, errorRate, intercepted };
    }
    injectEavesdropperNoise(bits) {
        return bits
            .split("")
            .map(bit => (Math.random() < 0.1 ? (bit === "0" ? "1" : "0") : bit))
            .join("");
    }
}
exports.QuantumChannelSimulator = QuantumChannelSimulator;
// Optional quick test (remove later):
if (require.main === module) {
    const channel = new QuantumChannelSimulator();
    const r = channel.transmit("0101010101010101");
    console.log("Channel test result:", r);
}
