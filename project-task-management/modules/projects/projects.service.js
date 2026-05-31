
// modules/projects/projects.service.js
import { pool } from "../../config/db.js";
import { getPagination,getSorting } from "../../utils/pagination.js";

export const createProject = async ({ name, description, created_by }) => {
  const res = await pool.query(
    `INSERT INTO projects (name, description, created_by)
     VALUES ($1,$2,$3) RETURNING *`,
    [name, description, created_by]
  );
  return res.rows[0];
};


/**
 * Fetch projects with:
 * - pagination
 * - sorting
 * - filtering
 */
export const fetchProjects = async (query) => {
  /* ---------------- Pagination ---------------- */
  const { page, limit, offset } = getPagination(query);

  /* ---------------- Sorting ---------------- */
  const { sortBy, order } = getSorting(query, [
    "id",
    "name",
    "created_at"
  ]);

  /* ---------------- Filtering ---------------- */
  const filters = [];
  const values = [];
  let index = 1;

  // Filter by id
  if (query.id) {
    filters.push(`id = $${index++}`);
    values.push(query.id);
  }

  // Filter by created_by (admin / user id)
  if (query.created_by) {
    filters.push(`created_by = $${index++}`);
    values.push(query.created_by);
  }

  // Filter by name (partial match)
  if (query.name) {
    filters.push(`name ILIKE $${index++}`);
    values.push(`%${query.name}%`);
  }

  const whereClause =
    filters.length > 0 ? `WHERE ${filters.join(" AND ")}` : "";

  /* ---------------- Main Query ---------------- */
  const dataQuery = `
    SELECT *
    FROM projects
    ${whereClause}
    ORDER BY ${sortBy} ${order}
    LIMIT $${index++} OFFSET $${index++}
  `;

  values.push(limit, offset);

  const dataResult = await pool.query(dataQuery, values);

  /* ---------------- Count Query ---------------- */
  const countQuery = `
    SELECT COUNT(*) 
    FROM projects
    ${whereClause}
  `;

  const countResult = await pool.query(
    countQuery,
    values.slice(0, values.length - 2) // exclude limit & offset
  );

  const totalRecords = Number(countResult.rows[0].count);
  const totalPages = Math.ceil(totalRecords / limit);

  /* ---------------- Response ---------------- */
  return {
    data: dataResult.rows,
    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};


// Old code
/*export const fetchProjects = async (query) => {
  const { limit, offset } = getPagination(query);

  // Sorting
  const sortBy = query.sortBy || "id";
  const order = query.order === "desc" ? "DESC" : "ASC";

  const allowedSortFields = ["id", "name", "created_at"];
  const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : "id";

  // 1️⃣ Start base query
  let sql = `SELECT * FROM projects WHERE 1=1`;
  let values = [];
  let paramIndex = 1;

  // 2️⃣ Filtering by id
  if (query.id) {
    sql += ` AND id = $${paramIndex}`;
    values.push(query.id);
    paramIndex++;
  }

  // 3️⃣ Filtering by created_by (optional extra filter)
  if (query.created_by) {
    sql += ` AND created_by = $${paramIndex}`;
    values.push(query.created_by);
    paramIndex++;
  }

  // 4️⃣ Add sorting
  sql += ` ORDER BY ${safeSortBy} ${order}`;

  // 5️⃣ Add pagination
  sql += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
  values.push(limit, offset);

  const res = await pool.query(sql, values);
  return res.rows;
};


*/

/*

// modules/projects/projects.service.js
import { pool } from "../../config/db.js";

export const createProject = async ({ name, description, created_by }) => {
  const result = await pool.query(
    "INSERT INTO projects (name, description, created_by) VALUES ($1,$2,$3) RETURNING *",
    [name, description, created_by]
  );
  return result.rows[0];
};

export const fetchProjects = async () => {
  const result = await pool.query("SELECT * FROM projects");
  return result.rows;
};

export const fetchProjectById = async (id) => {
  const result = await pool.query("SELECT * FROM projects WHERE id=$1", [id]);
  return result.rows[0];
};
*/