import {  defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

export default defineConfig ({
  dialect: "postgresql",
  schema: "./src/db/schema/*",
  out: "./migrations",
  dbCredentials: {
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT!),
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
    database: process.env.DB_NAME!,
    ssl: {
      rejectUnauthorized: false,
    },
  },
});