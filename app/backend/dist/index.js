"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const chatRoutes_1 = __importDefault(require("./routes/chatRoutes"));
const db_1 = require("./data/db");
const app = (0, express_1.default)();
const PORT = 4000;
// middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// routes
app.use("/api/auth", authRoutes_1.default);
app.use("/api/chat", chatRoutes_1.default);
// start
(0, db_1.initDb)()
    .then(() => {
    app.listen(PORT, () => {
        console.log(`✅ Backend running on http://localhost:${PORT}`);
    });
})
    .catch((err) => {
    console.error("DB init failed:", err);
});
