import Link from "next/link";
import { notFound } from "next/navigation";
import { Submit } from "@/components/admin/Buttons";
import Notice from "@/components/admin/Notice";
import { STATUS_LABEL, STATUSES } from "@/lib/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { addNote, deleteInquiry, updateStatus } from "../../../actions";

const when = (d: Date) => d.toLocaleString("en-GB", { timeZone: "Asia/Karachi" });
const day = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : "—");

export default async function Detail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const q = await searchParams;
  const i = await db.inquiry.findUnique({ where: { id }, include: { notes: { orderBy: { createdAt: "desc" } } } });
  if (!i) notFound();
  const rows: [string, React.ReactNode][] = [
    ["Full name", i.fullName], ["Email", <a key="e" href={`mailto:${i.email}`}>{i.email}</a>], ["Phone", <a key="p" href={`tel:${i.phone}`}>{i.phone}</a>], ["WhatsApp", i.whatsapp],
    ["City", i.city], ["Country", i.country], ["Event type", i.eventType], ["Event date", day(i.eventDate)], ["Alternative date", day(i.altDate)],
    ["Location", i.location], ["Guests", i.guests], ["Indoor / Outdoor", i.setting], ["Duration", i.duration], ["Requirements", i.requirements.join(", ")],
    ["Other requirements", i.otherNeeds || "—"], ["Budget", i.budget || "—"], ["Description", i.description], ["Received", when(i.createdAt)], ["Last updated", when(i.updatedAt)],
  ];
  return (
    <>
      <Link href="/admin/inquiries">← All inquiries</Link>
      <h1>{i.reference}</h1>
      <Notice ok={q.ok} error={q.error} />
      <div className="two">
        <section className="panel"><h2>Customer and event</h2><dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
        <div>
          <section className="panel"><h2>Status</h2>
            <form action={updateStatus} key={i.status}><input type="hidden" name="id" value={i.id} />
              <label>Current status<select name="status" defaultValue={i.status}>{STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select></label>
              <Submit>Update status</Submit></form>
          </section>
          <section className="panel"><h2>Internal notes</h2>
            <form action={addNote} key={i.notes.length}><input type="hidden" name="id" value={i.id} /><label>New note<textarea name="body" rows={3} required maxLength={2000} /></label><Submit>Add note</Submit></form>
            {i.notes.length === 0 ? <p className="muted">No notes yet.</p> : i.notes.map((n) => <article key={n.id} className="note-item"><p>{n.body}</p><small>{when(n.createdAt)}</small></article>)}
          </section>
          <section className="panel"><h2>Delete</h2>
            <form action={deleteInquiry}><input type="hidden" name="id" value={i.id} /><Submit danger confirm={`Permanently delete inquiry ${i.reference} and its notes?`}>Delete inquiry</Submit></form>
          </section>
        </div>
      </div>
    </>
  );
}
