import { S3Client } from "@aws-sdk/client-s3";

const endpoint = process.env.AWS_ENDPOINT_URL_S3;
const region = process.env.AWS_REGION;

if (!endpoint || !region) {
  throw new Error("Konfigurasi Neon Object Storage belum lengkap.");
}

export const s3 = new S3Client({
  endpoint,
  region,
  forcePathStyle: true,
});

export const STORAGE_BUCKET = "dokumen-pengajuan";
