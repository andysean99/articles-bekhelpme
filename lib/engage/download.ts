import { ENGAGE } from "./config";
import { ready } from "./db";
import { hashFor } from "./crypto";
import { logEvent } from "./http";
import { esc } from "./mail";

export type TokenRow = { id: number; slug: string; reader_id: number };

export async function lookupToken(
  req: Request,
  token: string | null,
  step: string,
): Promise<{ ok: true; row: TokenRow } | { ok: false; status: number; reason: string }> {
  if (!token || !/^[A-Za-z0-9_-]{20,80}$/.test(token)) {
    await logEvent(req, "download_blocked", { meta: { step, reason: "bad_token" } });
    return { ok: false, status: 404, reason: "bad_token" };
  }
  const s = await ready();
  const h = await hashFor("dl", token);
  const [row] = await s`select id, slug, reader_id, expires_at from engage.download_tokens where token_hash = ${h} and site = ${ENGAGE.site}`;
  if (!row) {
    await logEvent(req, "download_blocked", { meta: { step, reason: "bad_token" } });
    return { ok: false, status: 404, reason: "bad_token" };
  }
  if ((row.expires_at as Date).getTime() < Date.now()) {
    await logEvent(req, "download_blocked", { slug: row.slug, readerId: Number(row.reader_id), meta: { step, reason: "expired" } });
    return { ok: false, status: 410, reason: "expired" };
  }
  return { ok: true, row: { id: Number(row.id), slug: row.slug, reader_id: Number(row.reader_id) } };
}

const GA = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-NLVESXBBMR"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NLVESXBBMR');</script>`;

export function page(title: string, inner: string, extraHead = "", status = 200): Response {
  const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · Bek 文章</title>${GA}${extraHead}
<style>body{font-family:-apple-system,"Noto Sans TC",sans-serif;background:#f7f3ee;color:#2b2622;line-height:1.7;margin:0;padding:48px 20px}main{max-width:520px;margin:0 auto;background:#fff;border-radius:12px;padding:28px 24px;box-shadow:0 1px 3px rgba(0,0,0,.06)}a.btn,button{display:inline-block;background:#8a5a3b;color:#fff;border:0;padding:10px 18px;border-radius:8px;text-decoration:none;font-size:15px;cursor:pointer}small{color:#8a8178}</style></head><body><main>${inner}<p><small><a href="https://articles.bekhelpme.com/">Bek 文章</a></small></p></main></body></html>`;
  return new Response(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer", "x-robots-tag": "noindex" },
  });
}

export function blockedPage(reason: string, status: number): Response {
  const msg =
    reason === "expired"
      ? "這個下載連結已經過期了（連結 7 天內有效）。回到文章再留言一次「我要」，就會寄一個新的給你。"
      : "找不到這個下載連結。請直接點信裡的按鈕，或回到文章再留言一次「我要」。";
  return page("下載連結無效", `<h1 style="font-size:20px">下載連結無效</h1><p>${esc(msg)}</p>`, "", status);
}
