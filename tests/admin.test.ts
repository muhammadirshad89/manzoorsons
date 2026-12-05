import { test } from "node:test";
import assert from "node:assert/strict";
import { csvCell, inquiryQuery, lastMonths, monthRange } from "../src/lib/admin";
import { hashPassword, verifyPassword } from "../src/lib/password";
import { imageType, sign } from "../src/lib/upload";

test("password hashing: correct, wrong, salted, malformed", async () => {
  const a = await hashPassword("correct horse battery"), b = await hashPassword("correct horse battery");
  assert.notEqual(a, b);
  assert.equal(await verifyPassword("correct horse battery", a), true);
  assert.equal(await verifyPassword("wrong", a), false);
  assert.equal(await verifyPassword("anything", "garbage"), false);
});
test("CSV neutralises formulas and escapes quotes", () => {
  assert.equal(csvCell("=HYPERLINK(1)"), `"'=HYPERLINK(1)"`);
  assert.equal(csvCell("+923000000000"), `"'+923000000000"`);
  assert.equal(csvCell('say "hi"'), '"say ""hi"""');
  assert.equal(csvCell(null), '""');
});
test("inquiry filters ignore invalid values", () => {
  const r = inquiryQuery({ status: "HACK", type: "x", from: "nope", page: "-4" });
  assert.deepEqual(r.where, {});
  assert.equal(r.page, 1);
});
test("date filter covers whole Karachi days", () => {
  const w = inquiryQuery({ from: "2026-12-01", to: "2026-12-01" }).where as { createdAt: { gte: Date; lt: Date } };
  assert.equal(w.createdAt.gte.toISOString(), "2026-11-30T19:00:00.000Z");
  assert.equal(w.createdAt.lt.toISOString(), "2026-12-01T19:00:00.000Z");
});
test("months roll over the year", () => {
  assert.deepEqual(lastMonths(new Date("2027-01-15T00:00:00Z"), 3), ["2026-11", "2026-12", "2027-01"]);
  assert.equal(monthRange("2026-12").lt.toISOString(), "2026-12-31T19:00:00.000Z");
});
test("image signature check", () => {
  assert.equal(imageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(imageType(new TextEncoder().encode("<svg onload=x>")), null);
});
test("upload signature sorts parameters", () => {
  assert.equal(sign({ b: "2", a: "1" }, "s"), sign({ a: "1", b: "2" }, "s"));
});
