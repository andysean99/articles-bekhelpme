import { blockedPage, lookupToken, page } from "@/lib/engage/download";
import { esc } from "@/lib/engage/mail";
import { fileInfo, guard, pageTitle } from "@/lib/engage/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 信裡的連結先到這一頁：送 GA 事件，再開始下載。真正的檔案只從 /api/engage/file 出去。
export async function GET(req: Request) {
  return guard(async () => {
    const t = new URL(req.url).searchParams.get("t");
    const r = await lookupToken(req, t, "landing");
    if (!r.ok) return blockedPage(r.reason, r.status);
    const f = await fileInfo(r.row.slug);
    if (!f) return blockedPage("bad_token", 404);
    const fileUrl = `/api/engage/file?t=${encodeURIComponent(t!)}`;
    const slug = r.row.slug;
    const head = `<script>(function(){var done=false;function go(){if(done)return;done=true;location.href=${JSON.stringify(fileUrl)};}
try{gtag('event','file_downloaded',{slug:${JSON.stringify(slug)},event_callback:go,event_timeout:1500});}catch(e){}
setTimeout(go,1600);})();</script>`;
    return page(
      "下載檔案",
      `<h1 style="font-size:20px">下載開始了</h1><p>〈${esc(pageTitle(slug))}〉的檔案 <b>${esc(f.filename)}</b> 正在下載。</p><p>沒有開始的話，<a class="btn" href="${esc(fileUrl)}">按這裡下載</a></p>`,
      head,
    );
  });
}
