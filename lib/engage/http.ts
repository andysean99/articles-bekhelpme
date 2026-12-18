import crypto from "node:crypto";
import { ENGAGE, ENGAGE_PAGES, ENGAGE_SOCIAL, isAdminEmail } from "./config";
import { ready } from "./db";
import { hashFor, hmac, safeEqual } from "./crypto";

export const COOKIE = "engage_s";

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...headers,
    },
  });
}

export function clientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for") || "";
  return xf.split(",")[0].trim() || req.headers.get("x-real-ip") || "0.0.0.0";
}

// 寫入動作只接受本站發出的請求（擋跨站偽造）。
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  // 少數瀏覽器設定（例如隱私外掛）會送 Origin: null；這時改看瀏覽器自己標的 Sec-Fetch-Site
  if (!origin || origin === "null") return req.headers.get("sec-fetch-site") === "same-origin";
  try {
    const o = new URL(origin);
    const self = new URL(req.url);
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || self.host;
    return o.host === host;
  } catch {
    return false;
  }
}

export function isHttps(req: Request): boolean {
  const proto = req.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return new URL(req.url).protocol === "https:";
}

export function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

export async function sessionCookie(req: Request, readerId: number): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + ENGAGE.sessionDays * 86400;
  const payload = `${readerId}.${exp}`;
  const sig = await hmac(`session:${payload}`);
  const secure = isHttps(req) ? "; Secure" : "";
  return `${COOKIE}=${payload}.${sig}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${ENGAGE.sessionDays * 86400}${secure}`;
}

export type Reader = { id: number; email: string; nickname: string; admin: boolean };

export async function currentReader(req: Request): Promise<Reader | null> {
  const v = readCookie(req, COOKIE);
  if (!v) return null;
  const parts = v.split(".");
  if (parts.length !== 3) return null;
  const [id, exp, sig] = parts;
  if (!/^\d+$/.test(id) || !/^\d+$/.test(exp)) return null;
  if (Number(exp) * 1000 < Date.now()) return null;
  const want = await hmac(`session:${id}.${exp}`);
  if (!safeEqual(want, sig)) return null;
  const s = await ready();
  const [r] = await s`select id, email, nickname from engage.readers where id = ${Number(id)} and site = ${ENGAGE.site} and verified_at is not null`;
  if (!r) return null;
  return { id: Number(r.id), email: r.email, nickname: r.nickname, admin: isAdminEmail(r.email) };
}

// 這篇文章對這位讀者是否開放
export function pageOpenFor(slug: string, reader: Reader | null): boolean {
  const p = ENGAGE_PAGES[slug];
  if (!p) return false;
  if (p.mode === "live") return true;
  return Boolean(reader?.admin);
}

// 按讚、分享這位讀者看不看得到
export function socialFor(reader: Reader | null): boolean {
  return ENGAGE_SOCIAL === "all" || Boolean(reader?.admin);
}

export async function logEvent(
  req: Request | null,
  type: string,
  fields: { slug?: string | null; readerId?: number | null; email?: string | null; meta?: Record<string, unknown> } = {},
): Promise<void> {
  const s = await ready();
  const ipHash = req ? await hashFor("ip", clientIp(req)) : null;
  const emailHash = fields.email ? await hashFor("email", fields.email.toLowerCase()) : null;
  await s`insert into engage.events (site, type, slug, reader_id, email_hash, ip_hash, meta)
          values (${ENGAGE.site}, ${type}, ${fields.slug ?? null}, ${fields.readerId ?? null}, ${emailHash}, ${ipHash}, ${fields.meta ? s.json(fields.meta as never) : null})`;
}

