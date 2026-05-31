
// modules/tasks/task.schema.js
import { z } from "zod";

export const taskCreateSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    project_id: z.number(),
    assigned_to: z.number()
  })
});

export const taskStatusSchema = z.object({
  body: z.object({
    status: z.enum(["PENDING", "IN_PROGRESS", "DONE"])
  })
});
