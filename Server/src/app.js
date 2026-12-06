import express from "express";
import cors from "cors";
import cookieParser from 'cookie-parser'

import authRoutes from "./routes/auth.routes.js";
import interviewRouter from "./routes/interview.routes.js";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173", "https://hire-stack-ai.vercel.app"],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api", authRoutes);
app.use("/api/interview", interviewRouter);

export default app;