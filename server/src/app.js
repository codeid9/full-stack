import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRouter from "./routes/user.routes.js";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import ProjectRouter from "./routes/project.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/project", ProjectRouter);

export default app;
