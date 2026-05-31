import { Hono } from "hono";
import { uploadController } from "../controllers/upload.controller.js";

const router = new Hono();

router.post("/upload/put", uploadController.generatePut);
router.post("/upload/confirm", uploadController.confirm);
router.delete("/upload/:id", uploadController.delete);
router.get("/uploads", uploadController.list);
router.get("/download", uploadController.download);

export default router;