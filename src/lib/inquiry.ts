import { z } from "zod";
import { createHash, randomBytes } from "node:crypto";
import { EVENT_TYPES, REQUIREMENTS, SETTINGS } from "../content/options";

const text = (min: number, max: number, label: string) =>
  z.string({ required_error: `${label} is required` }).trim().min(min, `${label} is required`).max(max, `${label} is too long`);
const phone = (label: string) =>
  z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/, `Enter a valid ${label}`);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
  .refine((v) => !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v), "Choose a real date");

/** Today in Karachi as YYYY-MM-DD. */
export const todayKarachi = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(now);

export const inquirySchema = z.object({
  fullName: text(2, 100, "Full name"),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(160),
  phone: phone("phone number"),
  whatsapp: phone("WhatsApp number"),
  city: text(2, 80, "City"),
  country: text(2, 80, "Country"),
  eventType: z.enum(EVENT_TYPES, { errorMap: () => ({ message: "Choose an event type" }) }),
  eventDate: isoDate.refine((v) => v >= todayKarachi(), "Event date cannot be in the past"),
  altDate: z.union([z.literal(""), isoDate.refine((v) => v >= todayKarachi(), "Date cannot be in the past")]).default(""),
  location: text(3, 200, "Event location"),
  guests: z.coerce.number().int("Whole number only").min(1, "Enter the number of guests").max(100000),
  setting: z.enum(SETTINGS, { errorMap: () => ({ message: "Choose indoor or outdoor" }) }),
  duration: text(1, 80, "Duration"),
  requirements: z.array(z.enum(REQUIREMENTS)).min(1, "Select at least one requirement"),
  otherNeeds: z.string().trim().max(500).default(""),
  budget: z.string().trim().max(80).default(""),
  description: text(10, 3000, "Description (at least 10 characters)"),
});
export type InquiryInput = z.infer<typeof inquirySchema>;

const sha = (v: string) => createHash("sha256").update(v).digest("hex");
export const hashIp = (ip: string, secret: string) => sha(`${secret}:${ip}`);
/** Same phone + date + event type is treated as a duplicate. */
export const dedupeKey = (i: Pick<InquiryInput, "phone" | "eventDate" | "eventType">) =>
  sha(`${i.phone.replace(/\D/g, "")}|${i.eventDate}|${i.eventType}`);
export const newReference = (now = new Date()) =>
  `MS-${todayKarachi(now).replaceAll("-", "")}-${randomBytes(3).toString("hex").toUpperCase()}`;
