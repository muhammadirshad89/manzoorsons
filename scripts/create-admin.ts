// Creates an administrator, or resets the password of an existing one.
// Usage: npm run admin:create   (prompts; nothing is stored in files)
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { PrismaClient } from "@prisma/client";
import { hashPassword, MAX_PASSWORD, MIN_PASSWORD } from "../src/lib/password";

let muted = false;
const output = new Writable({ write(chunk, _enc, done) { if (!muted) process.stdout.write(chunk); done(); } });

async function main() {
  const rl = createInterface({ input: process.stdin, output, terminal: true });
  const email = (await rl.question("Admin email: ")).trim().toLowerCase();
  process.stdout.write(`Password (${MIN_PASSWORD}+ characters, hidden): `);
  muted = true;
  const password = await rl.question("");
  muted = false;
  rl.close();
  process.stdout.write("\n");
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("Invalid email.");
  if (password.length < MIN_PASSWORD || password.length > MAX_PASSWORD) throw new Error("Password length is not acceptable.");
  const db = new PrismaClient();
  const passwordHash = await hashPassword(password);
  const user = await db.adminUser.upsert({ where: { email }, create: { email, passwordHash }, update: { passwordHash } });
  await db.session.deleteMany({ where: { userId: user.id } });
  await db.$disconnect();
  console.log("Administrator saved.");
}
main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
