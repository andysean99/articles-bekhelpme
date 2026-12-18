import { ENGAGE, ENGAGE_PAGES } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { countEvents, currentReader, json, logEvent, pageOpenFor, readJson, sameOrigin, socialFor } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 按讚／收回讚。只有驗證過信箱的讀者能按，每人每則留言最多一個讚。
export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) {
      await logEvent(req, "blocked", { meta: { step: "like", reason: "origin" } });
      return json({ error: "forbidden" }, 403);
    }
    const body = await readJson(req);
    if (!body) return json({ error: "bad_request" }, 400);
    const commentId = Number(body.commentId);
    if (!Number.isSafeInteger(commentId) || commentId <= 0) return json({ error: "bad_request" }, 400);
    const want = body.like !== false;
    const reader = await currentReader(req);
    if (!reader) {
      await logEvent(req, "blocked", { meta: { step: "like", reason: "not_verified" } });
      return json({ error: "not_verified" }, 401);
    }
    const s = await ready();
    const [c] = await s`select id, slug from engage.comments
      where id = ${commentId} and site = ${ENGAGE.site} and hidden_at is null`;
    if (!c || !ENGAGE_PAGES[c.slug] || !pageOpenFor(c.slug, reader) || !socialFor(reader)) {
      await logEvent(req, "blocked", { readerId: reader.id, meta: { step: "like", reason: "not_open" } });
      return json({ error: "not_open" }, 404);
    }
    const L = ENGAGE.limits;
    if (
      (await countEvents(["like_added", "like_removed"], { readerId: reader.id }, 10 * 60 * 1000)) >= L.likePerReader10m ||
      (await countEvents(["like_added", "like_removed"], { ip: req }, 3600 * 1000)) >= L.likePerIpHour
    ) {
      await logEvent(req, "blocked", { slug: c.slug, readerId: reader.id, meta: { step: "like", reason: "rate" } });
      return json({ error: "too_many_requests" }, 429);
    }
    if (want) {
      const rows = await s`insert into engage.likes (comment_id, reader_id) values (${commentId}, ${reader.id})
        on conflict do nothing returning comment_id`;
      if (rows.length) await logEvent(req, "like_added", { slug: c.slug, readerId: reader.id, meta: { commentId } });
    } else {
      const rows = await s`delete from engage.likes where comment_id = ${commentId} and reader_id = ${reader.id} returning comment_id`;
      if (rows.length) await logEvent(req, "like_removed", { slug: c.slug, readerId: reader.id, meta: { commentId } });
    }
    const [n] = await s`select count(*)::int as n from engage.likes where comment_id = ${commentId}`;
    return json({ ok: true, likes: n.n, liked: want });
  });
}
