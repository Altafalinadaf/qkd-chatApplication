import express from "express";
import cors from "cors";
import { config } from "./config";
import { initDb } from "./data/db";
import authRoutes from "./api/authRoutes";
import chatRoutes from "./api/chatRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

initDb().then(() => {
  app.listen(config.port, () => {
    console.log(`Backend running on http://localhost:${config.port}`);
  });
});
