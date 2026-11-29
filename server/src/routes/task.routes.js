import express from "express";
import protect from "../middleware/auth.middleware.js";
import { createTask, getTasks } from "../controller/task.controller.js";

const taskRouter = express.Router();

taskRouter.post("/", protect, createTask);
taskRouter.get("/project/:projectId", protect, getTasks);

export default taskRouter;
