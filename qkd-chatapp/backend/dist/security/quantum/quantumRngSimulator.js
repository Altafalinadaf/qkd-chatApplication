"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuantumRngSimulator = void 0;
class QuantumRngSimulator {
    randomBits(length) {
        let bits = "";
        for (let i = 0; i < length; i++) {
            bits += Math.random() < 0.5 ? "0" : "1";
        }
        return bits;
    }
}
exports.QuantumRngSimulator = QuantumRngSimulator;
