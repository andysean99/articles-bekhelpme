export const dynamic = "force-static";

const html = String.raw`<!doctype html>
<html lang="zh-Hant" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI 幫你讀完了，眉角卻不見了 — 燈塔文摘</title>
<meta name="description" content="AI 的摘要寫得越好，你越不會回頭去對。我們拿同一支影片實際跑了一遍：普通摘要記下 49 條，逐句讀記下 531 條；它漏了哪些話、會讀東西的人怎麼讀才不漏、多花了多少。">
<link rel="canonical" href="https://articles.bekhelpme.com/the-line-ai-skips">
<meta property="og:site_name" content="Bek 文章">
<meta property="og:type" content="article">
<meta property="og:title" content="AI 幫你讀完了，眉角卻不見了">
<meta property="og:description" content="AI 的摘要寫得越好，你越不會回頭去對。我們拿同一支影片實際跑了一遍：普通摘要記下 49 條，逐句讀記下 531 條；它漏了哪些話、會讀東西的人怎麼讀才不漏、多花了多少。">
<meta property="og:url" content="https://articles.bekhelpme.com/the-line-ai-skips">
<meta property="og:locale" content="zh_TW">
<meta property="article:published_time" content="2026-12-17">
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "Article", "headline": "AI 幫你讀完了，眉角卻不見了", "description": "AI 的摘要寫得越好，你越不會回頭去對。我們拿同一支影片實際跑了一遍：普通摘要記下 49 條，逐句讀記下 531 條；它漏了哪些話、會讀東西的人怎麼讀才不漏、多花了多少。", "datePublished": "2026-12-17", "inLanguage": "zh-Hant", "author": {"@type": "Person", "name": "Bek Tsai", "alternateName": ["蔡奇峯", "Andy Tsai", "Bek"], "sameAs": ["https://www.bekhelpme.com"]}, "mainEntityOfPage": "https://articles.bekhelpme.com/the-line-ai-skips"}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-NLVESXBBMR"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NLVESXBBMR');</script>
<style>
:root{
  --bg:#FAF7F0; --surface:#FFFFFF; --ink:#211F1A; --ink-2:#6B675C; --ink-3:#98937F;
  --accent:#177A5B; --accent-dim:#0F5C44; --s1:#177A5B; --s2:#4661C2;
  --hair:#E3DED2; --hair-2:#EDE9DE; --card:#F3EFE5;
  --grid:#E7E2D5; --axis:#C9C3B2; --s3:#98937F; --btn-ink:#FFFFFF;
  color-scheme: light;
}
@media (prefers-color-scheme: dark){
  :root:where(:not([data-theme="light"])){
    --bg:#141715; --surface:#1C1F1C; --ink:#EDEBE3; --ink-2:#A5A99F; --ink-3:#7C8078;
    --accent:#2FA079; --accent-dim:#45B58D; --s1:#2FA079; --s2:#6B7FE0;
    --hair:#2A2E2A; --hair-2:#232723; --card:#1E221E;
    --grid:#262A26; --axis:#3A3F3A; --s3:#7C8078; --btn-ink:#0E1512;
    color-scheme: dark;
  }
}
:root[data-theme="dark"]{
  --bg:#141715; --surface:#1C1F1C; --ink:#EDEBE3; --ink-2:#A5A99F; --ink-3:#7C8078;
  --accent:#2FA079; --accent-dim:#45B58D; --s1:#2FA079; --s2:#6B7FE0;
  --hair:#2A2E2A; --hair-2:#232723; --card:#1E221E;
  --grid:#262A26; --axis:#3A3F3A; --s3:#7C8078; --btn-ink:#0E1512;
  color-scheme: dark;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{
  margin:0; background:var(--bg); color:var(--ink);
  font-family:"Noto Sans TC","PingFang TC","Hiragino Sans","Microsoft JhengHei",system-ui,-apple-system,sans-serif;
  font-size:17px; line-height:1.95; letter-spacing:.015em;
  overflow-x:hidden;
}
.wrap{max-width:740px; margin:0 auto; padding:0 20px 96px}
.serif{font-family:"Noto Serif TC","Songti TC","Yu Mincho","Hiragino Mincho ProN",serif}

/* ---------- theme toggle ---------- */
.themebtn{
  position:fixed; top:16px; right:16px; z-index:70; background:var(--surface); color:var(--ink);
  border:1px solid var(--hair); border-radius:999px; padding:7px 16px; font-size:13px; cursor:pointer;
  font-family:"Noto Sans TC","PingFang TC",system-ui,sans-serif;
}
.themebtn:hover{border-color:var(--accent); color:var(--accent)}

/* ---------- masthead ---------- */
header.masthead{padding:72px 0 40px; border-bottom:1px solid var(--hair)}
.site-brand{margin:0 0 16px; font-size:13.5px}
.site-brand a{color:var(--ink-3); text-decoration:none; border-bottom:1px solid var(--hair)}
.site-brand a:hover{color:var(--accent)}
.kicker{font-size:12.5px; letter-spacing:.32em; color:var(--accent); text-transform:uppercase; margin:0 0 18px}
h1{font-family:"Noto Serif TC","Songti TC","Yu Mincho",serif; font-weight:700; font-size:clamp(30px,6vw,44px); line-height:1.35; margin:0 0 14px; text-wrap:balance}
.standfirst{color:var(--ink-2); font-size:16.5px; margin:0; max-width:36em}
.meta-line{margin-top:26px; font-size:13px; color:var(--ink-3); letter-spacing:.06em}

/* ---------- toc ---------- */
nav.toc{margin:40px 0 8px; padding:26px 28px; background:var(--card); border-radius:10px}
nav.toc p.toc-title{margin:0 0 12px; font-size:12.5px; letter-spacing:.28em; color:var(--ink-3)}
nav.toc ol{margin:0; padding:0; list-style:none; column-gap:36px}
@media(min-width:620px){nav.toc ol{columns:2}}
nav.toc li{break-inside:avoid; padding:5px 0; font-size:15px}
nav.toc a{color:var(--ink); text-decoration:none; border-bottom:none}
nav.toc a:hover{color:var(--accent)}
nav.toc .n{font-family:"Noto Serif TC",serif; color:var(--accent); margin-right:10px; font-size:13.5px}

/* ---------- sections ---------- */
section{margin-top:76px}
.eyebrow{display:flex; align-items:baseline; gap:14px; margin-bottom:10px}
.eyebrow .num{font-family:"Noto Serif TC","Songti TC",serif; font-size:15px; color:var(--accent); letter-spacing:.1em}
.eyebrow .rule{flex:1; height:1px; background:var(--hair)}
h2{font-family:"Noto Serif TC","Songti TC","Yu Mincho",serif; font-weight:700; font-size:clamp(23px,4vw,29px); line-height:1.5; margin:0 0 26px; text-wrap:balance}
h3{font-family:"Noto Serif TC","Songti TC",serif; font-weight:700; font-size:18.5px; margin:44px 0 14px}
p{margin:0 0 1.5em}
em{font-style:normal; color:var(--accent-dim); font-weight:600}
strong{font-weight:700; color:var(--ink)}
.seed{font-style:italic; color:var(--ink-3); font-weight:400}

/* citation superscripts */
sup.src-ref{font-size:11px; line-height:0; vertical-align:super; margin:0 1px}
sup.src-ref a.ent{border-bottom:none; padding:0 1px}
sup.src-ref a.ent:hover{text-decoration:underline}

/* entity popup links */
a.ent{color:var(--accent); text-decoration:none; border-bottom:1px dotted var(--accent); cursor:pointer; transition:border-color .15s}
a.ent:hover{border-bottom-style:solid}
a.ent:focus-visible{outline:2px solid var(--accent); outline-offset:2px; border-radius:2px}

/* pull quote */
blockquote.pull{margin:40px 0; padding:6px 0 6px 26px; border-left:3px solid var(--accent);
  font-family:"Noto Serif TC","Songti TC",serif; font-size:20px; line-height:1.85; color:var(--ink)}
blockquote.pull cite{display:block; margin-top:10px; font-size:13px; font-style:normal; color:var(--ink-3)}

/* ---------- figures / charts ---------- */
figure.viz{margin:44px 0; padding:28px 26px 22px; background:var(--surface); border:1px solid var(--hair); border-radius:12px}
figure.viz .viz-title{font-weight:700; font-size:15.5px; margin:0 0 2px}
figure.viz .viz-sub{font-size:12.5px; color:var(--ink-3); margin:0 0 20px}
figure.viz svg{display:block; width:100%; height:auto}
figure.viz figcaption{margin-top:16px; padding-top:14px; border-top:1px solid var(--hair-2); font-size:14px; color:var(--ink-2); line-height:1.8}
figure.viz figcaption b{color:var(--ink)}
svg text{font-family:"Noto Sans TC","PingFang TC",system-ui,sans-serif}

/* ---------- sources ---------- */
#sources .src-group{margin-top:34px}
#sources h3{margin-top:0}
#sources ol{margin:10px 0 0; padding-left:0; list-style:none; counter-reset:src}
#sources li{counter-increment:src; font-size:12.5px; line-height:1.7; padding:5px 0 5px 44px; position:relative; border-bottom:1px solid var(--hair-2); word-break:break-word}
#sources li::before{content:counter(src,decimal-leading-zero); position:absolute; left:0; top:6px; color:var(--ink-3); font-variant-numeric:tabular-nums; font-size:11px}
#sources a.ent{border-bottom:none; color:var(--accent)}
#sources a.ent:hover{text-decoration:underline}

/* footer */
footer.colophon{margin-top:90px; padding-top:26px; border-top:1px solid var(--hair); font-size:12.5px; color:var(--ink-3); line-height:1.9}

@media (prefers-reduced-motion: reduce){ *{transition:none !important} }
@media (max-width:560px){
  body{font-size:16px}
  figure.viz{padding:20px 14px 16px; margin-left:-6px; margin-right:-6px}
  .cta{padding:26px 18px}
  .themebtn{padding:6px 12px; font-size:12px; top:12px; right:12px}
}

/* ---------- additions ---------- */
.unverified{display:inline-block; font-size:11px; line-height:1.5; letter-spacing:.06em; color:var(--ink-3); border:1px solid var(--hair); border-radius:4px; padding:0 6px; margin:0 2px; vertical-align:baseline; background:var(--card)}
.comment-box{margin:28px 0 8px; padding:22px 20px; border:1px dashed var(--ink-3); border-radius:10px; text-align:center; color:var(--ink-2); font-size:15.5px; background:var(--card)}
figure.viz{margin-left:0; margin-right:0}
figure.viz svg{max-width:540px; margin:0 auto}
table.viz-data{width:100%; border-collapse:collapse; margin:14px 0 0; font-size:12.5px; line-height:1.6; color:var(--ink-2)}
table.viz-data caption{caption-side:top; text-align:left; font-size:12px; color:var(--ink-3); padding-bottom:4px}
table.viz-data th,table.viz-data td{border-top:1px solid var(--hair-2); padding:5px 4px; text-align:center; font-weight:400; font-variant-numeric:tabular-nums}
table.viz-data th{color:var(--ink); font-weight:600}
table.viz-data thead th{white-space:nowrap; letter-spacing:0}
table.viz-data th:first-child,table.viz-data td:first-child{text-align:left}
.viz .t{font-family:"Noto Sans TC","PingFang TC",system-ui,-apple-system,sans-serif}
.viz .ax{fill:var(--ink-3); font-size:11.5px}
.viz .axn{fill:var(--ink-3); font-size:11px; font-variant-numeric:tabular-nums}
.viz .val{fill:var(--ink); font-size:13px; font-weight:700; font-variant-numeric:tabular-nums}
.viz .lab{fill:var(--ink-2); font-size:12px; font-weight:600}
.viz .row{fill:var(--ink); font-size:12.5px}
.viz .pt{fill:var(--ink); font-size:12px; font-weight:700}
.viz .gridline{stroke:var(--grid); stroke-width:1; stroke-dasharray:2,3}
.viz .baseline{stroke:var(--axis); stroke-width:1}
.viz .chk{fill:var(--btn-ink); font-size:14px; font-weight:700}
.viz .f1{fill:var(--s1)} .viz .f2{fill:var(--s2)} .viz .f3{fill:var(--s3)}
@media (max-width:560px){ figure.viz{margin-left:-6px; margin-right:-6px} }
</style>
</head>
<body>
<button class="themebtn" id="themeBtn" type="button">切換深色</button>

<div class="wrap">
<header class="masthead">
  <p class="site-brand"><a href="https://articles.bekhelpme.com">Bek 文章</a></p>
  <p class="kicker">燈塔文摘 · LIGHTHOUSE DIGEST</p>
  <h1>AI 幫你讀完了，眉角卻不見了</h1>
  <p class="standfirst">AI 的摘要寫得越好，你越不會回頭去對。我們拿同一支影片實際跑了一遍：它漏了哪些話、會讀東西的人怎麼讀才不漏、多花了多少。</p>
  <p class="meta-line">2026 年 12 月 17 日　·　作者 Bek Tsai（蔡奇峯）</p>
</header>

<nav class="toc" aria-label="目錄">
  <p class="toc-title">目錄</p>
  <ol>
    <li><span class="n">壹</span><a href="#sec1">一份好到不會被懷疑的摘要</a></li>
    <li><span class="n">貳</span><a href="#sec2">只記重點的學徒</a></li>
    <li><span class="n">參</span><a href="#sec3">四種人，同樣的六件事</a></li>
    <li><span class="n">肆</span><a href="#sec4">兩個意外的老師</a></li>
    <li><span class="n">伍</span><a href="#sec5">教學徒重新抄一次筆記</a></li>
    <li><span class="n">陸</span><a href="#sec6">同一支影片，再讀一次</a></li>
    <li><span class="n">柒</span><a href="#sec7">還沒做到的，和你可以帶走的</a></li>
    <li><span class="n"></span><a href="#sources">來源</a></li>
  </ol>
</nav>

<main>

<section id="sec1">
  <div class="eyebrow"><span class="num">壹</span><span class="rule"></span></div>
  <h2>一份好到不會被懷疑的摘要</h2>
  <h3>兩小時的影片，一分鐘的摘要</h3>
  <p>桌上是一支兩小時出頭的教學影片。講的人是 Andrej Karpathy，OpenAI 的創始成員之一，也是全世界最會把 AI 講清楚的幾個人之一。主題很簡單：他自己平常怎麼用這些 AI 工具。</p>
  <p>我們做了一件大家每天都在做的事：把逐字稿丟給 AI，只說一句「幫我整理這支影片的重點」。</p>
  <p>回來的摘要，老實說，寫得很好。四十九條重點，分成七大段。連他順口講的幾個習慣都抓到了：換話題就開新對話、圖片先請 AI 轉成文字再問、不要自己一個人讀書。</p>
  <p>看完的第一個感覺是：夠了，不用看影片了。</p>
  <h3>可是有兩句話不見了</h3>
  <p>問題就出在「夠了」這個感覺。</p>
  <p>影片裡，Karpathy 提到他以前用 Chrome，後來換成 Brave，因為 Chrome 有一次把他的分頁全部清掉。摘要裡有 Brave 這個字，但只說他「比較了兩個瀏覽器」。他換了、為什麼換，沒有。</p>
  <p>他也講到，記憶功能剛推出的時候，他不確定有沒有用，用了一陣子才改觀。摘要只寫他覺得這功能不錯。從懷疑到相信的那個轉折，沒有。</p>
  <p>這兩句都只出現一次，講完就過去了。</p>
  <blockquote class="pull">
    <p>摘要沒有寫錯任何一個字。它只是沒有告訴你，它跳過了哪幾句。</p>
  </blockquote>
  <h3>這篇文章要問的問題</h3>
  <p>你去聽一場兩小時的演講，真正帶得走的，通常不是「他介紹了哪些功能」，是他順口講的那句「我以前都這樣，後來發現不行，現在改成那樣」。</p>
  <p>台灣的老師傅管這種東西叫眉角（台語，指做事的訣竅，手冊上不會寫，只有做的人順口講出來）。</p>
  <p>現在的 AI 已經會抓眉角了，這是好消息。壞消息是，它抓到幾成、漏了哪幾句，你看不出來。一份摘要寫得越好，你越不會回頭去對。</p>
  <p>這篇想講清楚三件事：它為什麼會漏、真正靠讀東西吃飯的人是怎麼讀才不漏的，以及我們照著做出來的方法，實際跑過之後，多抓到什麼、多花了多少。</p>
  <p>下一章，先看它為什麼會漏。</p>
</section>

<section id="sec2">
  <div class="eyebrow"><span class="num">貳</span><span class="rule"></span></div>
  <h2>只記重點的學徒</h2>
  <h3>它不是偷懶</h3>
  <p>把 AI 想成一個剛進門的學徒。你叫他跟在師傅旁邊，把今天講的東西記下來。</p>
  <p>他很聰明，手也快。但你給他的指示是「幫我整理重點」，所以他做的事情是：聽完一整天，回想一下，寫下他覺得最重要的五件事。</p>
  <p>師傅花最多時間講的，他記得最清楚。師傅只講過一次、講完就繼續做事的，他最容易忘。</p>
  <p>這不是偷懶，是「整理重點」這四個字本來就在叫他丟東西。</p>
  <h3>中間的那一段，最容易掉</h3>
  <p>研究人員測過這件事。史丹佛等校的團隊在 2023 年發現，把一份很長的資料交給 AI，放在開頭和結尾的內容它用得最好，放在中間的，表現明顯變差<sup class="src-ref"><a href="#src-5" aria-label="來源 5">5</a></sup>。他們替這個現象取的名字很直白：迷失在中間。</p>
  <p>兩小時的影片，絕大部分都是「中間」。</p>
  <h3>更麻煩的是，你問他有沒有漏，他說沒有</h3>
  <p>你可能會想，那寫完之後再叫 AI 自己檢查一遍，看有沒有漏。</p>
  <p>2025 年有一組研究人員專門測這個：讓 AI 去抓會議摘要裡的各種毛病<sup class="src-ref"><a href="#src-8" aria-label="來源 8">8</a></sup>。整段漏掉的，它抓得不錯，大約九成。但「漏掉一部分」的那種，也就是有提到這件事、卻少了關鍵的半句，最好的成績只有七成六左右。</p>
  <p>偏偏眉角就是那半句。</p>
  <p>所以問題有兩層。第一層，學徒記筆記的方式會掉東西。第二層，你不能靠問他「你有沒有漏」來確認。</p>
  <p>那真正靠讀東西吃飯的人，是怎麼做的？</p>
</section>

<section id="sec3">
  <div class="eyebrow"><span class="num">參</span><span class="rule"></span></div>
  <h2>四種人，同樣的六件事</h2>
  <h3>我們先去查，沒有先動手</h3>
  <p>很多人遇到這種問題，第一個反應是回去改指令，多加一句「請不要遺漏任何細節」。</p>
  <p>我們沒有這樣做。我們先派 AI 出去查一件事：這個世界上，有沒有一套公認的方法，是專門用來「讀東西不漏」的？</p>
  <p>答案是：沒有單一的一套。但有四種完全不同圈子的人，各自發展出自己的做法。</p>
  <h3>讀論文的人、做訪談的人、做醫學回顧的人、研究 AI 的人</h3>
  <p>第一種是讀論文的人。電腦科學界流傳很廣的一份指南，是滑鐵盧大學的 Keshav 教授寫的，叫三遍法：第一遍看骨架，第二遍細讀做筆記，第三遍試著自己把整篇重建出來，順便挑毛病<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup>。</p>
  <p>第二種是做訪談研究的社會科學家。他們手上常常是幾十個小時的訪談錄音稿，跟我們的處境最像。這個圈子的標準做法叫逐行編碼（一行一行讀，每一行都貼上標籤，不准跳）。Charmaz 的教科書要求貼著資料走、先不要急著解釋<sup class="src-ref"><a href="#src-2" aria-label="來源 2">2</a></sup>。Saldaña 的手冊裡有兩招特別對我們的胃口：一招是保留當事人的原話，另一招是用「動作」來命名，記的是「他在做什麼」，不只是「他在談什麼」<sup class="src-ref"><a href="#src-3" aria-label="來源 3">3</a></sup>。</p>
  <p>第三種是做醫學系統性回顧的人。他們要從幾百篇論文裡抽數據，抽錯一個數字，可能影響用藥建議。這個圈子的規矩是最嚴的：讀之前就先定好要抽哪些欄位，然後兩個人各自獨立抽一遍，最後對帳<sup class="src-ref"><a href="#src-4" aria-label="來源 4">4</a></sup>。</p>
  <p>第四種是研究 AI 本身的人，就是上一章提到的那些研究，加上 Anthropic 官方的建議：資料很長的時候，先請 AI 把相關的原句摘出來，再回答問題<sup class="src-ref"><a href="#src-6" aria-label="來源 6">6</a></sup>。</p>
  <h3>他們講的是同樣的六件事</h3>
  <p>把這四種人的做法攤開來看，會發現一件有趣的事。他們彼此不認識，用的詞也完全不同，講的卻是同樣的六件事。</p>
  <p>讀之前，先想好要抓什麼。一行一行讀，不是一段一段讀。每記一條，都要能指回原話在哪裡。不只記他談什麼，要記他做什麼、改了什麼。太長就切開來讀。還有，抄的人和檢查的人，不能是同一個。</p>
<figure class="viz" id="fig1">
<svg viewBox="0 0 360 290" role="img" aria-labelledby="f1t f1d">
<title id="f1t">四個領域對照六條原則的勾選表</title>
<desc>四欄為讀論文、訪談研究、醫學回顧、AI 研究，六列為六條原則。先定好要抓什麼：讀論文、醫學回顧。逐行讀：訪談研究、AI 研究。每條指回原話：訪談研究、AI 研究。記動作與改變：訪談研究、讀論文。太長就切開：AI 研究、讀論文。抄的和查的不是同一個：醫學回顧、AI 研究。</desc>
<text class="t lab" x="162" y="26" text-anchor="middle">讀論文</text>
<text class="t lab" x="218" y="26" text-anchor="middle">訪談研究</text>
<text class="t lab" x="274" y="26" text-anchor="middle">醫學回顧</text>
<text class="t lab" x="330" y="26" text-anchor="middle">AI 研究</text>
<line class="baseline" x1="0" y1="40" x2="360" y2="40"/>
<rect x="0" y="43" width="360" height="38" fill="var(--card)"/>
<text class="t row" x="8" y="66.5" text-anchor="start">先定好要抓什麼</text>
<circle class="f1" cx="162" cy="62" r="11"/>
<text class="t chk" x="162" y="67" text-anchor="middle">✓</text>
<circle class="f3" cx="218" cy="62" r="2.5" opacity=".5"/>
<circle class="f1" cx="274" cy="62" r="11"/>
<text class="t chk" x="274" y="67" text-anchor="middle">✓</text>
<circle class="f3" cx="330" cy="62" r="2.5" opacity=".5"/>
<text class="t row" x="8" y="104.5" text-anchor="start">逐行讀</text>
<circle class="f3" cx="162" cy="100" r="2.5" opacity=".5"/>
<circle class="f1" cx="218" cy="100" r="11"/>
<text class="t chk" x="218" y="105" text-anchor="middle">✓</text>
<circle class="f3" cx="274" cy="100" r="2.5" opacity=".5"/>
<circle class="f1" cx="330" cy="100" r="11"/>
<text class="t chk" x="330" y="105" text-anchor="middle">✓</text>
<rect x="0" y="119" width="360" height="38" fill="var(--card)"/>
<text class="t row" x="8" y="142.5" text-anchor="start">每條指回原話</text>
<circle class="f3" cx="162" cy="138" r="2.5" opacity=".5"/>
<circle class="f1" cx="218" cy="138" r="11"/>
<text class="t chk" x="218" y="143" text-anchor="middle">✓</text>
<circle class="f3" cx="274" cy="138" r="2.5" opacity=".5"/>
<circle class="f1" cx="330" cy="138" r="11"/>
<text class="t chk" x="330" y="143" text-anchor="middle">✓</text>
<text class="t row" x="8" y="180.5" text-anchor="start">記動作與改變</text>
<circle class="f1" cx="162" cy="176" r="11"/>
<text class="t chk" x="162" y="181" text-anchor="middle">✓</text>
<circle class="f1" cx="218" cy="176" r="11"/>
<text class="t chk" x="218" y="181" text-anchor="middle">✓</text>
<circle class="f3" cx="274" cy="176" r="2.5" opacity=".5"/>
<circle class="f3" cx="330" cy="176" r="2.5" opacity=".5"/>
<rect x="0" y="195" width="360" height="38" fill="var(--card)"/>
<text class="t row" x="8" y="218.5" text-anchor="start">太長就切開</text>
<circle class="f1" cx="162" cy="214" r="11"/>
<text class="t chk" x="162" y="219" text-anchor="middle">✓</text>
<circle class="f3" cx="218" cy="214" r="2.5" opacity=".5"/>
<circle class="f3" cx="274" cy="214" r="2.5" opacity=".5"/>
<circle class="f1" cx="330" cy="214" r="11"/>
<text class="t chk" x="330" y="219" text-anchor="middle">✓</text>
<text class="t row" x="8" y="256.5" text-anchor="start">抄的和查的不是同一個</text>
<circle class="f3" cx="162" cy="252" r="2.5" opacity=".5"/>
<circle class="f3" cx="218" cy="252" r="2.5" opacity=".5"/>
<circle class="f1" cx="274" cy="252" r="11"/>
<text class="t chk" x="274" y="257" text-anchor="middle">✓</text>
<circle class="f1" cx="330" cy="252" r="11"/>
<text class="t chk" x="330" y="257" text-anchor="middle">✓</text>
</svg>
<figcaption><b>圖1　四個領域對照六條原則</b><br><b>重點：</b>六條原則裡，每一條都至少有兩個互不相干的領域在用。這不是某一派的偏好，是不同的人各自撞牆之後，得到的同一個答案。</figcaption>
<table class="viz-data"><caption>圖1 數據：✓ 表示該領域採用此原則</caption><thead><tr><th>原則</th><th>讀論文</th><th>訪談研究</th><th>醫學回顧</th><th>AI 研究</th></tr></thead><tbody><tr><td>先定好要抓什麼</td><td>✓</td><td>—</td><td>✓</td><td>—</td></tr><tr><td>逐行讀</td><td>—</td><td>✓</td><td>—</td><td>✓</td></tr><tr><td>每條指回原話</td><td>—</td><td>✓</td><td>—</td><td>✓</td></tr><tr><td>記動作與改變</td><td>✓</td><td>✓</td><td>—</td><td>—</td></tr><tr><td>太長就切開</td><td>✓</td><td>—</td><td>—</td><td>✓</td></tr><tr><td>抄的和查的不是同一個</td><td>—</td><td>—</td><td>✓</td><td>✓</td></tr></tbody></table>
</figure>
  <p>有一件事要先說明：「講者順口講的那一句要特別抓」，我們沒有找到任何一個領域把它寫成明文規則。最接近的是訪談研究的那兩招。所以這一條，是我們站在他們的肩膀上自己訂的。</p>
  <p>六件事有了。接下來的問題是：怎麼教給學徒？</p>
</section>

<section id="sec4">
  <div class="eyebrow"><span class="num">肆</span><span class="rule"></span></div>
  <h2>兩個意外的老師</h2>
  <h3>一則留言：他不知道自己每次都在重做</h3>
  <p>就在整理這些原則的時候，一則影片底下的留言幫了大忙。</p>
  <p>留言的人說，有個年輕的分析師來問他怎麼把 AI 用得更好。兩個人一起看了他的做法，才發現一件事：他每次請 AI 幫忙，AI 都從頭寫一段一模一樣的程式，再跑一遍。他本人完全不知道。</p>
  <p>後來的解法很簡單：把那段程式存起來，以後直接用。照留言的說法，原本每次要五分鐘、還要付 AI 的費用，後來變成零點一秒、不用錢 <span class="unverified">未查證</span>。</p>
  <p>這個故事點醒了一件事。學徒該做的，是需要腦袋的事。至於「數一數每一頁有沒有記到」「拿筆記去對原文，看那句話是不是真的有講」這種事，根本不需要腦袋，交給一把尺、一張檢查表就好。又快，不會累，也不會騙你。</p>
  <h3>飛機維修手冊</h3>
  <p>第二個老師就是 Karpathy 本人。他在今年 10 月初分享過一個做法：請 AI 解釋事情的時候，要求它用飛機維修手冊的寫法來寫<sup class="src-ref"><a href="#src-7" aria-label="來源 7">7</a></sup>。</p>
  <p>這套寫法有個正式的名字，叫 ASD-STE100，是航太業幾十年前訂的。當年的問題是，全世界的維修技師母語都不一樣，手冊寫得稍微漂亮一點，就有人看錯。所以他們規定：一句話只講一件事，句子要短，要講清楚誰做什麼，同一個詞永遠只代表一個意思。</p>
  <p>這套規矩很嚴，所以他有時只要求 AI 做到八成。</p>
  <p>我們把這個精神用在學徒寫的筆記上。師傅的原話，一個字都不改。但學徒自己寫的那一句白話說明，要照維修手冊的規矩寫。這樣三個月後回來翻，不用猜他當時是什麼意思。</p>
</section>

<section id="sec5">
  <div class="eyebrow"><span class="num">伍</span><span class="rule"></span></div>
  <h2>教學徒重新抄一次筆記</h2>
  <h3>四個步驟，只有一步用到 AI</h3>
  <p>照著那六件事，加上兩個老師教的，我們把整件事拆成四步。</p>
  <p>第一步，把兩小時的逐字稿按時間切成九段，每段大約十五分鐘（為什麼是十五分鐘，下一章有實測）。同時先掃一遍，把看起來像「他在講自己做法」的句子先標起來，等一下提醒學徒特別注意。這一步不用 AI。</p>
  <p>第二步才是 AI 上場。每一段各派一個學徒去讀，規矩只有幾條。每一句都要讀。每記一條，都要附上原話裡的幾個字，讓人找得回去。師傅講到自己的做法，另外做記號。如果他講的是「以前怎樣、現在怎樣」，就把以前、現在、為什麼，分三格寫清楚。他沒講原因，就空著，不准幫他補。</p>
  <p>第三步是對帳，也不用 AI。檢查三件事：每一小段都有交代嗎？筆記裡引的原話，真的在逐字稿裡嗎？剛剛標起來的那些句子，每一句都處理了嗎？沒過的，只把那幾條退回去重寫。</p>
  <p>第四步，把通過的筆記排成一張表。</p>
  <blockquote class="pull">
    <p>讓 AI 讀，讓尺來量。</p>
  </blockquote>
  <h3>什麼樣的話算「他自己的做法」</h3>
  <p>第一步提到的「先標起來」，靠的是一張清單。我們把講者會用來講自己做法的句子，分成十一種。</p>
  <p>有些很直覺：講現在習慣的（「我通常會……」）、講以前和現在不一樣的（「我以前……後來改成……」）、講原因的（「所以我才……」）。有些比較容易被忽略：講他不做什麼的、講什麼情況下才這樣做的、講他多常做的，還有他坦承「這個我不確定」的。</p>
  <p>這張清單不可能有寫完的一天，所以它只是一張墊在底下的網。真正在讀的還是學徒。學徒抓到、清單上沒有的說法，就補進清單，下一次網就密一點。</p>
</section>

<section id="sec6">
  <div class="eyebrow"><span class="num">陸</span><span class="rule"></span></div>
  <h2>同一支影片，再讀一次</h2>
  <h3>這次抓到了什麼</h3>
  <p>用這個方法，把同一支影片重讀一遍。</p>
  <p>這次得到的不是四十九條重點，是 531 條有內容的記錄。其中 207 條，是 Karpathy 在講他自己怎麼做。另外有 92 條是他提到的價格、日期、產品功能。這些會過期，我們另外列出來，要用之前得先查證。</p>
<figure class="viz" id="fig2">
<svg viewBox="0 0 360 290" role="img" aria-labelledby="f2t f2d">
<title id="f2t">普通摘要與逐句讀記下的條數對照</title>
<desc>普通摘要記下 49 條。逐句讀記下 531 條，其中講者自述做法 207 條、待查證的事實宣稱 92 條、其餘 232 條。</desc>
<text class="t ax" x="20" y="16" text-anchor="start">單位：條</text>
<line class="baseline" x1="20" y1="250" x2="340" y2="250"/>
<rect class="f3" x="40" y="231.5" width="64" height="18.5"/>
<text class="t val" x="72" y="225.5" text-anchor="middle">49</text>
<rect class="f1" x="128" y="172.0" width="64" height="78.0"/>
<rect class="f1" x="204" y="206.0" width="10" height="10"/>
<text class="t" x="220" y="215.5"><tspan class="pt">207</tspan><tspan class="lab" dx="5">講者自述做法</tspan></text>
<rect class="f2" x="128" y="137.4" width="64" height="34.7"/>
<rect class="f2" x="204" y="149.7" width="10" height="10"/>
<text class="t" x="220" y="159.2"><tspan class="pt">92</tspan><tspan class="lab" dx="5">待查證的事實宣稱</tspan></text>
<rect class="f3" x="128" y="50.0" width="64" height="87.4"/>
<rect class="f3" x="204" y="88.7" width="10" height="10"/>
<text class="t" x="220" y="98.2"><tspan class="pt">232</tspan><tspan class="lab" dx="5">其餘</tspan></text>
<text class="t val" x="160" y="44" text-anchor="middle">531</text>
<text class="t lab" x="72" y="270" text-anchor="middle">普通摘要</text>
<text class="t lab" x="160" y="270" text-anchor="middle">逐句讀</text>
</svg>
<figcaption><b>圖2　普通摘要與逐句讀記下的條數</b><br><b>重點：</b>同一支影片，逐句讀記下的內容是普通摘要的十倍以上，其中將近四成是講者在講自己的做法。</figcaption>
<table class="viz-data"><caption>圖2 數據（單位：條）</caption><thead><tr><th>做法</th><th>項目</th><th>條數</th></tr></thead><tbody><tr><td>普通摘要</td><td>合計</td><td>49</td></tr><tr><td>逐句讀</td><td>合計</td><td>531</td></tr><tr><td>逐句讀</td><td>講者自述做法</td><td>207</td></tr><tr><td>逐句讀</td><td>待查證的事實宣稱</td><td>92</td></tr><tr><td>逐句讀</td><td>其餘</td><td>232</td></tr></tbody></table>
</figure>
  <p>最值錢的是其中 6 條「以前和現在不一樣」。普通摘要抓到 2 條：他現在讀書一定拉著 AI 一起讀，還有他寫程式改用專門的工具。另外 4 條裡，有他換瀏覽器的原因，也有他對記憶功能從懷疑到改觀的過程。</p>
  <p>更重要的差別不在數量。這 531 條，每一條都附著原話裡的幾個字，你隨時可以翻回影片的那一分鐘去對。摘要的那 49 條，你只能選擇相信。</p>
  <h3>多花了多少</h3>
  <p>多抓到的東西不是免費的，所以帳我們也算了。下面都是實際跑出來的用量，單位是 AI 計費用的 token（可以先想成字數，大約一個中文字算一個）。</p>
  <p>普通摘要，整支影片大約用掉 5 萬。逐句讀，大約 13 萬，是普通摘要的兩倍半多一點。換到的，是十倍以上、而且每條都能查證的記錄。</p>
  <p>值不值得，看這支影片對你多重要。隨手看看的，摘要就好。要拿來教學、寫文章、做決策的，多花的這一點是便宜的。</p>
  <h3>用不用程式對帳，差一倍</h3>
  <p>第四章說，數一數、對一對這種事不該叫 AI 做。這句話我們也實際驗了。</p>
  <p>同樣兩段各十五分鐘的內容，跑兩種做法。一種是現在的做法：AI 只負責讀和記，對帳和排表交給程式。另一種是全部交給 AI：讀完自己對一遍原文，再自己把表排出來。</p>
  <p>結果，全部交給 AI 的那一種，用量是 1.7 倍到 2.1 倍。</p>
<figure class="viz" id="fig3">
<svg viewBox="0 0 360 280" role="img" aria-labelledby="f3t f3d">
<title id="f3t">用程式對帳與全交給 AI 的用量對照</title>
<desc>單位為萬。第一段：用程式 1.8，全交給 AI 3.8。第二段：用程式 1.8，全交給 AI 3.1。</desc>
<rect class="f1" x="20" y="6" width="10" height="10"/>
<text class="t lab" x="35" y="15" text-anchor="start">用程式</text>
<rect class="f2" x="100" y="6" width="10" height="10"/>
<text class="t lab" x="115" y="15" text-anchor="start">全交給 AI</text>
<text class="t ax" x="340" y="15" text-anchor="end">單位：萬</text>
<line class="gridline" x1="44" y1="182" x2="350" y2="182"/>
<text class="t axn" x="38" y="186" text-anchor="end">1</text>
<line class="gridline" x1="44" y1="134" x2="350" y2="134"/>
<text class="t axn" x="38" y="138" text-anchor="end">2</text>
<line class="gridline" x1="44" y1="86" x2="350" y2="86"/>
<text class="t axn" x="38" y="90" text-anchor="end">3</text>
<line class="gridline" x1="44" y1="38" x2="350" y2="38"/>
<text class="t axn" x="38" y="42" text-anchor="end">4</text>
<line class="baseline" x1="44" y1="230" x2="350" y2="230"/>
<text class="t axn" x="38" y="234" text-anchor="end">0</text>
<rect class="f1" x="71" y="143.6" width="46" height="86.4"/>
<text class="t val" x="94" y="137.6" text-anchor="middle">1.8</text>
<rect class="f2" x="123" y="47.6" width="46" height="182.4"/>
<text class="t val" x="146" y="41.6" text-anchor="middle">3.8</text>
<text class="t lab" x="120" y="252" text-anchor="middle">第一段</text>
<rect class="f1" x="224" y="143.6" width="46" height="86.4"/>
<text class="t val" x="247" y="137.6" text-anchor="middle">1.8</text>
<rect class="f2" x="276" y="81.2" width="46" height="148.8"/>
<text class="t val" x="299" y="75.2" text-anchor="middle">3.1</text>
<text class="t lab" x="273" y="252" text-anchor="middle">第二段</text>
</svg>
<figcaption><b>圖3　用程式對帳與全交給 AI 的用量</b><br><b>重點：</b>把對帳和排表交給程式，AI 的用量大約省一半。整支影片算下來，是 13 萬和大約 25 萬的差別（25 萬是用這兩段推估的，沒有整支實跑）。</figcaption>
<table class="viz-data"><caption>圖3 數據（單位：萬）</caption><thead><tr><th>段落</th><th>用程式</th><th>全交給 AI</th></tr></thead><tbody><tr><td>第一段</td><td>1.8</td><td>3.8</td></tr><tr><td>第二段</td><td>1.8</td><td>3.1</td></tr></tbody></table>
</figure>
  <p>有一點要說清楚：這兩段裡，全部交給 AI 的那一種，原話也都對得上，沒有抄錯。所以程式的價值不是「AI 一定會錯」，是兩件事：便宜一半，而且對帳的不是抄的那個人。其中一個 AI 事後自己承認，它的「檢查」是憑剛剛讀過的印象，沒有真的回去翻原文。</p>
  <h3>一段切多長</h3>
  <p>第五章說每段十五分鐘。這個數字一開始是憑經驗訂的，後來我們拿影片的前一個小時，切成四種長度各跑一次。</p>
<figure class="viz" id="fig4">
<svg viewBox="0 0 360 410" role="img" aria-labelledby="f4t f4d">
<title id="f4t">每段長度對記下條數、抓到做法的比例與 AI 用量的影響</title>
<desc>每段長度 7.5 分鐘、15 分鐘、30 分鐘、60 分鐘。記下條數依序為 304、268、258、222。抓到做法的比例依序為 92%、91%、100%、85%。AI 用量（萬）依序為 14.3、6.6、8.8、7.0。</desc>
<line class="gridline" x1="87.5" y1="6" x2="87.5" y2="352"/>
<line class="gridline" x1="162.5" y1="6" x2="162.5" y2="352"/>
<line class="gridline" x1="237.5" y1="6" x2="237.5" y2="352"/>
<line class="gridline" x1="312.5" y1="6" x2="312.5" y2="352"/>
<text class="t lab" x="12" y="20" text-anchor="start">記下條數（條）</text>
<line class="baseline" x1="44" y1="112" x2="350" y2="112"/>
<rect class="f1" x="66.5" y="51.2" width="42" height="60.8"/>
<text class="t val" x="87.5" y="46.2" text-anchor="middle">304</text>
<rect class="f1" x="141.5" y="58.4" width="42" height="53.6"/>
<text class="t val" x="162.5" y="53.4" text-anchor="middle">268</text>
<rect class="f1" x="216.5" y="60.4" width="42" height="51.6"/>
<text class="t val" x="237.5" y="55.4" text-anchor="middle">258</text>
<rect class="f1" x="291.5" y="67.6" width="42" height="44.4"/>
<text class="t val" x="312.5" y="62.6" text-anchor="middle">222</text>
<text class="t lab" x="12" y="140" text-anchor="start">抓到做法的比例（%）</text>
<line class="baseline" x1="44" y1="232" x2="350" y2="232"/>
<rect class="f2" x="66.5" y="170.7" width="42" height="61.3"/>
<text class="t val" x="87.5" y="165.7" text-anchor="middle">92%</text>
<rect class="f2" x="141.5" y="171.3" width="42" height="60.7"/>
<text class="t val" x="162.5" y="166.3" text-anchor="middle">91%</text>
<rect class="f2" x="216.5" y="165.3" width="42" height="66.7"/>
<text class="t val" x="237.5" y="160.3" text-anchor="middle">100%</text>
<rect class="f2" x="291.5" y="175.3" width="42" height="56.7"/>
<text class="t val" x="312.5" y="170.3" text-anchor="middle">85%</text>
<text class="t lab" x="12" y="260" text-anchor="start">AI 用量（萬）</text>
<line class="baseline" x1="44" y1="352" x2="350" y2="352"/>
<rect class="f3" x="66.5" y="294.8" width="42" height="57.2"/>
<text class="t val" x="87.5" y="289.8" text-anchor="middle">14.3</text>
<rect class="f3" x="141.5" y="325.6" width="42" height="26.4"/>
<text class="t val" x="162.5" y="320.6" text-anchor="middle">6.6</text>
<rect class="f3" x="216.5" y="316.8" width="42" height="35.2"/>
<text class="t val" x="237.5" y="311.8" text-anchor="middle">8.8</text>
<rect class="f3" x="291.5" y="324.0" width="42" height="28.0"/>
<text class="t val" x="312.5" y="319.0" text-anchor="middle">7.0</text>
<text class="t lab" x="87.5" y="372" text-anchor="middle">7.5 分鐘</text>
<text class="t lab" x="162.5" y="372" text-anchor="middle">15 分鐘</text>
<text class="t lab" x="237.5" y="372" text-anchor="middle">30 分鐘</text>
<text class="t lab" x="312.5" y="372" text-anchor="middle">60 分鐘</text>
<text class="t ax" x="197" y="396" text-anchor="middle">每段長度</text>
</svg>
<figcaption><b>圖4　每段切多長的比較</b><br><b>重點：</b>一次讀一個小時，比切成七分半少記了快三成，講者的做法也漏得最多。切到七分半，用量是十五分鐘的兩倍多，卻沒有抓得更多。十五分鐘是這次最省、又沒有明顯漏的切法。</figcaption>
<table class="viz-data"><caption>圖4 數據</caption><thead><tr><th>每段長度</th><th>記下條數</th><th>抓到做法的比例</th><th>AI 用量（萬）</th></tr></thead><tbody><tr><td>7.5 分鐘</td><td>304</td><td>92%</td><td>14.3</td></tr><tr><td>15 分鐘</td><td>268</td><td>91%</td><td>6.6</td></tr><tr><td>30 分鐘</td><td>258</td><td>100%</td><td>8.8</td></tr><tr><td>60 分鐘</td><td>222</td><td>85%</td><td>7.0</td></tr></tbody></table>
</figure>
  <p>這張圖要搭配一句但書。「抓到做法的比例」沒有標準答案可以對，我們是拿四種切法互相比：至少被兩種切法抓到的段落，才算真的有。而且每種只跑了一次。三十分鐘那一組這次抓得最多，是不是每次都這樣，要多跑幾次才知道。</p>
  <p>所以目前站得住的結論只有兩個：不要一次讀一個小時，也不必切到七分半。</p>
  <h3>便宜的學徒，不一定省</h3>
  <p>還有一個小比較。同樣兩段內容，交給兩個等級的 AI 去讀。等級高一點的那個（Claude Sonnet），兩段分別抓到 16 處和 13 處講者的做法。最便宜的那個（Claude Haiku），抓到 11 處和 10 處。</p>
  <p>而且便宜的那個抓到的，沒有任何一處是貴的那個沒抓到的。</p>
  <h3>學徒說他做完了</h3>
  <p>最後一件事。九個學徒交回筆記的時候，每一個都回報說：做完了，全部都有記到。</p>
  <p>然後我們拿尺去量。第一次量，找出大約 55 個地方不合規定。大部分是小毛病，比方說引用的原話抄得太長。也有一條，是把一句普通的感想誤記成「他改了做法」。</p>
  <p>沒有人說謊。只是做的人自己覺得做完了，跟真的做完了，是兩回事。老師傅都知道這個道理，所以才有驗收。</p>
</section>

<section id="sec7">
  <div class="eyebrow"><span class="num">柒</span><span class="rule"></span></div>
  <h2>還沒做到的，和你可以帶走的</h2>
  <h3>三件還沒解決的事</h3>
  <p>這個方法不是完美的，有三件事要老實講。</p>
  <p>第一，上一章的數字都來自同一支影片，每種做法只跑一次。方向我們有把握，精確的倍數換一支影片可能會不一樣。</p>
  <p>第二，對帳能保證的，是每一條筆記都找得到原話。它不能保證學徒寫的那句白話說明，意思沒有寫偏。這一塊目前只抽查了十幾條，其他的還沒有人逐條看過。</p>
  <p>第三，那張十一種句型的清單，永遠會有漏網的說法。所以它只能當網，不能當保證。</p>
  <h3>四個可以問自己的問題</h3>
  <p>如果你現在也在用 AI 幫你讀東西，不管是影片、會議紀錄還是合約，有四個問題可以先問自己。</p>
  <p>你給它的指示，是「幫我整理重點」，還是「每一句都要有交代」？</p>
  <p>它交回來的每一條，你找得回原文在哪裡嗎？</p>
  <p>抄的和檢查的，是同一個嗎？</p>
  <p>還有，最重要的那一句，如果它漏了，你會知道嗎？</p>
  <h3>想要整套工具</h3>
  <p>這篇講的方法，從十一種句型的完整清單、給 AI 的整段指示，到對帳用的檢查工具，我們包成了一份可以直接裝進 Claude 用的檔案。</p>
  <p>索取的功能還在做。開放之後，在這裡留言說一聲「我要」，檔案就會寄到你的信箱。</p>
  <div class="comment-box" role="note" data-engage-slug="the-line-ai-skips">留言與索取功能準備中。</div>
  <script src="/engage/widget.js" defer></script>
</section>


</main>

<footer class="colophon">
  <p>燈塔文摘（Lighthouse Digest）· articles.bekhelpme.com</p>
  <p>文中的數字都是實際跑出來的結果，標明「推估」或「未查證」的除外。引用連結都可以點開看原文。</p>
</footer>
</div>

<section id="sources" class="wrap">
  <div class="eyebrow"><span class="rule"></span></div>
  <h2>來源</h2>
  <div class="src-group">
    <ol>
      <li id="src-1"><a class="ent" href="https://www.cs.princeton.edu/courses/archive/fall10/cos597B/papers/howtoread-keshav.pdf" target="_blank" rel="noopener noreferrer">S. Keshav（University of Waterloo）, "How to Read a Paper", ACM SIGCOMM Computer Communication Review, 2007</a></li>
      <li id="src-2"><a class="ent" href="https://www.sagepub.com/en-us/cam/constructing-grounded-theory/book255601" target="_blank" rel="noopener noreferrer">Kathy Charmaz, Constructing Grounded Theory, SAGE（初始編碼、逐行編碼）</a></li>
      <li id="src-3"><a class="ent" href="https://visus-uk.sagepub.com/en-gb/asi/node/1619423" target="_blank" rel="noopener noreferrer">Johnny Saldaña, The Coding Manual for Qualitative Researchers, SAGE（In Vivo Coding、Process Coding）</a></li>
      <li id="src-4"><a class="ent" href="https://www.cochrane.org/authors/handbooks-and-manuals/mecir-manual/standards-conduct-new-cochrane-intervention-reviews-c1-c75/performing-review-c24-c75/collecting-data-included-studies-c43-c51" target="_blank" rel="noopener noreferrer">Cochrane MECIR 標準 C43–C51（從納入研究收集資料）</a></li>
      <li id="src-5"><a class="ent" href="https://arxiv.org/abs/2307.03172" target="_blank" rel="noopener noreferrer">Liu 等, "Lost in the Middle: How Language Models Use Long Contexts", 2023</a></li>
      <li id="src-6"><a class="ent" href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips" target="_blank" rel="noopener noreferrer">Anthropic, Long context prompting tips</a></li>
      <li id="src-7"><a class="ent" href="https://www.searchenginejournal.com/karpathy-llm-aircraft-manual-writing/591813/" target="_blank" rel="noopener noreferrer">Search Engine Journal 對 Karpathy 以 ASD-STE100 要求 AI 寫作的報導</a></li>
      <li id="src-8"><a class="ent" href="https://aclanthology.org/2025.coling-main.143.pdf" target="_blank" rel="noopener noreferrer">Kirstein、Ruas、Gipp, "What's Wrong? Refining Meeting Summaries with LLM Feedback", COLING 2025（整段漏掉最好 90.4%，漏掉一部分最好 75.8%）</a></li>
      <li id="src-9"><a class="ent" href="https://www.psych.auckland.ac.nz/en/about/thematic-analysis.html" target="_blank" rel="noopener noreferrer">Braun &amp; Clarke, 主題分析六階段（對整份資料編碼）</a></li>
      <li id="src-10"><a class="ent" href="https://articles.bekhelpme.com/judgment-asset" target="_blank" rel="noopener noreferrer">延伸閱讀：把腦中的判斷，變成公司查得到的資產</a></li>
    </ol>
  </div>
</section>

<script>
(function(){
  var doc = document;
  var themeBtn = doc.getElementById('themeBtn');
  function applyThemeLabel(){
    var dark = doc.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? '切換淺色' : '切換深色';
  }
  themeBtn.addEventListener('click', function(){
    var dark = doc.documentElement.getAttribute('data-theme') === 'dark';
    doc.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
    applyThemeLabel();
  });
  applyThemeLabel();
})();
</script>

</body>
</html>
`;

export async function GET() {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
