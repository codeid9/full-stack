import express from "express";
import protect from "../middleware/auth.middleware.js";
import {
  createProject,
  deleteProjectById,
  getProjects,
  getProjectById,
  updateProjectById,
} from "../controller/project.controller.js";

const projectRouter = express.Router();

projectRouter.get("/", protect, getProjects);
projectRouter.get("/:id", protect, getProjectById);
projectRouter.post("/", protect, createProject);
projectRouter.put("/:id", protect, updateProjectById);
projectRouter.delete("/:id", protect, deleteProjectById);

export default projectRouter;
