import {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { db } from "../db/configuration.js";
import { uploads } from "../db/schema/docs.js";
import { s3 } from "../lib/s3.js";
import { eq, asc, desc, sql } from "drizzle-orm";

export const uploadService = {
  async generatePresignedUrl(fileName: string, contentType: string) {
    const safeFileName = fileName.replace(/[^a-zA-Z0-9.\-_]/g, "");
    const fileKey = `uploads/${Date.now()}-${safeFileName}`;

    const command = new PutObjectCommand({
      Bucket: process.env.B2_BUCKET_NAME!,
      Key: fileKey,
      ContentType: contentType,
    });

    const presignedUrl = await getSignedUrl(s3, command, {
      expiresIn: 600,
    });

    return { presignedUrl, fileKey };
  },

  async confirmUpload(data: any) {
    await s3.send(
      new GetObjectCommand({
        Bucket: process.env.B2_BUCKET_NAME!,
        Key: data.fileKey,
      })
    );

    await db.insert(uploads).values(data);
  },

  async deleteUpload(id: number) {
    const record = await db.query.uploads.findFirst({
      where: (uploads, { eq }) => eq(uploads.id, id),
    });

    if (!record) return null;

    await s3.send(
      new DeleteObjectCommand({
        Bucket: process.env.B2_BUCKET_NAME!,
        Key: record.fileKey,
      })
    );

    await db.delete(uploads).where(eq(uploads.id, id));

    return record;
  },

  async listUploads(query: any) {
    const page = Math.max(Number(query.page) || 1, 1);
    const limit = Math.max(Number(query.limit) || 10, 1);
    const order = query.order === "asc" ? "asc" : "desc";
    const contentType = query.contentType;

    const offset = (page - 1) * limit;

    const allowedSortFields = {
      id: uploads.id,
      fileName: uploads.fileName,
      contentType: uploads.contentType,
      fileSize: uploads.fileSize,
      uploadedAt: uploads.uploadedAt,
    };

    const sortBy =
      (query.sortBy as keyof typeof allowedSortFields) || "uploadedAt";

    const sortColumn =
      allowedSortFields[sortBy] ?? uploads.uploadedAt;

    const sortDirection =
      order === "asc" ? asc(sortColumn) : desc(sortColumn);

    const whereCondition = contentType
      ? eq(uploads.contentType, contentType)
      : undefined;

    const totalResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(uploads)
      .where(whereCondition);

    const total = Number(totalResult[0]?.count ?? 0);
    const totalPages = Math.ceil(total / limit);

    const data = await db
      .select()
      .from(uploads)
      .where(whereCondition)
      .orderBy(sortDirection)
      .limit(limit)
      .offset(offset);

    return {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
      data,
    };
  },

  async downloadFile(fileKey: string) {
    return await s3.send(
      new GetObjectCommand({
        Bucket: process.env.B2_BUCKET_NAME!,
        Key: fileKey,
      })
    );
  },
};