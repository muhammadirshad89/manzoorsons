import { csv, inquiryQuery, STATUS_LABEL } from "@/lib/admin";
import { getAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
const LIMIT = 5000;

export async function GET(request: Request) {
  if (!(await getAdmin())) return new Response("Unauthorized", { status: 401 });
  const { where, orderBy } = inquiryQuery(Object.fromEntries(new URL(request.url).searchParams));
  const rows = await db.inquiry.findMany({ where, orderBy, take: LIMIT });
  const head = ["Reference","Status","Name","Email","Phone","WhatsApp","City","Country","Event type","Event date","Alternative date","Location","Guests","Setting","Duration","Requirements","Other","Budget","Description","Received (UTC)"];
  const body = rows.map((r) => [r.reference, STATUS_LABEL[r.status], r.fullName, r.email, r.phone, r.whatsapp, r.city, r.country, r.eventType,
    r.eventDate.toISOString().slice(0, 10), r.altDate?.toISOString().slice(0, 10), r.location, r.guests, r.setting, r.duration, r.requirements.join("; "), r.otherNeeds, r.budget, r.description, r.createdAt.toISOString()]);
  return new Response(csv([head, ...body]), { headers: {
    "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="inquiries.csv"', "Cache-Control": "no-store" } });
}