export async function countEvents(
  type: string | string[],
  by: { ip?: Request; email?: string; readerId?: number },
  sinceMs: number,
): Promise<number> {
  const s = await ready();
  const types = Array.isArray(type) ? type : [type];
  const since = new Date(Date.now() - sinceMs);
  if (by.ip) {
    const ipHash = await hashFor("ip", clientIp(by.ip));
    const [r] = await s`select count(*)::int as n from engage.events where type = any(${types}) and ip_hash = ${ipHash} and created_at > ${since}`;
    return r.n;
  }
  if (by.email) {
    const emailHash = await hashFor("email", by.email.toLowerCase());
    const [r] = await s`select count(*)::int as n from engage.events where type = any(${types}) and email_hash = ${emailHash} and created_at > ${since}`;
    return r.n;
  }
  if (by.readerId) {
    const [r] = await s`select count(*)::int as n from engage.events where type = any(${types}) and reader_id = ${by.readerId} and created_at > ${since}`;
    return r.n;
  }
  return 0;
}

// ---- 機器人檢查：proof-of-work（瀏覽器算一下雜湊，不需要第三方金鑰） ----
export async function newChallenge(): Promise<{ salt: string; bits: number }> {
  const exp = Date.now() + ENGAGE.powTtlMs;
  const nonce = crypto.randomBytes(12).toString("base64url");
  const body = `${nonce}.${exp}`;
  const sig = (await hmac(`pow:${body}`)).slice(0, 22);
  return { salt: `${body}.${sig}`, bits: ENGAGE.powBits };
}

function leadingZeroBits(buf: Buffer): number {
  let n = 0;
  for (const b of buf) {
    if (b === 0) {
      n += 8;
      continue;
    }
    n += Math.clz32(b) - 24;
    break;
  }
  return n;
}

export async function checkPow(pow: unknown): Promise<"ok" | "missing" | "bad" | "expired" | "reused"> {
  if (!pow || typeof pow !== "object") return "missing";
  const { salt, answer } = pow as { salt?: unknown; answer?: unknown };
  if (typeof salt !== "string" || typeof answer !== "string" || answer.length > 32) return "bad";
  const parts = salt.split(".");
  if (parts.length !== 3) return "bad";
  const [nonce, exp, sig] = parts;
  const want = (await hmac(`pow:${nonce}.${exp}`)).slice(0, 22);
  if (!safeEqual(want, sig)) return "bad";
  if (Number(exp) < Date.now()) return "expired";
  const digest = crypto.createHash("sha256").update(`${salt}:${answer}`).digest();
  if (leadingZeroBits(digest) < ENGAGE.powBits) return "bad";
  const s = await ready();
  const rows = await s`insert into engage.pow_used (salt) values (${salt}) on conflict do nothing returning salt`;
  if (rows.length === 0) return "reused";
  return "ok";
}

// ---- 輸入清理 ----
const HTML_RE = /<\/?[a-z!][^>]*>|&[a-z#0-9]+;/i;
const LINK_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|tw|cn|co|me|app|dev|xyz|info|ly|gl|cc|link|site|top|club|shop)\b|\]\(|\[url)/i;

export function cleanText(raw: unknown, max: number): { ok: true; value: string } | { ok: false; reason: string } {
  if (typeof raw !== "string") return { ok: false, reason: "empty" };
  // eslint-disable-next-line no-control-regex
  const v = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "").trim();
  if (!v) return { ok: false, reason: "empty" };
  // 檢查時用 NFKC（擋全形 ＜ ＞、全形網址），存的時候保留原文，中文全形標點才不會被改掉
  const probe = v.normalize("NFKC");
  if (HTML_RE.test(probe) || /[<>]/.test(probe)) return { ok: false, reason: "html" };
  if (LINK_RE.test(probe)) return { ok: false, reason: "link" };
  if ([...v].length > max) return { ok: false, reason: "too_long" };
  return { ok: true, value: v.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") };
}

export function normEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const e = raw.trim().toLowerCase();
  if (e.length > 254) return null;
  if (!/^[^\s@<>"'(),;:]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(e)) return null;
  return e;
}

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  const len = Number(req.headers.get("content-length") || "0");
  if (len > 8192) return null;
  try {
    const text = await req.text();
    if (text.length > 8192) return null;
    const v = JSON.parse(text);
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}
