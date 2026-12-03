import Project from "../model/project.model.js";
import mongoose from "mongoose";

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name?.trim()) {
      return res.status(400).json({ message: "Project name is required!" });
    }

    const existingProject = await Project.findOne({ name: name.trim(), owner: req.user.userId });
    if (existingProject) {
      return res.status(409).json({ message: "You already have a project with this name." });
    }

    const project = await Project.create({
      name: name.trim(),
      description: description?.trim() || "",
      owner: req.user.userId,
    });

    res.status(201).json({ project, message: "Project created successfully." });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.userId }).sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: "Invalid project id!" });

    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProjectById = async (req, res) => {
  try {
    const updateData = {};
    const { name, description } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: "Project name is required!" });
    }
    if (name !== undefined) updateData.name = name.trim();
    if (description !== undefined) updateData.description = description.trim();

    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: "Invalid Project Id!" });

    const project = await Project.findByIdAndUpdate(id, updateData, { new: true });

    if (!project) return res.status(404).json({ message: "Project not found!" });
    res.status(200).json({ project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProjectById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: "Invalid project id" });

    const project = await Project.findByIdAndDelete({ _id: id, owner: req.user.userId });

    res.status(200).json({ message: "Project deleted successfully!", project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createProject, getProjects, getProjectById, deleteProjectById, updateProjectById };
