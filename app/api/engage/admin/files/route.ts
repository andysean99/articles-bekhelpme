import { ENGAGE, ENGAGE_PAGES } from "@/lib/engage/config";
import { ready } from "@/lib/engage/db";
import { currentReader, json } from "@/lib/engage/http";
import { guard } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  return guard(async () => {
    const reader = await currentReader(req);
    if (!reader?.admin) return json({ admin: false });
    const s = await ready();
    const files = await s`select slug, filename, length(content)::int as bytes, sha256, updated_at from engage.files where site = ${ENGAGE.site}`;
    const stats = await s`select slug,
        count(*) filter (where type = 'email_verified')::int as verified,
        count(*) filter (where type = 'comment_posted')::int as comments,
        count(*) filter (where type = 'download_link_sent')::int as links,
        count(*) filter (where type = 'file_downloaded')::int as downloads,
        count(*) filter (where type = 'blocked' or type = 'verify_failed' or type = 'download_blocked')::int as blocked
      from engage.events where site = ${ENGAGE.site} and slug is not null group by slug`;
    return json({
      admin: true,
      pages: Object.entries(ENGAGE_PAGES).map(([slug, p]) => ({ slug, ...p })),
      files,
      stats,
    });
  });
}
