import express from "express";
import pool from "../db.js";

const router = express.Router();

/**
 * GET top 5 students per section
 * /reports/top-students
 */
router.get("/top-students", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        s.id,
        s.name,
        sec.name AS section,
        SUM(m.marks) AS total_marks
      FROM students s
      JOIN marks m ON s.id = m.student_id
      JOIN sections sec ON s.section_id = sec.id
      GROUP BY s.id, sec.name
      ORDER BY sec.name, total_marks DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET failed students (any subject < 35)
 * /reports/failed-students
 */
router.get("/failed-students", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT
        s.id,
        s.name,
        sec.name AS section
      FROM students s
      JOIN marks m ON s.id = m.student_id
      JOIN sections sec ON s.section_id = sec.id
      WHERE m.marks < 35
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET subject-wise toppers
 * /reports/subject-toppers
 */
router.get("/subject-toppers", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        sub.name AS subject,
        s.name AS student,
        sec.name AS section,
        m.marks
      FROM marks m
      JOIN students s ON m.student_id = s.id
      JOIN subjects sub ON m.subject_id = sub.id
      JOIN sections sec ON s.section_id = sec.id
      WHERE m.marks = (
        SELECT MAX(m2.marks)
        FROM marks m2
        WHERE m2.subject_id = m.subject_id
      )
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
