import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { configureCloudinary, cloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";

export type UploadResult = { url: string; source: "cloudinary" | "local" };

/**
 * Upload a file buffer: Cloudinary when configured, otherwise `public/uploads` with a public URL path.
 */
export async function uploadPublicFile(
  buffer: Buffer,
  originalName: string,
): Promise<UploadResult> {
  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const folder = process.env.CLOUDINARY_UPLOAD_FOLDER ?? "pyoecom";
    const res = await new Promise<{ secure_url: string }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: "auto" },
        (err, result) => {
          if (err || !result) reject(err ?? new Error("Cloudinary upload failed"));
          else resolve(result as { secure_url: string });
        },
      );
      stream.end(buffer);
    });
    return { url: res.secure_url, source: "cloudinary" };
  }

  const ext = path.extname(originalName) || ".bin";
  const name = `${randomUUID()}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const filePath = path.join(dir, name);
  await writeFile(filePath, buffer);
  return { url: `/uploads/${name}`, source: "local" };
}
