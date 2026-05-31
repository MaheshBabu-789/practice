
// modules/projects/projects.controller.js
import * as service from "./projects.service.js";

export const createProject = async (req, res) => {
  const project = await service.createProject({
    ...req.body,
    created_by: req.user.userId
  });
  res.status(201).json(project);
};

export const getProjects = async (req, res) => {
  const projects = await service.fetchProjects(req.query);
  res.json(projects);
};



/*

// modules/projects/projects.controller.js
import * as projectService from "./projects.service.js";

export const createProject = async (req, res) => {
  try {
    const project = await projectService.createProject({ ...req.body, created_by: req.user.userId });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await projectService.fetchProjects();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await projectService.fetchProjectById(Number(req.params.id));
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
*/