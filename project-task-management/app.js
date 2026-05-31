// app.js
import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";
import projectRoutes from "./modules/projects/projects.routes.js";
import taskRoutes from "./modules/tasks/task.routes.js";

const app = express();
app.use(express.json());

// Health check
app.get("/health", (req, res) => res.json({ status: "OK" }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

export default app; 
