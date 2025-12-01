import express from "express";
import cors from "cors";

import authRoutes from "./api/authRoutes";
import authCount from "./api/authCount";
import chatRoutes from "./api/chatRoutes";

const app = express();

app.use(cors({ origin: "*", methods: ["GET","POST"] }));
app.use(express.json());

app.use("/api/auth", authCount);
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

app.get("/", (req,res) => res.send("Backend running ✅🚀"));

const PORT = 4000;
app.listen(PORT, () => console.log("Server running on port 4000 ✅🚀"));
