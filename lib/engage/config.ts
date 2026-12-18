// 留言板＋索取檔案模組（engage）設定。
//
// 替一篇文章開啟模組：在 ENGAGE_PAGES 加一行。
//   mode "preview"：只有管理員（ENGAGE_ADMIN_EMAILS 裡的信箱、驗證過的瀏覽器）看得到。
//   mode "live"   ：所有讀者都看得到。
// 要寄的檔案不放在這裡，也不放進 repo（repo 是公開的）：到 /engage/admin 上傳，
// 檔案存進資料庫，跟文章 slug 綁在一起。沒有上傳檔案的文章，留言照常顯示、不寄信。

export type EngageMode = "preview" | "live";

export const ENGAGE_PAGES: Record<string, { mode: EngageMode; title: string }> = {
  "the-line-ai-skips": { mode: "live", title: "AI 幫你讀完了，眉角卻不見了" },
  "fde-course-what-we-missed": { mode: "live", title: "AI 樣品屋幾天就蓋好，交屋才是難的" },
  "why-ai-cheaper-the-gap-widens": { mode: "preview", title: "測試頁" },
};

// 按讚與分享：
//   "admin"：只有管理員看得到（先給 Bek 看過）
//   "all"  ：所有讀者都看得到
export let ENGAGE_SOCIAL: "admin" | "all" = "all";
// 只給本機測試：ENGAGE_TEST_SOCIAL=admin／all 可蓋過上面的設定。Vercel 上永遠不生效。
if (!process.env.VERCEL && process.env.ENGAGE_TEST_SOCIAL === "admin") ENGAGE_SOCIAL = "admin";
if (!process.env.VERCEL && process.env.ENGAGE_TEST_SOCIAL === "all") ENGAGE_SOCIAL = "all";

// 只給本機測試：把指定文章當成已開放。Vercel 上永遠不生效。
if (!process.env.VERCEL && process.env.ENGAGE_TEST_LIVE_SLUGS) {
  for (const slug of process.env.ENGAGE_TEST_LIVE_SLUGS.split(",")) {
    if (ENGAGE_PAGES[slug.trim()]) ENGAGE_PAGES[slug.trim()].mode = "live";
  }
}

export const ENGAGE = {
  site: "articles.bekhelpme.com",
  keyword: "我要",
  commentMax: 500,
  nicknameMax: 30,
  codeTtlMs: 10 * 60 * 1000,
  codeMaxAttempts: 5,
  sessionDays: 180,
  downloadTtlMs: 7 * 24 * 60 * 60 * 1000,
  powBits: 16,
  powTtlMs: 10 * 60 * 1000,
  from: "Bek <bek@bekhelpme.com>",
  replyTo: "bek8278278@gmail.com",
  consentVersion: "2026-12-17",
  consentText:
    "Email 不公開、不給任何人，只用來寄確認碼和你索取的檔案。勾選電子報的話，也會收到 Bek 之後整理的資料。",
  // 速率限制
  limits: {
    codePerEmail15m: 3,
    codePerEmailDay: 10,
    codePerIpHour: 10,
    codeMinGapMs: 60 * 1000,
    verifyPerIpHour: 30,
    commentPerReader10m: 5,
    commentPerIpHour: 20,
    likePerReader10m: 60,
    likePerIpHour: 200,
  },
} as const;

export function adminEmails(): string[] {
  return (process.env.ENGAGE_ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string): boolean {
  return adminEmails().includes(email.toLowerCase());
}
