import { ENGAGE } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { hashFor } from "@/lib/engage/crypto";
import { blockedPage, lookupToken } from "@/lib/engage/download";
import { clientIp, logEvent } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  return guard(async () => {
    const t = new URL(req.url).searchParams.get("t");
    const r = await lookupToken(req, t, "file");
    if (!r.ok) return blockedPage(r.reason, r.status);
    const s = await ready();
    const [f] = await s`select filename, mime, content from engage.files where site = ${ENGAGE.site} and slug = ${r.row.slug}`;
    if (!f) return blockedPage("bad_token", 404);
    await s`insert into engage.downloads (token_id, site, slug, reader_id, ip_hash, user_agent)
      values (${r.row.id}, ${ENGAGE.site}, ${r.row.slug}, ${r.row.reader_id}, ${await hashFor("ip", clientIp(req))}, ${(req.headers.get("user-agent") || "").slice(0, 200)})`;
    await logEvent(req, "file_downloaded", { slug: r.row.slug, readerId: r.row.reader_id });
    const buf = f.content as Buffer;
    const name = String(f.filename);
    return new Response(new Uint8Array(buf), {
      headers: {
        "content-type": f.mime,
        "content-length": String(buf.length),
        "content-disposition": `attachment; filename="${name.replace(/[^\x20-\x7e]|"/g, "_")}"; filename*=UTF-8''${encodeURIComponent(name)}`,
        "cache-control": "no-store",
        "x-robots-tag": "noindex",
      },
    });
  });
}
