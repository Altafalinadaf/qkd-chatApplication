"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const authRoutes_1 = __importDefault(require("./api/authRoutes"));
const authCount_1 = __importDefault(require("./api/authCount"));
const chatRoutes_1 = __importDefault(require("./api/chatRoutes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: "*", methods: ["GET", "POST"] }));
app.use(express_1.default.json());
app.use("/api/auth", authCount_1.default);
app.use("/api/auth", authRoutes_1.default);
app.use("/api/chat", chatRoutes_1.default);
app.get("/", (req, res) => res.send("Backend running ✅🚀"));
const PORT = 4000;
app.listen(PORT, () => console.log("Server running on port 4000 ✅🚀"));
