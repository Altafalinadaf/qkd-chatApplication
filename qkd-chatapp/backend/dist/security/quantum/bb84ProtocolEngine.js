"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BB84ProtocolEngine = void 0;
const quantumRngSimulator_1 = require("./quantumRngSimulator");
const errorCorrectionModule_1 = require("./errorCorrectionModule");
/**
 * Extremely simplified BB84-like simulation.
 * Returns a shared binary key as a string, e.g. "010101".
 */
class BB84ProtocolEngine {
    constructor() {
        this.rng = new quantumRngSimulator_1.QuantumRngSimulator();
        this.ec = new errorCorrectionModule_1.ErrorCorrectionModule();
    }
    runProtocol() {
        const rawKeyA = this.rng.randomBits(64);
        const rawKeyB = this.rng.randomBits(64);
        // In real BB84, bases + sifting happen.
        // Here we just pretend that ~80% bits match and then run "error correction".
        const corrected = this.ec.correctErrors(rawKeyA, rawKeyB);
        // Use first 32 bits as final key
        return corrected.slice(0, 32);
    }
}
exports.BB84ProtocolEngine = BB84ProtocolEngine;
