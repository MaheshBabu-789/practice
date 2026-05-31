// modules/tasks/task.routes.js
import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { createTask, getTasks, updateTaskStatus } from "./task.controller.js";
import { taskCreateSchema, taskStatusSchema } from "./task.schema.js";

const router = express.Router();// Apply authentication middleware to all routes in this router
router.use(authMiddleware);// Define routes with appropriate role-based access control and validation

router.post("/", roleMiddleware("ADMIN"), validate(taskCreateSchema), createTask);// Only ADMIN can create tasks
router.get("/", getTasks);// Both ADMIN and DEVELOPER can view tasks, but results are filtered based on role
router.put("/:id/status", roleMiddleware("DEVELOPER"), validate(taskStatusSchema), updateTaskStatus);

export default router;
