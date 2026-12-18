/* 留言板＋索取檔案（engage）
 * 用法：<div data-engage-slug="文章-slug">（原本的佔位內容）</div>
 *       <script src="/engage/widget.js" defer></script>
 * 文章還沒開放時，佔位內容原樣保留。所有文字一律用 textContent 輸出。 */
(function () {
  "use strict";
  if (window.__engageLoaded) return;
  window.__engageLoaded = true;

  // ---- SHA-256（同步版，給機器人檢查用） ----
  var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function sha256first(str) {
    // 只用於 ASCII 字串；回傳雜湊的第一個 32-bit word
    var bytes = [], i;
    for (i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i) & 0xff);
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bitLen >>> (i * 8)) & 0xff);
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W = new Array(64);
    for (var off = 0; off < bytes.length; off += 64) {
      for (i = 0; i < 16; i++) W[i] = (bytes[off+4*i]<<24)|(bytes[off+4*i+1]<<16)|(bytes[off+4*i+2]<<8)|bytes[off+4*i+3];
      for (i = 16; i < 64; i++) {
        var a = W[i-15], b = W[i-2];
        var s0 = ((a>>>7)|(a<<25))^((a>>>18)|(a<<14))^(a>>>3);
        var s1 = ((b>>>17)|(b<<15))^((b>>>19)|(b<<13))^(b>>>10);
        W[i] = (W[i-16] + s0 + W[i-7] + s1) | 0;
      }
      var A=H[0],B=H[1],C=H[2],D=H[3],E=H[4],F=H[5],G=H[6],Hh=H[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((E>>>6)|(E<<26))^((E>>>11)|(E<<21))^((E>>>25)|(E<<7));
        var ch = (E&F)^(~E&G);
        var t1 = (Hh + S1 + ch + K[i] + W[i]) | 0;
        var S0 = ((A>>>2)|(A<<30))^((A>>>13)|(A<<19))^((A>>>22)|(A<<10));
        var mj = (A&B)^(A&C)^(B&C);
        var t2 = (S0 + mj) | 0;
        Hh=G; G=F; F=E; E=(D+t1)|0; D=C; C=B; B=A; A=(t1+t2)|0;
      }
      H[0]=(H[0]+A)|0;H[1]=(H[1]+B)|0;H[2]=(H[2]+C)|0;H[3]=(H[3]+D)|0;H[4]=(H[4]+E)|0;H[5]=(H[5]+F)|0;H[6]=(H[6]+G)|0;H[7]=(H[7]+Hh)|0;
    }
    return H[0] >>> 0;
  }
  function solvePow(ch) {
    return new Promise(function (resolve) {
      var n = 0, limit = Math.pow(2, 32 - ch.bits);
      (function step() {
        var end = n + 4000;
        for (; n < end; n++) {
          if (sha256first(ch.salt + ":" + n) < limit) return resolve({ salt: ch.salt, answer: String(n) });
        }
        setTimeout(step, 0);
      })();
    });
  }
  function api(path, body) {
    var opt = { credentials: "same-origin", headers: {} };
    if (body) { opt.method = "POST"; opt.headers["content-type"] = "application/json"; opt.body = JSON.stringify(body); }
    return fetch("/api/engage/" + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { j._status = r.status; return j; });
    });
  }
  function getPow() {
    return api("challenge").then(function (ch) { return solvePow(ch); });
  }
  function ga(name, slug) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, { slug: slug }); } catch (e) {}
  }
  window.__engage = { api: api, getPow: getPow, ga: ga };

  var MSG = {
    bad_email: "Email 格式不對，請再檢查一次。",
    nickname_empty: "請填暱稱。",
    nickname_html: "暱稱不能包含 HTML 或特殊符號。",
    nickname_link: "暱稱不能包含網址。",
    nickname_too_long: "暱稱最多 30 個字。",
    bot_check_failed: "安全檢查沒有通過，請再按一次。",
    wait_a_minute: "剛剛已經寄過了，請等一分鐘再重寄。",
    too_many_requests: "嘗試太多次了，請稍後再試。",
    no_code: "請先按「寄確認碼」。",
    expired: "確認碼已經過期（10 分鐘內有效），請重寄一次。",
    too_many_attempts: "輸錯太多次，這組確認碼已失效，請重寄一次。",
    wrong_code: "確認碼不對。",
    not_verified: "請先驗證 Email。",
    body_empty: "請寫一點內容。",
    body_html: "留言不能包含 HTML。",
    body_link: "留言不能包含網址或連結。",
    body_too_long: "留言最多 500 個字。",
    mail_not_configured: "寄信功能還在設定中，請稍後再試。",
    not_configured: "留言功能還在設定中，請稍後再試。",
    not_open: "這篇的留言還沒開放。",
    bad_request: "請求格式不對，請重新整理頁面再試。",
    forbidden: "請求被擋下，請重新整理頁面再試。"
  };
  function errText(j) { return MSG[j.error] || "出了點問題，請稍後再試。"; }

  var CSS = ".engage{text-align:left;font-size:15.5px;line-height:1.7;color:inherit}" +
    ".engage h4{margin:0 0 4px;font-size:17px}.engage .eg-sub{margin:0 0 14px;color:var(--ink-2,#6b625a);font-size:14px}" +
    ".engage label{display:block;font-size:14px;margin:10px 0 4px;color:var(--ink-2,#6b625a)}" +
    ".engage input[type=text],.engage input[type=email],.engage textarea{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid var(--ink-3,#cfc6bc);border-radius:8px;font:inherit;background:var(--bg,#fff);color:inherit}" +
    ".engage textarea{min-height:92px;resize:vertical}" +
    ".engage .eg-check{display:flex;gap:8px;align-items:flex-start;font-size:14px;margin:10px 0 0;color:var(--ink-2,#6b625a)}" +
    ".engage .eg-check input{margin-top:5px}" +
    ".engage .eg-note{font-size:12.5px;color:var(--ink-3,#8a8178);margin:8px 0 0}" +
    ".engage button{margin-top:12px;background:var(--accent,#8a5a3b);color:#fff;border:0;border-radius:8px;padding:9px 18px;font:inherit;font-size:15px;cursor:pointer}" +
    ".engage button[disabled]{opacity:.55;cursor:default}.engage .eg-link{background:none;color:var(--accent,#8a5a3b);padding:0;margin-left:12px;text-decoration:underline}" +
    ".engage .eg-msg{margin:10px 0 0;font-size:14px}.engage .eg-msg.err{color:#b3261e}.engage .eg-msg.ok{color:#2e6b3a}" +
    ".engage .eg-list{list-style:none;padding:0;margin:22px 0 0;border-top:1px solid var(--ink-4,#e6ded4)}" +
    ".engage .eg-list li{padding:12px 0;border-bottom:1px solid var(--ink-4,#e6ded4)}" +
    ".engage .eg-meta{font-size:13px;color:var(--ink-3,#8a8178)}.engage .eg-meta b{color:var(--ink-1,#2b2622);font-weight:600;margin-right:8px}" +
    ".engage .eg-body{white-space:pre-wrap;word-break:break-word;margin-top:2px}" +
    ".engage .eg-acts{display:flex;gap:16px;align-items:center;margin-top:6px;font-size:13.5px}" +
    ".engage .eg-acts button{margin:0;padding:2px 0;background:none;color:var(--ink-2,#6b625a);border-radius:0;font-size:13.5px}" +
    ".engage .eg-acts button.on{color:var(--accent,#8a5a3b);font-weight:600}" +
    ".engage .eg-share{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 16px;font-size:14px;color:var(--ink-2,#6b625a)}" +
    ".engage .eg-share a,.engage .eg-share button{display:inline-block;margin:0;padding:5px 12px;border:1px solid var(--ink-3,#cfc6bc);border-radius:999px;background:none;color:inherit;font-size:13.5px;text-decoration:none;cursor:pointer}" +
    ".engage .eg-tip{font-size:12.5px;color:#2e6b3a}" +
    ".engage .eg-list li.eg-hl{background:rgba(243,227,181,.45)}" +
    ".engage .eg-preview{display:inline-block;font-size:12px;background:#f3e3b5;color:#5c4a12;border-radius:4px;padding:1px 6px;margin-left:8px}";

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (text != null) e.textContent = text;
    return e;
  }
  function fmt(iso) {
    try {
      var d = new Date(iso);
      return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    } catch (e) { return ""; }
  }

  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (resolve, reject) {
      var ta = el("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function flash(target, text) {
    var tip = el("span", { "class": "eg-tip" }, text);
    target.parentNode.insertBefore(tip, target.nextSibling);
    setTimeout(function () { if (tip.parentNode) tip.parentNode.removeChild(tip); }, 2000);
  }
  function pageUrl() { return location.origin + location.pathname; }

  function mount(box) {
    var slug = box.getAttribute("data-engage-slug");
    api("state?slug=" + encodeURIComponent(slug)).then(function (st) {
      if (!st || !st.open) return; // 還沒開放：保留原本的佔位內容
      if (!document.getElementById("engage-css")) {
        var s = el("style", { id: "engage-css" }); s.textContent = CSS; document.head.appendChild(s);
      }
      render(box, slug, st);
    }).catch(function () {});
  }

  function render(box, slug, st) {
    box.textContent = "";
    box.classList.add("engage");
    box.removeAttribute("role");
    var wrap = el("div");
    var h = el("h4", null, "留言");
    if (st.preview) h.appendChild(el("span", { "class": "eg-preview" }, "預覽中，只有你看得到"));
    wrap.appendChild(h);
    wrap.appendChild(el("p", { "class": "eg-sub" }, st.hasFile
      ? "留言裡寫「" + st.keyword + "」，檔案就會寄到你驗證過的信箱。"
      : "驗證 Email 之後就可以留言。"));
    if (st.social) {
      var bar = el("div", { "class": "eg-share" });
      bar.appendChild(document.createTextNode("分享這篇："));
      var u = encodeURIComponent(pageUrl());
      var line = el("a", { href: "https://social-plugins.line.me/lineit/share?url=" + u, target: "_blank", rel: "noopener" }, "LINE");
      var fb = el("a", { href: "https://www.facebook.com/sharer/sharer.php?u=" + u, target: "_blank", rel: "noopener" }, "Facebook");
      var cp = el("button", { type: "button" }, "複製連結");
      line.onclick = function () { ga("share_line", slug); };
      fb.onclick = function () { ga("share_facebook", slug); };
      cp.onclick = function () {
        copyText(pageUrl()).then(function () { ga("share_copy_link", slug); flash(cp, "已複製"); }, function () { flash(cp, "複製失敗"); });
      };
      bar.appendChild(line); bar.appendChild(fb); bar.appendChild(cp);
      wrap.appendChild(bar);
    }
    var me = st.reader;
    var area = el("div");
    wrap.appendChild(area);
    var list = el("ul", { "class": "eg-list" });
    wrap.appendChild(list);
    box.appendChild(wrap);

    function addComment(c, top) {
      var li = el("li");
      var meta = el("div", { "class": "eg-meta" });
      meta.appendChild(el("b", null, c.nickname));
      meta.appendChild(document.createTextNode(fmt(c.at)));
      if (c.hideUrl && /^\/api\/engage\/hide\?/.test(c.hideUrl)) {
        meta.appendChild(document.createTextNode(" · "));
        meta.appendChild(el("a", { href: c.hideUrl, target: "_blank", rel: "noopener" }, "隱藏"));
      }
      li.appendChild(meta);
      li.appendChild(el("div", { "class": "eg-body" }, c.body));
      li.id = "c" + c.id;
      if (st.social) {
        var acts = el("div", { "class": "eg-acts" });
        var likes = c.likes || 0, liked = Boolean(c.liked);
        var lk = el("button", { type: "button" });
        function paint() { lk.textContent = "👍 讚" + (likes ? " " + likes : ""); lk.className = liked ? "on" : ""; lk.setAttribute("aria-pressed", liked ? "true" : "false"); }
        paint();
        lk.onclick = function () {
          if (!me) { showEmail("按讚前請先驗證 Email，每人每則留言一個讚。"); area.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
          lk.disabled = true;
          api("like", { commentId: c.id, like: !liked }).then(function (j) {
            lk.disabled = false;
            if (!j.ok) { if (j.error === "not_verified") { me = null; return showEmail("按讚前請先驗證 Email，每人每則留言一個讚。"); } return flash(lk, errText(j)); }
            if (j.liked && !liked) ga("comment_liked", slug);
            likes = j.likes; liked = j.liked; paint();
          }).catch(function () { lk.disabled = false; flash(lk, "網路有問題"); });
        };
        var sh = el("button", { type: "button" }, "分享");
        sh.onclick = function () {
          copyText(pageUrl() + "#c" + c.id).then(function () { ga("share_comment_link", slug); flash(sh, "這則留言的連結已複製"); }, function () { flash(sh, "複製失敗"); });
        };
        acts.appendChild(lk); acts.appendChild(sh);
        li.appendChild(acts);
      }
      if (top && list.firstChild) list.insertBefore(li, list.firstChild); else list.appendChild(li);
    }
    (st.comments || []).forEach(function (c) { addComment(c, false); });

    function msg(target, text, kind) { target.textContent = text || ""; target.className = "eg-msg " + (kind || ""); }

    function showComment(nickname) {
      me = me || { nickname: nickname };
      area.textContent = "";
      area.appendChild(el("p", { "class": "eg-meta" }, "你會以「" + nickname + "」的名字留言。"));
      var ta = el("textarea", { maxlength: "500", placeholder: st.hasFile ? "例如：" + st.keyword + "，謝謝！" : "寫下你的想法" });
      var btn = el("button", { type: "button" }, "送出留言");
      var m = el("p", { "class": "eg-msg" });
      area.appendChild(ta); area.appendChild(btn); area.appendChild(m);
      btn.onclick = function () {
        btn.disabled = true; msg(m, "送出中…");
        api("comment", { slug: slug, body: ta.value }).then(function (j) {
          btn.disabled = false;
          if (!j.ok) { if (j.error === "not_verified") return showEmail(); return msg(m, errText(j), "err"); }
          ta.value = "";
          addComment(j.comment, true);
          ga("comment_posted", slug);
          if (j.keyword) ga("keyword_matched", slug);
          if (j.linkSent) { ga("download_link_sent", slug); msg(m, "收到！檔案的下載連結已經寄到你的信箱。", "ok"); }
          else if (j.alreadySent) msg(m, "收到！今天已經寄過下載連結給你，請查一下信箱（也看看垃圾郵件匣）。", "ok");
          else msg(m, "留言已送出。", "ok");
        }).catch(function () { btn.disabled = false; msg(m, "網路有問題，請再試一次。", "err"); });
      };
    }

    function showCode(email, again) {
      area.textContent = "";
      area.appendChild(el("p", null, "確認碼已經寄到 " + email + "，10 分鐘內有效。"));
      area.appendChild(el("label", { "for": "eg-code-" + slug }, "6 位數確認碼"));
      var code = el("input", { type: "text", id: "eg-code-" + slug, inputmode: "numeric", autocomplete: "one-time-code", maxlength: "6" });
      var btn = el("button", { type: "button" }, "確認");
      var re = el("button", { type: "button", "class": "eg-link" }, "重寄確認碼");
      var back = el("button", { type: "button", "class": "eg-link" }, "換一個 Email");
      var m = el("p", { "class": "eg-msg" });
      area.appendChild(code); area.appendChild(btn); area.appendChild(re); area.appendChild(back); area.appendChild(m);
      btn.onclick = function () {
        btn.disabled = true; msg(m, "確認中…");
        api("verify", { slug: slug, email: email, code: code.value }).then(function (j) {
          btn.disabled = false;
          if (!j.ok) {
            var t = errText(j);
            if (j.error === "wrong_code" && j.attemptsLeft != null) t += "還可以再試 " + j.attemptsLeft + " 次。";
            return msg(m, t, "err");
          }
          ga("email_verified", slug);
          showComment(j.nickname);
        }).catch(function () { btn.disabled = false; msg(m, "網路有問題，請再試一次。", "err"); });
      };
      re.onclick = function () { again(m); };
      back.onclick = function () { showEmail(); };
    }

    function showEmail(note) {
      area.textContent = "";
      if (typeof note === "string") area.appendChild(el("p", { "class": "eg-msg err" }, note));
      area.appendChild(el("label", { "for": "eg-nick-" + slug }, "暱稱（會公開顯示）"));
      var nick = el("input", { type: "text", id: "eg-nick-" + slug, maxlength: "30", autocomplete: "nickname" });
      area.appendChild(nick);
      area.appendChild(el("label", { "for": "eg-mail-" + slug }, "Email（不公開）"));
      var mail = el("input", { type: "email", id: "eg-mail-" + slug, autocomplete: "email" });
      area.appendChild(mail);
      var lab = el("label", { "class": "eg-check" });
      var nl = el("input", { type: "checkbox" });
      lab.appendChild(nl); lab.appendChild(document.createTextNode("我願意收 Bek 的電子報（之後整理的相關資料）"));
      area.appendChild(lab);
      area.appendChild(el("p", { "class": "eg-note" }, st.consentText));
      var btn = el("button", { type: "button" }, "寄確認碼");
      var m = el("p", { "class": "eg-msg" });
      area.appendChild(btn); area.appendChild(m);
      var powP = getPow(); // 先在背景算好
      function send(msgEl, email, nickname, newsletter) {
        msg(msgEl, "安全檢查中…");
        return powP.then(function (pow) {
          powP = getPow();
          msg(msgEl, "寄送中…");
          return api("request-code", { slug: slug, email: email, nickname: nickname, newsletter: newsletter, pow: pow });
        });
      }
      btn.onclick = function () {
        btn.disabled = true;
        var email = mail.value.trim(), nickname = nick.value.trim(), newsletter = nl.checked;
        send(m, email, nickname, newsletter).then(function (j) {
          btn.disabled = false;
          if (!j.ok) return msg(m, errText(j), "err");
          ga("email_submitted", slug);
          showCode(email, function (m2) {
            send(m2, email, nickname, newsletter).then(function (j2) {
              msg(m2, j2.ok ? "已重寄，請查收。" : errText(j2), j2.ok ? "ok" : "err");
            });
          });
        }).catch(function () { btn.disabled = false; msg(m, "網路有問題，請再試一次。", "err"); });
      };
    }

    if (st.reader) showComment(st.reader.nickname); else showEmail();
    var m0 = /^#c(\d+)$/.exec(location.hash || "");
    if (m0) {
      var target = document.getElementById("c" + m0[1]);
      if (target) { target.classList.add("eg-hl"); target.scrollIntoView({ block: "center" }); }
    }
  }

  function init() {
    var boxes = document.querySelectorAll("[data-engage-slug]");
    for (var i = 0; i < boxes.length; i++) mount(boxes[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
