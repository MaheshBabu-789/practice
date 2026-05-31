// utils/pagination.js

export const getPagination = (query) => {//
  const page = Math.max(parseInt(query.page) || 1, 1);
  const limit = Math.min(parseInt(query.limit) || 10, 100);
  const offset = (page - 1) * limit;

  return { page, limit, offset };
};

export const getSorting = (query, allowedFields = []) => {
  const sortBy = allowedFields.includes(query.sortBy)
    ? query.sortBy
    : allowedFields[0] || "id";

  const order = query.order === "desc" ? "DESC" : "ASC";

  return { sortBy, order };
};

