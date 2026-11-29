import mongoose from "mongoose";
import Project from "../model/project.model.js";
import Task from "../model/task.model.js";

const createTask = async (req, res) => {
  try {
    const { title, projectId } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: "Title is required!" });
    if (!mongoose.isValidObjectId(projectId)) return res.status(400).json({ message: "Invalid project Id!" });

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: "Project not found!" });

    if (project.owner.toString() !== req.user.userId)
      return res.status(403).json({ message: "Not Authrized for this project!" });

    const task = await Task.create({ title, project: projectId });
    res.status(201).json({ message: "Task created.", task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const projectDoc = await Project.findById(projectId);
    if (!projectDoc) return res.status(404).json({ message: "Project not found!" });

    if (projectDoc.owner.toString() !== req.user.userId) return res.status(403).json({ message: "Not Authorized!" });

    const tasks = await Task.find({ project: projectId });
    res.status(200).json({ message: "Tasks fetched Succefully!", tasks });
  } catch (error) {
    res.status.json({ message: error.message });
  }
};

export { createTask, getTasks };
