import Link from "next/link";
import { lastMonths, monthRange, STATUS_LABEL, STATUSES } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const day = (d: Date) => d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric" });

export default async function Dashboard() {
  await requireAdmin();
  const months = lastMonths();
  const [groups, recent, monthly] = await Promise.all([
    db.inquiry.groupBy({ by: ["status"], _count: { _all: true } }),
    db.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 8, select: { id: true, reference: true, fullName: true, eventType: true, status: true, createdAt: true } }),
    Promise.all(months.map((m) => db.inquiry.count({ where: { createdAt: monthRange(m) } }))),
  ]);
  const count = (s: string) => groups.find((g) => g.status === s)?._count._all ?? 0;
  const total = groups.reduce((n, g) => n + g._count._all, 0);
  const max = Math.max(1, ...monthly);
  const cards: [string, number, string][] = [
    ["Total inquiries", total, ""], ["New", count("NEW"), "NEW"],
    ["Pending", count("CONTACTED") + count("UNDER_DISCUSSION") + count("QUOTATION_SENT"), ""],
    ["Confirmed", count("CONFIRMED"), "CONFIRMED"], ["Completed", count("COMPLETED"), "COMPLETED"], ["Cancelled", count("CANCELLED"), "CANCELLED"],
  ];
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">{cards.map(([label, n, s]) => <Link key={label} href={s ? `/admin/inquiries?status=${s}` : "/admin/inquiries"} className="panel"><span>{label}</span><strong>{n}</strong></Link>)}</div>
      <p className="muted">Pending = Contacted, Under Discussion or Quotation Sent.</p>
      <div className="two">
        <section className="panel"><h2>By status</h2><ul className="plain">{STATUSES.map((s) => <li key={s}><span>{STATUS_LABEL[s]}</span><b>{count(s)}</b></li>)}</ul></section>
        <section className="panel"><h2>Inquiries per month</h2>
          <div className="chart">{months.map((m, i) => <div key={m}><b>{monthly[i]}</b><i style={{ height: `${(monthly[i] / max) * 120}px` }} /><span>{m.slice(5)}/{m.slice(2, 4)}</span></div>)}</div>
        </section>
      </div>
      <section className="panel"><h2>Recent inquiries</h2>
        {recent.length === 0 ? <p>No inquiries yet. New website submissions will appear here.</p> : (
          <div className="scroll"><table><thead><tr><th>Reference</th><th>Name</th><th>Event</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>{recent.map((r) => <tr key={r.id}><td><Link href={`/admin/inquiries/${r.id}`}>{r.reference}</Link></td><td>{r.fullName}</td><td>{r.eventType}</td><td>{STATUS_LABEL[r.status]}</td><td>{day(r.createdAt)}</td></tr>)}</tbody></table></div>
        )}
      </section>
    </>
  );
}
