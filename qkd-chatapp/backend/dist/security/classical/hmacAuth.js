"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HmacAuth = void 0;
const crypto_1 = __importDefault(require("crypto"));
class HmacAuth {
    /**
     * Generate HMAC-SHA256 signature
     * @param key secret authentication key
     * @param data message ciphertext or payload
     */
    sign(key, data) {
        return crypto_1.default.createHmac("sha256", key)
            .update(data)
            .digest("hex");
    }
    /**
     * Verify HMAC-SHA256 signature safely
     * @param key secret authentication key
     * @param data original signed data
     * @param signature received signature to validate
     */
    verify(key, data, signature) {
        const expected = this.sign(key, data);
        try {
            return crypto_1.default.timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(signature, "hex"));
        }
        catch {
            return false;
        }
    }
}
exports.HmacAuth = HmacAuth;
// Optional standalone test
if (require.main === module) {
    const h = new HmacAuth();
    const s = h.sign("testkey", "hello");
    console.log("HMAC Test:", s, "Valid?", h.verify("testkey", "hello", s));
}
