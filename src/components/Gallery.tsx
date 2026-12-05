"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, type Category } from "@/content/portfolio";
import type { Shot } from "@/lib/gallery";

export default function Gallery({ shots: all, only, limit, filters = true }: { shots: Shot[]; only?: string; limit?: number; filters?: boolean }) {
  const [cat, setCat] = useState<Category | "All">("All");
  const [at, setAt] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  let shots = all.filter((s) => (only ? s.slug === only : cat === "All" || s.category === cat));
  // A limited (featured) grid shows one photo per project for variety.
  if (limit) shots = shots.filter((s, n) => !s.slug || shots.findIndex((x) => x.slug === s.slug) === n).slice(0, limit);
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
        <figure key={s.id}>
          <button className="frame" onClick={() => setAt(n)} aria-label={`View full screen: ${s.alt}`}>
            <Image src={s.src} alt={s.alt} fill sizes="(max-width:700px) 100vw, 33vw" />
          </button>
          {(s.caption || (!only && s.slug)) && <figcaption>{s.caption}{s.caption && !only && s.slug ? " · " : ""}{!only && s.slug && <Link href={`/portfolio/${s.slug}`}>View project</Link>}</figcaption>}
        </figure>
      ))}</div>
      {shots.length === 0 && <p>No photographs to show here yet.</p>}
      <dialog ref={dialog} className="lightbox" onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {current && <Image src={current.src} alt={current.alt} width={2000} height={1500} sizes="100vw" />}
        <div className="actions">
          <button onClick={() => step(-1)}>Previous</button>
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </>
  );
}
