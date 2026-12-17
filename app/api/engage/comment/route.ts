import { ENGAGE, ENGAGE_PAGES } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { hashFor } from "@/lib/engage/crypto";
import { cleanText, clientIp, countEvents, currentReader, json, logEvent, pageOpenFor, readJson, sameOrigin } from "@/lib/engage/http";
import { guard, maybeSendDownload, notifyAdmin } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) {
      await logEvent(req, "blocked", { meta: { step: "comment", reason: "origin" } });
      return json({ error: "forbidden" }, 403);
    }
    const body = await readJson(req);
    if (!body) return json({ error: "bad_request" }, 400);
    const slug = String(body.slug || "");
    const reader = await currentReader(req);
    if (!reader) {
      await logEvent(req, "blocked", { slug, meta: { step: "comment", reason: "not_verified" } });
      return json({ error: "not_verified" }, 401);
    }
    if (!ENGAGE_PAGES[slug] || !pageOpenFor(slug, reader)) {
      await logEvent(req, "blocked", { slug, readerId: reader.id, meta: { step: "comment", reason: "not_open" } });
      return json({ error: "not_open" }, 404);
    }
    const text = cleanText(body.body, ENGAGE.commentMax);
    if (!text.ok) {
      await logEvent(req, "blocked", { slug, readerId: reader.id, meta: { step: "comment", reason: `body_${text.reason}` } });
      return json({ error: `body_${text.reason}` }, 400);
    }
    const L = ENGAGE.limits;
    if (
      (await countEvents("comment_posted", { readerId: reader.id }, 10 * 60 * 1000)) >= L.commentPerReader10m ||
      (await countEvents("comment_posted", { ip: req }, 3600 * 1000)) >= L.commentPerIpHour
    ) {
      await logEvent(req, "blocked", { slug, readerId: reader.id, meta: { step: "comment", reason: "rate" } });
      return json({ error: "too_many_requests" }, 429);
    }

    const s = await ready();
    const keyword = text.value.includes(ENGAGE.keyword);
    const ipHash = await hashFor("ip", clientIp(req));
    const [c] = await s`insert into engage.comments (site, slug, reader_id, nickname, body, keyword_matched, ip_hash)
      values (${ENGAGE.site}, ${slug}, ${reader.id}, ${reader.nickname}, ${text.value}, ${keyword}, ${ipHash})
      returning id, created_at`;
    await logEvent(req, "comment_posted", { slug, readerId: reader.id, meta: { commentId: Number(c.id) } });

    let dl = { hasFile: false, linkSent: false, alreadySent: false };
    if (keyword) {
      await logEvent(req, "keyword_matched", { slug, readerId: reader.id, meta: { commentId: Number(c.id) } });
      dl = await maybeSendDownload(req, reader, slug);
    }
    await notifyAdmin(req, { id: Number(c.id), slug, nickname: reader.nickname, body: text.value });

    return json({
      ok: true,
      comment: { id: Number(c.id), nickname: reader.nickname, body: text.value, at: (c.created_at as Date).toISOString() },
      keyword,
      ...dl,
    });
  });
}
