"use server";
import { headers } from "next/headers";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { dedupeKey, hashIp, inquirySchema, newReference } from "@/lib/inquiry";

export type Result =
  | { ok: true; reference: string }
  | { ok: false; message: string; errors?: Record<string, string[] | undefined> };

const LIMIT_PER_HOUR = 5;

export async function submitInquiry(raw: unknown, honeypot: string): Promise<Result> {
  const fail: Result = { ok: false, message: "We could not save your inquiry. Please try again or call 0308 2821474." };
  if (honeypot) return fail;
  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) return { ok: false, message: "Please check the highlighted fields.", errors: parsed.error.flatten().fieldErrors };
  try {
    const secret = process.env.HASH_SECRET;
    if (!secret) throw new Error("HASH_SECRET is not set");
    const h = await headers();
    // On Vercel x-forwarded-for is set by the platform. Review this if hosting elsewhere.
    const ipHash = hashIp(h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown", secret);
    const recent = await db.inquiry.count({ where: { ipHash, createdAt: { gte: new Date(Date.now() - 3600_000) } } });
    if (recent >= LIMIT_PER_HOUR) return { ok: false, message: "Too many submissions. Please try later or call 0308 2821474." };

    const d = parsed.data;
    const saved = await db.inquiry.create({
      data: { ...d, eventDate: new Date(d.eventDate), altDate: d.altDate ? new Date(d.altDate) : null,
        otherNeeds: d.otherNeeds || null, budget: d.budget || null, ipHash, dedupeKey: dedupeKey(d), reference: newReference() },
      select: { reference: true },
    });
    return { ok: true, reference: saved.reference };
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      return { ok: false, message: "We already have an inquiry for this phone number, date and event type. Call 0308 2821474 to change it." };
    // Log the error type only: the message can contain customer details.
    console.error("inquiry_save_failed", e instanceof Error ? e.name : "unknown");
    return fail;
  }
}
