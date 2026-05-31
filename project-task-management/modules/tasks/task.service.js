// modules/tasks/task.service.js
import { pool } from "../../config/db.js";
import { getPagination, getSorting } from "../../utils/pagination.js";

/**
 * ADMIN → create task
 */
export const addTask = async ({ title, description, project_id, assigned_to }) => {
  const result = await pool.query(
    `
    INSERT INTO tasks (title, description, project_id, assigned_to)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [title, description || null, project_id, assigned_to || null]
  );

  return result.rows[0];
};

/**
 * Fetch tasks with:
 * - pagination
 * - sorting
 * - filtering
 * - role based access
 */
export const fetchTasks = async (query, user) => {
  /* ---------------- Pagination ---------------- */
  const { page, limit, offset } = getPagination(query);

  /* ---------------- Sorting ---------------- */
  const { sortBy, order } = getSorting(query, [
    "id",
    "title",
    "status",
    "created_at"
  ]);

  /* ---------------- Filtering ---------------- */
  const filters = [];
  const values = [];
  let index = 1;

  // Role based filter
  if (user.role === "DEVELOPER") {
    filters.push(`assigned_to = $${index++}`);
    values.push(user.userId);
  }

  // Filter by task id
  if (query.id) {
    filters.push(`id = $${index++}`);
    values.push(query.id);
  }

  // Filter by project
  if (query.project_id) {
    filters.push(`project_id = $${index++}`);
    values.push(query.project_id);
  }

  // Filter by assigned user
  if (query.assigned_to) {
    filters.push(`assigned_to = $${index++}`);
    values.push(query.assigned_to);
  }

  // Filter by status
  if (query.status) {
    filters.push(`status = $${index++}`);
    values.push(query.status);
  }

  // Filter by title (search)
  if (query.title) {
    filters.push(`title ILIKE $${index++}`);
    values.push(`%${query.title}%`);
  }

  const whereClause =
    filters.length > 0 ? `WHERE ${filters.join(" AND ")}` : "";

  /* ---------------- Main Query ---------------- */
  const dataQuery = `
    SELECT *
    FROM tasks
    ${whereClause}
    ORDER BY ${sortBy} ${order}
    LIMIT $${index++} OFFSET $${index++}
  `;

  values.push(limit, offset);

  const dataResult = await pool.query(dataQuery, values);

  /* ---------------- Count Query ---------------- */
  const countQuery = `
    SELECT COUNT(*)
    FROM tasks
    ${whereClause}
  `;

  const countResult = await pool.query(
    countQuery,
    values.slice(0, values.length - 2) // remove limit & offset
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

/**
 * DEVELOPER → update task status
 */
export const updateTaskStatus = async (taskId, status) => {
  const result = await pool.query(
    `
    UPDATE tasks
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
    [status, taskId]
  );

  return result.rows[0];
};

//old code



/**
 * ADMIN → update task metadata
 */
/*export const updateTaskMeta = async (taskId, data) => {
  const { title, description, assigned_to } = data;

  const result = await pool.query(
    `
    UPDATE tasks
    SET title = $1,
        description = $2,
        assigned_to = $3
    WHERE id = $4
    RETURNING *
    `,
    [title, description || null, assigned_to || null, taskId]
  );

  return result.rows[0];
};

*/


/*
// modules/tasks/task.service.js
import { pool } from "../../config/db.js";
import { getPagination } from "../../utils/pagination.js";

export const addTask = async (data) => {
  const res = await pool.query(
    `INSERT INTO tasks (title, project_id, assigned_to)
     VALUES ($1,$2,$3) RETURNING *`,
    [data.title, data.project_id, data.assigned_to || null]
  );
  return res.rows[0];
};

export const fetchTasks = async (user, query) => {
  const { limit, offset } = getPagination(query);

  const sortBy = query.sortBy || "created_at";
  const order = query.order === "asc" ? "ASC" : "DESC";

  const allowedSortFields = [
    "id",
    "title",
    "status",
    "project_id",
    "assigned_to",
    "created_at"
  ];

  const finalSortBy = allowedSortFields.includes(sortBy)
    ? sortBy
    : "created_at";

  let baseQuery = "SELECT * FROM tasks";
  let conditions = [];
  let values = [];

  // 🔐 Role-based restriction
  if (user.role !== "ADMIN") {
    conditions.push(`assigned_to = $${values.length + 1}`);
    values.push(user.userId);
  }

  // 🔍 FILTERS
  if (query.id) {
    conditions.push(`id = $${values.length + 1}`);
    values.push(query.id);
  }

  if (query.status) {
    conditions.push(`status = $${values.length + 1}`);
    values.push(query.status);
  }

  if (query.project_id) {
    conditions.push(`project_id = $${values.length + 1}`);
    values.push(query.project_id);
  }

  if (query.assigned_to) {
    conditions.push(`assigned_to = $${values.length + 1}`);
    values.push(query.assigned_to);
  }

  // 🧠 Build WHERE clause dynamically
  const whereClause =
    conditions.length > 0 ? ` WHERE ${conditions.join(" AND ")}` : "";

  const finalQuery = `
    ${baseQuery}
    ${whereClause}
    ORDER BY ${finalSortBy} ${order}
    LIMIT $${values.length + 1}
    OFFSET $${values.length + 2}
  `;

  values.push(limit, offset);

  const res = await pool.query(finalQuery, values);
  return res.rows;
};



export const updateTaskStatus = async (id, status) => {
  const res = await pool.query(
    "UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *",
    [status, id]
  );
  return res.rows[0];
};

*/

/*

// modules/tasks/task.service.js
import { pool } from "../../config/db.js";

export const addTask = async ({ title, project_id, assigned_to }) => {// assigned_to is optional during task creation
  const result = await pool.query(
    "INSERT INTO tasks (title, project_id, assigned_to) VALUES ($1,$2,$3) RETURNING *",
    [title, project_id, assigned_to || null]
  );
  return result.rows[0];
};

export const fetchTasks = async (user) => {// Admin can see all tasks, Developers only their assigned tasks
  if (user.role === "ADMIN") {
    const result = await pool.query("SELECT * FROM tasks");
    return result.rows;
  } else {
    const result = await pool.query("SELECT * FROM tasks WHERE assigned_to=$1", [user.userId]);
    return result.rows;
  }
};

export const updateTaskStatus = async (taskId, status) => {// Only status can be updated here
  const result = await pool.query(
    "UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *",
    [status, taskId]
  );
  return result.rows[0];
};

export const updateTaskMeta = async (taskId, data) => {// Only title, description, assigned_to can be updated here
  const { title, description, assigned_to } = data;
  const result = await pool.query(
    "UPDATE tasks SET title=$1, description=$2, assigned_to=$3 WHERE id=$4 RETURNING *",
    [title, description, assigned_to, taskId]
  );
  return result.rows[0];
};

export const assignTaskToDeveloper = async (taskId, developerId) => {// Only assigned_to can be updated here
  const res = await pool.query(
    "UPDATE tasks SET assigned_to=$1 WHERE id=$2 RETURNING *",
    [developerId, taskId]
  );
  return res.rows[0];
};

*/