import { ENGAGE, ENGAGE_PAGES } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { sha256hex } from "@/lib/engage/crypto";
import { currentReader, json, logEvent, sameOrigin } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 4 * 1024 * 1024;

// 管理員替某篇文章上傳（或換掉）要寄的檔案
export async function POST(req: Request) {
  return guard(async () => {
    if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
    const reader = await currentReader(req);
    if (!reader?.admin) {
      await logEvent(req, "blocked", { meta: { step: "admin_upload", reason: "not_admin" } });
      return json({ error: "not_admin" }, 403);
    }
    const fd = await req.formData();
    const slug = String(fd.get("slug") || "");
    const file = fd.get("file");
    if (!ENGAGE_PAGES[slug]) return json({ error: "unknown_slug" }, 400);
    if (!(file instanceof File) || file.size === 0) return json({ error: "no_file" }, 400);
    if (file.size > MAX) return json({ error: "too_large" }, 400);
    const buf = Buffer.from(await file.arrayBuffer());
    const name = (file.name || "download.zip").replace(/[\\/]/g, "_").slice(0, 120);
    const mime = file.type || "application/octet-stream";
    const sha = sha256hex(buf);
    const s = await ready();
    await s`insert into engage.files (site, slug, filename, mime, content, sha256, updated_at)
      values (${ENGAGE.site}, ${slug}, ${name}, ${mime}, ${buf}, ${sha}, now())
      on conflict (site, slug) do update set filename = excluded.filename, mime = excluded.mime,
        content = excluded.content, sha256 = excluded.sha256, updated_at = now()`;
    await logEvent(req, "file_uploaded", { slug, readerId: reader.id, meta: { filename: name, bytes: buf.length, sha256: sha } });
    return json({ ok: true, slug, filename: name, bytes: buf.length, sha256: sha });
  });
}
