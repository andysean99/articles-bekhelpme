import fs from "node:fs";
import { ENGAGE } from "./config";

export type Mail = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

export function mailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY || testSink());
}

// 只給本機測試用：把信寫進檔案而不是真的寄出。正式環境不會設這個變數。
function testSink(): string | undefined {
  if (process.env.VERCEL) return undefined;
  return process.env.ENGAGE_MAIL_SINK;
}

export async function sendMail(m: Mail): Promise<void> {
  const sink = testSink();
  if (sink) {
    fs.appendFileSync(
      sink,
      JSON.stringify({ to: m.to, subject: m.subject, text: m.text, at: Date.now() }) + "\n",
    );
    return;
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("ENGAGE_NO_MAIL");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENGAGE.from,
      to: [m.to],
      reply_to: ENGAGE.replyTo,
      subject: m.subject,
      text: m.text,
      html: m.html,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`ENGAGE_MAIL_FAILED ${res.status} ${body.slice(0, 200)}`);
  }
}

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export function wrapHtml(inner: string): string {
  return `<!doctype html><html><body style="font-family:-apple-system,'Noto Sans TC',sans-serif;line-height:1.7;color:#2b2622;max-width:520px;margin:0 auto;padding:24px">${inner}<p style="margin-top:32px;color:#8a8178;font-size:13px">Bek 文章 · articles.bekhelpme.com</p></body></html>`;
}
