// modules/users/user.service.js
import { pool } from "../../config/db.js";
import { getPagination, getSorting } from "../../utils/pagination.js";

export const fetchUsers = async (query) => {
  const { page, limit, offset } = getPagination(query);
  const { sortBy, order } = getSorting(query, ["id", "name", "email", "role"]);

  // -----------------------------
  // Filtering
  // -----------------------------
  const filters = [];
  const values = [];
  let idx = 1;

  if (query.id) {
    filters.push(`id = $${idx++}`);
    values.push(query.id);
  }

  if (query.name) {
    filters.push(`name ILIKE $${idx++}`);
    values.push(`%${query.name}%`);
  }

  if (query.email) {
    filters.push(`email ILIKE $${idx++}`);
    values.push(`%${query.email}%`);
  }

  if (query.role) {
    filters.push(`role = $${idx++}`);
    values.push(query.role);
  }

  const whereClause = filters.length
    ? `WHERE ${filters.join(" AND ")}`
    : "";

  // -----------------------------
  // Main query
  // -----------------------------
  const dataQuery = `
    SELECT id, name, email, role
    FROM users
    ${whereClause}
    ORDER BY ${sortBy} ${order}
    LIMIT $${idx++} OFFSET $${idx++}
  `;

  values.push(limit, offset);

  const dataResult = await pool.query(dataQuery, values);

  // -----------------------------
  // Count query (IMPORTANT)
  // -----------------------------
  const countQuery = `
    SELECT COUNT(*) 
    FROM users
    ${whereClause}
  `;

  const countResult = await pool.query(
    countQuery,
    values.slice(0, values.length - 2)
  );

  const totalRecords = Number(countResult.rows[0].count);
  const totalPages = Math.ceil(totalRecords / limit);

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





/*
// modules/users/user.service.js
import { pool } from "../../config/db.js";

export const fetchUsers = async () => {
  const result = await pool.query("SELECT id, name,email, role FROM users");
  return result.rows;
};
*/