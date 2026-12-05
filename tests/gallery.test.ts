import { test } from "node:test";
import assert from "node:assert/strict";

// A fake client is placed where src/lib/db.ts looks for an existing one, BEFORE it is imported,
// so no real database is ever created or contacted.
let findMany: (args: unknown) => Promise<unknown[]>;
let calls: unknown[] = [];
(globalThis as unknown as { prisma: unknown }).prisma = {
  galleryItem: { findMany: (args: unknown) => { calls.push(args); return findMany(args); } },
};
const load = async () => (await import("../src/lib/gallery")).publishedShots;

async function withUrl<T>(url: string | undefined, run: () => Promise<T>) {
  const previous = process.env.DATABASE_URL;
  if (url === undefined) delete process.env.DATABASE_URL; else process.env.DATABASE_URL = url;
  calls = [];
  try { return await run(); }
  finally { if (previous === undefined) delete process.env.DATABASE_URL; else process.env.DATABASE_URL = previous; }
}
const FAKE_URL = "postgresql://fake-user:fake-secret@invalid.example/db";

test("gallery: missing DATABASE_URL returns nothing and does not query", async () => {
  const publishedShots = await load();
  findMany = async () => assert.fail("must not query");
  await withUrl(undefined, async () => {
    assert.deepEqual(await publishedShots(), []);
    assert.equal(calls.length, 0);
  });
});

test("gallery: database failure returns nothing and logs no secrets", async (t) => {
  const publishedShots = await load();
  const log = t.mock.method(console, "error", () => {});
  findMany = async () => { throw new Error(`cannot reach ${FAKE_URL}`); };
  await withUrl(FAKE_URL, async () => assert.deepEqual(await publishedShots(), []));
  assert.equal(log.mock.callCount(), 1);
  assert.deepEqual(log.mock.calls[0].arguments, ["gallery_read_failed", "Error"]);
});

test("gallery: success queries published records only and keeps mapping and order", async () => {
  const publishedShots = await load();
  findMany = async () => [
    { id: "b", url: "/images/second.webp", alt: "Second", caption: "Cap", category: "Dining", projectSlug: "table-styling", published: true },
    { id: "a", url: "https://res.cloudinary.com/x/first.jpg", alt: "First", caption: null, category: "Wedding", projectSlug: null, published: true },
  ];
  await withUrl(FAKE_URL, async () => {
    assert.deepEqual(await publishedShots(), [
      { id: "b", src: "/images/second.webp", alt: "Second", caption: "Cap", category: "Dining", slug: "table-styling" },
      { id: "a", src: "https://res.cloudinary.com/x/first.jpg", alt: "First", caption: null, category: "Wedding", slug: null },
    ]);
    assert.deepEqual(calls, [{ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }]);
  });
});

test("gallery: no published records returns an empty array", async () => {
  const publishedShots = await load();
  findMany = async () => [];
  await withUrl(FAKE_URL, async () => assert.deepEqual(await publishedShots(), []));
});
