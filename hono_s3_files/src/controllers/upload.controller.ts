import type { Context } from "hono";
import { uploadService } from "../services/upload.service.js";
import { ALLOWED_TYPES, MAX_FILE_SIZE } from "../constants/upload.constants.js";

export const uploadController = {
  async generatePut(c: Context): Promise<Response> {
    try {
      const { fileName, contentType, fileSize } = await c.req.json();

      if (!fileName || !contentType || !fileSize) {
        return c.json({ error: "Missing fields" }, 400);
      }

      if (!ALLOWED_TYPES.includes(contentType)) {
        return c.json({ error: "Invalid file type" }, 400);
      }

      if (fileSize > MAX_FILE_SIZE) {
        return c.json({ error: "File too large" }, 400);
      }

      const result = await uploadService.generatePresignedUrl(
        fileName,
        contentType
      );

      return c.json(result);
    } catch {
      return c.json({ error: "Failed to generate PUT URL" }, 500);
    }
  },

  async confirm(c: Context): Promise<Response> {
    try {
      const data = await c.req.json();
      await uploadService.confirmUpload(data);
      return c.json({ message: "Upload confirmed" });
    } catch (error) {
      console.error("Error confirming upload:", error);
      return c.json({ error: "Failed to confirm upload" }, 500);
    }
  },

  async delete(c: Context): Promise<Response> {
    try {
      const id = Number(c.req.param("id"));

      if (!id || isNaN(id)) {
        return c.json({ error: "Invalid ID" }, 400);
      }

      const result = await uploadService.deleteUpload(id);

      if (!result) {
        return c.json({ error: "Not found" }, 404);
      }

      return c.json({ message: "Deleted successfully" });
    } catch {
      return c.json({ error: "Delete failed" }, 500);
    }
  },

  async list(c: Context): Promise<Response> {
    const result = await uploadService.listUploads(c.req.query());
    return c.json(result);
  },

  async download(c: Context): Promise<Response> {
    try {
      const fileKey = c.req.query("fileKey");

      if (!fileKey) {
        return c.json({ error: "fileKey required" }, 400);
      }

      const response = await uploadService.downloadFile(fileKey);

      return new Response(response.Body as any, {
        headers: {
          "Content-Type":
            response.ContentType || "application/octet-stream",
        },
      });
    } catch {
      return c.json({ error: "Download failed" }, 500);
    }
  },
};