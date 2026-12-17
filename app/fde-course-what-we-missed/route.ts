export const dynamic = "force-static";

const html = String.raw`<!doctype html>
<html lang="zh-Hant" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI 樣品屋幾天就蓋好，交屋才是難的 — 燈塔文摘</title>
<meta name="description" content="AI 小幫手三天就做好，三個月後卻沒人在用。我們讀完 Anthropic 教自家駐點工程師的整套課，對照 183 個主題：蓋 AI 那一段我們不輸，漏掉的是交屋。附動工前該問的六個問題。">
<link rel="canonical" href="https://articles.bekhelpme.com/fde-course-what-we-missed">
<meta property="og:site_name" content="Bek 文章">
<meta property="og:type" content="article">
<meta property="og:title" content="AI 樣品屋幾天就蓋好，交屋才是難的">
<meta property="og:description" content="AI 小幫手三天就做好，三個月後卻沒人在用。我們讀完 Anthropic 教自家駐點工程師的整套課，對照 183 個主題：蓋 AI 那一段我們不輸，漏掉的是交屋。附動工前該問的六個問題。">
<meta property="og:url" content="https://articles.bekhelpme.com/fde-course-what-we-missed">
<meta property="og:locale" content="zh_TW">
<meta property="article:published_time" content="2026-12-17">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"AI 樣品屋幾天就蓋好，交屋才是難的","description":"AI 小幫手三天就做好，三個月後卻沒人在用。我們讀完 Anthropic 教自家駐點工程師的整套課，對照 183 個主題：蓋 AI 那一段我們不輸，漏掉的是交屋。附動工前該問的六個問題。","datePublished":"2026-12-17","inLanguage":"zh-Hant","author":{"@type":"Person","name":"Bek Tsai","alternateName":["蔡奇峯","Andy Tsai","Bek"],"sameAs":["https://www.bekhelpme.com"]},"mainEntityOfPage":"https://articles.bekhelpme.com/fde-course-what-we-missed"}</script>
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
<style>
/* ---------- v2 additions ---------- */
:root{--hot:#D9480F; --hot-soft:#FBE3D6}
@media (prefers-color-scheme: dark){ :root:where(:not([data-theme="light"])){--hot:#FF7A45; --hot-soft:#3A2418} }
:root[data-theme="dark"]{--hot:#FF7A45; --hot-soft:#3A2418}
h1 .nb{white-space:nowrap}
h1{font-size:clamp(26px,6.6vw,44px); line-break:strict}
h2,h3{line-break:strict}
blockquote.pull{position:relative; margin:48px 0; padding:30px 8px 26px 8px; border-left:none;
  border-top:1px solid var(--hair); border-bottom:1px solid var(--hair);
  font-family:"Noto Serif TC","Songti TC","Yu Mincho",serif; font-size:clamp(21px,4.6vw,26px);
  line-height:1.7; font-weight:700; font-style:italic; color:var(--accent); text-align:left}
blockquote.pull::before{content:"「"; position:absolute; top:-30px; left:-4px; font-size:64px; line-height:1;
  color:var(--accent); background:var(--bg); padding:0 8px 0 0; font-style:normal}
blockquote.pull p{margin:0}
blockquote.pull cite{display:block; margin-top:14px; font-size:13px; font-style:normal; font-weight:400; color:var(--ink-3); font-family:"Noto Sans TC","PingFang TC",system-ui,sans-serif}
.viz .hotbar{fill:var(--hot)}
.viz .hotdot{fill:var(--hot)}
.viz .hottxt{fill:var(--hot)}
.viz .hotrow{fill:var(--ink); font-weight:700}
.viz .dim{fill:var(--ink-3)}
.viz .phase{fill:var(--card); stroke:var(--hair); stroke-width:1}
.qcard{margin:30px 0; padding:22px 24px 10px; background:var(--card); border-radius:12px}
.qcard .qtitle{margin:0 0 10px; font-size:13px; letter-spacing:.2em; color:var(--ink-3)}
.qcard ol{margin:0; padding-left:1.6em}
.qcard li{margin:0 0 12px; line-height:1.75}
.qcard li::marker{color:var(--hot); font-weight:700}
</style>
</head>
<body>
<button class="themebtn" id="themeBtn" type="button">切換深色</button>

<div class="wrap">
<header class="masthead">
  <p class="site-brand"><a href="https://articles.bekhelpme.com">Bek 文章</a></p>
  <p class="kicker">燈塔文摘 · LIGHTHOUSE DIGEST</p>
  <h1><span class="nb">AI 樣品屋幾天就蓋好，</span><br><span class="nb">交屋才是難的</span></h1>
  <p class="standfirst">Anthropic 會派工程師直接坐進客戶公司，幫對方把 AI 用進每天的工作。教這些工程師的課裡有一句話：把 AI 做好、裝上去，是比較容易的部分。我們把這套課從頭讀到尾，拿 183 個主題對照自己的 AI 工作手冊。蓋房子那一段我們不輸，漏掉的是交屋。</p>
  <p class="meta-line">2026 年 12 月 17 日　·　作者 Bek Tsai（蔡奇峯）</p>
</header>

<nav class="toc" aria-label="目錄">
  <p class="toc-title">目錄</p>
  <ol>
    <li><span class="n">壹</span><a href="#sec1">陳老闆的小幫手</a></li>
    <li><span class="n">貳</span><a href="#sec2">做 AI 的公司，怎麼教自己人交屋</a></li>
    <li><span class="n">參</span><a href="#sec3">我們怎麼讀這套課</a></li>
    <li><span class="n">肆</span><a href="#sec4">小幫手本身，我們蓋得出來</a></li>
    <li><span class="n">伍</span><a href="#sec5">如果重來一次，陳老闆會多做的七件事</a></li>
    <li><span class="n">陸</span><a href="#sec6">開工前，先問這六個問題</a></li>
    <li><span class="n">柒</span><a href="#sec7">這次讀不到的，和接下來要做的</a></li>
    <li><span class="n"></span><a href="#sources">來源</a></li>
  </ol>
</nav>

<main>

<section id="sec1">
  <div class="eyebrow"><span class="num">壹</span><span class="rule"></span></div>
  <h2>陳老闆的小幫手</h2>
  <p>陳老闆開一家五十個人的貿易公司。今年他請人用 AI 做了一個小幫手：客戶來信詢價，它先讀信、查價目表、擬好回信，業務看過再按送出。</p>
  <p>小幫手三天就做好了。示範那天，會議室裡大家都很興奮，陳老闆當場宣布，下個月全公司開始用。</p>
  <p>三個月後，業務還是自己一封一封回信。小幫手還在，只是沒有人打開它。</p>
  <p>陳老闆是我們虛構的人，可是這個劇本，很多老闆都看過。東西做得出來，就是進不了每天的工作。</p>
  <p>有意思的是，做 AI 的那家公司也這樣說。Anthropic（做 Claude 的公司）十二月公開了他們派進客戶公司的工程師怎麼做事，開頭就講：企業現在幾天就能做出能動的原型，可是從原型走到每天真的在用，要久得多。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup>他們還說，AI 做出來不難。真正拖慢進度的，是拿不到系統權限、熟悉業務的人沒空幫忙、要做什麼沒講清楚，還有沒有人負責點頭。</p>
  <p>這很像蓋房子。樣品屋幾天就搭好，燈一打，誰看了都喜歡。可是從樣品屋到真的有人住進去，中間還有驗屋、試住、簽收、交鑰匙、保固，台灣人管這一段叫交屋。陳老闆的小幫手，就是一間沒有交屋的樣品屋。</p>
  <p>大部分 AI 課教的是怎麼蓋樣品屋。所以當我們聽說 Anthropic 有一整套課，專門教自家工程師怎麼把 AI 交進客戶公司，我們決定把它整套讀完。</p>
</section>

<section id="sec2">
  <div class="eyebrow"><span class="num">貳</span><span class="rule"></span></div>
  <h2>做 AI 的公司，怎麼教自己人交屋</h2>
  <p>這套課叫 Claude FDE。FDE 是 Forward Deployed Engineer 的縮寫。Anthropic 會派工程師直接坐進客戶公司，幫對方把 AI 用進每天的工作，我們叫他們駐點工程師。</p>
  <p>我們在官方的課程總覽頁上數到 11 門必修課，加起來大約九個半小時，另外有 7 門選修課。<sup class="src-ref"><a href="#src-2" aria-label="來源 2">2</a></sup>外界常說「18 門課」，應該是這樣加出來的，不過官方頁面沒有一句直接寫 18 <span class="unverified">未查證</span>。這套課只開放給 Anthropic 合作廠商計畫的成員，要先成為合作廠商才能上。<sup class="src-ref"><a href="#src-5" aria-label="來源 5">5</a></sup>成為合作廠商要什麼條件，我們還沒查清楚 <span class="unverified">未查證</span>。</p>
  <p>可惜的是，最講交屋的兩門課剛好都只給會員上：一門教怎麼把 AI 交到客戶手上，一門教怎麼讓全公司真的用起來。我們只讀得到介紹頁。教交付的那一門，介紹頁的副標題只有一句：<sup class="src-ref"><a href="#src-3" aria-label="來源 3">3</a></sup></p>
  <blockquote class="pull">
    <p>把 AI 做好、裝上去，是比較容易的部分。</p>
    <cite>Anthropic，Delivery Methodology 課程介紹頁</cite>
  </blockquote>
  <p>好在課上不到，方法卻是公開的。Anthropic 的駐點工程師團隊在十二月七日發了一篇長文，把他們實際帶客戶走的流程，寫成五個階段、十三個步驟。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup></p>
  <figure class="viz" id="fig1">
  <svg viewBox="0 0 360 420" role="img" aria-labelledby="f1t f1d">
<title id="f1t">Anthropic 駐點工程師的五個階段、十三個步驟</title>
<desc>挑對事：01 挑出最值得先做的一件事（我們寫得薄）。摸清楚、設計：02 摸清楚現在怎麼做、量下現況（我們寫得薄）、03 設計 AI 怎麼做事、04 設計 AI 跑在哪裡、05 先講好怎樣才算合格（我們寫得薄）。蓋好、試住：06 做出原型、07 拿真的詢價信考它、08 回錯就改，改完再考、09 裝進公司每天用的系統、10 上線前先試跑一週（我們寫得薄）。上線：11 指名一個人簽收上線（我們寫得薄）。長期顧：12 先給幾位業務用，再擴大（我們寫得薄）、13 長期維護，有人接手（我們寫得薄）。</desc>
<text class="t ax" x="0" y="14" text-anchor="start">左：五個階段　右：十三個步驟</text>
<rect class="phase" x="0" y="34" width="92" height="20" rx="6"/>
<text class="t lab" x="46" y="48" text-anchor="middle">挑對事</text>
<text class="t axn" x="104" y="48" text-anchor="start">01</text>
<text class="t row hotrow" x="126" y="48" text-anchor="start">挑出最值得先做的一件事</text>
<circle class="hotdot" cx="350" cy="44" r="5"/>
<rect class="phase" x="0" y="68" width="92" height="92" rx="6"/>
<text class="t lab" x="46" y="118" text-anchor="middle">摸清楚、設計</text>
<text class="t axn" x="104" y="82" text-anchor="start">02</text>
<text class="t row hotrow" x="126" y="82" text-anchor="start">摸清楚現在怎麼做、量下現況</text>
<circle class="hotdot" cx="350" cy="78" r="5"/>
<text class="t axn" x="104" y="106" text-anchor="start">03</text>
<text class="t row dim" x="126" y="106" text-anchor="start">設計 AI 怎麼做事</text>
<text class="t axn" x="104" y="130" text-anchor="start">04</text>
<text class="t row dim" x="126" y="130" text-anchor="start">設計 AI 跑在哪裡</text>
<text class="t axn" x="104" y="154" text-anchor="start">05</text>
<text class="t row hotrow" x="126" y="154" text-anchor="start">先講好怎樣才算合格</text>
<circle class="hotdot" cx="350" cy="150" r="5"/>
<rect class="phase" x="0" y="174" width="92" height="116" rx="6"/>
<text class="t lab" x="46" y="236" text-anchor="middle">蓋好、試住</text>
<text class="t axn" x="104" y="188" text-anchor="start">06</text>
<text class="t row dim" x="126" y="188" text-anchor="start">做出原型</text>
<text class="t axn" x="104" y="212" text-anchor="start">07</text>
<text class="t row dim" x="126" y="212" text-anchor="start">拿真的詢價信考它</text>
<text class="t axn" x="104" y="236" text-anchor="start">08</text>
<text class="t row dim" x="126" y="236" text-anchor="start">回錯就改，改完再考</text>
<text class="t axn" x="104" y="260" text-anchor="start">09</text>
<text class="t row dim" x="126" y="260" text-anchor="start">裝進公司每天用的系統</text>
<text class="t axn" x="104" y="284" text-anchor="start">10</text>
<text class="t row hotrow" x="126" y="284" text-anchor="start">上線前先試跑一週</text>
<circle class="hotdot" cx="350" cy="280" r="5"/>
<rect class="phase" x="0" y="304" width="92" height="20" rx="6"/>
<text class="t lab" x="46" y="318" text-anchor="middle">上線</text>
<text class="t axn" x="104" y="318" text-anchor="start">11</text>
<text class="t row hotrow" x="126" y="318" text-anchor="start">指名一個人簽收上線</text>
<circle class="hotdot" cx="350" cy="314" r="5"/>
<rect class="phase" x="0" y="338" width="92" height="44" rx="6"/>
<text class="t lab" x="46" y="364" text-anchor="middle">長期顧</text>
<text class="t axn" x="104" y="352" text-anchor="start">12</text>
<text class="t row hotrow" x="126" y="352" text-anchor="start">先給幾位業務用，再擴大</text>
<circle class="hotdot" cx="350" cy="348" r="5"/>
<text class="t axn" x="104" y="376" text-anchor="start">13</text>
<text class="t row hotrow" x="126" y="376" text-anchor="start">長期維護，有人接手</text>
<circle class="hotdot" cx="350" cy="372" r="5"/>
<circle class="hotdot" cx="8" cy="406" r="5"/>
<text class="t row" x="20" y="410" text-anchor="start">我們原本寫得很薄或沒寫（我們的判斷）</text>
</svg>

  <figcaption><b>圖1　Anthropic 駐點工程師的五個階段、十三個步驟</b><br><b>重點：</b>十三步裡，真正在蓋 AI 的是中間幾步。紅點是我們讀完後對照自己手冊、發現寫得很薄的七步，除了第十步，全落在動工前和上線後。</figcaption>
  <table class="viz-data"><caption>圖1 數據</caption><thead><tr><th>步驟</th><th>階段</th><th>我們的手冊</th></tr></thead><tbody>
  <tr><td>01 挑出最值得先做的一件事</td><td>挑對事</td><td>寫得薄</td></tr>
  <tr><td>02 摸清楚現在怎麼做、量下現況</td><td>摸清楚、設計</td><td>寫得薄</td></tr>
  <tr><td>03 設計 AI 怎麼做事</td><td>摸清楚、設計</td><td>有</td></tr>
  <tr><td>04 設計 AI 跑在哪裡</td><td>摸清楚、設計</td><td>有</td></tr>
  <tr><td>05 先講好怎樣才算合格</td><td>摸清楚、設計</td><td>寫得薄</td></tr>
  <tr><td>06 做出原型</td><td>蓋好、試住</td><td>有</td></tr>
  <tr><td>07 拿真的詢價信考它</td><td>蓋好、試住</td><td>有</td></tr>
  <tr><td>08 回錯就改，改完再考</td><td>蓋好、試住</td><td>有</td></tr>
  <tr><td>09 裝進公司每天用的系統</td><td>蓋好、試住</td><td>有</td></tr>
  <tr><td>10 上線前先試跑一週</td><td>蓋好、試住</td><td>寫得薄</td></tr>
  <tr><td>11 指名一個人簽收上線</td><td>上線</td><td>寫得薄</td></tr>
  <tr><td>12 先給幾位業務用，再擴大</td><td>長期顧</td><td>寫得薄</td></tr>
  <tr><td>13 長期維護，有人接手</td><td>長期顧</td><td>寫得薄</td></tr>
  </tbody></table>
  </figure>
  <p>陳老闆的小幫手，走完的其實只有中間那幾步。這張圖上的紅點怎麼來的，要從我們怎麼讀這套課講起。</p>
</section>

<section id="sec3">
  <div class="eyebrow"><span class="num">參</span><span class="rule"></span></div>
  <h2>我們怎麼讀這套課</h2>
  <p>我們先把找得到的東西全部收齊：官方課程、學員評價、網路上別人寫的摘要、別人做好的 AI 工具，<sup class="src-ref"><a href="#src-8" aria-label="來源 8">8</a></sup>分類放進同一個資料夾。公開的 8 門課有 73 堂，其中 34 堂有完整逐字稿。要登入才看得到的部分，我們另外列成清單，沒有去註冊，也沒有繞過。</p>
  <p>網路上那些摘要，我們只當線索，沒有拿來當根據。原因在上一篇文章講過：<sup class="src-ref"><a href="#src-9" aria-label="來源 9">9</a></sup></p>
  <blockquote class="pull">
    <p>摘要寫得越好，你越不會回頭去對，而它跳過了哪幾句，你看不出來。</p>
  </blockquote>
  <p>所以我們把課程、那篇十三步驟長文、評價和別人的工具，分成 11 份，一句一句讀完，記下 3,579 條筆記。每一條都附一小段原文，再由程式核對原文真的找得到。這一關不靠 AI 自己說「讀完了」，11 份都要程式點頭才算數。</p>
  <p>接著，我們拿這些筆記去對照自己的三樣東西：帶 AI 做事的工作手冊、幫客戶建的系統架構圖，還有這幾年踩過坑才定下的規則。對照的單位是「主題」，例如「驗收標準怎麼定」「規則寫在哪裡才會被遵守」，一共 183 個。每個主題都下一個判斷。</p>
  <figure class="viz" id="fig2">
  <svg viewBox="0 0 360 230" role="img" aria-labelledby="f2t f2d">
<title id="f2t">183 個主題的對照結果</title>
<desc>有但要補強 91 個，兩邊一樣 40 個，我們做得更好 34 個，漏了要加 10 個，漏了但不用加 8 個。</desc>
<text class="t ax" x="0" y="14" text-anchor="start">單位：個主題</text>
<text class="t row" x="0" y="49" text-anchor="start">有，但要補強</text>
<rect class="f3" x="108" y="34" width="200.0" height="20"/>
<text class="t val" x="314" y="49" text-anchor="start">91</text>
<text class="t row" x="0" y="89" text-anchor="start">兩邊一樣</text>
<rect class="f3" x="108" y="74" width="87.9" height="20"/>
<text class="t val" x="202" y="89" text-anchor="start">40</text>
<text class="t row hotrow" x="0" y="129" text-anchor="start">我們做得更好</text>
<rect class="hotbar" x="108" y="114" width="74.7" height="20"/>
<text class="t val hottxt" x="189" y="129" text-anchor="start">34</text>
<text class="t row" x="0" y="169" text-anchor="start">漏了，要加</text>
<rect class="f3" x="108" y="154" width="22.0" height="20"/>
<text class="t val" x="136" y="169" text-anchor="start">10</text>
<text class="t row" x="0" y="209" text-anchor="start">漏了，不用加</text>
<rect class="f3" x="108" y="194" width="17.6" height="20"/>
<text class="t val" x="132" y="209" text-anchor="start">8</text>
<line class="baseline" x1="108" y1="26" x2="108" y2="222"/></svg>
  <figcaption><b>圖2　183 個主題的對照結果</b><br><b>重點：</b>有 34 個主題，我們做得比課程更細。完全沒有、又值得補的只有 10 個，其中 7 個落在交屋那一段。</figcaption>
  <table class="viz-data"><caption>圖2 數據（單位：個主題）</caption><thead><tr><th>判斷</th><th>主題數</th></tr></thead><tbody><tr><td>有，但要補強</td><td>91</td></tr><tr><td>兩邊一樣</td><td>40</td></tr><tr><td>我們做得更好</td><td>34</td></tr><tr><td>漏了，要加</td><td>10</td></tr><tr><td>漏了，不用加</td><td>8</td></tr><tr><td>合計</td><td>183</td></tr></tbody></table>
  </figure>
  <p>「要補強」的 91 個看起來很多，其實多半是小地方：同一件事我們有規則，課程多講了一個角度。所以先講好消息，陳老闆那個小幫手本身，我們蓋得出來。</p>
</section>

<section id="sec4">
  <div class="eyebrow"><span class="num">肆</span><span class="rule"></span></div>
  <h2>小幫手本身，我們蓋得出來</h2>
  <p>寫給 AI 的指示怎麼下、工具怎麼接、規則放哪裡、怎麼測它做得好不好，這些蓋房子的功夫，課程教得紮實。對照下來，183 個主題裡有 40 個兩邊一樣，34 個我們走得更遠。原因不是比較聰明，是這些規則多半吃過虧才定下來。課程講「應該怎樣」，我們手上的是「上次沒這樣，結果出事了」。</p>
  <p>拿陳老闆的小幫手來說。它有一條規矩：報價低於成本，絕對不能寄出去。課程教的是，這種規矩別只寫在給 AI 的說明裡，要讓程式在寄信前先檢查，不合格就擋下來。我們再多要求一件事：每一條這種規矩，都要說得出是哪一道檢查在擋。說不出來的，就等於沒有擋。</p>
  <p>小幫手第一次把美金報成台幣，課程的做法是馬上加一條規則。我們會等同樣的錯被糾正第二次，才寫成固定做法，而且先測過再上。規則越堆越長，AI 反而越容易漏看，這一點課程自己在另一門課也提過。</p>
  <p>小幫手要不要記住「這位老客戶都用美金報價」？課程讓 AI 自己決定。我們規定要人點頭才記，因為記錯一件事，下個月它會用很有把握的語氣再講一次。</p>
  <p>要知道小幫手回信回得好不好，課程讓另一個 AI 來打分數，寫信的和打分數的分開。我們也分開，另外還先把題目定死、不准中途改，再留一份小幫手從沒看過的題目，免得它只會那幾題。</p>
  <p>學員的抱怨也印證了這一點。Coursera 上這幾門公開課的評分大多在 4.3 到 4.8 星之間，<sup class="src-ref"><a href="#src-7" aria-label="來源 7">7</a></sup>給低分的人，抱怨集中在兩件事：沒有真正動手練習，以及 AI 改作業只認關鍵字。我們的驗收本來就不讓 AI 給開放題打分數，只讓它回答是或不是，剛好避開這個坑。</p>
  <p>所以小幫手不是蓋不好。它是蓋好了，卻沒有人交屋。如果讓陳老闆重來一次，他會在蓋之前、蓋之後，多做七件事。</p>
</section>

<section id="sec5">
  <div class="eyebrow"><span class="num">伍</span><span class="rule"></span></div>
  <h2>如果重來一次，陳老闆會多做的七件事</h2>
  <p>這七件事，就是圖1 的七個紅點。我們的手冊寫的是「自己怎麼帶 AI 做事」，很少寫「怎麼把 AI 交進一家公司，而且撐下去」。下面照陳老闆的時間順序走一遍。</p>
  <h3>動工前，先問這件事值不值得交給 AI</h3>
  <p>重來的陳老闆，第一步不是找人寫程式，而是先問：回詢價信真的需要 AI 自己判斷嗎？課程的做法是先排除簡單的解法，步驟全部固定的，寫一段程式就好。過了這一關，還要看公司準備好了沒有，兩關都過，才挑一件先做。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup></p>
  <p>挑的時候，他也會分清楚好處是哪一種。回信從十分鐘變五分鐘，叫變快，好處是真的，可是課程說，光是變快，很難讓人願意一直付錢下去。要算數，得是做法整個換掉，不是同樣的事做快一點。課程舉的例子是：原本四個人做六週的事，現在兩個人兩週就做完。<sup class="src-ref"><a href="#src-3" aria-label="來源 3">3</a></sup>這是課程的例子，不是實測數字。</p>
  <h3>量下現況，第一天就把要等的東西送出去</h3>
  <p>陳老闆接著會請人量下現在的樣子：一個月幾封詢價、回一封要多久、錯幾封、用了幾個人。少了這組數字，三個月後誰也說不出小幫手到底省了什麼。</p>
  <p>同一天，他會把所有要等的東西一次送出去：系統權限、測試環境、資安審查、要約的資深業務，還有最後誰來簽收。因為照 Anthropic 的說法，AI 做出來不難，真正拖慢進度的是這些事。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup></p>
  <h3>先講好怎樣才算合格</h3>
  <p>驗收標準，要在開工前跟拍板的人用書面講好。Anthropic 多加了一份「一次都不能犯」的清單，例如報錯幣別、把甲客戶的價格寄給乙客戶，這種錯犯一次就不能上線，不看平均分數。測試一開始，標準就鎖住，不能邊測邊改。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup>考題也不挑漂亮的案例，而是拿一段時間內全部的真實詢價信，去掉個資直接考。</p>
  <h3>上線前先試跑一週</h3>
  <p>這是最讓我們印象深刻的一步。正式上線前先試跑一週：同一批真的詢價信，業務照常回，小幫手也寫一份。小幫手寫的不寄給客戶，只拿來跟業務的回信比，兩份用同一張評分表打分數，看它夠不夠好。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup>就像交屋前先住幾天，哪裡漏水，住過才知道。在測試用的電腦上看不出來的問題，像是跟公司系統接不上、一封信要花多少錢、回得夠不夠快，都在這時候冒出來。</p>
  <h3>指名一個人簽收，先寫好怎麼退回</h3>
  <p>上不上線，由陳老闆指名的一個人決定，留下證據、日期和決定，不是開會大家覺得可以就算。上線前，還要先寫好什麼情況退回人工：哪個數字越線、誰按下去、回到一半的信怎麼辦。這一條，我們原本完全沒有。</p>
  <h3>交鑰匙：先預告會先降後升</h3>
  <p>光是向業務解釋 AI 怎麼運作，改變不了他們回信的習慣。課程的做法是對每一組人講清楚三件事：什麼變輕鬆了、哪些還是歸他們管、推翻小幫手的結果是正常的。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup></p>
  <p>還要事先預告，頭幾週產出可能先掉下去，之後才升上來。教全公司用起來的那門課把這叫 J 曲線，說這是導入時預期會出現的。<sup class="src-ref"><a href="#src-4" aria-label="來源 4">4</a></sup>我們的理解是，沒先講，最容易在最低點喊停。陳老闆當初，很可能就是在這裡放手的。</p>
  <h3>找到接手的人，第六十天回頭看</h3>
  <p>最後，上線前要在公司裡指定負責小幫手的人，通常是一位技術主管加一位業務主管，由他們顧好操作手冊、考題和退回程序。<sup class="src-ref"><a href="#src-1" aria-label="來源 1">1</a></sup>GitHub 上一份很多人收藏的駐點工程師學習地圖講得更直接：公司裡沒有人接手，案子就會死。<sup class="src-ref"><a href="#src-10" aria-label="來源 10">10</a></sup></p>
  <p>課程的計畫走到第三十天就結束了。評論者 Falk Gottlob 讀了公開介紹後指出這個缺口，他自己的做法是第六十天指定一個人去數，大家關掉或繞過了幾成流程。<sup class="src-ref"><a href="#src-6" aria-label="來源 6">6</a></sup>他也坦白說，他沒有上課，只讀了公開頁面。我們覺得他說得對，住了兩個月還有人住，才算交屋。</p>
  <p>七件事講完，可以收成幾個問題。不管你是自己做，還是請人做，動工前都問得出口。</p>
</section>

<section id="sec6">
  <div class="eyebrow"><span class="num">陸</span><span class="rule"></span></div>
  <h2>開工前，先問這六個問題</h2>
  <p>如果陳老闆當初先問了這六個問題，三個月後打開小幫手的人，應該會多很多。</p>
  <div class="qcard">
    <p class="qtitle">動工前的六個問題</p>
    <ol>
      <li>做完以後，只是同樣的事做快一點，還是原本很多人做很久的事，現在少數人很快就做完？</li>
      <li>現在一個月做多少件、一件多久、錯幾件？這組數字誰量過？</li>
      <li>什麼樣的錯，犯一次就不能上線？</li>
      <li>上線前，會先拿真的案件試跑，讓 AI 和現在的人各做一份來比嗎？誰來簽收？</li>
      <li>出事的話，誰按退回、退回到哪裡、做到一半的怎麼辦？</li>
      <li>第六十天，誰去看大家還有沒有在用？</li>
    </ol>
  </div>
  <p>六題裡有三題答不出來，問題多半不在 AI 夠不夠聰明，而是交屋還沒開始規劃。</p>
</section>

<section id="sec7">
  <div class="eyebrow"><span class="num">柒</span><span class="rule"></span></div>
  <h2>這次讀不到的，和接下來要做的</h2>
  <p>有幾件事要老實講。最講交屋的兩門會員課，我們只讀到介紹頁，第伍章大部分來自 Anthropic 駐點工程師團隊公開的長文，不是課程本身。網路上別人寫的十篇摘要，我們只當線索。183 個主題的對照只跑了一輪，每一條「漏了」都記下搜過哪些關鍵字，但換一個人來判，邊界上的幾條可能不一樣。課程裡還提到某種擋規則的寫法有漏洞，我們自己的規則正好用那一種，親手測過之前，我們不照改，也不在這裡當成事實寫 <span class="unverified">未查證</span>。</p>
  <p>接下來，我們會把第伍章那七件事，寫成工作手冊的新一章「客戶導入」，從挑對要做的事，一路寫到第六十天回頭看。</p>
  <p>這篇提到的 183 個主題，每一個的判斷、課程怎麼說、重要程度，還有交屋步驟的完整清單，我們整理成了一份對照表。在下面留言說一聲「我要」，檔案就會寄到你的信箱。</p>
  <div class="comment-box" role="note" data-engage-slug="fde-course-what-we-missed">留言板載入中…</div>
  <script src="/engage/widget.js" defer></script>
</section>

</main>

<footer class="colophon">
  <p>燈塔文摘（Lighthouse Digest）· articles.bekhelpme.com</p>
  <p>陳老闆是為了說明而虛構的人物。文中的數字都是實際跑出來的結果，標明「課程的例子」或「未查證」的除外。引用連結都可以點開看原文。</p>
</footer>
</div>
<section id="sources" class="wrap">
  <div class="eyebrow"><span class="rule"></span></div>
  <h2>來源</h2>
  <div class="src-group">
    <ol>
      <li id="src-1"><a class="ent" href="https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents" target="_blank" rel="noopener noreferrer">Anthropic（Abby Sticha）, "How Anthropic's engineers turn ideas into AI agents", 2026-12-07（五階段十三步驟）</a></li>
      <li id="src-2"><a class="ent" href="https://anthropic-partners.skilljar.com/path/claude-fde" target="_blank" rel="noopener noreferrer">Anthropic Partner Academy, Claude FDE 課程總覽頁</a></li>
      <li id="src-3"><a class="ent" href="https://anthropic-partners.skilljar.com/path/claude-fde/delivery-methodology" target="_blank" rel="noopener noreferrer">Anthropic, Delivery Methodology 課程介紹頁</a></li>
      <li id="src-4"><a class="ent" href="https://anthropic-partners.skilljar.com/path/claude-fde/driving-enterprise-adoption-of-claude" target="_blank" rel="noopener noreferrer">Anthropic, Driving enterprise adoption of Claude 課程介紹頁</a></li>
      <li id="src-5"><a class="ent" href="https://www.anthropic.com/news/claude-partner-network" target="_blank" rel="noopener noreferrer">Anthropic, Claude Partner Network 公告</a></li>
      <li id="src-6"><a class="ent" href="https://falkster.com/blog/anthropic-fde-course-the-100-minutes" target="_blank" rel="noopener noreferrer">Falk Gottlob, "Anthropic FDE course: the 100 minutes", 2026-11-20（12-14 更新）</a></li>
      <li id="src-7"><a class="ent" href="https://www.coursera.org/learn/claude-code-in-action/reviews" target="_blank" rel="noopener noreferrer">Coursera, Claude Code in Action 學員評價（同系列另有 AI Capabilities and Limitations、Claude Code 101、Introduction to Model Context Protocol）</a></li>
      <li id="src-8"><a class="ent" href="https://github.com/anthropics/skills" target="_blank" rel="noopener noreferrer">Anthropic, anthropics/skills（官方公開的 AI 工具範例）</a></li>
      <li id="src-9"><a class="ent" href="https://articles.bekhelpme.com/the-line-ai-skips" target="_blank" rel="noopener noreferrer">延伸閱讀：AI 幫你讀完了，眉角卻不見了</a></li>
      <li id="src-10"><a class="ent" href="https://github.com/pierpaolo28/Awesome-FDE-Roadmap" target="_blank" rel="noopener noreferrer">Pier Paolo Ippolito、Paolo Perrone, Awesome Forward Deployment Engineering（駐點工程師學習地圖）</a></li>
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
