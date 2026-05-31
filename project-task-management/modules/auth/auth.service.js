
// modules/auth/auth.service.js
import { pool } from "../../config/db.js";
import { hashPassword, comparePassword } from "../../utils/password.js";

export const registerUser = async ({ name, email, password, role }) => {
  try{
  const hashed = await hashPassword(password);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1,$2,$3,$4)
     RETURNING id, name, email, role`,
    [name, email, hashed, role || "DEVELOPER"]
  );

  return result.rows[0];
  }catch (err) {
    if (err.code === "23505") {
      // Unique constraint violation
      throw new Error("EMAIL_ALREADY_EXISTS");
    }
    throw err;
  }
};

export const loginUser = async ({ email, password }) => {
  const result = await pool.query(
    "SELECT id, name, email, password, role FROM users WHERE email=$1",
    [email]
  );

  if (result.rows.length === 0) throw new Error("Invalid email or password");

  const user = result.rows[0];
  const match = await comparePassword(password, user.password);

  if (!match) throw new Error("Invalid email or password");

  delete user.password;
  return user;
};



/*

// modules/auth/auth.service.js
import { pool } from "../../config/db.js";
import { hashPassword, comparePassword } from "../../utils/password.js";

export const registerUser = async ({ name, email, password, role = "DEVELOPER" }) => {
  const hashed = await hashPassword(password);
  const result = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role",
    [name, email, hashed, role]
  );
  return result.rows[0];
};

export const loginUser = async ({ email, password }) => {
  const result = await pool.query(
    "SELECT id, email, password, role FROM users WHERE email=$1",
    [email]
  );

  if (result.rows.length === 0) throw new Error("Invalid email or password");

  const user = result.rows[0];
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  delete user.password;
  return user;
};
*/