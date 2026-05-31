import { tasks } from "../db/schema"
import { eq } from "drizzle-orm"

export const getAllTasks = async (db: any) => {
  return db.select().from(tasks)
}

export const createTask = async (db: any, data: any) => {
  return db.insert(tasks).values(data)
}

export const getTaskById = async (db: any, id: number) => {
  const result = await db.select().from(tasks).where(eq(tasks.id, id))
  return result[0]
}

export const updateTask = async (db: any, id: number, data: any) => {
  return db.update(tasks).set(data).where(eq(tasks.id, id))
}

export const deleteTask = async (db: any, id: number) => {
  return db.delete(tasks).where(eq(tasks.id, id))
}