"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoController = void 0;
const aes256Engine_1 = require("./aes256Engine");
const hmacAuth_1 = require("./hmacAuth");
const keyManagement_1 = require("./keyManagement");
class CryptoController {
    constructor() {
        this.aes = new aes256Engine_1.Aes256Engine();
        this.hmac = new hmacAuth_1.HmacAuth();
        this.km = new keyManagement_1.KeyManagement();
    }
    encryptMessage(sharedKeyBits, plaintext) {
        const encKey = this.km.getSessionEncryptionKey(sharedKeyBits);
        const authKey = this.km.getSessionAuthKey(sharedKeyBits);
        const ciphertext = this.aes.encrypt(encKey, plaintext);
        const signature = this.hmac.sign(authKey, ciphertext);
        return `${ciphertext}.${signature}`;
    }
    decryptMessage(sharedKeyBits, packaged) {
        const parts = packaged.split(".");
        if (parts.length !== 2) {
            throw new Error("Invalid encrypted message format");
        }
        const [ciphertext, signature] = parts;
        const encKey = this.km.getSessionEncryptionKey(sharedKeyBits);
        const authKey = this.km.getSessionAuthKey(sharedKeyBits);
        const valid = this.hmac.verify(authKey, ciphertext, signature);
        if (!valid) {
            throw new Error("HMAC verification failed");
        }
        const plaintext = this.aes.decrypt(encKey, ciphertext);
        return plaintext;
    }
}
exports.CryptoController = CryptoController;
