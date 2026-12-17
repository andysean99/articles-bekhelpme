import { ENGAGE, ENGAGE_PAGES, isAdminEmail } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { hashFor, randomCode } from "@/lib/engage/crypto";
import { checkPow, cleanText, clientIp, countEvents, json, logEvent, normEmail, readJson, sameOrigin } from "@/lib/engage/http";
import { esc, mailConfigured, sendMail, wrapHtml } from "@/lib/engage/mail";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) {
      await logEvent(req, "blocked", { meta: { step: "request_code", reason: "origin" } });
      return json({ error: "forbidden" }, 403);
    }
    const body = await readJson(req);
    if (!body) return json({ error: "bad_request" }, 400);
    const slug = String(body.slug || "");
    const isAdminLogin = slug === "_admin";
    if (!isAdminLogin && !ENGAGE_PAGES[slug]) return json({ error: "not_open" }, 404);

    const email = normEmail(body.email);
    if (!email) return json({ error: "bad_email" }, 400);
    const nick = isAdminLogin ? { ok: true as const, value: "Bek" } : cleanText(body.nickname, ENGAGE.nicknameMax);
    if (!nick.ok) {
      await logEvent(req, "blocked", { slug, email, meta: { step: "request_code", reason: `nickname_${nick.reason}` } });
      return json({ error: `nickname_${nick.reason}` }, 400);
    }

    const pow = await checkPow(body.pow);
    if (pow !== "ok") {
      await logEvent(req, "blocked", { slug, email, meta: { step: "request_code", reason: `pow_${pow}` } });
      return json({ error: "bot_check_failed" }, 400);
    }

    // 速率限制：同一信箱、同一 IP
    const L = ENGAGE.limits;
    const tooMany =
      (await countEvents("code_sent", { email }, L.codeMinGapMs)) >= 1
        ? "wait"
        : (await countEvents("code_sent", { email }, 15 * 60 * 1000)) >= L.codePerEmail15m ||
            (await countEvents("code_sent", { email }, 24 * 3600 * 1000)) >= L.codePerEmailDay ||
            (await countEvents("code_sent", { ip: req }, 3600 * 1000)) >= L.codePerIpHour
          ? "limit"
          : null;
    if (tooMany) {
      await logEvent(req, "blocked", { slug, email, meta: { step: "request_code", reason: `rate_${tooMany}` } });
      return json({ error: tooMany === "wait" ? "wait_a_minute" : "too_many_requests" }, 429);
    }

    // 預覽中的文章與管理頁：只有管理員信箱會真的收到信；其他人看到一樣的回應
    const page = ENGAGE_PAGES[slug];
    if ((isAdminLogin || page?.mode === "preview") && !isAdminEmail(email)) {
      await logEvent(req, "blocked", { slug, email, meta: { step: "request_code", reason: "not_open_for_email" } });
      return json({ ok: true });
    }
    if (!mailConfigured()) return json({ error: "mail_not_configured" }, 503);

    const s = await ready();
    const newsletter = body.newsletter === true;
    await s`insert into engage.readers (site, email, nickname, newsletter, consent_version, consent_at, first_slug)
            values (${ENGAGE.site}, ${email}, ${nick.value}, ${newsletter}, ${ENGAGE.consentVersion}, now(), ${slug})
            on conflict (site, email) do update set
              nickname = case when ${isAdminLogin} then engage.readers.nickname else excluded.nickname end,
              newsletter = engage.readers.newsletter or excluded.newsletter,
              consent_version = excluded.consent_version,
              consent_at = excluded.consent_at`;

    const code = randomCode();
    const codeHash = await hashFor("code", `${email}:${code}`);
    const ipHash = await hashFor("ip", clientIp(req));
    await s`update engage.codes set used_at = now() where site = ${ENGAGE.site} and email = ${email} and used_at is null`;
    await s`insert into engage.codes (site, email, slug, code_hash, expires_at, ip_hash)
            values (${ENGAGE.site}, ${email}, ${slug}, ${codeHash}, ${new Date(Date.now() + ENGAGE.codeTtlMs)}, ${ipHash})`;

    await sendMail({
      to: email,
      subject: `你的確認碼：${code}`,
      text: `你的確認碼是 ${code}\n\n10 分鐘內有效。回到文章輸入這 6 位數字，就可以留言了。\n\n如果不是你本人要的，不用理會這封信。\n\nBek`,
      html: wrapHtml(
        `<p>你的確認碼是</p><p style="font-size:30px;letter-spacing:6px;font-weight:700">${esc(code)}</p>` +
          `<p>10 分鐘內有效。回到文章輸入這 6 位數字，就可以留言了。</p><p style="color:#6b625a;font-size:14px">如果不是你本人要的，不用理會這封信。</p><p>Bek</p>`,
      ),
    });
    await logEvent(req, "code_sent", { slug, email });
    await logEvent(req, "email_submitted", { slug, email, meta: { newsletter } });
    return json({ ok: true });
  });
}
