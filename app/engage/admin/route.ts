import { page } from "@/lib/engage/download";

export const dynamic = "force-dynamic";

// 管理頁：用管理員信箱登入 → 替文章上傳要寄的檔案、看數字。
export async function GET() {
  const script = `<script src="/engage/widget.js"></script><script>
(function(){
var E=window.__engage, root=document.getElementById('adm');
function t(tag,txt,attrs){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(attrs)for(var k in attrs)e.setAttribute(k,attrs[k]);return e;}
function login(){
  root.textContent='';
  root.appendChild(t('p','請用管理員信箱登入。'));
  var mail=t('input',null,{type:'email',placeholder:'Email',style:'width:100%;padding:8px'});root.appendChild(mail);
  var b=t('button','寄確認碼');root.appendChild(b);var m=t('p');root.appendChild(m);
  b.onclick=function(){b.disabled=true;m.textContent='處理中…';E.getPow().then(function(pow){return E.api('request-code',{slug:'_admin',email:mail.value,pow:pow});}).then(function(j){
    b.disabled=false;if(!j.ok){m.textContent='失敗：'+(j.error||j._status);return;}
    root.textContent='';root.appendChild(t('p','如果這是管理員信箱，確認碼已寄出。'));
    var c=t('input',null,{inputmode:'numeric',maxlength:'6',placeholder:'6 位數',style:'padding:8px'});root.appendChild(c);
    var b2=t('button','登入');root.appendChild(b2);var m2=t('p');root.appendChild(m2);
    b2.onclick=function(){E.api('verify',{slug:'_admin',email:mail.value,code:c.value}).then(function(j2){if(j2.ok&&j2.admin)load();else m2.textContent='失敗：'+(j2.error||'不是管理員');});};
  });};
}
function load(){
  E.api('admin/files').then(function(j){
    if(!j.admin)return login();
    root.textContent='';
    root.appendChild(t('h2','替文章掛檔案'));
    var sel=t('select',null,{style:'padding:6px'});j.pages.forEach(function(p){var o=t('option',p.slug+'（'+(p.mode==='live'?'已開放':'預覽中')+'）',{value:p.slug});sel.appendChild(o);});
    root.appendChild(sel);root.appendChild(t('br'));
    var f=t('input',null,{type:'file'});root.appendChild(f);
    var b=t('button','上傳');root.appendChild(b);var m=t('p');root.appendChild(m);
    b.onclick=function(){if(!f.files[0]){m.textContent='先選檔案';return;}var fd=new FormData();fd.append('slug',sel.value);fd.append('file',f.files[0]);
      fetch('/api/engage/admin/file',{method:'POST',body:fd,credentials:'same-origin'}).then(function(r){return r.json();}).then(function(x){m.textContent=x.ok?('已上傳 '+x.filename+'（'+x.bytes+' bytes）'):('失敗：'+x.error);if(x.ok)setTimeout(load,800);});};
    root.appendChild(t('h2','目前的檔案'));
    var ul=t('ul');j.files.forEach(function(x){ul.appendChild(t('li',x.slug+'：'+x.filename+'（'+x.bytes+' bytes）'));});if(!j.files.length)ul.appendChild(t('li','還沒有'));root.appendChild(ul);
    root.appendChild(t('h2','數字'));
    var ul2=t('ul');j.stats.forEach(function(s){ul2.appendChild(t('li',s.slug+'：驗證 '+s.verified+'、留言 '+s.comments+'、寄出連結 '+s.links+'、下載 '+s.downloads+'、擋下 '+s.blocked));});if(!j.stats.length)ul2.appendChild(t('li','還沒有'));root.appendChild(ul2);
  });
}
load();
})();</script>`;
  return page("留言模組管理", `<h1 style="font-size:20px">留言模組管理</h1><div id="adm">載入中…</div>${script}`);
}
