"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./api/authRoutes"));
const authCount_1 = __importDefault(require("./api/authCount")); // ✅ add this
const chatRoutes_1 = __importDefault(require("./api/chatRoutes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/auth", authRoutes_1.default);
app.use("/api/auth", authCount_1.default); // ✅ and this
app.use("/api/chat", chatRoutes_1.default);
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT} ✅🚀`);
});
