import "dotenv/config";

import { Hono } from "hono";
import { serve } from "@hono/node-server";
import uploadRoutes from "./routes/upload.routes.js";

const app = new Hono();

app.route("/", uploadRoutes);

serve({
  fetch: app.fetch,
  port: Number(process.env.PORT) || 3000,
});

console.log(`🚀 Server running on http://localhost:${process.env.PORT || 3000}`);