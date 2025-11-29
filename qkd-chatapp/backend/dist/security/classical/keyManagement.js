"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KeyManagement = void 0;
class KeyManagement {
    // For demo: just use the QKD key directly.
    // In a real system you'd store / rotate / derive subkeys.
    getSessionEncryptionKey(sharedQkdKey) {
        return sharedQkdKey;
    }
    getSessionAuthKey(sharedQkdKey) {
        return sharedQkdKey.split("").reverse().join("");
    }
}
exports.KeyManagement = KeyManagement;
