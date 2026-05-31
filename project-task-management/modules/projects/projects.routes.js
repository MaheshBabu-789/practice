// modules/projects/projects.routes.js
import express from "express";
import { createProject, getProjects } from "./projects.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { projectCreateSchema } from "./projects.schema.js";

const router = express.Router();// All routes require authentication

router.use(authMiddleware);// Admin-only for creating projects, but anyone can view
router.post("/", roleMiddleware("ADMIN"), validate(projectCreateSchema), createProject);// Get projects with optional pagination/sorting
router.get("/", roleMiddleware("ADMIN"), getProjects);// Admins can create projects, but anyone can view them

export default router;//
