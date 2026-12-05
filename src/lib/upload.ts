// Cloudinary signed uploads over HTTPS (no SDK). Credentials stay on the server.
import { createHash } from "node:crypto";

export const MAX_UPLOAD = 3 * 1024 * 1024;

export function storageConfig() {
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
  return cloud && key && secret ? { cloud, key, secret } : null;
}

/** Checks the file's real signature; the browser-supplied type is not trusted. */
export function imageType(b: Uint8Array) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  const at = (i: number) => String.fromCharCode(...b.slice(i, i + 4));
  if (at(0) === "RIFF" && at(8) === "WEBP") return "image/webp";
  return null;
}

export const sign = (params: Record<string, string>, secret: string) =>
  createHash("sha1").update(Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&") + secret).digest("hex");

async function call(action: "upload" | "destroy", params: Record<string, string>, file?: Blob) {
  const c = storageConfig();
  if (!c) throw new Error("storage_not_configured");
  const signed = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new FormData();
  for (const [k, v] of Object.entries(signed)) body.set(k, v);
  body.set("api_key", c.key);
  body.set("signature", sign(signed, c.secret));
  if (file) body.set("file", file);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${c.cloud}/image/${action}`, { method: "POST", body });
  if (!res.ok) throw new Error(`storage_${action}_failed_${res.status}`);
  return res.json();
}

export async function uploadImage(file: Blob) {
  const r = (await call("upload", { folder: "manzoor-sons" }, file)) as { secure_url: string; public_id: string };
  return { url: r.secure_url, storageId: r.public_id };
}
export const deleteImage = (publicId: string) => call("destroy", { public_id: publicId, invalidate: "true" });
