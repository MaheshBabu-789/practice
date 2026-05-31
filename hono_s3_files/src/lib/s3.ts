import { S3Client } from "@aws-sdk/client-s3";

if (
  !process.env.B2_KEY_ID ||
  !process.env.B2_APP_KEY ||
  !process.env.B2_BUCKET_NAME ||
  !process.env.B2_ENDPOINT ||
  !process.env.B2_REGION
) {
  console.error("❌ Missing environment variables");
  process.exit(1);
}

export const s3 = new S3Client({
  region: process.env.B2_REGION,
  endpoint: process.env.B2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APP_KEY,
  },
  forcePathStyle: true,
});