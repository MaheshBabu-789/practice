// modules/users/user.routes.js
import express from "express";
import { getUsers } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { userQuerySchema } from "./user.schema.js";

const router = express.Router();

router.use(authMiddleware, roleMiddleware("ADMIN"));
router.get("/", validate(userQuerySchema), getUsers);//

export default router;



/*

// modules/users/user.routes.js
import express from "express";
import { getUsers } from "./user.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";

const router = express.Router();

// Admin-only
router.use(authMiddleware, roleMiddleware("ADMIN"));
router.get("/", getUsers);

export default router;
*/