import Script from "next/script";
import { ENGAGE_PAGES } from "@/lib/engage/config";

// markdown 文章頁底的留言板。只有在 ENGAGE_PAGES 裡的文章才掛上；
// 預覽中的文章，一般讀者看到的是空白（widget 不會打開）。
export default function EngageBox({ slug }: { slug: string }) {
  if (!ENGAGE_PAGES[slug]) return null;
  return (
    <>
      <div data-engage-slug={slug} className="mt-10" />
      <Script src="/engage/widget.js" strategy="afterInteractive" />
    </>
  );
}
