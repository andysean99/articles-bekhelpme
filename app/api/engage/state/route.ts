import { ENGAGE, ENGAGE_PAGES } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { currentReader, json, pageOpenFor } from "@/lib/engage/http";
import { fileInfo, guard, hideSig } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  return guard(async () => {
    const slug = new URL(req.url).searchParams.get("slug") || "";
    if (!ENGAGE_PAGES[slug]) return json({ open: false });
    const reader = await currentReader(req);
    if (!pageOpenFor(slug, reader)) return json({ open: false });
    const s = await ready();
    const rows = await s`select id, nickname, body, created_at from engage.comments
      where site = ${ENGAGE.site} and slug = ${slug} and hidden_at is null
      order by created_at desc limit 200`;
    return json({
      open: true,
      preview: ENGAGE_PAGES[slug].mode === "preview",
      keyword: ENGAGE.keyword,
      hasFile: Boolean(await fileInfo(slug)),
      consentText: ENGAGE.consentText,
      reader: reader ? { nickname: reader.nickname, admin: reader.admin } : null,
      // 管理員看得到每則留言旁的「隱藏」，連到跟通知信同一個確認頁（通知信沒寄到時也能隱藏）。
      comments: await Promise.all(
        rows.map(async (r) => ({
          id: Number(r.id),
          nickname: r.nickname,
          body: r.body,
          at: (r.created_at as Date).toISOString(),
          ...(reader?.admin
            ? { hideUrl: `/api/engage/hide?c=${Number(r.id)}&s=${encodeURIComponent(await hideSig(Number(r.id)))}` }
            : {}),
        })),
      ),
    });
  });
}
