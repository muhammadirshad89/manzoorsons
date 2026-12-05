import Link from "next/link";
import Notice from "@/components/admin/Notice";
import { EVENT_TYPES } from "@/content/options";
import { inquiryQuery, PAGE_SIZE, STATUS_LABEL, STATUSES, type Params } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const date = (d: Date, zone = "Asia/Karachi") => d.toLocaleDateString("en-GB", { timeZone: zone, day: "numeric", month: "short", year: "numeric" });

export default async function Inquiries({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const raw = await searchParams;
  const p: Params = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));
  const { where, orderBy, page } = inquiryQuery(p);
  const [total, rows] = await Promise.all([
    db.inquiry.count({ where }),
    db.inquiry.findMany({ where, orderBy, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const keep = new URLSearchParams(["q", "status", "type", "from", "to", "sort"].flatMap((k) => (p[k] ? [[k, p[k]!]] : [])));
  const link = (n: number) => { const s = new URLSearchParams(keep); s.set("page", String(n)); return `/admin/inquiries?${s}`; };
  return (
    <>
      <h1>Inquiries</h1>
      <Notice ok={p.ok} error={p.error} />
      <form className="panel filters-form" method="get">
        <label>Search<input name="q" defaultValue={p.q} placeholder="Name, phone, email or reference" /></label>
        <label>Status<select name="status" defaultValue={p.status ?? ""}><option value="">All</option>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select></label>
        <label>Event type<select name="type" defaultValue={p.type ?? ""}><option value="">All</option>{EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Received from<input type="date" name="from" defaultValue={p.from} /></label>
        <label>Received to<input type="date" name="to" defaultValue={p.to} /></label>
        <label>Sort<select name="sort" defaultValue={p.sort ?? "newest"}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="eventDate">Event date</option></select></label>
        <div className="row"><button className="abtn">Apply</button><Link href="/admin/inquiries">Reset</Link><a href={`/admin/inquiries/export?${keep}`}>Export CSV</a></div>
      </form>
      <div className="panel">
        <p className="muted">{total} found</p>
        {rows.length === 0 ? <p>No inquiries match.</p> : (
          <div className="scroll"><table><thead><tr><th>Reference</th><th>Name</th><th>Phone</th><th>Event</th><th>Event date</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.id}><td><Link href={`/admin/inquiries/${r.id}`}>{r.reference}</Link></td><td>{r.fullName}</td><td>{r.phone}</td><td>{r.eventType}</td><td>{date(r.eventDate, "UTC")}</td><td>{STATUS_LABEL[r.status]}</td><td>{date(r.createdAt)}</td></tr>)}</tbody></table></div>
        )}
        <div className="row">{page > 1 && <Link href={link(page - 1)}>← Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={link(page + 1)}>Next →</Link>}</div>
      </div>
    </>
  );
}
