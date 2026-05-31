// config/db.js
import pkg from "pg";
const { Pool } = pkg;

// 🔍 DEBUG: check env variables
console.log("DB_HOST 👉", process.env.DB_HOST);
console.log("DB_USER 👉", process.env.DB_USER);
console.log("DB_PASSWORD 👉", process.env.DB_PASSWORD);
console.log("DB_NAME 👉", process.env.DB_NAME);
console.log("DB_PORT 👉", process.env.DB_PORT);

export const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD, // 🔥 MUST be string
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 5432,
  ssl: false, // keep false for local
});

// Test connection
pool.on("connect", () => { 
  console.log("✅ PostgreSQL connected");
});

pool.on("error", (err) => { console.error("❌ DB error", err);
});

