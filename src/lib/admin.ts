// Pure helpers for the admin panel (no database or Next.js imports, so they are unit-testable).
import { EVENT_TYPES } from "../content/options";

export const STATUSES = ["NEW","CONTACTED","UNDER_DISCUSSION","QUOTATION_SENT","CONFIRMED","COMPLETED","CANCELLED"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = {
  NEW: "New", CONTACTED: "Contacted", UNDER_DISCUSSION: "Under Discussion", QUOTATION_SENT: "Quotation Sent",
  CONFIRMED: "Confirmed", COMPLETED: "Completed", CANCELLED: "Cancelled",
};
export const isStatus = (v: unknown): v is Status => STATUSES.includes(v as Status);
export const PAGE_SIZE = 20;

export type Params = Record<string, string | undefined>;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** A calendar day in Karachi, as a UTC instant. */
const karachi = (v: string | undefined, addDays = 0) => {
  if (!v || !DAY.test(v)) return undefined;
  const t = Date.parse(`${v}T00:00:00+05:00`);
  return Number.isNaN(t) ? undefined : new Date(t + addDays * 86_400_000);
};

const like = (q: string) => ({ contains: q, mode: "insensitive" as const });

export function inquiryQuery(p: Params) {
  const q = (p.q ?? "").trim().slice(0, 100);
  const status = isStatus(p.status) ? p.status : undefined;
  const eventType = (EVENT_TYPES as readonly string[]).includes(p.type ?? "") ? p.type : undefined;
  const gte = karachi(p.from), lt = karachi(p.to, 1);
  const where = {
    ...(status && { status }),
    ...(eventType && { eventType }),
    ...((gte || lt) && { createdAt: { ...(gte && { gte }), ...(lt && { lt }) } }),
    ...(q && { OR: [{ fullName: like(q) }, { phone: like(q) }, { whatsapp: like(q) }, { reference: like(q) }, { email: like(q) }] }),
  };
  const orderBy = p.sort === "oldest" ? { createdAt: "asc" as const } : p.sort === "eventDate" ? { eventDate: "asc" as const } : { createdAt: "desc" as const };
  const page = Math.min(Math.max(Math.trunc(Number(p.page)) || 1, 1), 10_000);
  return { where, orderBy, page };
}

/** Quotes a CSV cell and neutralises spreadsheet formulas typed by visitors. */
export function csvCell(value: unknown) {
  let s = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replaceAll('"', '""')}"`;
}
export const csv = (rows: unknown[][]) => "﻿" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n");

/** The last six months in Karachi time, oldest first, as YYYY-MM. */
export function lastMonths(now = new Date(), count = 6) {
  const [y, m] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(now).split("-").map(Number);
  return Array.from({ length: count }, (_, i) => new Date(Date.UTC(y, m - count + i, 1)).toISOString().slice(0, 7));
}
export const monthRange = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  const next = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 7);
  return { gte: new Date(`${month}-01T00:00:00+05:00`), lt: new Date(`${next}-01T00:00:00+05:00`) };
};
