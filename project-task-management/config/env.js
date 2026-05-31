import dotenv from "dotenv";

dotenv.config();

console.log("✅ ENV LOADED");


export const env = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
};
