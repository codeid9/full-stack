import express from "express";
import protect from "../middleware/auth.middleware.js";
import { createProject, getProject } from "../controller/project.controller.js";

const ProjectRouter = express.Router();

ProjectRouter.post("/", protect, createProject);
ProjectRouter.get("/", protect, getProject);

export default ProjectRouter;
