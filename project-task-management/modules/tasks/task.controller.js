
// modules/tasks/task.controller.js
import * as taskService from "./task.service.js";

export const createTask = async (req, res) => {
  try {
    const task = await taskService.addTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const result = await taskService.fetchTasks(req.query, req.user);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const task = await taskService.updateTaskStatus(
      req.params.id,
      req.body.status
    );
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/*export const updateTaskMeta = async (req, res) => {
  try {
    const task = await taskService.updateTaskMeta(req.params.id, req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

*/

/*

// modules/tasks/task.controller.js
import * as taskService from "./task.service.js";

export const createTask = async (req, res) => {
  try {
    const task = await taskService.addTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTasks = async (req, res) => {
  try { 
    const tasks = await taskService.fetchTasks(req.user);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const task = await taskService.updateTaskStatus(req.params.id, req.body.status);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTaskMeta = async (req, res) => {
  try {
    const task = await taskService.updateTaskMeta(req.params.id, req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const assignTask = async (req, res) => {
  try {
    const { developerId } = req.body;

    const task = await taskService.assignTaskToDeveloper(req.params.id, developerId);
    res.json({success: true, task});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
*/