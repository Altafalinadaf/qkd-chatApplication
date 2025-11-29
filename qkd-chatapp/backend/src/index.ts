import express from "express";
import cors from "cors";
import authRoutes from "./api/authRoutes";
import authCount from "./api/authCount"; // ✅ add this
import chatRoutes from "./api/chatRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/auth", authCount);  // ✅ and this
app.use("/api/chat", chatRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT} ✅🚀`);
});
