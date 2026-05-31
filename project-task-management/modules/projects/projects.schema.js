
// modules/projects/projects.schema.js
import { z } from "zod";

export const projectCreateSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    description: z.string().optional()
  })
});
