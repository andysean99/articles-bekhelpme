import { ENGAGE } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { safeEqual } from "@/lib/engage/crypto";
import { page } from "@/lib/engage/download";
import { logEvent, sameOrigin } from "@/lib/engage/http";
import { esc } from "@/lib/engage/mail";
import { guard, hideSig } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function load(c: string | null, sig: string | null) {
  if (!c || !/^\d+$/.test(c) || !sig) return null;
  if (!safeEqual(await hideSig(Number(c)), sig)) return null;
  const s = await ready();
  const [row] = await s`select id, slug, nickname, body, hidden_at from engage.comments where id = ${Number(c)} and site = ${ENGAGE.site}`;
  return row || null;
}

function form(c: string, sig: string, hidden: boolean) {
  const action = hidden ? "show" : "hide";
  return `<form method="post"><input type="hidden" name="c" value="${esc(c)}"><input type="hidden" name="s" value="${esc(sig)}"><input type="hidden" name="a" value="${action}"><button type="submit">${hidden ? "重新顯示這則留言" : "隱藏這則留言"}</button></form>`;
}

// 信裡的連結用 GET 打開確認頁；真正隱藏要按按鈕（POST），避免信箱掃描器誤觸。
export async function GET(req: Request) {
  return guard(async () => {
    const u = new URL(req.url);
    const c = u.searchParams.get("c");
    const sig = u.searchParams.get("s");
    const row = await load(c, sig);
    if (!row) {
      await logEvent(req, "blocked", { meta: { step: "hide", reason: "bad_signature" } });
      return page("連結無效", "<p>這個連結無效。</p>", "", 404);
    }
    return page(
      "管理留言",
      `<p>〈${esc(row.slug)}〉<b>${esc(row.nickname)}</b>：</p><blockquote style="white-space:pre-wrap">${esc(row.body)}</blockquote><p>目前狀態：${row.hidden_at ? "已隱藏" : "公開中"}</p>${form(c!, sig!, Boolean(row.hidden_at))}`,
    );
  });
}

export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) return page("連結無效", "<p>這個請求無效。</p>", "", 403);
    const fd = await req.formData();
    const c = String(fd.get("c") || "");
    const sig = String(fd.get("s") || "");
    const a = String(fd.get("a") || "");
    const row = await load(c, sig);
    if (!row) {
      await logEvent(req, "blocked", { meta: { step: "hide", reason: "bad_signature" } });
      return page("連結無效", "<p>這個連結無效。</p>", "", 404);
    }
    const s = await ready();
    if (a === "show") await s`update engage.comments set hidden_at = null where id = ${row.id}`;
    else await s`update engage.comments set hidden_at = now() where id = ${row.id}`;
    await logEvent(req, a === "show" ? "comment_shown" : "comment_hidden", { slug: row.slug, meta: { commentId: Number(row.id) } });
    return page("管理留言", `<p>${a === "show" ? "已重新顯示。" : "已隱藏，讀者看不到這則留言了。"}</p>${form(c, sig, a !== "show")}`);
  });
}
