import Project from "../model/project.model.js";

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    console.log(name, description);
    const project = await Project.create({
      name,
      description,
      owner: req.user.userId,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProject = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user.userId });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createProject, getProject };
