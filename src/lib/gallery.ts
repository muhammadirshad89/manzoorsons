import type { Category } from "@/content/portfolio";
import { db } from "./db";

export type Shot = { id: string; src: string; alt: string; caption: string | null; category: Category; slug: string | null };

/**
 * Published photos from the database. Fails closed: if publication state cannot be
 * read, nothing is returned, so a hidden photo is never shown by a fallback.
 */
export async function publishedShots(): Promise<Shot[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const rows = await db.galleryItem.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
    return rows.map((r) => ({ id: r.id, src: r.url, alt: r.alt, caption: r.caption, category: r.category as Category, slug: r.projectSlug }));
  } catch (e) {
    console.error("gallery_read_failed", e instanceof Error ? e.name : "unknown");
    return [];
  }
}
