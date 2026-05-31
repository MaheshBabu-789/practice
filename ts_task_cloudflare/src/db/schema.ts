import { pgTable, serial, text } from "drizzle-orm/pg-core"

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title"),
  description: text("description"),
  status: text("status").default("pending"),
  hello: text("hello").default("world")
})