"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, img, projects, type Category } from "@/content/portfolio";

type Shot = { file: string; alt: string; slug: string };

export default function Gallery({ only, limit, filters = true }: { only?: string; limit?: number; filters?: boolean }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const [at, setAt] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shots: Shot[] = projects
    .filter((p) => (only ? p.slug === only : cat === "All" || p.category === cat))
    // A limited (featured) grid shows one photo per project for variety.
    .flatMap((p) => (limit ? p.images.slice(0, 1) : p.images).map((x) => ({ ...x, slug: p.slug })))
    .slice(0, limit);
  const current = at === null ? null : shots[at];
  const step = (d: number) => setAt((n) => (n === null ? n : (n + d + shots.length) % shots.length));
  useEffect(() => { if (at !== null && !dialog.current?.open) dialog.current?.showModal(); }, [at]);

  return (
    <>
      {filters && !only && (
        <div className="filters" role="group" aria-label="Filter by category">
          {(["All", ...CATEGORIES] as const).map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      )}
      <div className="grid">{shots.map((s, n) => (
        <figure key={s.file}>
          <button className="frame" onClick={() => setAt(n)} aria-label={`View full screen: ${s.alt}`}>
            <Image src={img(s.file)} alt={s.alt} fill sizes="(max-width:700px) 100vw, 33vw" />
          </button>
          {!only && <figcaption><Link href={`/portfolio/${s.slug}`}>View project</Link></figcaption>}
        </figure>
      ))}</div>
      <dialog ref={dialog} className="lightbox" onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {current && <Image src={img(current.file)} alt={current.alt} width={2000} height={1500} sizes="100vw" />}
        <div className="actions">
          <button onClick={() => step(-1)}>Previous</button>
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </>
  );
}
