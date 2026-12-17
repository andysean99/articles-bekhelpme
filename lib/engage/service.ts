import { ENGAGE, ENGAGE_PAGES, adminEmails } from "./config";
import { ready } from "./db";
import { hmac, randomToken, hashFor } from "./crypto";
import { esc, sendMail, wrapHtml } from "./mail";
import { json, logEvent } from "./http";

export function siteUrl(req: Request): string {
  const u = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || u.host;
  const proto = (req.headers.get("x-forwarded-proto") || u.protocol.replace(":", "")).split(",")[0].trim();
  return `${proto}://${host}`;
}

export function pageTitle(slug: string): string {
  return ENGAGE_PAGES[slug]?.title || slug;
}

export async function fileInfo(slug: string): Promise<{ filename: string } | null> {
  const s = await ready();
  const [f] = await s`select filename from engage.files where site = ${ENGAGE.site} and slug = ${slug}`;
  return f ? { filename: f.filename } : null;
}

// 留言含關鍵字、而且這篇有檔案 → 寄下載連結（24 小時內同一人同一篇只寄一次）
export async function maybeSendDownload(
  req: Request,
  reader: { id: number; email: string; nickname: string },
  slug: string,
): Promise<{ hasFile: boolean; linkSent: boolean; alreadySent: boolean }> {
  const file = await fileInfo(slug);
  if (!file) return { hasFile: false, linkSent: false, alreadySent: false };
  const s = await ready();
  const [recent] = await s`select id from engage.download_tokens
    where site = ${ENGAGE.site} and slug = ${slug} and reader_id = ${reader.id} and created_at > now() - interval '24 hours'
    limit 1`;
  if (recent) {
    await logEvent(req, "download_link_skipped", { slug, readerId: reader.id, meta: { reason: "sent_within_24h" } });
    return { hasFile: true, linkSent: false, alreadySent: true };
  }
  const token = randomToken();
  const tokenHash = await hashFor("dl", token);
  const expires = new Date(Date.now() + ENGAGE.downloadTtlMs);
  await s`insert into engage.download_tokens (site, slug, reader_id, token_hash, expires_at)
          values (${ENGAGE.site}, ${slug}, ${reader.id}, ${tokenHash}, ${expires})`;
  const link = `${siteUrl(req)}/api/engage/dl?t=${token}`;
  const title = pageTitle(slug);
  await sendMail({
    to: reader.email,
    subject: `你要的檔案：${title}`,
    text: `${reader.nickname} 你好，\n\n這是〈${title}〉文末提到的檔案，點下面的連結下載：\n${link}\n\n連結 7 天內有效。過期的話，回到文章再留言一次「${ENGAGE.keyword}」就好。\n\nBek`,
    html: wrapHtml(
      `<p>${esc(reader.nickname)} 你好，</p><p>這是〈${esc(title)}〉文末提到的檔案，點下面的按鈕下載：</p>` +
        `<p><a href="${esc(link)}" style="display:inline-block;background:#8a5a3b;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">下載 ${esc(file.filename)}</a></p>` +
        `<p style="color:#6b625a;font-size:14px">連結 7 天內有效。過期的話，回到文章再留言一次「${esc(ENGAGE.keyword)}」就好。</p><p>Bek</p>`,
    ),
  });
  await logEvent(req, "download_link_sent", { slug, readerId: reader.id });
  return { hasFile: true, linkSent: true, alreadySent: false };
}

export async function hideSig(commentId: number): Promise<string> {
  return (await hmac(`hide:${commentId}`)).slice(0, 32);
}

// 每則新留言寄給 Bek，附一鍵隱藏連結
export async function notifyAdmin(
  req: Request,
  c: { id: number; slug: string; nickname: string; body: string },
): Promise<void> {
  const to = adminEmails()[0];
  if (!to) return;
  const sig = await hideSig(c.id);
  const link = `${siteUrl(req)}/api/engage/hide?c=${c.id}&s=${sig}`;
  const title = pageTitle(c.slug);
  try {
    await sendMail({
      to,
      subject: `新留言：〈${title}〉${c.nickname}`,
      text: `〈${title}〉有新留言\n\n${c.nickname}：\n${c.body}\n\n要隱藏這則留言：${link}`,
      html: wrapHtml(
        `<p>〈${esc(title)}〉有新留言</p><blockquote style="border-left:3px solid #d8cfc4;margin:0;padding:4px 12px"><b>${esc(c.nickname)}</b><br>${esc(c.body).replace(/\n/g, "<br>")}</blockquote>` +
          `<p><a href="${esc(link)}">隱藏這則留言</a></p>`,
      ),
    });
  } catch (e) {
    await logEvent(req, "admin_notify_failed", { slug: c.slug, meta: { error: String(e).slice(0, 200) } });
  }
}

export async function guard(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    const msg = String((e as Error)?.message || e);
    if (msg.includes("ENGAGE_NO_DB")) return json({ error: "not_configured" }, 503);
    if (msg.includes("ENGAGE_NO_MAIL")) return json({ error: "mail_not_configured" }, 503);
    console.error("[engage]", msg);
    return json({ error: "server_error" }, 500);
  }
}
