// modules/users/user.controller.js
import { fetchUsers } from "./user.service.js";

export const getUsers = async (req, res) => {
  try {
    const result = await fetchUsers(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("GET USERS ERROR 👉", err);
    res.status(500).json({ error: "Server error" });
  }
};




/*
// modules/users/user.controller.js
import { fetchUsers } from "./user.service.js";

export const getUsers = async (req, res) => {
  try {
    const users = await fetchUsers();
    res.json({ success: true, users });
  } catch (err) {
    console.error("GET USERS ERROR 👉", err);
    res.status(500).json({ error: "Server error" });
  }
};

*/