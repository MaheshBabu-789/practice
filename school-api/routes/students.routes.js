import express from "express";
import pool from "../db.js";

const router = express.Router();

/**
 * GET student marks
 * /students/:id/marks
 */
router.get("/:id/marks", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT sub.name AS subject, m.marks
       FROM marks m
       JOIN subjects sub ON m.subject_id = sub.id
       WHERE m.student_id = $1`,
      [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * POST add marks (teacher enters marks)
 * /students/marks
 */
router.post("/marks", async (req, res) => {
  try {
    const { student_id, subject_id, marks } = req.body;

    await pool.query(
      "INSERT INTO marks (student_id, subject_id, marks) VALUES ($1, $2, $3)",
      [student_id, subject_id, marks]
    );

    res.json({ message: "Marks added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
