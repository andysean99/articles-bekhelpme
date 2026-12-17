import crypto from "node:crypto";
import { ready } from "./db";

const g = globalThis as unknown as { __engageSecret?: string };

// 簽章用的密鑰：第一次用時自動產生，存在資料庫，不放環境變數、不進 repo。
export async function secret(): Promise<string> {
  if (g.__engageSecret) return g.__engageSecret;
  const s = await ready();
  const fresh = crypto.randomBytes(48).toString("base64url");
  await s`insert into engage.config (key, value) values ('signing_secret', ${fresh}) on conflict (key) do nothing`;
  const [row] = await s`select value from engage.config where key = 'signing_secret'`;
  g.__engageSecret = row.value as string;
  return g.__engageSecret;
}

export async function hmac(data: string): Promise<string> {
  return crypto.createHmac("sha256", await secret()).update(data).digest("base64url");
}

export async function hashFor(kind: string, value: string): Promise<string> {
  return (await hmac(`${kind}:${value}`)).slice(0, 32);
}

export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function randomCode(): string {
  return String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
}

export function randomToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export function sha256hex(buf: Buffer | string): string {
  return crypto.createHash("sha256").update(buf).digest("hex");
}
