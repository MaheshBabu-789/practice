// modules/users/user.schema.js
import { z } from "zod";

export const userQuerySchema = z.object({
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sortBy: z.string().optional(),
    order: z.string().optional()
  })
});
