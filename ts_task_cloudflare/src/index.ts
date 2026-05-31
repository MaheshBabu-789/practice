import { Hono } from "hono"
import { taskRoutes } from "./routes/taskRoutes"
import { Env } from "./types/env"

const app = new Hono<{ Bindings: Env }>()

app.get("/", (c) => c.text("Task API running"))

app.route("/tasks", taskRoutes)

export default app