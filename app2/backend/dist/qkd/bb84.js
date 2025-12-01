"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockBb84Key = mockBb84Key;
// BB84 Mock Key Generator
function mockBb84Key(bits = 32) {
    return Array.from({ length: bits }, () => Math.random() > 0.5 ? "1" : "0").join("");
}
