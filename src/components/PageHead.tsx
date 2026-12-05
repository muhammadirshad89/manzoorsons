import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export default function PageHead({ title, lead, crumbs }: { title: string; lead?: string; crumbs: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...crumbs];
  return (
    <div className="pagehead"><div className="wrap">
      <nav aria-label="Breadcrumb" className="crumbs">{all.map(([n, p], i) => i < all.length - 1 ? <span key={p}><Link href={p}>{n}</Link> / </span> : <span key={p} aria-current="page">{n}</span>)}</nav>
      <h1>{title}</h1>{lead && <p className="lead">{lead}</p>}
    </div><JsonLd data={breadcrumbLd(all)} /></div>
  );
}
