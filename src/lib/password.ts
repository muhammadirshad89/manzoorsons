import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const N = 32768, r = 8, p = 1, LEN = 64;
const derive = (password: string, salt: Buffer, n = N) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, LEN, { N: n, r, p, maxmem: 128 * 1024 * 1024 }, (err, key) => (err ? reject(err) : resolve(key))));

export const MIN_PASSWORD = 12;
export const MAX_PASSWORD = 200;

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `scrypt$${N}$${salt.toString("hex")}$${(await derive(password, salt)).toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [kind, n, salt, hash] = stored.split("$");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = await derive(password, Buffer.from(salt, "hex"), Number(n));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
