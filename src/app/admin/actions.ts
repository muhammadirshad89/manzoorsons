"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { CATEGORIES, projects } from "@/content/portfolio";
import { isStatus } from "@/lib/admin";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashIp } from "@/lib/inquiry";
import { hashPassword, MAX_PASSWORD, MIN_PASSWORD, verifyPassword } from "@/lib/password";
import { deleteImage, imageType, MAX_UPLOAD, storageConfig, uploadImage } from "@/lib/upload";

// Every export except login() must call requireAdmin() first: actions are public HTTP endpoints.

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

const WINDOW = 15 * 60_000;
let dummy: Promise<string> | undefined;

export async function login(form: FormData) {
  const email = str(form, "email").toLowerCase().slice(0, 160);
  const password = String(form.get("password") ?? "");
  const secret = process.env.HASH_SECRET;
  if (!secret) redirect("/admin/login?error=setup");
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const limits: [string, number][] = [
    [hashIp(`${ip}|${email}`, secret), 5],
    [hashIp(ip, secret), 20],
    [hashIp(`email|${email}`, secret), 50],
  ];
  const since = new Date(Date.now() - WINDOW);
  // Record before checking so parallel requests cannot all slip under the limit.
  await db.loginAttempt.deleteMany({ where: { createdAt: { lt: since } } });
  await db.loginAttempt.createMany({ data: limits.map(([key]) => ({ key })) });
  for (const [key, max] of limits)
    if ((await db.loginAttempt.count({ where: { key, createdAt: { gte: since } } })) > max) redirect("/admin/login?error=limited");

  const user = password.length <= MAX_PASSWORD ? await db.adminUser.findUnique({ where: { email } }) : null;
  // Same work for unknown emails, so timing does not reveal which accounts exist.
  const ok = await verifyPassword(password.slice(0, MAX_PASSWORD), user?.passwordHash ?? (await (dummy ??= hashPassword("not-a-real-account"))));
  if (!user || !ok) redirect("/admin/login?error=invalid");
  await db.loginAttempt.deleteMany({ where: { key: limits[0][0] } });
  await createSession(user.id);
  redirect("/admin");
}

export async function logout() {
  await requireAdmin();
  await destroySession();
  redirect("/admin/login");
}

export async function updateStatus(form: FormData) {
  await requireAdmin();
  const id = str(form, "id"), status = str(form, "status");
  if (!id || !isStatus(status)) redirect("/admin/inquiries?error=invalid");
  const r = await db.inquiry.updateMany({ where: { id }, data: { status } });
  if (!r.count) redirect("/admin/inquiries?error=missing");
  revalidatePath("/admin", "layout");
  redirect(`/admin/inquiries/${encodeURIComponent(id)}?ok=status`);
}

export async function addNote(form: FormData) {
  await requireAdmin();
  const id = str(form, "id"), body = str(form, "body");
  const back = `/admin/inquiries/${encodeURIComponent(id)}`;
  if (!body || body.length > 2000) redirect(`${back}?error=note`);
  if (!(await db.inquiry.findUnique({ where: { id }, select: { id: true } }))) redirect("/admin/inquiries?error=missing");
  await db.inquiryNote.create({ data: { inquiryId: id, body } });
  redirect(`${back}?ok=note`);
}

export async function deleteInquiry(form: FormData) {
  await requireAdmin();
  const r = await db.inquiry.deleteMany({ where: { id: str(form, "id") || "-" } });
  revalidatePath("/admin", "layout");
  redirect(r.count ? "/admin/inquiries?ok=deleted" : "/admin/inquiries?error=missing");
}

const gallerySchema = z.object({
  alt: z.string().min(5).max(200),
  caption: z.string().max(200),
  category: z.enum(CATEGORIES),
  projectSlug: z.string().refine((s) => s === "" || projects.some((p) => p.slug === s)),
  sortOrder: z.coerce.number().int().min(0).max(100000),
  published: z.boolean(),
});
const galleryData = (f: FormData) => {
  const r = gallerySchema.safeParse({ alt: str(f, "alt"), caption: str(f, "caption"), category: str(f, "category"),
    projectSlug: str(f, "projectSlug"), sortOrder: str(f, "sortOrder") || "0", published: f.get("published") === "on" });
  return r.success ? { ...r.data, caption: r.data.caption || null, projectSlug: r.data.projectSlug || null } : null;
};
const refreshGallery = () => { revalidatePath("/"); revalidatePath("/portfolio", "layout"); };

export async function addPhoto(form: FormData) {
  await requireAdmin();
  if (!storageConfig()) redirect("/admin/gallery?error=storage");
  const data = galleryData(form), file = form.get("file");
  if (!data) redirect("/admin/gallery?error=invalid");
  if (!(file instanceof Blob) || file.size === 0 || file.size > MAX_UPLOAD) redirect("/admin/gallery?error=file");
  if (!imageType(new Uint8Array(await file.slice(0, 12).arrayBuffer()))) redirect("/admin/gallery?error=file");
  let saved = false;
  try {
    const stored = await uploadImage(file);
    try {
      await db.galleryItem.create({ data: { ...data, ...stored } });
      saved = true;
    } catch (e) {
      await deleteImage(stored.storageId).catch(() => {});
      throw e;
    }
  } catch (e) {
    console.error("photo_upload_failed", e instanceof Error ? e.message.slice(0, 80) : "unknown");
  }
  if (!saved) redirect("/admin/gallery?error=upload");
  refreshGallery();
  redirect("/admin/gallery?ok=added");
}

export async function updatePhoto(form: FormData) {
  await requireAdmin();
  const data = galleryData(form);
  if (!data) redirect("/admin/gallery?error=invalid");
  const r = await db.galleryItem.updateMany({ where: { id: str(form, "id") || "-" }, data });
  if (!r.count) redirect("/admin/gallery?error=missing");
  refreshGallery();
  redirect("/admin/gallery?ok=saved");
}

export async function deletePhoto(form: FormData) {
  await requireAdmin();
  const item = await db.galleryItem.findUnique({ where: { id: str(form, "id") || "-" } });
  if (!item) redirect("/admin/gallery?error=missing");
  await db.galleryItem.delete({ where: { id: item.id } });
  refreshGallery();
  let orphan = false;
  // Bundled photos have no storageId: only the gallery entry is removed, the file stays.
  if (item.storageId) await deleteImage(item.storageId).catch(() => { orphan = true; });
  redirect(orphan ? "/admin/gallery?error=orphan" : "/admin/gallery?ok=deleted");
}

export async function changePassword(form: FormData) {
  const admin = await requireAdmin();
  const current = String(form.get("current") ?? ""), next = String(form.get("next") ?? "");
  if (next.length < MIN_PASSWORD || next.length > MAX_PASSWORD || next !== String(form.get("confirm") ?? ""))
    redirect("/admin/account?error=password");
  const since = new Date(Date.now() - WINDOW), key = `pw|${admin.id}`;
  await db.loginAttempt.create({ data: { key } });
  if ((await db.loginAttempt.count({ where: { key, createdAt: { gte: since } } })) > 5) redirect("/admin/account?error=limited");
  const user = await db.adminUser.findUnique({ where: { id: admin.id } });
  if (!user || current.length > MAX_PASSWORD || !(await verifyPassword(current, user.passwordHash))) redirect("/admin/account?error=current");
  await db.adminUser.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next) } });
  await db.session.deleteMany({ where: { userId: user.id } });
  await createSession(user.id);
  redirect("/admin/account?ok=password");
}
