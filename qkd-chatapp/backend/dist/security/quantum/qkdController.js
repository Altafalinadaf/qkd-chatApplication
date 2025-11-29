"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QKDController = void 0;
const bb84ProtocolEngine_1 = require("./bb84ProtocolEngine");
class QKDController {
    constructor() {
        this.bb84 = new bb84ProtocolEngine_1.BB84ProtocolEngine();
    }
    establishSharedKey(userA, userB) {
        // In reality you would use quantum + classical channels.
        // For this demo we just call BB84 simulation once.
        const sharedKeyBits = this.bb84.runProtocol();
        return sharedKeyBits;
    }
}
exports.QKDController = QKDController;
