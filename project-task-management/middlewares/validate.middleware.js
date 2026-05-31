// middlewares/validate.middleware.js
import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params
    });

    next();
  } catch (err) {
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map((issue) => ({
        field: issue.path.slice(1).join("."), 
        message: issue.message
      }));

      return res.status(422).json({
        error: "Validation failed",
        details: formattedErrors
      });
    }

    return res.status(400).json({
      error: "Invalid request"
    });
  }
};












/*export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params
    });
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Validation failed",
      details: err.errors
    });
  }
};

*/