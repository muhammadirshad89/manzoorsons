/* eslint-disable @next/next/no-img-element */
import { Submit } from "@/components/admin/Buttons";
import Notice from "@/components/admin/Notice";
import { CATEGORIES, projects } from "@/content/portfolio";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { storageConfig } from "@/lib/upload";
import { addPhoto, deletePhoto, updatePhoto } from "../../actions";

type Item = { alt: string; caption: string | null; category: string; projectSlug: string | null; sortOrder: number; published: boolean };

function Fields({ item }: { item?: Item }) {
  return (
    <>
      <label>Alt text (describes the photo)<input name="alt" required minLength={5} maxLength={200} defaultValue={item?.alt} /></label>
      <label>Caption (optional)<input name="caption" maxLength={200} defaultValue={item?.caption ?? ""} /></label>
      <label>Category<select name="category" defaultValue={item?.category ?? CATEGORIES[0]}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
      <label>Project<select name="projectSlug" defaultValue={item?.projectSlug ?? ""}><option value="">None</option>{projects.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}</select></label>
      <label>Order (lower shows first)<input name="sortOrder" type="number" min={0} max={100000} defaultValue={item?.sortOrder ?? 1000} /></label>
      <label className="check"><input type="checkbox" name="published" defaultChecked={item?.published ?? true} /> Published</label>
    </>
  );
}

export default async function GalleryAdmin({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  await requireAdmin();
  const q = await searchParams;
  const items = await db.galleryItem.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return (
    <>
      <h1>Gallery</h1>
      <Notice ok={q.ok} error={q.error} />
      <p className="muted">Controls the homepage portfolio, portfolio page and project pages. The hero, About and service pages use fixed photos that are not affected.</p>
      <section className="panel"><h2>Add a photo</h2>
        {storageConfig() ? (
          <form action={addPhoto} className="form-grid"><label>Image (JPG, PNG or WebP, up to 3 MB)<input type="file" name="file" accept="image/jpeg,image/png,image/webp" required /></label><Fields /><Submit>Upload</Submit></form>
        ) : <p>Uploads are off until image storage is configured: set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET, then redeploy. Editing, publishing and deleting work without it.</p>}
      </section>
      {items.length === 0 ? <p>No photos yet.</p> : (
        <div className="photos">{items.map((i) => (
          <article key={i.id} className="panel">
            <img src={i.url} alt={i.alt} loading="lazy" />
            <p><b className={i.published ? "tag on" : "tag"}>{i.published ? "Published" : "Hidden"}</b> {i.category}</p>
            <details><summary>Edit</summary>
              <form action={updatePhoto} key={i.updatedAt.getTime()}><input type="hidden" name="id" value={i.id} /><Fields item={i} /><Submit>Save</Submit></form>
              <form action={deletePhoto}><input type="hidden" name="id" value={i.id} /><Submit danger confirm="Delete this gallery entry? To hide it temporarily, untick Published instead.">Delete</Submit></form>
            </details>
          </article>
        ))}</div>
      )}
    </>
  );
}
