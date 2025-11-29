"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorCorrectionModule = void 0;
class ErrorCorrectionModule {
    /**
     * For demo: simply choose bit positions where A and B match,
     * fallback to A's bit otherwise.
     */
    correctErrors(a, b) {
        let out = "";
        const len = Math.min(a.length, b.length);
        for (let i = 0; i < len; i++) {
            if (a[i] === b[i])
                out += a[i];
            else
                out += Math.random() < 0.5 ? a[i] : b[i];
        }
        return out;
    }
}
exports.ErrorCorrectionModule = ErrorCorrectionModule;
