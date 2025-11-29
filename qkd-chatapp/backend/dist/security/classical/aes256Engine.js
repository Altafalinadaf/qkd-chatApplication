"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Aes256Engine = void 0;
const crypto_1 = __importDefault(require("crypto"));
class Aes256Engine {
    deriveKey(bitStringKey) {
        // turn "010101..." into a 32-byte key (256 bits)
        const bytes = Buffer.from(bitStringKey, "binary");
        return crypto_1.default.createHash("sha256").update(bytes).digest();
    }
    encrypt(bitStringKey, plaintext) {
        const key = this.deriveKey(bitStringKey);
        const iv = crypto_1.default.randomBytes(16);
        const cipher = crypto_1.default.createCipheriv("aes-256-gcm", key, iv);
        const ciphertext = Buffer.concat([
            cipher.update(plaintext, "utf8"),
            cipher.final()
        ]);
        const tag = cipher.getAuthTag();
        return Buffer.concat([iv, tag, ciphertext]).toString("base64");
    }
    decrypt(bitStringKey, encoded) {
        const data = Buffer.from(encoded, "base64");
        const iv = data.subarray(0, 16);
        const tag = data.subarray(16, 32);
        const ciphertext = data.subarray(32);
        const key = this.deriveKey(bitStringKey);
        const decipher = crypto_1.default.createDecipheriv("aes-256-gcm", key, iv);
        decipher.setAuthTag(tag);
        const plaintext = Buffer.concat([
            decipher.update(ciphertext),
            decipher.final()
        ]);
        return plaintext.toString("utf8");
    }
}
exports.Aes256Engine = Aes256Engine;
