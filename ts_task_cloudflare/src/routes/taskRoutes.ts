import { Hono } from "hono"
import { getDb } from "../db/db"
import { Env } from "../types/env"
import * as taskService from "../services/taskService"
import { successResponse, errorResponse } from "../utils/response"

export const taskRoutes = new Hono<{ Bindings: Env }>()

taskRoutes.get("/", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const tasks = await taskService.getAllTasks(db)
  return c.json(successResponse(tasks, "Tasks fetched"))
})

taskRoutes.post("/", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const body = await c.req.json()

  await taskService.createTask(db, body)

  return c.json(successResponse(null, "Task created"))
})

taskRoutes.get("/:id", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const id = Number(c.req.param("id"))

  const task = await taskService.getTaskById(db, id)

  if (!task) {
    return c.json(errorResponse("Task not found"), 404)
  }

  return c.json(successResponse(task, "Task fetched"))
})

taskRoutes.put("/:id", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const id = Number(c.req.param("id"))
  const body = await c.req.json()

  await taskService.updateTask(db, id, body)

  return c.json(successResponse(null, "Task updated"))
})

taskRoutes.delete("/:id", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const id = Number(c.req.param("id"))

  await taskService.deleteTask(db, id)

  return c.json(successResponse(null, "Task deleted"))
})

taskRoutes.get("/", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const tasks = await taskService.getAllTasks(db)

  return c.json(successResponse(tasks, "Tasks fetched"))
})

taskRoutes.post("/", async (c) => {
  const db = getDb(c.env.DATABASE_URL)
  const body = await c.req.json()

  await taskService.createTask(db, body)

  return c.json(successResponse(null, "Task created"))
})