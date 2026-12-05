import { test } from "node:test";
import assert from "node:assert/strict";
import { dedupeKey, inquirySchema, newReference } from "../src/lib/inquiry";

const good = { fullName: "Test Person", email: "TEST@example.com", phone: "0300 0000000", whatsapp: "+920000000000", city: "Karachi", country: "Pakistan",
  eventType: "Walima", eventDate: "2099-01-10", altDate: "", location: "Clifton lawn", guests: "250", setting: "Outdoor", duration: "4 hours",
  requirements: ["Catering"], description: "A test event description." };

test("valid input passes and is normalised", () => {
  const r = inquirySchema.parse(good);
  assert.equal(r.guests, 250);
  assert.equal(r.email, "test@example.com");
});
for (const [name, patch] of Object.entries({
  "past date": { eventDate: "2001-01-01" }, "impossible date": { eventDate: "2099-02-31" }, "bad email": { email: "x" },
  "bad phone": { phone: "abc" }, "zero guests": { guests: "0" }, "no requirements": { requirements: [] },
  "unknown event type": { eventType: "Rave" }, "short description": { description: "hi" } })) {
  test(`rejects ${name}`, () => assert.equal(inquirySchema.safeParse({ ...good, ...patch }).success, false));
}
test("extra fields such as status are dropped", () => {
  assert.equal("status" in inquirySchema.parse({ ...good, status: "CONFIRMED" }), false);
});
test("duplicate key ignores phone spacing", () => {
  assert.equal(dedupeKey(inquirySchema.parse(good)), dedupeKey(inquirySchema.parse({ ...good, phone: "03000000000" })));
});
test("reference format uses Karachi date", () => {
  assert.match(newReference(new Date("2026-12-05T20:00:00Z")), /^MS-20261206-[0-9A-F]{6}$/);
});
