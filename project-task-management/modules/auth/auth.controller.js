
// modules/auth/auth.controller.js
import { registerUser, loginUser } from "./auth.service.js";
import { generateToken } from "../../utils/jwt.js";

export const register = async (req, res) => {
  try{
  const user = await registerUser(req.body);
  res.status(201).json({ success: true, user });
  }catch (err) {
    if (err.message === "EMAIL_ALREADY_EXISTS") {
      return res.status(409).json({
        error: "Email already exists"
      });
    }

    return res.status(500).json({
      error: "Internal server error"
    });
  }
};

export const login = async (req, res) => {
  const user = await loginUser(req.body);
  const token = generateToken({ userId: user.id, role: user.role });
  res.json({ success: true, user, token });
};




/*

import { loginUser, registerUser } from "./auth.service.js";
import { generateToken } from "../../utils/jwt.js";
//
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "name, email and password are required"
      });
    }

    const user = await registerUser({
      name,
      email,
      password,
      role
    });

    res.status(201).json({ success: true, user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "email and password are required"
      });
    }

    const user = await loginUser({ email, password });
    const token = generateToken({ userId: user.id, role: user.role });

    res.json({ success: true, user, token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};
*/