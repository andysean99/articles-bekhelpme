import { ENGAGE, isAdminEmail } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { hashFor, safeEqual } from "@/lib/engage/crypto";
import { countEvents, json, logEvent, normEmail, readJson, sameOrigin, sessionCookie } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) {
      await logEvent(req, "blocked", { meta: { step: "verify", reason: "origin" } });
      return json({ error: "forbidden" }, 403);
    }
    const body = await readJson(req);
    if (!body) return json({ error: "bad_request" }, 400);
    const email = normEmail(body.email);
    const code = typeof body.code === "string" ? body.code.trim() : "";
    const slug = String(body.slug || "");
    if (!email) return json({ error: "bad_email" }, 400);

    if ((await countEvents(["verify_failed", "email_verified"], { ip: req }, 3600 * 1000)) >= ENGAGE.limits.verifyPerIpHour) {
      await logEvent(req, "blocked", { slug, email, meta: { step: "verify", reason: "rate_ip" } });
      return json({ error: "too_many_requests" }, 429);
    }

    const s = await ready();
    const [row] = await s`select id, code_hash, attempts, expires_at from engage.codes
      where site = ${ENGAGE.site} and email = ${email} and used_at is null
      order by created_at desc limit 1`;
    const fail = async (reason: string, status: number, extra: Record<string, unknown> = {}) => {
      await logEvent(req, "verify_failed", { slug, email, meta: { reason } });
      return json({ error: reason, ...extra }, status);
    };
    if (!row) return fail("no_code", 400);
    if ((row.expires_at as Date).getTime() < Date.now()) return fail("expired", 400);
    if (row.attempts >= ENGAGE.codeMaxAttempts) return fail("too_many_attempts", 429);

    const want = await hashFor("code", `${email}:${code}`);
    if (!/^\d{6}$/.test(code) || !safeEqual(want, row.code_hash)) {
      const [u] = await s`update engage.codes set attempts = attempts + 1 where id = ${row.id} returning attempts`;
      const left = Math.max(0, ENGAGE.codeMaxAttempts - u.attempts);
      if (left === 0) return fail("too_many_attempts", 429);
      return fail("wrong_code", 400, { attemptsLeft: left });
    }

    const used = await s`update engage.codes set used_at = now() where id = ${row.id} and used_at is null returning id`;
    if (used.length === 0) return fail("no_code", 400);
    const [r] = await s`update engage.readers set verified_at = coalesce(verified_at, now())
      where site = ${ENGAGE.site} and email = ${email} returning id, nickname`;
    await logEvent(req, "email_verified", { slug, email, readerId: Number(r.id) });
    return json(
      { ok: true, nickname: r.nickname, admin: isAdminEmail(email) },
      200,
      { "set-cookie": await sessionCookie(req, Number(r.id)) },
    );
  });
}
