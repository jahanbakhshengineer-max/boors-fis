/*
 * Codal Financial Extractor — Console Edition 7.9.15 — Bours Build28 commodity-price compatible
 * اجرا از طریق افزونه Chrome/Edge در codal.ir / tsetmc.com / tgju.org
 * فایل مادر با File System Access API مستقیماً خوانده و نوشته می‌شود.
 * توجه: مجوز فایل به origin محدود است؛ برای هر دامنه ممکن است یک‌بار انتخاب/تأیید لازم باشد.
 * برای نصب: پوشه شامل manifest.json را در صفحه افزونه‌های Chrome/Edge بارگذاری کن.
 */
!function() {
"use strict";
if (window.__cbcRunner) return void window.__cbcRunner.toggle();
if (!/(^|\.)(codal\.ir|tsetmc\.com|tgju\.org)$/.test(location.hostname)) {
    return void alert("بوکمارک را روی صفحهٔ کدال، TSETMC یا TGJU اجرا کن.");
}

const e=location.origin,t="codal-batch/1",n=ms=>new Promise(resolve=>setTimeout(resolve,ms)),l=e=>String(null==e?"":e).replace(/[۰-۹]/g,e=>"۰۱۲۳۴۵۶۷۸۹".indexOf(e)).replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)),r=e=>String(null==e?"":e).replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\u200d\u200e\u200f]/g,"").replace(/\s+/g," ").trim(),a=e=>e.split("/").map((e,t)=>t?e.padStart(2,"0"):e).join("/"),i=e;function codalApiLetterCode(code){return l(r(code));}function s(e,t,n,o){return"https://search.codal.ir/api/search/v2/q?"+new URLSearchParams({Audited:"true",AuditorRef:"-1",Category:"-1",Childs:"true",CompanyState:o||"0",CompanyType:"1",Consolidatable:"true",IsNotAudited:"false",Length:"-1",LetterType:"-1",Mains:"true",NotAudited:"true",NotConsolidatable:"true",PageNumber:String(n),Publisher:"false",Symbol:e,TracingNo:"-1",search:"true",LetterCode:t}).toString()}function c(e,t,n){const o=encodeURIComponent;return`${i}/ReportList.aspx?search&Symbol=${o(e)}&LetterCode=${o(t)}&LetterType=-1&AuditorRef=-1&PageNumber=${n}&Audited&NotAudited&IsNotAudited=false&Childs&Mains&Publisher=false&CompanyState=0&ReportingType=1000000&Category=-1&CompanyType=1&Consolidatable&NotConsolidatable`}const d=e=>new URL(e,i+"/").toString(),u=e=>{try{return new URL(e,i+"/").searchParams.get("LetterSerial")||""}catch(e){return""}};function p(e,t){const n=new URL(e,i+"/");return n.searchParams.set("sheetId",String(t)),n.toString()}const h=e=>{const t=new URL(e,i+"/");return t.searchParams.delete("sheetId"),t.toString()},m=(e,t)=>`${i}/Reports/Decision.aspx?LetterSerial=${encodeURIComponent(e)}&rt=0&let=6&ct=0&ft=-1&sheetId=${t}`;function f(e,t){return("wrongSheet"===e?["postback","decision","base"]:["base","decision","postback"])[t]||null}function b(e){return(e.Letters||e.letters||[]).map(e=>({title:e.Title||e.title||"",url:e.Url||e.url||"",symbol:e.Symbol||e.symbol||"",company:e.CompanyName||"",letterCode:e.LetterCode||"",published:e.PublishDateTime||e.SentDateTime||"",sent:e.SentDateTime||"",tracingNo:e.TracingNo||""})).filter(e=>e.url)}function g(e){const t=l(r(e.title||"")),n=/تلفیقی/.test(t),o=/اصلاحیه/.test(t),i=!/حسابرسی\s*نشده/.test(t)&&(!!/حسابرسی\s*شده/.test(t)||null);let s,c=null,d=null;if(s=/(\d+)\s*ماهه\s*(?:منتهی\s*)?به\s*(\d{4}\/\d{1,2}\/\d{1,2})/.exec(t))d=+s[1],c=a(s[2]);else if(s=/سال\s*مالی\s*(?:منتهی\s*)?به\s*(\d{4}\/\d{1,2}\/\d{1,2})/.exec(t))d=12,c=a(s[1]);else{const e=t.match(/\d{4}\/\d{1,2}\/\d{1,2}/g);e&&(c=a(e[e.length-1]))}return{consolidated:n,revision:o,audited:i,periodEnd:c,months:d,pubKey:l(e.published||e.sent||"").replace(/\D/g,"")}}function y(e,t,n){n=n||"strict";const o=r(t.codal),l=e=>r(e).replace(/[\s()]/g,""),a=e=>{const t=/\(\s*شرکت(.*)\)\s*$/.exec(r(e.title||""));return t?t[1].trim():null},i=e.filter(e=>e.symbol&&r(e.symbol)===o&&null==a(e)),s=new Map;i.forEach(e=>{const t=r(e.company||"");t&&s.set(t,(s.get(t)||0)+1)});let c=null;if(s.size){const e=[...s.entries()].sort((e,t)=>t[1]-e[1]),n=r(t.name||"");c=((n?e.find(([e])=>e.includes(n)||n.includes(e)):null)||e[0])[0]}const d=c?l(c):"",u={},p=[];return{kept:e.filter(e=>{const t=r(e.symbol||""),i=e.company||"",s=a(e);let c=null;var h;return t&&t!==o?c="نماد متفاوت":null==s||d&&(l(s).includes(d)||d.includes(l(s)))?"nocompany"!==n&&((h=i)&&d&&!l(h).includes(d)&&!d.includes(l(h)))&&(c="نام شرکت متفاوت"):c="پسوند «(شرکت …)»",!c||(u[c]=(u[c]||0)+1,p.push({l:e,why:c,suf:s}),!1)}),dropped:p.length,main:c,reasons:u,droppedList:p,level:n}}function w(e,t,n,o,l){r(o.codal);const a="consolidated"===n.cons,i=new Map,s=new Map,c="audited"===(n.pref||"audited");let d=0,u=0;const p=y(e,o,l);for(const e of p.kept){const n=g(e);if("fin"===t&&n.consolidated!==a){d++;continue}if(("fin"===t||"div"===t)&&!n.periodEnd){u++;continue}const o=n.periodEnd||"u:"+e.url,l={l:e,info:n,mm:n.consolidated===a?1:0,au:!0===n.audited?1:0};(s.get(o)||s.set(o,[]).get(o)).push(l);const r=i.get(o);(!r||(l.mm!==r.mm?l.mm>r.mm:c&&"fin"===t&&l.au!==r.au?l.au>r.au:l.info.pubKey>r.info.pubKey))&&i.set(o,l)}const h=[...i.keys()].sort((e,t)=>{const n=e.startsWith("u:");return n!==t.startsWith("u:")?n?1:-1:e<t?1:e>t?-1:0}),m="monthly"===t?n.monthlyCount:"div"===t?n.divCount:n.finCount;return{picked:h.slice(0,m).map(e=>{const t=i.get(e);return t.alts=(s.get(e)||[]).filter(e=>e!==t),t}),skippedCons:d,noPeriod:u,totalPeriods:i.size,droppedSub:p.dropped,mainName:p.main,reasons:p.reasons,droppedAudited:p.droppedList.filter(e=>"نماد متفاوت"!==e.why&&!0===g(e.l).audited).length,droppedAuditedNames:[...new Set(p.droppedList.filter(e=>"نماد متفاوت"!==e.why&&!0===g(e.l).audited).map(e=>(e.suf||e.l.company||"?").trim()))].slice(0,3)}}function x(e,t,n,o){const l="monthly"===t?n.monthlyCount:"div"===t?n.divCount:n.finCount;let r=w(e,t,n,o,"strict");if(r.reasons&&r.reasons["نام شرکت متفاوت"]&&r.totalPeriods<l){const l=w(e,t,n,o,"nocompany");l.totalPeriods>r.totalPeriods&&(l.relaxed=!0,r=l)}return r}function k(e,t,n,o){const l="monthly"===t?n.monthlyCount:"div"===t?n.divCount:n.finCount;return x(e,t,n,o).totalPeriods>=l+4}function $(e,t,n,o){const l=(e,t,n)=>12===(n=n||12)?e:t>n?e+1:e;return o?e===o.effectiveFiscalYear?t<=o.newEndMonth?e:e+1:e>o.effectiveFiscalYear?l(e,t,o.newEndMonth):l(e,t,o.oldEndMonth):l(e,t,n)}function v(e,t,n){const o=n.have,l=o.fyEnd||12,r=e.reduce((e,t)=>(t.info.periodEnd||"")>e?t.info.periodEnd||"":e,""),a=new Set(o.monthly||[]),i=new Set(o.pl||[]),s=new Set(o.bs||[]),c=new Set(o.div||[]),d=[];let u=0;for(const n of e){const e=n.info.periodEnd;if(!e||e===r){d.push(n);continue}const[p,h]=e.split("/").map(Number);let m=!1;if("monthly"===t)m=a.has(`${p}-${h}`);else if("fin"===t){const e=`${$(p,h,l,o.fyChange)}|${n.info.months||12}`;m=i.has(e)&&s.has(e)}else"div"===t&&(m=c.has($(p,h,l,o.fyChange)));m?u++:d.push(n)}return{keep:d,skipped:u}}
function C(e,t){const n=e=>l(e.publishedAt||"").replace(/\D/g,""),o=e=>["newest"===t?0:!0===e.audited?1:0,n(e),e.isRevision?1:0],r=(e,t)=>{const n=o(e),l=o(t);for(let e=0;e<3;e++)if(n[e]!==l[e])return n[e]>l[e];return!1},a=new Map;for(const t of e){const e=`${t.symbol}|${t.kind}|${t.periodEnd}|${t.consolidated?1:0}`,n=a.get(e);n&&!r(t,n)||a.set(e,t)}return[...a.values()]}function E(e,t,n,o,l){try{const r=e=>String(null==e?"":e).replace(/[۰-۹]/g,e=>"۰۱۲۳۴۵۶۷۸۹".indexOf(e)).replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)),a=e=>String(null==e?"":e).replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\u200d\u200e\u200f]/g,"").replace(/\s+/g," ").trim(),i=e.location.href;let s=e.location.search;try{s=decodeURIComponent(e.location.search)}catch(e){}const c=!n||s.includes(n),d=t=>{const n=e.document.getElementById(t);return n?(n.textContent||"").replace(/\s+/g," ").trim():""};if("div"===t){const t=e.document.getElementById("ucAssemblyPRetainedEarning_grdAssemblyProportionedRetainedEarning"),n=d("lblCompany");if(!t||!n){const t=(e.document.body&&e.document.body.innerText||"").slice(0,3e3);return/access denied|forbidden|captcha|کپچا|Request Rejected/i.test(t)?{ok:!1,fatal:"دسترسی مسدود شد (کپچا/محدودیت کدال)"}:{ok:!1,wait:c?"div-table":"stale-page",href:i}}const l=t.querySelector("tr"),a=(l?[...l.querySelectorAll("th")]:[]).slice(2).map(e=>{const t=r((e.textContent||"").replace(/\s+/g," ").trim()),n=/(\d{4})\/(\d{1,2})\/(\d{1,2})/.exec(t);return{label:t,periodEnd:n?n[1]+"/"+n[2].padStart(2,"0")+"/"+n[3].padStart(2,"0"):null}});if(!a.length)return{ok:!1,wait:"div-columns",href:i};if(!(c||o&&a[0].periodEnd===o))return{ok:!1,wait:"stale-page",href:i};const s=[];if([...t.querySelectorAll("tr")].forEach(e=>{if(e.querySelector("th"))return;const t=e.querySelector("td.PropertyName")||e.cells[0],n=e.querySelector("td.DescriptionColumn")||e.cells[1],o=t?(t.textContent||"").trim():"",l=n?(n.textContent||"").replace(/\s+/g," ").trim():"",a=[...e.querySelectorAll("td.YearColumn")].map(e=>{const t=e.querySelector("input"),n=e.querySelector(".spanFormattedValue"),o=r(n?(n.textContent||"").trim():"");let l=null;if(t&&""!==t.value&&!isNaN(Number(t.value)))l=Number(t.value);else if(o){const e=/^\(.*\)$/.test(o)||/^-/.test(o),t=parseFloat(o.replace(/[(),\-\s]/g,""));isNaN(t)||(l=e?-t:t)}return{v:l,text:o}});!o||"Serial"===o||!l&&a.every(e=>null==e.v)||s.push({key:o,label:l,values:a.map(e=>e.v),texts:a.map(e=>e.text)})}),s.length<8)return{ok:!1,wait:"div-rows",href:i};const u=["شرح\t"+a.map(e=>e.label).join("\t")].concat(s.map(e=>e.label+"\t"+e.texts.join("\t"))).join("\n"),p=/^\s*(?:شرکت\s+)?(.*?)\s*-\s*نماد\s*:\s*(.+?)\s*$/.exec(n);return{ok:!0,header:{symbol:p?p[2].trim():"",company:p?p[1].trim():n,period:"12 ماهه",periodEnd:a[0].periodEnd||"",fiscalYearEnd:r(d("lblYearEndToDate")),audited:"",reportName:e.document.title},columns:a,divRows:s,tsv:u,consolidated:!1,title:e.document.title,tableId:t.id,rows:s.length}}const u={symbol:d("ctl00_txbSymbol")||d("ctl00_lblDisplaySymbol").replace(/^\s*نماد\s*:?\s*/,""),company:d("ctl00_txbCompanyName"),period:d("ctl00_lblPeriod"),periodEnd:d("ctl00_lblPeriodEndToDate"),fiscalYearEnd:d("ctl00_lblYearEndToDate"),audited:d("ctl00_lblIsAudited"),reportName:d("ctl00_lblReportName")};if(!c){const e=r(u.periodEnd).replace(/\s/g,"").split("/").map((e,t)=>t?e.padStart(2,"0"):e).join("/");if(!o||!u.symbol&&!u.company||e!==o)return{ok:!1,wait:"stale-page",href:i}}if(!u.symbol&&!u.company&&!u.periodEnd){const t=(e.document.body&&e.document.body.innerText||"").slice(0,3e3);return/access denied|forbidden|captcha|کپچا|Request Rejected/i.test(t)?{ok:!1,fatal:"دسترسی مسدود شد (کپچا/محدودیت کدال)"}:{ok:!1,wait:"header",href:i}}if("pl"===t||"bs"===t){const n="pl"===t?"صورت سود و زیان":"صورت وضعیت مالی",o=e.document.getElementById("ddlTable")||e.document.getElementById("ctl00_ddlTable")||e.document.querySelector('select[id$="ddlTable"]');if(o&&o.options.length){const e=a(o.options[o.selectedIndex]?o.options[o.selectedIndex].text:"");if(e!==n){const t=[...o.options].find(e=>a(e.text)===n);return t?{ok:!1,wrongSheet:!0,wantValue:t.value,cur:e,href:i}:{ok:!1,fatal:"برگه‌ی «"+n+"» در فهرست برگه‌های این گزارش نیست"}}}}const p=[...e.document.querySelectorAll("table.rayanDynamicStatement")];if(!p.length)return{ok:!1,wait:"table",href:i};const h=(e,t)=>t.rows.length-e.rows.length;let m=null,f=1;if("monthly"===t){const e=e=>[...e.querySelectorAll("td")].filter(e=>/^[(\-]?[\d,۰-۹٠-٩.]+\)?$/.test((e.textContent||"").trim())).length,t=[e=>{const t=a(e.textContent);return/مبلغ\s*فروش/.test(t)&&/(تعداد|مقدار)\s*فروش/.test(t)},t=>{const n=a(t.textContent);return/(درآمد|درامد)\s*شناسا/.test(n)&&/یک\s*ماهه/.test(n)&&/جمع/.test(n)&&e(t)>=8},t=>{const n=a(t.textContent);return/مبلغ/.test(n)&&/جمع\s*فروش/.test(n)&&e(t)>=12},t=>{const n=a(t.textContent);return/جمع\s*فروش/.test(n)&&e(t)>=12},t=>{const n=t.querySelector("th");return!!n&&"شرح"===a(n.textContent)&&/فروش/.test(a(t.textContent))&&e(t)>=12}];for(let e=0;e<t.length&&!m&&(!(e>1)||l);e++){const n=p.filter(t[e]),o=e=>(a(e.textContent).match(/فروش/g)||[]).length;n.length&&(m=(0===e?n.sort(h):n.sort((e,t)=>o(t)-o(e)||t.rows.length-e.rows.length))[0],f=e+1)}}else{const n="pl"===t?"صورت سود و زیان":"صورت وضعیت مالی",o=e.document.getElementById("ddlTable")||e.document.getElementById("ctl00_ddlTable")||e.document.querySelector('select[id$="ddlTable"]');if(o&&o.options.length){const e=a(o.options[o.selectedIndex]?o.options[o.selectedIndex].text:"");if(e!==n){const t=[...o.options].find(e=>a(e.text)===n);return t?{ok:!1,wrongSheet:!0,wantValue:t.value,cur:e}:{ok:!1,fatal:"برگه‌ی «"+n+"» در فهرست برگه‌های این گزارش نیست"}}}m=p.filter(e=>{const t=e.querySelector("th");return t&&"شرح"===a(t.textContent)}).sort(h)[0]||null}if(!m){return{ok:!1,wait:"target-table",href:i,tablesInfo:p.slice(0,8).map(e=>({id:e.id||"",rows:e.rows.length,text:a(e.textContent).slice(0,60)}))}}if("pl"===t||"bs"===t){const e=a(m.textContent).replace(/\s/g,"");if("pl"===t&&!/سود\(زیان\)خالص|سود\(زیان\)ناخالص|درامدهایعملیاتی/.test(e)||"bs"===t&&!/جمعداراییها/.test(e))return{ok:!1,wait:"sheet-mismatch",wrongSheet:!0,wantValue:"pl"===t?"1":"0",href:i}}const b=[...m.querySelectorAll("td")].filter(e=>/^[(\-]?[\d,۰-۹٠-٩.]+\)?$/.test((e.textContent||"").trim())).length;if(m.rows.length<6||b<6)return{ok:!1,wait:"table-filling",href:i};const g=e=>{const t=[],n={};e.forEach(e=>{const o=Array.from(e.children).filter(e=>/^(TD|TH)$/i.test(e.tagName)),l=[];let r=0,a=0;for(;a<o.length||n[r]&&n[r].rowsLeft>0;)if(n[r]&&n[r].rowsLeft>0)l[r]=n[r].text,n[r].rowsLeft--,n[r].rowsLeft<=0&&delete n[r],r++;else{if(!(a<o.length))break;{const e=o[a++],t=(null!=e.innerText?e.innerText:e.textContent||"").replace(/[\r\n]+/g," ").replace(/\s+/g," ").trim(),i=parseInt(e.getAttribute("colspan")||"1",10)||1,s=parseInt(e.getAttribute("rowspan")||"1",10)||1;for(let e=0;e<i;e++)l[r]=t,s>1&&(n[r]={text:t,rowsLeft:s-1}),r++}}t.push(l)});const o=Math.max(0,...t.map(e=>e.length));return t.map(e=>{const t=e.slice();for(let e=0;e<o;e++)void 0===t[e]&&(t[e]="");return t})},y=(new e.DOMParser).parseFromString(m.outerHTML,"text/html");let w=null,x=0;if(Array.from(y.querySelectorAll("table")).forEach(e=>{const t=Array.from(e.rows).reduce((e,t)=>e+t.children.length,0);t>x&&(x=t,w=e)}),!w)return{ok:!1,wait:"parse"};const k=g(Array.from(w.rows)).map(e=>e.join("\t")).filter(e=>""!==e.replace(/\t/g,"").trim()),$=k.join("\n");return{ok:!0,header:u,tsv:$,consolidated:/تلفیقی/.test(a(u.reportName+" "+e.document.title)),title:e.document.title,tableId:m.id||"",rows:k.length,tableStrategy:f}}catch(e){return{ok:!1,err:String(e&&e.message||e)}}}function A(e){const t=[],n=new Set,o=e=>{return((t=e,String(null==t?"":t).replace(/[۰-۹]/g,e=>"۰۱۲۳۴۵۶۷۸۹".indexOf(e)).replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e))).match(/\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}:\d{2}/g)||[]).sort();var t};return e.querySelectorAll("tr.table__row").forEach(e=>{const l=[...e.querySelectorAll('a[href*="LetterSerial="]')].find(e=>!/Attachment\.aspx/i.test(e.href)&&(e.innerText||e.textContent||"").trim());if(!l||n.has(l.href))return;n.add(l.href);const r=t=>{const n=e.querySelector('td[data-heading="'+t+'"]');return n?(n.innerText||n.textContent||"").replace(/\s+/g," ").trim():""},a=o(e.innerText||e.textContent||"");t.push({title:(l.innerText||l.textContent||"").replace(/\s+/g," ").trim(),url:l.href,symbol:r("نماد"),company:r("نام شرکت"),published:a[a.length-1]||"",sent:a[0]||""})}),t.length||e.querySelectorAll('a[href*="LetterSerial="]').forEach(e=>{const l=e.href;if(n.has(l)||/Attachment\.aspx/i.test(l))return;const r=(e.innerText||e.textContent||"").replace(/\s+/g," ").trim();if(!r)return;n.add(l);const a=e.closest("tr")||e.parentElement,i=o(a&&(a.innerText||a.textContent)||""),s=a?[...a.querySelectorAll("td")].map(e=>(e.innerText||e.textContent||"").trim()):[];t.push({title:r,url:l,symbol:s[0]||"",company:s[1]||"",published:i[i.length-1]||"",sent:i[0]||""})}),{items:t}}function T(e,t){const n=e.document.getElementById("ddlTable")||e.document.getElementById("ctl00_ddlTable")||e.document.querySelector('select[id$="ddlTable"]');if(!n)return!1;n.value=String(t),n.dispatchEvent(new e.Event("change",{bubbles:true}));return!0}

const D = document.createElement("div");
D.id = "cbc-host";
D.style.cssText = "position:fixed;top:12px;right:12px;z-index:2147483647;max-width:calc(100vw - 24px);";
const P = D.attachShadow({mode: "open"});
P.innerHTML = "<style>:host{all:initial;color-scheme:light}\n*,*::before,*::after{box-sizing:border-box}\n[hidden]{display:none!important}\n.p{--ink:#172b43;--muted:#63748a;--border:#dbe4ee;--accent:#087f72;--accent-dark:#07665d;--blue:#275b91;width:min(610px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;overscroll-behavior:contain;background:#f5f8fc;color:var(--ink);border:1px solid #cbd7e5;border-radius:20px;box-shadow:0 24px 70px rgba(15,35,60,.28);font:13px/1.7 Tahoma,'Segoe UI',sans-serif;direction:rtl;text-align:right;scrollbar-width:thin;scrollbar-color:#b9c8d8 transparent}\n.head{position:sticky;top:0;z-index:5;background:linear-gradient(120deg,#122c49 0%,#174968 58%,#087f72 100%);color:#fff;padding:17px 19px;display:flex;justify-content:space-between;gap:12px;align-items:center;border-bottom:1px solid rgba(255,255,255,.16)}\n.brand{display:flex;align-items:center;gap:12px;min-width:0}\n.brand-mark{width:44px;height:44px;flex:0 0 44px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,#fff,#d8f5ee);color:#0c5c59;font-size:23px;font-weight:900;box-shadow:0 5px 16px rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.55)}\n.eyebrow{color:#c8e8e7;font-size:11px;margin:0 0 2px;letter-spacing:.1px}\nh2,h3,p{margin:0}\nh2{font-size:19px;line-height:1.45;font-weight:800;letter-spacing:-.2px}\n.head-sub{font-size:11px;color:#d5e7f0;margin-top:2px}\nh3{font-size:14px;font-weight:800;color:#1c3855}\nmain{display:grid;gap:12px;padding:15px}\nnav,.row{display:flex;gap:7px;align-items:center;flex-wrap:wrap}\nnav{padding:5px;background:#eaf0f7;border:1px solid #dce5ef;border-radius:13px;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:thin}\nnav a,nav button,nav strong{flex:0 0 auto;border-radius:9px;border:1px solid transparent;color:#42566d;font:inherit;font-weight:700;padding:7px 11px;text-decoration:none;background:transparent;white-space:nowrap;transition:background .16s ease,color .16s ease,border-color .16s ease}\nnav a:hover,nav button:hover{background:#fff;border-color:#d8e3ef;color:#173e60}\nnav strong{background:#fff;border-color:#c8d8e8;color:#087568;box-shadow:0 2px 5px rgba(25,54,85,.07)}\n.card{background:#fff;border:1px solid var(--border);border-radius:15px;padding:14px;min-width:0;box-shadow:0 3px 12px rgba(31,57,87,.045);transition:border-color .16s ease,box-shadow .16s ease}\n.card:focus-within{border-color:#b7cddd;box-shadow:0 5px 18px rgba(31,73,105,.08)}\n.card>h3{display:flex;align-items:center;gap:8px;margin-bottom:8px}\n.card>h3:before{content:'';width:4px;height:17px;border-radius:4px;background:linear-gradient(#168f80,#3b83b7);display:inline-block}\n.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}\nlabel{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:700;color:#3c5068;margin:0 0 9px;min-width:0}\nlabel.c{flex-direction:row;align-items:center;font-weight:600;color:#40566e;gap:8px}\nlabel.grow{grid-column:1/-1}\ninput,select,textarea{font:inherit;font-weight:500;color:#1b3048;background:#fbfdff;border:1px solid #cbd7e4;border-radius:9px;padding:9px 10px;width:100%;min-width:0;outline:none;transition:border-color .15s ease,box-shadow .15s ease,background .15s ease}\ninput:hover,select:hover,textarea:hover{border-color:#9fb5ca;background:#fff}\ninput:focus,select:focus,textarea:focus{border-color:#168a7d;background:#fff;box-shadow:0 0 0 3px rgba(8,127,114,.12)}\ninput[type=checkbox]{width:16px;height:16px;accent-color:var(--accent);padding:0}\ninput[type=number]{font-variant-numeric:tabular-nums}\ntextarea{min-height:86px;resize:vertical;direction:rtl;line-height:1.8}\ntextarea::placeholder,input::placeholder{color:#9aaabd;font-weight:400}\nbutton{font:inherit;font-weight:700;border:1px solid #d5e0eb;border-radius:9px;background:#f2f6fa;color:#2d4560;padding:8px 12px;min-height:36px;cursor:pointer;transition:transform .14s ease,box-shadow .14s ease,background .14s ease,border-color .14s ease}\nbutton:hover:not(:disabled){background:#e8f0f7;border-color:#b9cadb;box-shadow:0 3px 9px rgba(28,58,88,.09);transform:translateY(-1px)}\nbutton:active:not(:disabled){transform:translateY(0);box-shadow:none}\nbutton.go{background:linear-gradient(135deg,#087f72,#08665f);border-color:#087468;color:#fff;font-weight:800;box-shadow:0 4px 10px rgba(8,111,100,.16)}\nbutton.go:hover:not(:disabled){background:linear-gradient(135deg,#079382,#075e58);border-color:#07685f;box-shadow:0 6px 14px rgba(8,111,100,.22)}\nbutton.st{color:#a43e43;background:#fff1f0;border-color:#f2d1d0}\nbutton.st:hover:not(:disabled){background:#ffe7e5;border-color:#e9b9b7}\nbutton.x{width:35px;height:35px;min-height:35px;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.22);font-size:16px;padding:0;border-radius:10px}\nbutton.x:hover:not(:disabled){background:rgba(255,255,255,.24);border-color:rgba(255,255,255,.4)}\nbutton:disabled{opacity:.42;cursor:not-allowed;box-shadow:none}\n:focus-visible{outline:3px solid rgba(20,143,128,.35);outline-offset:2px}\na{color:#126d78;font-weight:700;text-decoration:none}\na:hover{text-decoration:underline}\nsummary{cursor:pointer;font-weight:800;color:#29445f;display:flex;align-items:center;justify-content:space-between;gap:10px;list-style:none}\nsummary::-webkit-details-marker{display:none}\nsummary:after{content:'+';display:grid;place-items:center;width:23px;height:23px;border-radius:7px;background:#edf3f8;color:#55708a;font-size:17px;line-height:1;flex:0 0 23px}\ndetails[open]>summary:after{content:'−';background:#e3f4f0;color:#08776b}\ndetails .row,details .g{margin-top:10px}\ndetails.card{padding:12px 14px}\n.m{color:var(--muted);font-size:11.5px;line-height:1.75;font-weight:500}\n#intro{padding:10px 12px;margin-bottom:12px;background:#edf5fb;border:1px solid #dce9f4;border-radius:10px;color:#46627e}\n#symbolPicker{margin:10px 0 12px;padding:12px;background:#f8fbfd;border:1px solid #dbe6ef;border-radius:12px}\n#symbolPicker h3{margin-bottom:5px}\n#symbolPicker .picker-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:9px}\n#symbolPicker .picker-actions{display:flex;gap:7px;flex-wrap:wrap;margin:9px 0;align-items:center}\n#symbolPicker .picker-actions button{font-size:11.5px;padding:7px 10px;min-height:32px}\n#symbolPicker .symbol-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;max-height:245px;overflow:auto;padding:7px;border:1px solid #dfe8f0;border-radius:10px;background:#fff}\n#symbolPicker .symbol-option{display:flex;flex-direction:row;align-items:center;gap:7px;margin:0;padding:7px 8px;border:1px solid #e8eef4;border-radius:8px;background:#fbfdff;min-width:0;font-size:11.5px;font-weight:600;cursor:pointer}\n#symbolPicker .symbol-option:has(input:checked){background:#eaf7f3;border-color:#a9d8cb}\n#symbolPicker .symbol-option input{flex:0 0 15px;width:15px;height:15px;margin:0}\n#symbolPicker .symbol-option .symbol-meta{display:flex;flex-direction:column;min-width:0;line-height:1.45}\n#symbolPicker .symbol-option strong{font-size:12px;color:#173c57}\n#symbolPicker .symbol-option small{font-size:10px;color:#738399;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#symbolPicker .symbol-option em{font-style:normal;color:#08776b;font-size:9px}\n#symbolPicker .picker-status{font-size:11px;color:#62758a;margin-top:7px}\n#manualSymbolEntry{margin-top:9px;padding:9px 11px;border:1px dashed #cdd9e5;border-radius:10px;background:#fbfdff}\n#manualSymbolEntry>summary{font-size:11.5px}\n@media(max-width:760px){#symbolPicker .picker-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){#symbolPicker .picker-grid{grid-template-columns:1fr}#symbolPicker .symbol-list{grid-template-columns:1fr}}\n#symbolHint{flex:1;min-width:180px}\n#symbolActions{align-items:flex-start}\n#marketDateLabel{margin-top:9px}\n#status{font-weight:800;color:#1d4760;overflow-wrap:anywhere;padding:10px 12px;min-height:40px;background:#eef5fa;border:1px solid #dce8f1;border-radius:10px}\n#counts{margin-top:5px}\n#stored{display:block;white-space:normal;overflow-wrap:anywhere;margin-top:8px;padding:9px 11px;background:#f0f7f4;border:1px solid #d9ebe2;border-inline-start:4px solid #4a9d83;border-radius:9px;color:#46665b}\n#masterStatus{white-space:pre-wrap;overflow-wrap:anywhere;padding:9px 10px;background:#f5f8fc;border:1px solid #e4ebf3;border-radius:9px;margin-top:8px}\n#masterCard{border-inline-start:4px solid #2f83a3}\n#masterCard .row{margin-top:10px!important}\n#storageMode{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:9px}\n#storageMode .mode-pill{font-size:10px;border:1px solid #dbe7ef;border-radius:999px;padding:4px 9px;background:#f5f8fb;color:#48627b}\n#storageMode .mode-pill.active{background:#e7f5f0;border-color:#b8dfd0;color:#08744e}\n#profileEditor{display:grid;gap:9px;margin-top:10px}\n.profile-card{border:1px solid #dfe8f0;border-radius:12px;background:#fbfdff;padding:10px}\n.profile-head{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.profile-head strong{font-size:12px;color:#1b3d5b}\n.profile-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:9px}\n.profile-fields label{margin:0;font-size:10.5px}\n.profile-fields .wide{grid-column:1/-1}\n.profile-fields input,.profile-fields select,.profile-fields textarea{font-size:11px;padding:7px 8px}\n.profile-fields textarea{min-height:45px}\n.profile-aliases{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:8px;padding-top:8px;border-top:1px dashed #d9e3ec}\n.profile-aliases label{margin:0;font-size:10px}\n.profile-tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:9px}\n.profile-tools button{min-height:29px;padding:5px 9px;font-size:10px}\n.profile-active{display:flex;align-items:center;gap:6px;font-size:10px;color:#567086}\n.profile-active input{width:14px;height:14px}\n.config-note{padding:8px 10px;border-radius:9px;background:#eef6fa;border:1px solid #dce9f1;color:#50677d;font-size:10.5px;line-height:1.7}\n.output-select-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:end;margin-top:9px}\n.output-select-row label{margin:0}\n.output-select-row button{min-width:125px}\n#masterStatus{font-size:10.5px}\n@media(max-width:520px){.profile-fields,.profile-aliases{grid-template-columns:1fr}.profile-fields .wide{grid-column:auto}.output-select-row{grid-template-columns:1fr}}\n#bar{height:8px;background:#e3ebf2;border-radius:20px;overflow:hidden;margin:10px 0 7px}\n#bar>div{height:100%;width:0;background:linear-gradient(90deg,#168d80,#48a6a0);border-radius:20px;transition:width .25s ease}\n#verifyLink{display:inline-block;margin-top:7px;padding:7px 10px;background:#fff8e8;border:1px solid #f0dfb6;border-radius:8px}\npre{background:#14283d;color:#dceaf4;padding:11px 12px;border-radius:10px;max-height:190px;overflow:auto;font:11.5px/1.8 Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0 0;border:1px solid #253f5a}\n.table{overflow:auto;max-height:260px;border:1px solid #e0e8f0;border-radius:9px}\ntable{border-collapse:separate;border-spacing:0;width:100%;font-size:12px;font-variant-numeric:tabular-nums}\ntd,th{padding:8px 7px;text-align:right;border-bottom:1px solid #e8eef4}\nth{background:#edf4f8;color:#294862;position:sticky;top:0;white-space:nowrap;font-weight:800}\ntr:last-child td{border-bottom:0}\ntbody tr:nth-child(even){background:#fafcff}\n.quotes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:9px}\n.quote{background:#f1f7fa;border:1px solid #e0eaf0;border-radius:10px;padding:10px;overflow-wrap:anywhere}\n.quote strong{display:block;font-size:16px;color:#1b4962;font-variant-numeric:tabular-nums}\n#preview{margin-top:10px}\n#log{min-height:120px}\n#pasteSave{margin-top:4px}\n@media(max-width:520px){.p{width:calc(100vw - 16px);max-height:calc(100vh - 16px);border-radius:15px}.head{padding:13px 14px}.brand-mark{width:39px;height:39px;flex-basis:39px;border-radius:12px}h2{font-size:16px}.head-sub{font-size:10px}main{padding:10px;gap:9px}.card{padding:11px}.g{grid-template-columns:1fr}label.grow{grid-column:auto}input,select,textarea{font-size:16px}.row{gap:6px}.row>button{flex:0 1 auto}nav{gap:4px}nav a,nav button,nav strong{padding:7px 9px}}</style>\n<div class=\"p\" role=\"region\" aria-labelledby=\"panelTitle\" lang=\"fa\" dir=\"rtl\">\n  <header class=\"head\"><div class=\"brand\"><span class=\"brand-mark\" aria-hidden=\"true\">ک</span><div><p class=\"eyebrow\">سامانه استخراج و یکپارچه‌سازی داده‌های مالی · نسخه ۷٫۷٫۰</p><h2 id=\"panelTitle\">استخراج‌گر مالی بورسی مستقل</h2><p class=\"head-sub\">پرتفوی سرمایه‌گذاری · صورت‌های مالی · گزارش‌های بازار</p></div></div><button class=\"x\" id=\"hide\" aria-label=\"بستن پنل\" title=\"بستن پنل\">✕</button></header>\n  <main>\n    <nav id=\"sources\" aria-label=\"بخش‌های استخراج\"></nav>\n    <div class=\"card\">\n      <p class=\"m\" id=\"intro\"></p>\n      <section id=\"symbolPicker\" aria-label=\"انتخاب نماد بر اساس صنعت\">\n        <h3>انتخاب نماد بر اساس صنعت</h3>\n        <p class=\"m\">صنعت را انتخاب کن، سپس یک یا چند نماد را تیک بزن؛ می‌توانی همه نمادهای همان صنعت یا همه صنایع را یک‌جا انتخاب کنی.</p>\n        <div class=\"picker-grid\">\n          <label>دسته‌بندی صنعت<select id=\"industrySelect\"><option value=\"__all__\">همه صنایع</option></select></label>\n          <label>نوع شرکت<select id=\"companyTypeSelect\"><option value=\"all\">همه شرکت‌ها</option><option value=\"holding\">فقط هلدینگ‌ها</option><option value=\"operating\">شرکت‌های عملیاتی / تولیدی</option></select></label>\n          <label class=\"grow\">جست‌وجوی نماد یا نام شرکت<input id=\"symbolSearch\" type=\"search\" placeholder=\"مثلاً شپنا یا پالایش نفت\" autocomplete=\"off\"></label>\n        </div>\n        <div class=\"picker-actions\">\n          <button type=\"button\" class=\"go\" id=\"selectVisibleSymbols\">انتخاب همه این فهرست</button>\n          <button type=\"button\" id=\"selectAllSymbols\">انتخاب همه صنایع</button>\n          <button type=\"button\" class=\"st\" id=\"clearSymbolSelection\">پاک کردن انتخاب‌ها</button>\n          <strong id=\"selectedSymbolCount\" class=\"m\">۰ نماد انتخاب شده</strong>\n        </div>\n        <div id=\"symbolList\" class=\"symbol-list\" role=\"group\" aria-label=\"فهرست نمادهای صنعت\"></div>\n        <p id=\"symbolPickerStatus\" class=\"picker-status\" aria-live=\"polite\"></p>\n      </section>\n      <details id=\"manualSymbolEntry\"><summary>ورود دستی نمادها (روش جایگزین)</summary>\n        <label id=\"symbolsLabel\">نام یا نماد سهم یا صندوق <textarea id=\"syms\" placeholder=\"نمادهای موردنظر را با Enter یا ویرگول جدا کن\"></textarea></label>\n        <div class=\"row\" id=\"symbolActions\"><button type=\"button\" id=\"loadAllSymbols\">همگام‌سازی فهرست با فایل مادر</button><span class=\"m\" id=\"symbolHint\">فهرست پایه از آخرین بکاپ دیتابیس Bours بارگذاری شده است؛ اتصال فایل مادر فهرست را تکمیل می‌کند.</span></div>\n      </details>\n      <label id=\"commodityStandaloneControls\" hidden>نوع صندوق برای استخراج مستقل <select id=\"commodityTypeStandalone\"><option value=\"gold\">صندوق طلا</option><option value=\"silver\">صندوق نقره</option></select></label>\n      <label id=\"marketDateLabel\" hidden>تاریخ شمسی دستی (فقط بدون فایل مادر)<input id=\"marketDate\" placeholder=\"۱۴۰۵/۰۸/۰۳\" dir=\"ltr\"></label>\n      <div id=\"dollarControls\" hidden>\n        <div class=\"g\">\n          <label>از ماه یا تاریخ شمسی<input id=\"usdFrom\" type=\"text\" dir=\"ltr\" placeholder=\"۱۴۰۴/۰۱\" autocomplete=\"off\"></label>\n          <label>تا ماه یا تاریخ شمسی<input id=\"usdTo\" type=\"text\" dir=\"ltr\" placeholder=\"پیش‌فرض ماه جاری\" autocomplete=\"off\"></label>\n        </div>\n        <p class=\"m\">ماه‌های ابتدا و انتها در بازه‌اند. اگر روز اول نرخی نداشته باشد، نرخ بازگشایی اولین روز دارای داده در همان ماه ثبت می‌شود.</p>\n      </div>\n      <details id=\"codalSettings\">\n        <summary>نوع گزارش و تنظیمات کدال</summary>\n        <div id=\"codalControls\" class=\"g\">\n          <label class=\"c\"><input type=\"checkbox\" id=\"cM\" checked> فروش ماهانه شرکت‌های عملیاتی (ن‑۳۰)</label>\n          <label>تعداد ماه<input type=\"number\" id=\"nM\" value=\"24\" min=\"1\"></label>\n          <label class=\"c\"><input type=\"checkbox\" id=\"cF\" checked> سود و زیان و ترازنامه (ن‑۱۰)</label>\n          <label>تعداد دوره اصلی<input type=\"number\" id=\"nF\" value=\"12\" min=\"1\"></label>\n          <label class=\"c grow\"><input type=\"checkbox\" id=\"cSupport\" checked> استخراج خودکار دوره‌های پشتیبان محاسبات (ابتدای دوره، پایان سال قبل، مشابه سال قبل و فصل‌های موردنیاز)</label>\n          <p class=\"m grow\" style=\"margin-top:-5px\">این گزینه به‌صورت پیش‌فرض روشن است. گزارش‌های لازم برای TTM، دوره گردش کالا، وصول مطالبات و مقایسه‌های سالانه به‌صورت هوشمند به فهرست اضافه می‌شوند. هنگام ورود به برنامه، ستون «اول سال مالی» ترازنامه نیز به‌عنوان مانده پایان سال مالی قبل در نظر گرفته می‌شود.</p>\n          <label class=\"c\"><input type=\"checkbox\" id=\"cD\" checked> تقسیم سود مجمع (ن‑۵۲)</label>\n          <label>تعداد سال<input type=\"number\" id=\"nD\" value=\"3\" min=\"1\"></label>\n          <label class=\"c grow\"><input type=\"checkbox\" id=\"cNotes\" checked> گزارش توضیحی / یادداشت درآمد و هزینه (صفحه‌های ۳ تا ۵)</label>\n          <label>تعداد دورهٔ گزارش توضیحی<input type=\"number\" id=\"nNotes\" value=\"1\" min=\"1\" max=\"24\"></label>\n          <label class=\"c\"><input type=\"checkbox\" id=\"cPortfolio\" checked> پرتفوی هلدینگ از گزارش ن‑۳۱ (مسیر جداگانه)</label>\n          <label>تعداد دورهٔ پرتفوی<input type=\"number\" id=\"nPortfolio\" value=\"1\" min=\"1\" max=\"24\"></label>\n          <label>اولویت صورت مالی<select id=\"pref\"><option value=\"audited\">حسابرسی‌شده سپس جدیدترین</option><option value=\"newest\">جدیدترین زمان انتشار</option></select></label>\n          <label>نوع صورت مالی<select id=\"cons\"><option value=\"main\">اصلی</option><option value=\"consolidated\">تلفیقی</option></select></label>\n          <label>فاصلهٔ درخواست‌ها (ثانیه)<input type=\"number\" id=\"dl\" value=\"1.5\" min=\"0.8\" max=\"60\" step=\"0.1\"></label>\n          <label>تلاش مجدد خواندن گزارش<input type=\"number\" id=\"rt\" value=\"2\" min=\"0\" max=\"5\"></label>\n          <label class=\"c grow\"><input type=\"checkbox\" id=\"inc\" checked> فقط موارد جدید (با بکاپ)</label>\n        </div>\n      <details id=\"smartConfigSettings\" class=\"card\">\n        <summary>تنظیمات الگوهای استخراج (بصری)</summary>\n        <p class=\"m\" style=\"margin-top:8px\">کد اطلاعیه، نوع شرکت، اولویت، نام برگه و عنوان ستون‌ها را از فرم‌های زیر تنظیم کنید؛ نیازی به نوشتن یا ویرایش کد JSON نیست.</p>\n        <div class=\"config-note\" style=\"margin-top:8px\">کد اطلاعیه، نوع شرکت، نماد محدودشده و اولویت در انتخاب گزارش اعمال می‌شوند. عبارات برگه و عنوان‌های معادل ستون ذخیره می‌شوند؛ parserهای ثابت فعلی هنوز همه aliasهای سفارشی را اعمال نمی‌کنند.</div>\n        <div id=\"profileEditor\"></div>\n        <div class=\"row\" style=\"margin-top:9px\">\n          <button type=\"button\" class=\"go\" id=\"configSave\">ذخیره تنظیمات بصری</button>\n          <button type=\"button\" id=\"configAdd\">افزودن الگوی جدید</button>\n          <button type=\"button\" id=\"configLoad\">بازخوانی تنظیمات ذخیره‌شده</button>\n        </div>\n        <details style=\"margin-top:9px\">\n          <summary>ورود و خروجی تنظیمات پیشرفته</summary>\n          <div class=\"row\">\n            <button type=\"button\" id=\"configExport\">دانلود تنظیمات</button>\n            <button type=\"button\" id=\"configImport\">ورود تنظیمات از فایل</button>\n            <input type=\"file\" id=\"configFile\" accept=\".json,application/json\" hidden>\n          </div>\n          <p class=\"m\">این قسمت فقط برای انتقال تنظیمات بین مرورگرهاست؛ ویرایش روزمره از فرم بصری بالا انجام می‌شود.</p>\n        </details>\n        <div id=\"configStatus\" class=\"m\" role=\"status\" aria-live=\"polite\" style=\"margin-top:8px\">الگوهای پیش‌فرض آماده‌اند.</div>\n      </details>\n      </details>\n      <details id=\"backupOptions\"><summary>بارگذاری بکاپ برنامه (اختیاری؛ برای ادغام خروجی)</summary>\n        <div class=\"row\"><button id=\"fromFile\">انتخاب فایل JSON</button><button id=\"noBackup\" hidden>کنار گذاشتن بکاپ</button><input type=\"file\" id=\"bk\" accept=\".json,application/json\" hidden></div>\n        <p id=\"backupLabel\" class=\"m\"></p>\n        <label id=\"fillPeriodsLabel\" class=\"c\" hidden><input id=\"fillPeriods\" type=\"checkbox\" checked> اتصال نرخ دلار به همه گزارش‌های مالی در ماه‌های استخراج‌شده</label>\n      </details>\n    </div>\n    <section class=\"card\" id=\"masterCard\" aria-label=\"تنظیمات ذخیره‌سازی و اتصال اختیاری\">\n      <h3>تنظیمات ذخیره‌سازی</h3>\n      <details id=\"storageSettings\" open>\n        <summary>روش کار افزونه</summary>\n        <label class=\"c grow\" style=\"margin-top:10px\"><input type=\"checkbox\" id=\"independentStorageMode\" checked> استخراج مستقل؛ بدون نیاز به اتصال فایل مادر</label>\n        <p class=\"m\">با فعال بودن این گزینه، استخراج و ذخیره نتایج در حافظه محلی افزونه انجام می‌شود و اتصال فایل مادر اجباری نیست. در پایان می‌توانید خروجی سازگار با برنامه را دانلود کنید. با غیرفعال کردن آن، اتصال مستقیم فایل مادر فقط در صورت تمایل شما قابل استفاده است؛ نبود اتصال مانع استخراج نخواهد شد.</p>\n      </details>\n      <div id=\"masterStatus\" class=\"m\">حالت مستقل آماده است؛ برای استخراج نیازی به فایل مادر نیست.</div>\n      <div id=\"storageMode\"><span class=\"mode-pill active\" id=\"standaloneBadge\">استخراج مستقل فعال</span><span class=\"mode-pill\" id=\"masterBadge\">ذخیره مستقیم در فایل مادر</span></div>\n      <div class=\"row\" style=\"margin-top:8px\">\n        <button class=\"go\" id=\"masterChoose\">انتخاب / اتصال فایل مادر</button>\n        <button id=\"masterRefresh\">خواندن مجدد فایل مادر</button>\n        <button id=\"standaloneMode\">ادامه بدون فایل مادر</button>\n      </div>\n      <div class=\"row\" style=\"margin-top:8px\">\n        <button id=\"masterFallbackImport\">بارگذاری بکاپ برای این نشست</button>\n        <input type=\"file\" id=\"masterFallbackFile\" accept=\".json,application/json\" hidden>\n      </div>\n      <p class=\"m\">اتصال فایل در برنامه Bours با اتصال افزونه مستقل است؛ همین فایل بکاپ را باید اینجا هم انتخاب کنید. پس از ذخیره، افزونه فایل را دوباره می‌خواند و اثرانگشت آن را کنترل می‌کند. اتصال فایل به دامنه فعلی مرورگر وابسته است. در حالت مستقل، استخراج بدون نوشتن در فایل انجام می‌شود و خروجی سازگار با برنامه را می‌توانید جداگانه دانلود کنید.</p>\n    </section>\n    <section class=\"card\" aria-label=\"اجرا و وضعیت\">\n      <div class=\"row\"><button class=\"go\" id=\"start\">شروع استخراج</button><button class=\"go\" id=\"resume\" disabled>ادامهٔ استخراج</button><button id=\"restart\" hidden>اجرای تازه</button><button class=\"st\" id=\"stop\" disabled>توقف</button></div>\n      <div class=\"bar\"><div id=\"bar\"></div></div>\n      <div id=\"status\" role=\"status\" aria-live=\"polite\">آماده.</div>\n      <div id=\"counts\" class=\"m\"></div>\n      <a id=\"verifyLink\" target=\"_blank\" rel=\"noopener noreferrer\" hidden>باز کردن صفحهٔ درخواست برای تأیید دستی</a><div class=\"m\" id=\"stored\"></div>\n    </section>\n    <section class=\"card\" aria-labelledby=\"resultsTitle\"><h3 id=\"resultsTitle\">خروجی استخراج</h3>\n      <div id=\"preview\" hidden></div>\n      <div class=\"output-select-row\">\n        <label>نوع فایل خروجی<select id=\"outputFormat\">\n          <option value=\"program\">فایل قابل ورود به برنامه (عملیاتی + هلدینگ)</option>\n          <option value=\"batch\">گزارش‌های عملیاتی (codal-batch)</option>\n          <option value=\"details\">جزئیات هلدینگ و یادداشت‌ها</option>\n          <option value=\"archive\">آرشیو کامل استخراج JSON</option>\n          <option value=\"native\">بکاپ کامل یکپارچه برنامه</option>\n          <option value=\"csv\">CSV نرخ دلار</option>\n        </select></label>\n        <button class=\"go\" id=\"downloadSelectedOutput\">دانلود خروجی</button>\n      </div>\n      <details style=\"margin-top:9px\"><summary>ابزارهای تکمیلی خروجی</summary>\n        <div class=\"row\"><button id=\"copyFinal\">کپی بسته قابل ورود به برنامه</button><button id=\"fileFinal\">دانلود نتیجه خام این بخش</button><button id=\"nativeExport\">دانلود بکاپ کامل یکپارچه</button><button id=\"dlj\">دانلود JSON گزارش‌های اصلی</button><button id=\"detailExport\" hidden>دانلود جزئیات کدال</button><button id=\"csv\" hidden>دانلود CSV نرخ دلار</button><button id=\"openNote\" hidden>خواندن برگه تفسیری باز</button></div>\n      </details>\n    </section>\n    <details class=\"card\" id=\"pasteOptions\" hidden><summary>ورود دستی جدول پرتفوی</summary>\n      <p class=\"m\">جدول پرتفوی بورسی را همراه سرفصل «انتهای دوره» از کدال کپی و در این کادر بچسبان.</p>\n      <div class=\"g\"><label>نماد<input id=\"pasteSymbol\"></label><label>تاریخ پایان دوره<input id=\"pastePeriod\" placeholder=\"۱۴۰۵/۰۷/۳۰\" dir=\"ltr\"></label></div>\n      <label>واحد مبلغ‌های جدول<select id=\"pasteUnit\"><option value=\"million_rial\">میلیون ریال</option><option value=\"rial\">ریال</option></select></label>\n      <label>جدول کپی‌شده<textarea id=\"pastePortfolio\"></textarea></label>\n      <button id=\"pasteSave\">ثبت جدول پرتفوی</button>\n    </details>\n    <details class=\"card\"><summary>گزارش اجرا و ابزارهای بیشتر</summary>\n      <div class=\"row\"><button id=\"fdl\">گزارش خطاها</button><button id=\"test\">تست فهرست کدال</button><button class=\"st\" id=\"clr\">پاک‌کردن نتایج</button></div>\n      <pre id=\"log\"></pre>\n    </details>\n  </main>\n</div>\n";
document.documentElement.appendChild(D);
const R = id => P.querySelector("#" + id);



let I=[], O=false, q="iframe", _={}, U=null, z=Object.create(null), B=[];
const BUILTIN_SYMBOL_CATALOG = [{"symbol":"شبندر","name":"","industry":"پالایش","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":0},{"symbol":"شپنا","name":"پالایش نفت اصفهان","industry":"پالایش","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":1},{"symbol":"شسپا","name":"","industry":"روانکار","isHolding":false,"businessType":"","commodityType":"","sortOrder":2},{"symbol":"سفانو","name":"","industry":"سیمان","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":3},{"symbol":"شراز","name":"","industry":"پالایش","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":4},{"symbol":"فباهنر","name":"صنایع مس شهید باهنر","industry":"مس","isHolding":false,"businessType":"","commodityType":"","sortOrder":5},{"symbol":"شبریز","name":"پالایش نفت تبریز","industry":"پالایش","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":6},{"symbol":"حسینا","name":"","industry":"حمل و نقل","isHolding":false,"businessType":"services","commodityType":"","sortOrder":7},{"symbol":"کگل","name":"","industry":"سنگ آهن","isHolding":false,"businessType":"","commodityType":"","sortOrder":8},{"symbol":"ساروم","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":9},{"symbol":"فولاد","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":10},{"symbol":"تلیسه","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":11},{"symbol":"شنفت","name":"نفت پارس","industry":"روانکار","isHolding":false,"businessType":"","commodityType":"","sortOrder":12},{"symbol":"فملی","name":"ملي‌ صنايع‌ مس‌ ايران‌","industry":"مس","isHolding":false,"businessType":"","commodityType":"","sortOrder":13},{"symbol":"ومعادن","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"","commodityType":"","sortOrder":14},{"symbol":"شاملا","name":"","industry":"شوینده","isHolding":false,"businessType":"","commodityType":"","sortOrder":15},{"symbol":"سصوفی","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":16},{"symbol":"زشگزا","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":17},{"symbol":"سنیر","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":18},{"symbol":"سمازن","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":19},{"symbol":"زملارد","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":20},{"symbol":"فزر","name":"","industry":"فلزات ارزشمند","isHolding":false,"businessType":"","commodityType":"","sortOrder":21},{"symbol":"کچاد","name":"","industry":"سنگ آهن","isHolding":false,"businessType":"","commodityType":"","sortOrder":22},{"symbol":"غکورش","name":"","industry":"روغن خوراکی","isHolding":false,"businessType":"","commodityType":"","sortOrder":23},{"symbol":"پیزد","name":"","industry":"لاستیک","isHolding":false,"businessType":"","commodityType":"","sortOrder":24},{"symbol":"زگلدشت","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":25},{"symbol":"سقاين","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":26},{"symbol":"دسبحان","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":27},{"symbol":"غگلپا","name":"","industry":"محصولات لبنی","isHolding":false,"businessType":"","commodityType":"","sortOrder":28},{"symbol":"شتران","name":"","industry":"پالایش","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":29},{"symbol":"کنور","name":"","industry":"سنگ آهن","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":30},{"symbol":"شکام","name":"","industry":"شوینده","isHolding":false,"businessType":"","commodityType":"","sortOrder":31},{"symbol":"آردینه","name":"","industry":"غذایی","isHolding":false,"businessType":"","commodityType":"","sortOrder":32},{"symbol":"شبهرن","name":"","industry":"روانکار","isHolding":false,"businessType":"","commodityType":"","sortOrder":33},{"symbol":"شرانل","name":"","industry":"روانکار","isHolding":false,"businessType":"","commodityType":"","sortOrder":34},{"symbol":"سمتاز","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":35},{"symbol":"سشرق","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":36},{"symbol":"ارفع","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":37},{"symbol":"فغدیر","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":38},{"symbol":"فسبزوار","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"","commodityType":"","sortOrder":39},{"symbol":"زقیام","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":40},{"symbol":"زمگسا","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":41},{"symbol":"زشریف","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":42},{"symbol":"زبینا","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":43},{"symbol":"زفکا","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":44},{"symbol":"پاسا","name":"","industry":"لاستیک","isHolding":false,"businessType":"","commodityType":"","sortOrder":45},{"symbol":"پکرمان","name":"","industry":"لاستیک","isHolding":false,"businessType":"","commodityType":"","sortOrder":46},{"symbol":"پکویر","name":"","industry":"لاستیک","isHolding":false,"businessType":"","commodityType":"","sortOrder":47},{"symbol":"کاسپین","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":48},{"symbol":"شبصیر","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":49},{"symbol":"کگهر","name":"","industry":"سنگ آهن","isHolding":false,"businessType":"","commodityType":"","sortOrder":50},{"symbol":"سفارس","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"","commodityType":"","sortOrder":51},{"symbol":"غشاذر","name":"","industry":"محصولات لبنی","isHolding":false,"businessType":"","commodityType":"","sortOrder":52},{"symbol":"غشصفا","name":"","industry":"محصولات لبنی","isHolding":false,"businessType":"","commodityType":"","sortOrder":53},{"symbol":"غگلستا","name":"","industry":"محصولات لبنی","isHolding":false,"businessType":"","commodityType":"","sortOrder":54},{"symbol":"غشان","name":"","industry":"محصولات لبنی","isHolding":false,"businessType":"","commodityType":"","sortOrder":55},{"symbol":"هرمز","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"","commodityType":"","sortOrder":56},{"symbol":"کاوه","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":57},{"symbol":"سیسکو","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"","commodityType":"","sortOrder":58},{"symbol":"فرود","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"","commodityType":"","sortOrder":59},{"symbol":"شدوص","name":"","industry":"دوده","isHolding":false,"businessType":"","commodityType":"","sortOrder":60},{"symbol":"شصدف","name":"","industry":"دوده","isHolding":false,"businessType":"","commodityType":"","sortOrder":61},{"symbol":"شکربن","name":"","industry":"دوده","isHolding":false,"businessType":"","commodityType":"","sortOrder":62},{"symbol":"حتاید","name":"","industry":"حمل و نقل","isHolding":false,"businessType":"services","commodityType":"","sortOrder":63},{"symbol":"حپارسا","name":"","industry":"حمل و نقل","isHolding":false,"businessType":"services","commodityType":"","sortOrder":64},{"symbol":"حخزر","name":"","industry":"حمل و نقل","isHolding":false,"businessType":"services","commodityType":"","sortOrder":65},{"symbol":"فخاس","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":66},{"symbol":"غدانه","name":"","industry":"روغن خوراکی","isHolding":false,"businessType":"","commodityType":"","sortOrder":67},{"symbol":"چخزر","name":"","industry":"صنایع چوب","isHolding":false,"businessType":"","commodityType":"","sortOrder":68},{"symbol":"زکشت","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"","commodityType":"","sortOrder":69},{"symbol":"سهگمت","name":"","industry":"سیمان","isHolding":false,"businessType":"","commodityType":"","sortOrder":70},{"symbol":"عیار","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"gold","sortOrder":71},{"symbol":"جواهر","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"gold","sortOrder":72},{"symbol":"طلا","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"gold","sortOrder":73},{"symbol":"نقران","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"silver","sortOrder":74},{"symbol":"سیمین","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"silver","sortOrder":75},{"symbol":"نقرابی","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"silver","sortOrder":76},{"symbol":"تاصیکو","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":77},{"symbol":"سیمانو","name":"","industry":"صندوق‌های کالایی","isHolding":false,"businessType":"commodity_fund","commodityType":"other","sortOrder":78},{"symbol":"تابان","name":"گروه پتروشيمي تابان فردا","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":79},{"symbol":"حکشتی","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":80},{"symbol":"صبا","name":"گروه مالي صبا تامين","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":81},{"symbol":"اروند","name":"پتروشيمي اروند","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":82},{"symbol":"تاپيکو","name":"سرمايه گذاري نفت و گاز و پتروشيمي تامين","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":83},{"symbol":"سرود","name":"سیمان شاهرود","industry":"سیمان","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":84},{"symbol":"سباقر","name":"","industry":"سیمان","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":85},{"symbol":"زدشت","name":"","industry":"زراعت و دامی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":86},{"symbol":"شستا","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":87},{"symbol":"دفارا","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":88},{"symbol":"درهآور","name":"داروئی ره آورد تامین","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":89},{"symbol":"دپارس","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":90},{"symbol":"دابور","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":91},{"symbol":"ددام","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":92},{"symbol":"دفرا","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":93},{"symbol":"دبالک","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":94},{"symbol":"دشیمی","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":95},{"symbol":"بیوتیک","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":96},{"symbol":"دعبید","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":97},{"symbol":"دشیری","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":98},{"symbol":"نان","name":"","industry":"غذایی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":99},{"symbol":"دارو","name":"","industry":"دارویی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":100},{"symbol":"شفام","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":101},{"symbol":"شیران","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":102},{"symbol":"شجم","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":103},{"symbol":"جم پیلن","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":104},{"symbol":"مارون","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":105},{"symbol":"جم","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":106},{"symbol":"شاراک","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":107},{"symbol":"نوری","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":108},{"symbol":"آریا","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":109},{"symbol":"شگویا","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":110},{"symbol":"پارس","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":111},{"symbol":"شگستر","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":112},{"symbol":"بوعلی","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":113},{"symbol":"سپاها","name":"","industry":"سیمان","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":114},{"symbol":"فسازان","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":115},{"symbol":"فوکا","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":116},{"symbol":"فجر","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":117},{"symbol":"فساپ","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":118},{"symbol":"فسپا","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":119},{"symbol":"فنورد","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":120},{"symbol":"فروس","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":121},{"symbol":"فصبا","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":122},{"symbol":"فخوز","name":"","industry":"صنعت آهن و فولاد","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":123},{"symbol":"شغدیر","name":"","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":124},{"symbol":"وپخش","name":"","industry":"هلدینگ و شرکت‌های سرمایه‌گذاری","isHolding":true,"businessType":"holding","commodityType":"","sortOrder":125},{"symbol":"زاگروس","name":"پتروشيمي زاگرس","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":126},{"symbol":"شفن","name":"پتروشيمي فن آوران","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":127},{"symbol":"شخارک","name":"پتروشيمي خارک","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":128},{"symbol":"خراسان","name":"پتروشيمي خراسان","industry":"پتروشیمی","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":129},{"symbol":"سشمال","name":"","industry":"سیمان","isHolding":false,"businessType":"manufacturing","commodityType":"","sortOrder":130}];
let symbolCatalog = BUILTIN_SYMBOL_CATALOG.slice();
const selectedSymbolSet = new Map();
let symbolIndustryFilter = "__all__";
let symbolCompanyTypeFilter = "all";
let symbolSearchText = "";


function Y(e,t){const n=(new Date).toLocaleTimeString("fa-IR"),o="err"===t?"❌ ":"warn"===t?"⚠️ ":"ok"===t?"✅ ":"• ",l=R("log");l.textContent+=`[${n}] ${o}${e}\n`,l.scrollTop=l.scrollHeight}const J=e=>{R("status").textContent=e},H=(e,t)=>{R("bar").style.width=t?Math.round(e/t*100)+"%":"0"};function codalDownloadLabel(){
    const hasMain = I.some(item => item.kind !== "portfolio");
    const hasPortfolio = I.some(item => item.kind === "portfolio");
    return !hasMain && hasPortfolio ? "دانلود JSON پرتفوی ذخیره‌شده" : "دانلود JSON گزارش‌های اصلی";
}
function V(){
    if(mode!=="codal")return;
    const counts={monthly:0,pl:0,bs:0,div:0,notes:0,portfolio:0};
    I.forEach(item=>{counts[item.kind]=(counts[item.kind]||0)+1;});
    const location = masterConfigured
        ? "فایل مادر متصل است."
        : "فقط در حافظه محلی افزونه ذخیره شده؛ فایل مادر متصل نیست و هنوز وارد بکاپ اصلی نشده است.";
    R("stored").textContent=`ذخیره محلی افزونه: ${I.length} مورد (گزارش ماهانه ${counts.monthly} · سود و زیان ${counts.pl} · ترازنامه ${counts.bs} · تقسیم سود ${counts.div} · یادداشت ${counts.notes} · پرتفوی ${counts.portfolio}). ${location}`;
    R("dlj").textContent=codalDownloadLabel();
}function W(busy) {
    O = busy;
    for (const id of ["start", "resume", "restart", "loadAllSymbols", "industrySelect", "symbolSearch", "selectVisibleSymbols", "selectAllSymbols", "clearSymbolSelection", "openNote", "test", "clr", "fromFile", "noBackup", "dlj", "csv", "usdFrom", "usdTo", "fillPeriods", "detailExport", "pasteSave", "copyFinal", "fileFinal", "nNotes"]) R(id).disabled = busy;
    R("symbolPicker").querySelectorAll("input,button,select").forEach(control => { control.disabled = busy; });
    R("syms").disabled = busy;
    R("loadAllSymbols").disabled = busy || !backup;
    R("stop").disabled = !busy;
    if (!busy) updateActions(activeState, requestQueue.gate);
}
function K(){return{notes:R("cNotes").checked,notesCount:Math.min(24,Math.max(1,Math.trunc(+R("nNotes").value)||1)),portfolio:R("cPortfolio").checked,portfolioCount:Math.min(24,Math.max(1,Math.trunc(+R("nPortfolio").value)||1)),monthly:R("cM").checked,monthlyCount:Math.max(1,+R("nM").value||24),fin:R("cF").checked,finCount:Math.max(1,+R("nF").value||12),autoSupport:R("cSupport").checked,div:R("cD").checked,divCount:Math.max(1,+R("nD").value||3),cons:R("cons").value,delay:Math.max(.8,Math.min(60,+R("dl").value||1.5)),incremental:R("inc").checked,pref:R("pref").value,retries:Math.max(0,Math.min(5,Math.trunc(+R("rt").value)||0))}}function X(){return[...new Set(R("syms").value.split(/[\n,،;]+/).map(e=>e.trim()).filter(Boolean))].map(e=>({symbol:e,codal:r(e),name:z[r(e)]?.name||"",have:z[r(e)]||null}))}async function G(e,t=0){if("iframe"===q){const n=function(e){if(_[e])try{_[e].remove()}catch(e){}const t=document.createElement("iframe");return t.style.cssText="position:fixed;left:-20000px;top:0;width:1300px;height:900px;border:0;opacity:0;pointer-events:none",document.body.appendChild(t),_[e]=t,t}(t);return n.src=e,n.contentWindow}if(!U||U.closed){if(U=window.open(e,"cbc_work","width=1000,height=700"),!U)throw new Error("پاپ‌آپ بلاک شد؛ اجازه‌ی پاپ‌آپ برای codal.ir را بده و دوباره شروع کن")}else U.location.href=e;return U}function Q(){if(Object.keys(_).forEach(e=>{try{_[e].remove()}catch(e){}}),_={},U&&!U.closed)try{U.close()}catch(e){}U=null}

// Every extractor-initiated HTTP request or report navigation uses this queue.
const requestPolicy = {
    defaultGap: 1500, minGap: 800, maxGap: 60000, timeout: 25000, maxRateRetries: 2,
    maxNetworkRetries: 1, backoff: 5000, maxBackoff: 60000, cacheLimit: 20,
};

class RequestFailure extends Error {
    constructor(code, message, details = {}) {
        super(message);
        this.code = code;
        Object.assign(this, details);
    }
}

function retryAfter(value, now) {
    if (!value) return 0;
    const seconds = /^\d+$/.test(value.trim()) ? Number(value) : NaN;
    const date = Number.isFinite(seconds) ? now + seconds * 1000 : Date.parse(value);
    return Number.isFinite(date) ? Math.max(0, date - now) : 0;
}

function ratePage(body) {
    return /(?:too many requests|تعداد درخواست.{0,40}بیش از حد)/i.test(body.slice(0, 3000));
}

function accessPage(body, url) {
    if (/\/(?:captcha|challenge|accessdenied)(?:[/?#]|$)/i.test(url || "")) return true;
    const html = /^\s*</.test(body);
    return /request rejected|general error detected|too many requests|access denied|دسترسی شما.{0,30}مسدود|تعداد درخواست.{0,40}بیش از حد/i
        .test(body.slice(0, 3000)) ||
        (html && /<(?:title|h1)[^>]*>[^<]*(?:captcha|forbidden|کپچا|تأیید امنیتی)|(?:id|class)=["'][^"']*(?:captcha-container|g-recaptcha|cf-challenge|h-captcha)/i.test(body));
}

function createRequestQueue({
    policy = requestPolicy,
    transport = (...args) => fetch(...args),
    now = Date.now,
    save = async () => {},
    status = () => {},
} = {}) {
    let tail = Promise.resolve();
    let gate = null;
    let stopped = false;
    let nextAt = 0;
    let controller;
    const cache = new Map();
    const pending = new Map();
    let gap = policy.defaultGap;
    let verifiedResponse;

    function check() {
        if (stopped) throw new RequestFailure("stopped", "عملیات به درخواست کاربر متوقف شد.");
    }

    async function waitUntil(time) {
        while (now() < time) {
            check();
            await new Promise(resolve => setTimeout(resolve, Math.min(time - now(), 200)));
        }
        check();
    }

    async function setGate(value) {
        gate = value;
        await save(gate);
    }

    const blocked = () => new RequestFailure(gate.code, gate.message, {gate});
    const descriptor = (url, opts) => ({
        url, format: opts.format || "json", shape: opts.shape || "", credentials: opts.credentials || "same-origin",
    });

    function validShape(data, shape) {
        if (!data || typeof data !== "object") return false;
        if (shape === "codalCompanies") return Array.isArray(data);
        if (shape === "Letters") return Array.isArray(data.Letters ?? data.letters);
        if (shape === "instrumentHistory") return Object.hasOwn(data, "instrumentHistory") &&
            (data.instrumentHistory === null || typeof data.instrumentHistory === "object");
        if (shape === "instrumentShareChange") return Array.isArray(data.instrumentShareChange ?? data.instrumentShareChanges);
        if (["closingPriceInfo", "etf", "instrumentInfo", "instrumentStatistic"].includes(shape))
            return Object.hasOwn(data, shape) && (data[shape] === null || (typeof data[shape] === "object" && !Array.isArray(data[shape])));
        return !shape || Array.isArray(data[shape]);
    }

    async function attempt(probe) {
        controller = new AbortController();
        let timedOut = false;
        const timer = setTimeout(() => { timedOut = true; controller.abort(); }, policy.timeout);
        try {
            const response = await transport(probe.url, {
                credentials: probe.credentials, signal: controller.signal, cache: "no-store",
                headers: {Accept: probe.format === "html"
                    ? "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
                    : "application/json"},
            });
            if (response.status === 429) {
                throw new RequestFailure("rate", "سرور درخواست‌ها را محدود کرده است (HTTP 429).", {
                    retryAfter: retryAfter(response.headers.get("Retry-After"), now()),
                });
            }
            if ([401, 403, 407, 451].includes(response.status)) {
                throw new RequestFailure("access", "سرور دسترسی را مسدود کرده است (HTTP " + response.status + ").");
            }
            const body = await response.text();
            check();
            if (ratePage(body)) {
                throw new RequestFailure("rate", "محدودیت درخواست در پاسخ سرور شناسایی شد.", {
                    retryAfter: retryAfter(response.headers.get("Retry-After"), now()),
                });
            }
            if (accessPage(body, response.url)) {
                throw new RequestFailure("access", "صفحهٔ تأیید امنیتی یا مسدودسازی شناسایی شد.");
            }
            if ([502, 503, 504].includes(response.status)) {
                throw new RequestFailure("server", "سرور موقتاً در دسترس نیست (HTTP " + response.status + ").");
            }
            if (!response.ok) throw new RequestFailure("http", "خطای HTTP " + response.status, {status: response.status});
            if (!body.trim()) throw new RequestFailure("invalid", "پاسخ سرور خالی است.");
            if (probe.format === "html") {
                if (!/^\s*</.test(body)) throw new RequestFailure("invalid", "پاسخ صفحه HTML معتبر نیست.");
                return body;
            }
            let data;
            try {
                // TSETMC insCode values can exceed Number.MAX_SAFE_INTEGER.
                // Preserve the exact decimal digits before JSON.parse rounds them.
                if (probe.shape === "instrumentSearch") {
                    const losslessBody = body.replace(/("insCode"\s*:\s*)(\d{10,25})(?=\s*[,}])/g, '$1"$2"');
                    data = JSON.parse(losslessBody);
                } else {
                    data = JSON.parse(body);
                }
            }
            catch {
                // Codal may ignore content negotiation and return its XML DTO.
                // Parse that response instead of treating a valid filing list as a failure.
                if (probe.shape === "Letters" && /^\s*</.test(body)) {
                    const xml = new DOMParser().parseFromString(body, "application/xml");
                    if (!xml.querySelector("parsererror")) {
                        const elements = [...xml.getElementsByTagName("*")];
                        const read = (node, name) => elementsOf(node, name)?.textContent?.trim() || "";
                        const elementsOf = (node, name) => [...node.getElementsByTagName("*")]
                            .find(element => element.localName === name) || null;
                        const letterNodes = elements.filter(element => element.localName === "CodalLetterHeaderDto");
                        if (letterNodes.length) {
                            const numeric = name => {
                                const value = read(xml, name);
                                return value && Number.isFinite(Number(value)) ? Number(value) : undefined;
                            };
                            data = {
                                Letters: letterNodes.map(node => ({
                                    Title: read(node, "Title"), Url: read(node, "Url"),
                                    Symbol: read(node, "Symbol"), CompanyName: read(node, "CompanyName"),
                                    LetterCode: read(node, "LetterCode"),
                                    PublishDateTime: read(node, "PublishDateTime"),
                                    SentDateTime: read(node, "SentDateTime"),
                                    TracingNo: read(node, "TracingNo"),
                                })),
                                Page: numeric("Page"), Total: numeric("Total"),
                            };
                        }
                    }
                }
                if (!data) throw new RequestFailure("invalid", "پاسخ سرور JSON/XML قابل‌خواندن نیست.");
            }
            if (!validShape(data, probe.shape)) throw new RequestFailure("invalid", "ساختار پاسخ API معتبر نیست (" + probe.shape + ").");
            return data;
        } catch (error) {
            check();
            if (error instanceof RequestFailure) throw error;
            throw new RequestFailure(timedOut ? "timeout" : "network", timedOut
                ? "زمان انتظار پاسخ سرور تمام شد."
                : "خطای شبکه یا دسترسی مرورگر به API (" + new URL(probe.url).hostname + ").");
        } finally {
            clearTimeout(timer);
            controller = null;
        }
    }

    function enqueue(task) {
        const operation = tail.then(task);
        tail = operation.catch(() => {});
        return operation;
    }

    async function execute(probe, manualProbe) {
        let rates = gate?.code === "rate" ? gate.attempts || 0 : 0;
        let networkRetries = 0;
        for (;;) {
            await waitUntil(Math.max(nextAt, gate?.until || 0));
            nextAt = now() + gap;
            try {
                const data = await attempt(probe);
                if (gate) await setGate(null);
                return data;
            } catch (error) {
                if (error.code === "access") {
                    await setGate({code: "access", probe, message: error.message, until: 0});
                    throw blocked();
                }
                if (error.code === "rate") {
                    rates++;
                    const backoff = Math.min(policy.maxBackoff, policy.backoff * 2 ** Math.min(rates - 1, 12));
                    const until = now() + Math.max(error.retryAfter || 0, backoff);
                    await setGate({code: "rate", probe, until, attempts: rates, message: error.message});
                    if (manualProbe || rates > policy.maxRateRetries) throw blocked();
                    status("محدودیت ۴۲۹. صف تا " + new Date(until).toLocaleTimeString("fa-IR") + " متوقف است.");
                    continue;
                }
                if (!manualProbe && !gate && ["network", "timeout", "server"].includes(error.code) && networkRetries < policy.maxNetworkRetries) {
                    networkRetries++;
                    nextAt = Math.max(nextAt, now() + policy.backoff);
                    continue;
                }
                throw error;
            }
        }
    }

    const keyFor = probe => JSON.stringify(probe);
    function remember(key, data) {
        cache.set(key, data);
        if (cache.size > policy.cacheLimit) cache.delete(cache.keys().next().value);
    }

    return {
        configure(value) { gap = Math.max(policy.minGap, Math.min(policy.maxGap, value)); },
        restore(value) { gate = value; stopped = false; verifiedResponse = null; },
        stop() { stopped = true; controller?.abort(); },
        clearCache() { cache.clear(); },
        check,
        get gate() { return gate; },
        request(url, options = {}) {
            const probe = descriptor(url, options);
            const key = keyFor(probe);
            if (pending.has(key)) return pending.get(key);
            const promise = enqueue(async () => {
                check();
                if (gate) throw blocked();
                if (verifiedResponse?.key === key) {
                    const {data} = verifiedResponse;
                    verifiedResponse = null;
                    if (options.cache !== false) remember(key, data);
                    return data;
                }
                if (options.cache !== false && cache.has(key)) return cache.get(key);
                const data = await execute(probe, false);
                if (options.cache !== false) remember(key, data);
                return data;
            });
            pending.set(key, promise);
            const remove = () => pending.delete(key);
            promise.then(remove, remove);
            return promise;
        },
        verify(extra = null) {
            return enqueue(async () => {
                check();
                if (!gate) return;
                if (gate.until > now()) throw new RequestFailure("rate", "زمان مجاز تلاش دوباره: " +
                    new Date(gate.until).toLocaleString("fa-IR"), {gate});
                const probe = gate.probe;
                const data = await execute(probe, true);
                if (extra) {
                    const check = descriptor(extra.url, extra.options);
                    try { await execute(check, true); }
                    catch (error) {
                        if (!gate) await setGate({
                            code: "access", probe: check, until: 0,
                            message: "دسترسی عادی به API هنوز تأیید نشده است.",
                        });
                        throw error;
                    }
                }
                verifiedResponse = {key: keyFor(probe), data};
            });
        },
        navigation(action) {
            return enqueue(async () => {
                if (gate) throw blocked();
                await waitUntil(nextAt);
                nextAt = now() + gap;
                return action();
            });
        },
        suspend(url, options = {}) {
            return enqueue(async () => {
                const rate = options.rate === true;
                await setGate({
                    code: rate ? "rate" : "access", until: rate ? now() + policy.backoff : 0,
                    message: rate ? "محدودیت درخواست در صفحهٔ گزارش شناسایی شد." : "صفحهٔ تأیید امنیتی یا مسدودسازی شناسایی شد.",
                    probe: descriptor(url, options),
                });
                throw blocked();
            });
        },
    };
}

const dbName = "cbc_runner";
const stateStore = "extractorState";
const isTsetmc = /(^|\.)tsetmc\.com$/.test(location.hostname);
const requestedMissionMode = new URLSearchParams(location.search).get("boursMode");
let mode = /(^|\.)codal\.ir$/.test(location.hostname) ? "codal"
    : isTsetmc ? (requestedMissionMode === "market" ? "market" : "commodity")
    : (requestedMissionMode === "dollar" ? "dollar" : "gold");
const isTgju = /(^|\.)tgju\.org$/.test(location.hostname);
const runKey = () => mode === "dollar" ? "dollarRun" : mode === "commodity" ? "commodityRun" : "run";
const backupKey = () => "backup";
let db;
let activeState = null;
let stopRequested = false;
let backup = null;
let masterConfigured = false;
// Independent extraction is the default even when an old browser session had a master handle.
// Direct master-file sync is opt-in and must never gate the extractor.
let standaloneMode = localStorage.getItem("cbcIndependentMode") !== "0";
let masterFingerprint = null;
let masterFileName = "";
let masterSyncTimer = null;
let masterSyncPending = false;
let masterSyncPromise = null;

// Console edition: direct File System Access API; no extension runtime required.
const consoleMasterDbName = "cbc_console_master_v1";
let consoleMasterHandle = null;
function openConsoleMasterDb() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(consoleMasterDbName, 1);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains("handles")) request.result.createObjectStore("handles");
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("بازکردن حافظه فایل مادر ناموفق بود."));
    });
}
async function consoleMasterDbGet(key) {
    const database = await openConsoleMasterDb();
    try {
        return await new Promise((resolve, reject) => {
            const request = database.transaction("handles", "readonly").objectStore("handles").get(key);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } finally { database.close(); }
}
async function consoleMasterDbPut(key, value) {
    const database = await openConsoleMasterDb();
    try {
        await new Promise((resolve, reject) => {
            const tx = database.transaction("handles", "readwrite");
            tx.objectStore("handles").put(value, key);
            tx.oncomplete = resolve;
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error || new Error("ذخیره شناسه فایل مادر ناموفق بود."));
        });
    } finally { database.close(); }
}
async function consoleMasterDbDelete(key) {
    const database = await openConsoleMasterDb();
    try {
        await new Promise((resolve, reject) => {
            const tx = database.transaction("handles", "readwrite");
            tx.objectStore("handles").delete(key);
            tx.oncomplete = resolve;
            tx.onerror = () => reject(tx.error);
        });
    } finally { database.close(); }
}
function validateConsoleMaster(data) {
    if (!data || typeof data !== "object" || Array.isArray(data) ||
        !data.stocks || typeof data.stocks !== "object" || Array.isArray(data.stocks)) {
        throw new Error("ساختار فایل باید شامل فیلد stocks با فهرست نمادها باشد.");
    }
    // Older Bours backups are accepted and upgraded in memory; missing optional
    // containers are initialized so the standalone extractor can still merge safely.
    const defaults = {
        industries: [], portfolio: [], portfolioAssets: [], goldMarket: {}, goldFunds: [],
        valueChains: [], formulas: [], settings: [], fundamentalValueConfig: {},
        valueChainWeights: {}, valueChainSelectedKeys: [], valueChainDirections: {},
        managerRecommendations: {}, layout: {}, rawMapping: {}
    };
    for (const [key, value] of Object.entries(defaults)) {
        if (data[key] == null) data[key] = Array.isArray(value) ? [] : {...value};
        const expectedArray = Array.isArray(value);
        if (expectedArray ? !Array.isArray(data[key]) :
            (!data[key] || typeof data[key] !== "object" || Array.isArray(data[key]))) {
            throw new Error(`ساختار فایل مادر در فیلد «${key}» معتبر نیست.`);
        }
    }
    if (!Number.isFinite(Number(data.formulaSchemaVersion))) data.formulaSchemaVersion = 1;
    return true;
}
async function consoleMasterHash(text) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(digest)].map(value => value.toString(16).padStart(2, "0")).join("");
}
async function consoleMasterGetHandle() {
    if (!consoleMasterHandle) consoleMasterHandle = await consoleMasterDbGet("masterHandle") || null;
    return consoleMasterHandle;
}
async function consoleMasterRead() {
    const handle = await consoleMasterGetHandle();
    if (!handle) return {ok:false, code:"not-configured", message:"فایل مادر هنوز انتخاب نشده است."};
    const permission = await handle.queryPermission({mode:"readwrite"});
    if (permission !== "granted") return {ok:false, code:"permission-required", name:handle.name, permission};
    const file = await handle.getFile();
    const text = await file.text();
    let data;
    try { data = JSON.parse(text); } catch { throw new Error("فایل مادر JSON معتبر نیست؛ فایل تغییر نکرد."); }
    validateConsoleMaster(data);
    return {ok:true, data, text, fingerprint:await consoleMasterHash(text), name:handle.name, size:file.size, lastModified:file.lastModified};
}
async function masterRequest(type, payload = {}) {
    try {
        const handle = await consoleMasterGetHandle();
        if (type === "STATUS") {
            if (!handle) return {ok:true, configured:false};
            return {ok:true, configured:true, name:handle.name, permission:await handle.queryPermission({mode:"readwrite"}), managerOpen:true};
        }
        if (type === "REMOVE_HANDLE") {
            consoleMasterHandle = null;
            await consoleMasterDbDelete("masterHandle");
            return {ok:true};
        }
        if (!handle) return {ok:false, code:"not-configured", message:"فایل مادر انتخاب نشده است. از دکمه انتخاب فایل مادر استفاده کن."};
        if (type === "GET") return await consoleMasterRead();
        if (type === "SAVE") {
            validateConsoleMaster(payload.data);
            const current = await consoleMasterRead();
            if (!current.ok) return current;
            if (payload.expectedFingerprint && current.fingerprint !== payload.expectedFingerprint) {
                return {ok:false, code:"conflict", fingerprint:current.fingerprint, name:handle.name, message:"فایل مادر خارج از ابزار تغییر کرده است؛ نسخه تازه دوباره خوانده می‌شود."};
            }
            const output = JSON.stringify(payload.data, null, 2);
            let writable;
            try {
                writable = await handle.createWritable({keepExistingData:false});
                await writable.write(output);
                await writable.close();
                writable = null;
            } catch (error) {
                try { await writable?.abort(); } catch {}
                if (error?.name === "NotAllowedError" || error?.name === "SecurityError") return {ok:false, code:"permission-required", name:handle.name, permission:"prompt", message:"مجوز نوشتن فایل مادر دوباره لازم است؛ دکمه انتخاب/اتصال فایل مادر را بزن."};
                throw error;
            }
            // A successful close is not enough for a user-facing "saved" state.
            // Re-open the exact handle and verify both JSON validity and byte fingerprint.
            const writtenFile = await handle.getFile();
            const writtenText = await writtenFile.text();
            const writtenHash = await consoleMasterHash(writtenText);
            const expectedHash = await consoleMasterHash(output);
            if (writtenHash !== expectedHash) throw new Error("نوشتن فایل پایان یافت، اما بازخوانی فایل با دادهٔ ارسالی یکسان نیست؛ ذخیره تأیید نشد.");
            let verifiedData;
            try { verifiedData = JSON.parse(writtenText); }
            catch { throw new Error("فایل پس از ذخیره JSON معتبر نیست؛ ذخیره تأیید نشد."); }
            validateConsoleMaster(verifiedData);
            return {ok:true, name:handle.name, fingerprint:writtenHash, savedAt:new Date().toISOString(), bytes:new TextEncoder().encode(writtenText).length, verified:true};
        }
        return {ok:false, code:"unknown-message", message:"درخواست فایل مادر شناخته نشد."};
    } catch (error) {
        return {ok:false, code:"error", message:error?.message || String(error)};
    }
}

function chooseConsoleMasterFromGesture() {
    if (!window.showOpenFilePicker) {
        return Promise.reject(new Error("انتخاب فایل مادر در این مرورگر پشتیبانی نمی‌شود؛ از «بارگذاری بکاپ برای این نشست» استفاده کن."));
    }
    // Call the picker before the first await so Chrome receives the click's
    // transient user activation. This also avoids reusing stale file handles.
    const pickerPromise = window.showOpenFilePicker({
        multiple:false,
        types:[{description:"بکاپ کامل برنامه (JSON)", accept:{"application/json":[".json"]}}]
    });
    return pickerPromise.then(async picked => {
        const handle = picked && picked[0];
        if (!handle) throw new Error("فایلی انتخاب نشد.");
        const permission = await handle.requestPermission({mode:"readwrite"});
        if (permission !== "granted") throw new Error("مجوز خواندن و نوشتن فایل مادر داده نشد.");
        const file = await handle.getFile();
        let data;
        try { data = JSON.parse(await file.text()); } catch { throw new Error("فایل انتخابی JSON معتبر نیست."); }
        validateConsoleMaster(data);
        consoleMasterHandle = handle;
        await consoleMasterDbPut("masterHandle", handle);
        return handle;
    });
}

function updateMasterStatus(message, kind = "info") {
    const node = R("masterStatus");
    if (!node) return;
    node.textContent = message;
    node.style.color = kind === "ok" ? "#08744e" : kind === "warn" ? "#9a5b00" : kind === "err" ? "#a12626" : "";
}
function updateStorageModeUi() {
    const standalone = !!standaloneMode;
    R("standaloneBadge")?.classList.toggle("active", standalone);
    R("masterBadge")?.classList.toggle("active", !standalone && !!masterConfigured && !!masterFingerprint);
    if (R("independentStorageMode")) R("independentStorageMode").checked = standalone;
    if (R("masterRefresh")) R("masterRefresh").disabled = standalone || !masterConfigured;
    if (R("standaloneMode")) R("standaloneMode").disabled = standalone;
}

async function cacheMasterBackup(data) {
    try { await statePut(backupKey(), data); }
    catch (error) { Y("فایل مادر ذخیره شد، اما حافظه موقت این سایت به‌روزرسانی نشد: " + (error?.message || error), "warn"); }
}

async function refreshMasterFromDisk() {
    if (standaloneMode) {
        masterConfigured = false;
        masterFingerprint = null;
        updateMasterStatus("حالت مستقل فعال است. فایل مادر اختیاری است؛ نتایج را می‌توانید به‌صورت فایل قابل ورود به برنامه دانلود کنید.", "ok");
        updateStorageModeUi();
        return false;
    }
    const result = await masterRequest("GET");
    if (result?.ok) {
        masterConfigured = true;
        masterFingerprint = result.fingerprint;
        masterFileName = result.name || "فایل مادر";
        backup = result.data;
        await cacheMasterBackup(backup);
        updateMasterStatus(`فایل مادر متصل است: ${masterFileName}\nوضعیت: آماده خواندن و ذخیره مستقیم\nحجم: ${(result.size / 1024 / 1024).toFixed(2)} مگابایت`, "ok");
        showBackup(`فایل مادر: ${masterFileName}`);
        const summary = R("backupOptions").querySelector("summary");
        if (summary) summary.textContent = "فایل مادر فعال است؛ بارگذاری بکاپ جایگزین غیرفعال است";
        return true;
    }
    if (result?.code === "permission-required" || result?.code === "manager-required") {
        masterConfigured = true;
        masterFingerprint = null;
        masterFileName = result.name || masterFileName || "فایل مادر";
        const message = result.code === "manager-required"
            ? `فایل مادر «${masterFileName}» انتخاب شده است، اما اتصال فایل مادر در این دامنه فعال نیست. دکمه «انتخاب / اتصال فایل مادر» را بزن.`
            : `فایل مادر «${masterFileName}» انتخاب شده است، اما مجوز خواندن و نوشتن فعال نیست. دکمه «انتخاب / اتصال فایل مادر» را بزن و مجوز را تأیید کن.`;
        updateMasterStatus(message, "warn");
        const summary = R("backupOptions").querySelector("summary");
        if (summary) summary.textContent = result.code === "manager-required" ? "فایل مادر انتخاب شده است؛ تب مدیریت باید باز باشد" : "فایل مادر انتخاب شده است؛ مجوز لازم است";
        return false;
    }
    if (result?.code === "error") {
        const state = await masterRequest("STATUS").catch(() => null);
        masterConfigured = !!state?.configured;
        masterFingerprint = null;
        masterFileName = state?.name || masterFileName;
        updateMasterStatus(`فایل مادر${masterFileName ? ` «${masterFileName}»` : ""} قابل خواندن نیست: ${result.message || "خطای ناشناخته"}`, "err");
        return false;
    }
    masterConfigured = false;
    masterFingerprint = null;
    masterFileName = "";
    const summary = R("backupOptions").querySelector("summary");
    if (summary) summary.textContent = mode === "commodity" ? "بارگذاری بکاپ اختیاری؛ بدون آن نماد را دستی وارد کن" : "بارگذاری بکاپ موقت (اختیاری)";
    updateMasterStatus("فایل مادر متصل نیست؛ استخراج مستقل فعال است و هیچ اتصالی لازم نیست. برای ذخیره مستقیم، در صورت تمایل فایل مادر را انتخاب کن.", "ok");
    updateStorageModeUi();
    return false;
}

function scheduleMasterSync() {
    if (standaloneMode || !masterConfigured) return;
    masterSyncPending = true;
    if (masterSyncTimer) clearTimeout(masterSyncTimer);
    masterSyncTimer = setTimeout(() => {
        flushMasterSync().catch(error => {
            updateMasterStatus("ذخیره خودکار در فایل مادر ناموفق بود: " + (error?.message || error), "err");
            Y("خطا در ذخیره خودکار فایل مادر: " + (error?.message || error), "err");
        });
    }, 500);
}

async function flushMasterSync() {
    if (standaloneMode) { masterSyncPending = false; return {ok:true, standalone:true}; }
    if (masterSyncTimer) clearTimeout(masterSyncTimer);
    masterSyncTimer = null;
    if (masterSyncPromise) return masterSyncPromise;
    if (!masterConfigured || !masterSyncPending) return {ok:true, skipped:true};

    masterSyncPromise = (async () => {
        if (masterConfigured && !masterFingerprint) {
            const loaded = await refreshMasterFromDisk();
            if (!loaded || !masterFingerprint) {
                masterSyncPending = true;
                throw new Error("برای ذخیره خودکار، ابتدا مجوز خواندن فایل مادر را با دکمه «انتخاب / اتصال فایل مادر» تأیید کن.");
            }
        }

        // A new report may arrive while a write is in progress. Drain pending work
        // in this loop; permission errors pause the queue and never recurse/retry-spin.
        while (masterSyncPending && masterConfigured && !standaloneMode) {
            masterSyncPending = false;
            const sections = await siteResults();
            if (!Object.keys(sections).length) continue;
            if (!backup) {
                const loaded = await refreshMasterFromDisk();
                if (!loaded || !backup) throw new Error("فایل مادر برای ادغام قابل خواندن نیست.");
            }

            let result = consoleNative.buildNativeBackup(sections, backup, true);
            let savedOk = false;
            let permissionBlocked = false;
            for (let attempt = 0; attempt < 4; attempt++) {
                const saved = await masterRequest("SAVE", {data: result.data, expectedFingerprint: masterFingerprint});
                if (saved?.ok && saved.verified === true) {
                    backup = saved.data || result.data;
                    masterFingerprint = saved.fingerprint;
                    masterFileName = saved.name || masterFileName;
                    await cacheMasterBackup(backup);
                    const unresolved = Number(result.remainingCodal || 0) + Number(result.remainingDetails || 0) +
                        Number(result.remainingMarket || 0) + Number(result.remainingCommodity || 0) + Number(result.remainingDollar || 0) +
                        Number(result.productSync?.unresolvedReports || 0);
                    const statusText = unresolved
                        ? `فایل مادر ذخیره و با موفقیت بازخوانی شد: ${masterFileName}\n${unresolved.toLocaleString("fa-IR")} رکورد هنوز به ساختار اصلی نمادها نگاشت نشده و در آرشیو استخراج نگهداری شده است. جزئیات در گزارش عملیات آمده است.`
                        : `فایل مادر ذخیره و با موفقیت بازخوانی شد: ${masterFileName}\nهمه رکوردهای این مرحله به ساختار برنامه منتقل شدند.\nزمان ذخیره: ${new Date(saved.savedAt).toLocaleString("fa-IR")}`;
                    showBackup(`فایل مادر تأییدشده: ${masterFileName}`);
                    updateMasterStatus(statusText, unresolved ? "warn" : "ok");
                    J("ذخیره فایل مادر با بازخوانی و کنترل اثرانگشت تأیید شد" + consoleNative.nativeSummary(result));
                    savedOk = true;
                    break;
                }
                if (saved?.code === "permission-required" || saved?.code === "manager-required") {
                    // Keep the extracted IndexedDB records pending. Do not mark the
                    // uncommitted backup as saved and do not immediately retry.
                    masterSyncPending = true;
                    permissionBlocked = true;
                    const message = saved.code === "manager-required"
                        ? "تب مدیریت فایل مادر بسته است. صفحه کدال را باز نگه دار و دوباره فایل مادر را متصل کن؛ نتایج در حافظه افزونه باقی مانده‌اند."
                        : "مجوز نوشتن فایل مادر لازم است. دکمه «انتخاب / اتصال فایل مادر» را بزن و مجوز را تأیید کن؛ نتایج در حافظه افزونه باقی مانده‌اند.";
                    updateMasterStatus(`فایل مادر: ${masterFileName}\n${message}`, "warn");
                    Y(message, "warn");
                    break;
                }
                if (saved?.code === "conflict") {
                    const fresh = await masterRequest("GET");
                    if (!fresh?.ok) throw new Error(fresh?.message || "فایل مادر تغییر کرده و نسخه جدید قابل خواندن نیست.");
                    backup = fresh.data;
                    masterFingerprint = fresh.fingerprint;
                    masterFileName = fresh.name || masterFileName;
                    await cacheMasterBackup(backup);
                    result = consoleNative.buildNativeBackup(sections, backup, true);
                    continue;
                }
                throw new Error(saved?.message || "ذخیره فایل مادر انجام نشد یا بازخوانی نهایی آن تأیید نشد.");
            }
            if (permissionBlocked) return {ok:false, blocked:true, pending:true};
            if (!savedOk) throw new Error("فایل مادر چند بار هم‌زمان تغییر کرد؛ ذخیره را دوباره اجرا کن.");
            // If another report arrived during the write, the while loop merges it
            // against the newly verified master fingerprint.
        }
        return {ok:true, pending:masterSyncPending};
    })();

    try {
        return await masterSyncPromise;
    } catch (error) {
        masterSyncPending = true;
        throw error;
    } finally {
        masterSyncPromise = null;
    }
}

function openStorage() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(dbName, 2);
        request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains("items")) database.createObjectStore("items", {keyPath: "k"});
            if (!database.objectStoreNames.contains(stateStore)) database.createObjectStore(stateStore);
        };
        request.onblocked = () => reject(new Error("تب دیگری از نسخهٔ قبلی باز است. آن تب را ببند و دوباره اجرا کن."));
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            db.onversionchange = () => db.close();
            resolve();
        };
    });
}

function transaction(stores, access, action) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction(stores, access);
        const request = action(tx);
        tx.oncomplete = () => resolve(request?.result);
        tx.onabort = () => reject(tx.error || new Error("ذخیره‌سازی لغو شد."));
        tx.onerror = () => reject(tx.error || new Error("خطای ذخیره‌سازی."));
    });
}
const stateGet = key => transaction(stateStore, "readonly", tx => tx.objectStore(stateStore).get(key));
const statePut = (key, value) => transaction(stateStore, "readwrite", tx => tx.objectStore(stateStore).put(value, key));
const loadResults = () => transaction("items", "readonly", tx => tx.objectStore("items").getAll());

function saveState(state) {
    return statePut(runKey(), {...state, failures: B});
}

async function saveCodalResult(record, state) {
    await transaction(["items", stateStore], "readwrite", tx => {
        tx.objectStore("items").put(record);
        tx.objectStore(stateStore).put({...state, failures: B}, "run");
    });
    I = I.filter(item => item.k !== record.k);
    I.push(record);
    V();
    scheduleMasterSync();
}

const requestQueue = createRequestQueue({save: gate => statePut("gate", gate), status: J});
const mustPause = error => error instanceof RequestFailure &&
    ["rate", "access", "stopped", "network", "timeout", "server"].includes(error.code);

function showFailure(error) {
    const message = error?.message || String(error);
    Y(message, "err");
    J(message);
}

async function runExclusive(action) {
    if (O) return;
    stopRequested = false;
    W(true);
    try {
        await ready;
        if (!navigator.locks) throw new Error("این نسخه به مرورگر به‌روز با Web Locks نیاز دارد.");
        await navigator.locks.request("cbc-extractor", {ifAvailable: true}, async lock => {
            if (!lock) throw new Error("در همین سایت استخراج در تب دیگری در حال اجراست.");
            requestQueue.restore(await stateGet("gate"));
            if (stopRequested) requestQueue.stop();
            await action();
        });
    } catch (error) {
        showFailure(error);
    } finally {
        Q();
        W(false);
        V();
    }
}

function showRun(state) {
    if (!state) return;
    const pending = state.jobs.length - state.index;
    const partial = state.mode === "codal" ? state.symbolIndex < state.symbols.length
        : state.mode === "market" && state.standalone && state.lookupIndex < state.symbols.length;
    const counts = `موفق ${state.success}، ناموفق ${state.failures?.length ?? B.length}، باقی‌مانده ${pending}${partial ? " + فهرست‌های بررسی‌نشده" : ""}`;
    const current = state.current ? ` — ${state.current.symbol || ""} ${state.current.code || state.current.type || ""} ${state.current.page ? "صفحه " + state.current.page : ""}` : "";
    R("counts").textContent = counts + current;
    H(state.index, state.jobs.length);
}

async function executeRun(intent = "start") {
    await runExclusive(async () => {
        if (masterConfigured && !masterFingerprint && !standaloneMode) {
            // Permission may have been granted from the extension popup after this panel loaded.
            // Re-read the handle now instead of falsely treating the master connection as lost.
            const refreshed = await refreshMasterFromDisk();
            if (!refreshed || !masterFingerprint) {
                throw new Error("فایل مادر انتخاب شده است، اما فایل مادر یا مجوز خواندن و نوشتن فعال نیست. دکمه «انتخاب / اتصال فایل مادر» را بزن، مجوز را تأیید کن و سپس «خواندن مجدد فایل مادر» را بزن.");
            }
        }
        const existing = await stateGet(runKey());
        if (mode === "codal") I = await loadResults();
        const unfinished = existing && existing.status !== "complete";
        if (mode === "codal" && intent !== "resume") {
            if (!X().length) throw new Error("ابتدا از فهرست صنعت، یک نماد یا همه نمادهای صنعت موردنظر را انتخاب کن.");
            const selectedSettings = K();
            if (!selectedSettings.monthly && !selectedSettings.fin && !selectedSettings.div && !selectedSettings.notes && !selectedSettings.portfolio) {
                throw new Error("حداقل یک نوع گزارش برای استخراج انتخاب کن.");
            }
        }
        if (intent === "resume" && !unfinished) {
            activeState = existing || null;
            J("اجرای نیمه‌تمامی در این بخش وجود ندارد.");
            return;
        }
        let state;
        if (intent === "resume" && unfinished) {
            if (mode === "codal" && existing.monthlyRoutingVersion !== monthlyRoutingVersion) {
                // Old queued jobs may contain N-31 for every company. Rebuild the listing
                // queue with the corrected per-company N-30 / N-31 rule, while retaining
                // previously captured records in IndexedDB for deduplication and review.
                const migratedSettings = {...(existing.settings || {})};
                const oldRunHasHolding = (existing.symbols || []).some(isHoldingEligible);
                if (oldRunHasHolding && migratedSettings.monthly) migratedSettings.portfolio = true;
                state = {...existing, settings: migratedSettings, jobs: [], symbolIndex: 0, typeIndex: 0,
                    listing: {page: 1, letters: [], done: false}, index: 0, success: 0,
                    status: "ready", monthlyRoutingVersion};
                R("cPortfolio").checked = !!migratedSettings.portfolio;
                B = state.failures || [];
                Y("صف قدیمی اصلاح شد: گزارش ن-۳۱ هلدینگ دیگر به‌عنوان فروش ماهانه پردازش نمی‌شود؛ پرتفوی در مسیر اختصاصی ن-۳۱ دریافت خواهد شد.", "warn");
            } else state = existing;
            if (mode === "codal") {
                const savedBackup = await stateGet(backupKey());
                if (!masterConfigured && savedBackup !== undefined) backup = savedBackup;
                showBackup(masterConfigured ? `فایل مادر: ${masterFileName}` : undefined);
            } else {
                if (!masterConfigured) backup = await stateGet(backupKey());
                showBackup(masterConfigured ? `فایل مادر: ${masterFileName}` : undefined);
                if (mode === "market") await restoreMarketRecords(state);
            }
        } else {
            if (unfinished) {
                const message = mode === "codal"
                    ? "یک استخراج قبلی نیمه‌تمام است. با تأیید، استخراج جدید فقط برای نمادهای فعلی کادر شروع می‌شود؛ اجرای قبلی برای بررسی در حافظه باقی می‌ماند. ادامه بدهیم؟"
                    : "یک استخراج قبلی نیمه‌تمام است. استخراج جدید شروع شود؟ نتایج قبلی در حافظه باقی می‌مانند.";
                if (!confirm(message)) return;
                await statePut(`${runKey()}:archive:${existing.id || Date.now()}`, existing);
            }
            if (mode === "codal") {
                const settings = K();
                const symbols = X();
                if (!symbols.length) throw new Error("فهرست نمادها خالی است.");
                if (!settings.monthly && !settings.fin && !settings.div && !settings.notes && !settings.portfolio) throw new Error("حداقل یک نوع گزارش انتخاب کن.");
                state = {settings, symbols, jobs: [], symbolIndex: 0, typeIndex: 0, listing: {page: 1, letters: [], done: false},
                    monthlyRoutingVersion};
            } else {
                const symbols = X().map(stock => stock.symbol);
                const standalone = !backup;
                state = {standalone, jobs: mode === "gold" ? [{type: "TGJU"}] : mode === "commodity"
                    ? (standalone
                        ? symbols.map(symbol => ({stockKey: symbol, symbol, commodityType: R("commodityTypeStandalone").value, insCode: ""}))
                        : commodityJobs(backup))
                    : []};
                if (mode === "commodity") {
                    if (!state.jobs.length) throw new Error(standalone
                        ? "نماد یک یا چند صندوق را وارد کن؛ برای نمونه عیار یا نقران."
                        : "در بکاپ، صندوقی با commodityType برابر gold یا silver پیدا نشد.");
                    state.records = [];
                } else if (mode === "dollar") {
                    Object.assign(state, {jobs: readDollarJobs(), rates: [], fillPeriods: !standalone && (masterConfigured || R("fillPeriods").checked)});
                } else if (mode === "market") {
                    if (!symbols.length) throw new Error("نام یا نماد سهم یا صندوق را وارد کن.");
                    if (standalone) {
                        const input = R("marketDate").value.trim();
                        const manualDate = jalaliDate(input);
                        if (input && (!/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(l(input)) || !jalaliToGregorian(manualDate))) {
                            throw new Error("تاریخ شمسی معتبر را به‌شکل ۱۴۰۵/۰۸/۰۳ وارد کن.");
                        }
                        Object.assign(state, {symbols, manualDate, lookupIndex: 0, listing: {page: 1, letters: [], done: false}});
                    } else {
                        state.jobs = marketJobs(backup, X());
                    }
                }
            }
            Object.assign(state, {id: crypto.randomUUID(), mode, index: 0, success: 0, failures: [], status: "ready"});
        }
        activeState = state;
        updateActions(state, requestQueue.gate);
        B = state.failures;
        R("preview").hidden = true;
        requestQueue.configure(state.settings?.delay * 1000 || requestPolicy.defaultGap);
        requestQueue.clearCache();
        if (state !== existing) {
            await transaction(stateStore, "readwrite", tx => {
                const store = tx.objectStore(stateStore);
                store.put(backup, backupKey());
                store.put({...state, failures: B}, runKey());
            });
        } else await saveState(state);
        try {
            if (requestQueue.gate) {
                J("در حال بررسی مجدد دسترسی همان درخواست…");
                const gate = requestQueue.gate;
                const extra = mode === "codal" && gate.probe.format === "html" ? {
                    url: s(state.jobs[state.index]?.sym.codal || state.symbols[state.symbolIndex]?.codal || state.symbols[0].codal,
                        state.current?.code || "ن-10", 1),
                    options: codalSearchOptions,
                } : null;
                await requestQueue.verify(extra);
            }
            state.status = "running";
            await saveState(state);
            const persist = async () => {
                await saveState(state);
                scheduleMasterSync();
            };
            if (mode === "codal") await runCodal(state, persist);
            else if (mode === "commodity") await runCommodity(state, persist);
            else if (mode === "market") await runMarket(state, persist);
            else if (mode === "dollar") await runDollar(state, persist);
            else await runGold(state, persist);
            state.status = "complete";
            state.current = null;
            await persist();
            if (masterConfigured) {
                masterSyncPending = true;
                try { await flushMasterSync(); }
                catch (syncError) {
                    updateMasterStatus("استخراج پایان یافت، اما ذخیره در فایل مادر نیازمند بررسی است: " + (syncError?.message || syncError), "err");
                    Y("استخراج پایان یافت؛ ذخیره نهایی فایل مادر ناموفق بود. نتایج موقت باقی مانده‌اند.", "warn");
                }
            }
            J(state.success || mode === "codal" || backup ? "پایان استخراج. وضعیت فایل مادر را بررسی کن؛ در صورت نیاز خروجی جداگانه هم قابل دانلود است." : "پایان استخراج. نتیجه‌ای ثبت نشد. گزارش وضعیت را ببین.");
        } catch (error) {
            state.status = "paused";
            state.reason = error.message;
            await saveState(state);
            if (masterConfigured) {
                masterSyncPending = true;
                try { await flushMasterSync(); } catch (syncError) { Y("ذخیره نقطه توقف در فایل مادر انجام نشد: " + (syncError?.message || syncError), "warn"); }
            }
            if (requestQueue.gate) {
                const gate = requestQueue.gate;
                Y(gate.code === "access"
                    ? "ابتدا تأیید امنیتی سایت را دستی کامل کن، سپس «ادامهٔ استخراج» را بزن."
                    : "پس از زمان مجاز «ادامهٔ استخراج» را بزن. درخواست ناموفق ابتدا دوباره بررسی می‌شود.", "warn");
                const link = R("verifyLink");
                link.href = gate.probe.url;
                link.hidden = false;
            }
            throw error;
        } finally {
            if (!requestQueue.gate) R("verifyLink").hidden = true;
            showRun(state);
            await renderPreview(state);
        }
    });
}

function appImportPackage(sections) {
    return {
        schema: "bours-extension-import/1",
        version: 1,
        createdAt: new Date().toISOString(),
        codal: sections.codal || null,
        codalDetails: sections.codalDetails || null
    };
}
async function downloadSelectedOutput() {
    if (O) return Y("برای دانلود، پایان اجرا یا توقف را صبر کن.", "warn");
    try {
        await ready;
        const choice = R("outputFormat")?.value || "program";
        if (choice === "csv") {
            if (mode !== "dollar") return Y("خروجی CSV فقط در بخش دلار ماهانه فعال است.", "warn");
            return downloadDollarCsv();
        }
        const sections = await siteResults();
        if (!Object.keys(sections).length) return Y("نتیجه‌ای برای دانلود ثبت نشده است؛ ابتدا استخراج را انجام بده.", "warn");
        if (choice === "program") {
            if (mode !== "codal") return Y("بسته ورود برنامه برای گزارش‌های کدال طراحی شده است.", "warn");
            const payload = appImportPackage(sections);
            if (!payload.codal && !payload.codalDetails) return Y("گزارش قابل ورود به برنامه وجود ندارد.", "warn");
            downloadObject(payload, `bours-codal-import-${Date.now()}.json`);
            return Y("فایل گزارش‌ها دانلود شد؛ در ورود دسته‌ای، parser برنامه ریزمحصولات را برای سهم‌های دارای نوع تولیدی می‌خواند. برای همگام‌سازی کامل فایل مادر و اصلاح خودکار نوع فعالیت سهم‌های فاقد نوع، از ذخیره مستقیم فایل مادر یا بکاپ کامل یکپارچه استفاده کن.", "ok");
        }
        if (choice === "batch") {
            if (mode !== "codal" || !sections.codal) return Y("گزارش عملیاتی قابل خروجی وجود ندارد.", "warn");
            downloadObject(sections.codal, `codal-batch-${Date.now()}.json`);
            return Y("فایل codal-batch برای ورود گزارش‌های عملیاتی دانلود شد.", "ok");
        }
        if (choice === "details") {
            if (mode !== "codal" || !sections.codalDetails) return Y("جزئیات هلدینگ یا یادداشت قابل خروجی وجود ندارد.", "warn");
            downloadObject(sections.codalDetails, `codal-details-${Date.now()}.json`);
            return Y("فایل جزئیات کدال دانلود شد.", "ok");
        }
        if (choice === "native") {
            if (!backup?.stocks) return Y("برای ساخت بکاپ کامل، ابتدا فایل مادر یا بکاپ برنامه را متصل/بارگذاری کن؛ در غیر این صورت از «فایل قابل ورود به برنامه» استفاده کن.", "warn");
            if (masterConfigured) {
                masterSyncPending = true;
                const saved = await flushMasterSync();
                if (!saved?.ok || masterSyncPending) throw new Error("ذخیره و بازخوانی فایل مادر تأیید نشد؛ فایل دانلود نشد تا نسخه ذخیره‌نشده با نسخه اصلی اشتباه نشود.");
                downloadObject(backup, `backup-fundamental-${mode}-${Date.now()}.json`);
                return Y("فایل مادر ذخیره و بازخوانی شد؛ نسخه تأییدشده نیز دانلود شد.", "ok");
            }
            const result = consoleNative.buildNativeBackup(sections, backup, true);
            downloadObject(result.data, `backup-fundamental-${mode}-${Date.now()}.json`);
            return Y("بکاپ کامل برنامه با نتایج استخراج‌شده دانلود شد." + consoleNative.nativeSummary(result), "ok");
        }
        downloadObject(packageResults(sections), `extraction-${mode}-${Date.now()}.json`);
        Y("آرشیو کامل نتایج استخراج دانلود شد.", "ok");
    } catch (error) {
        showFailure(error);
    }
}
function updateOutputOptions() {
    const select = R("outputFormat");
    if (!select) return;
    const allowed = mode === "codal" ? ["program","batch","details","archive","native"]
        : mode === "dollar" ? ["csv","archive"]
        : ["archive","native"];
    [...select.options].forEach(option => { option.hidden = !allowed.includes(option.value); });
    if (!allowed.includes(select.value)) select.value = allowed[0];
    const native = [...select.options].find(option => option.value === "native");
    if (native) {
        native.disabled = !backup?.stocks;
        native.textContent = backup?.stocks ? "بکاپ کامل یکپارچه (فروش + محصولات)" : "بکاپ کامل (نیازمند فایل بکاپ)";
    }
}
async function downloadExtraction() {
    if (O) return Y("برای دانلود، پایان اجرا یا توقف را صبر کن.", "warn");
    try {
        await ready;
        const state = await stateGet(runKey());
        if (!state) return Y("ابتدا استخراج را شروع کن.", "warn");
        const sections = await siteResults();
        if (!Object.keys(sections).length) return Y("نتیجه‌ای برای دانلود ثبت نشده است.", "warn");
        const savedBackup = await stateGet(backupKey());
        if (!savedBackup) {
            return downloadObject(packageResults(sections), `extraction-${mode === "dollar" ? "tgju" : mode}.json`);
        }
        const result = consoleNative.buildNativeBackup(sections, savedBackup, true);
        backup = result.data;
        await statePut(backupKey(), backup);
        if (masterConfigured) {
            masterSyncPending = true;
            await flushMasterSync();
        }
        downloadObject(backup, `backup-fundamental-${mode}-${Date.now()}.json`);
        showBackup(masterConfigured ? `فایل مادر به‌روزرسانی شد: ${masterFileName}` : "بکاپ کامل به‌روزرسانی و برای استخراج بعدی نگهداری شد.");
        J("بکاپ کامل ساخته شد" + consoleNative.nativeSummary(result));
    } catch (error) {
        showFailure(error);
    }
}

function downloadObject(value, filename) {
    downloadBlob(new Blob([JSON.stringify(value)], {type: "application/json"}), filename);
}

function downloadBlob(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
}

const monthlyRoutingVersion = "production-n30-holding-n31-portfolio-v2";
const reportTypes = {monthly: "فروش ماهانه ن-۳۰ شرکت‌های عملیاتی", pl: "سود و زیان", bs: "ترازنامه", div: "تقسیم سود", notes: "یادداشت درآمد و هزینه", portfolio: "پرتفوی هلدینگ از ن-۳۱"};
const codalSearchOptions = {shape: "Letters"};
const codalCompaniesUrl = "https://search.codal.ir/api/search/v1/companies";
const nameKey = value => r(value).replace(/\s+/g, "");

async function resolveCodalName(input) {
    const companies = await requestQueue.request(codalCompaniesUrl, {shape: "codalCompanies"});
    const exactSymbol = companies.find(item => item?.sy && r(item.sy) === r(input));
    if (exactSymbol) return {symbol: r(exactSymbol.sy), name: exactSymbol.n || ""};
    const matches = new Map(companies.filter(item => item?.sy && nameKey(item.n) === nameKey(input))
        .map(item => [r(item.sy), item.n]));
    if (matches.size > 1) throw new Error(`«${input}» چند نماد دارد. نماد دقیق را وارد کن.`);
    const [match] = matches;
    return match ? {symbol: match[0], name: match[1]} : null;
}

const reportOptions = {format: "html", cache: false};

async function listCodalLetters(stock, code, settings, type, listing, persist) {
    const seen = new Set(listing.letters.map(letter => letter.url));
    while (!listing.done) {
        requestQueue.check();
        const page = listing.page;
        let data;
        let letters;
        try {
            data = await requestQueue.request(s(stock.codal, codalApiLetterCode(code), page), codalSearchOptions);
            letters = b(data);
        } catch (error) {
            if (mode !== "codal" || error.code !== "http" || ![404, 405].includes(error.status)) throw error;
            const url = c(stock.codal, codalApiLetterCode(code), page);
            const raw = await requestQueue.request(url, reportOptions);
            const doc = new DOMParser().parseFromString(raw, "text/html");
            const base = doc.createElement("base");
            base.href = url;
            doc.head.prepend(base);
            letters = A(doc).items;
            if (!letters.length) throw new RequestFailure("invalid", "فهرست جایگزین کدال در HTML قابل خواندن نیست.");
        }
        if (data && page === 1 && !letters.length) {
            for (const companyState of ["1", "-1"]) {
                data = await requestQueue.request(s(stock.codal, codalApiLetterCode(code), page, companyState), codalSearchOptions);
                letters = b(data);
                if (letters.length) break;
            }
        }
        let added = 0;
        for (const letter of letters) {
            if (seen.has(letter.url)) continue;
            listing.letters.push(letter);
            seen.add(letter.url);
            added++;
        }
        listing.done = !added || page >= 8 ||
            (Number(data?.Page) > 0 && page >= Number(data.Page)) ||
            k(listing.letters, type, settings, stock);
        listing.page++;
        await persist();
    }
    return listing.letters;
}

function portfolioLetters(stock, letters) {
    const companyInTitle = title => /\(\s*شرکت\s*(.*?)\)\s*$/.exec(r(title));
    const publisherName = stock.name || letters.find(letter =>
        r(letter.symbol) === stock.codal && !companyInTitle(letter.title))?.company;
    return letters.flatMap(letter => {
        const suffix = companyInTitle(letter.title);
        if (!suffix) return [letter];
        if (r(letter.symbol) !== stock.codal) return [];
        const expected = tableKeyText(publisherName || letter.company);
        const actual = tableKeyText(suffix[1]);
        if (!expected || !actual || !(expected.includes(actual) || actual.includes(expected))) return [];
        return [{...letter, title: r(letter.title).slice(0, suffix.index).trim(), originalTitle: letter.title}];
    });
}

function financialCandidateCount(settings) {
    const requested = Math.max(1, Math.floor(Number(settings.finCount) || 12));
    // Search beyond the user-visible base count so the planner can find the
    // same-period prior-year filing and the previous fiscal-year closing filing.
    return settings.autoSupport === false ? requested : Math.min(48, Math.max(requested + 12, 20));
}

function financialPeriodMeta(report, stock) {
    const info = report?.info || g(report?.l || report || {});
    const periodEnd = String(info.periodEnd || "");
    const match = /^(\d{4})\/(\d{1,2})\//.exec(periodEnd);
    if (!match) return {periodEnd, fiscalYear:null, months:Number(info.months) || 12};
    const calendarYear = Number(match[1]);
    const calendarMonth = Number(match[2]);
    const have = stock?.have || stock || {};
    const fiscalYear = $(calendarYear, calendarMonth, Number(have.fyEnd || 12), have.fyChange || null);
    return {periodEnd, fiscalYear, months:Number(info.months) || 12};
}

function selectFinancialReports(letters, settings, stock) {
    const requestedCount = Math.max(1, Math.floor(Number(settings.finCount) || 12));
    const candidateCount = financialCandidateCount(settings);
    const candidates = x(letters, "fin", {...settings, finCount:candidateCount}, stock).picked;
    const ordered = [...candidates].sort((a,b) =>
        (a.info.periodEnd || "").localeCompare(b.info.periodEnd || ""));
    const chosen = new Map();
    const add = report => {
        if (!report) return;
        const key = report.l?.url || report.l?.tracingNo || `${report.info?.periodEnd || ""}|${report.l?.title || ""}`;
        if (key) chosen.set(key, report);
    };

    // Preserve the user's requested latest-N history as the base selection.
    ordered.slice(-requestedCount).forEach(add);
    const missingSupport = [];
    let supportAdded = 0;

    if (settings.autoSupport !== false && ordered.length) {
        const latest = ordered[ordered.length - 1];
        const target = financialPeriodMeta(latest, stock);
        const recentFour = ordered.slice(-4);
        recentFour.forEach(add);

        // Discrete quarter calculations need the preceding cumulative quarter
        // for 6/9/12-month reports. Include it when Codal has published it.
        for (const report of recentFour) {
            const meta = financialPeriodMeta(report, stock);
            if (!meta.fiscalYear || meta.months <= 3) continue;
            const previousQuarter = [...ordered].reverse().find(item => {
                const candidate = financialPeriodMeta(item, stock);
                return candidate.fiscalYear === meta.fiscalYear && candidate.months === meta.months - 3;
            });
            if (previousQuarter) add(previousQuarter);
        }

        // The prior-year equivalent period is the fallback base for TTM sales
        // and COGS when four discrete quarters are not available.
        const samePrior = [...ordered].reverse().find(item => {
            const meta = financialPeriodMeta(item, stock);
            return meta.fiscalYear === target.fiscalYear - 1 && meta.months === target.months;
        });
        if (samePrior) add(samePrior);
        else missingSupport.push("دوره مشابه سال قبل");

        // The previous fiscal-year close supplies opening balances for average
        // inventory/receivables and the full-year TTM fallback.
        const priorYearEnd = [...ordered].reverse().find(item => {
            const meta = financialPeriodMeta(item, stock);
            return meta.fiscalYear === target.fiscalYear - 1 && meta.months === 12;
        });
        if (priorYearEnd) add(priorYearEnd);
        else missingSupport.push("گزارش ۱۲ماهه سال مالی قبل");

        // Keep a short, explicit audit trail for the extraction summary.
        supportAdded = Math.max(0, chosen.size - Math.min(requestedCount, ordered.length));
    }

    return {
        picked:[...chosen.values()].sort((a,b) =>
            (a.info.periodEnd || "").localeCompare(b.info.periodEnd || "")),
        candidateCount, requestedCount, supportAdded, missingSupport,
    };
}

function selectJobs(stock, code, type, letters, settings) {
    const financial = type === "fin";
    const financialPlan = financial && settings.fin ? selectFinancialReports(letters, settings, stock) : null;
    const selection = type === "portfolio"
        ? x(portfolioLetters(stock, letters), "monthly", {...settings, monthlyCount: settings.portfolioCount}, stock)
        : financial ? (settings.fin ? financialPlan : {picked: []}) : x(letters, type, settings, stock);
    const noteCandidateCount = Math.min(32, Math.max(1, settings.notesCount) + 8);
    const noteSelection = financial && settings.notes
        ? x(letters, type, {...settings, finCount: noteCandidateCount, pref: "newest"}, stock).picked
        : [];
    const periodLabel = type === "portfolio" ? "دورهٔ پرتفوی" : type === "monthly" ? "دورهٔ گزارش ماهانه" : "دورهٔ صورت مالی";
    const selectionDetails = [];
    if (financialPlan && settings.autoSupport !== false)
        selectionDetails.push(`${financialPlan.supportAdded} دورهٔ پشتیبان محاسبات به‌صورت خودکار اضافه شد`);
    if (settings.notes && financial) selectionDetails.push(`${noteSelection.length} دورهٔ گزارش توضیحی`);
    Y(`${stock.symbol} ${code}: ${letters.length} اطلاعیه، ${selection.picked.length} ${periodLabel}` +
        (selectionDetails.length ? `؛ ${selectionDetails.join("؛ ")}.` : "."));
    if (financialPlan?.missingSupport?.length) {
        Y(`${stock.symbol}: گزارش جداگانهٔ ${financialPlan.missingSupport.join(" و ")} در فهرست پیدا نشد؛ هنگام ورود، ستون‌های مقایسه‌ای و «اول سال مالی» گزارش جاری نیز بررسی می‌شوند.`, "info");
    }
    const sorted = selection.picked.sort((a, b) => (a.info.periodEnd || "").localeCompare(b.info.periodEnd || ""));
    const incremental = settings.incremental && stock.have && type !== "portfolio";
    const existingFilter = new Set(incremental ? v(sorted, type, stock).keep : sorted);
    const financialPicked = sorted.filter(item => existingFilter.has(item));
    const selected = new Map();
    for (const report of financialPicked) selected.set(report.l.url, {report, financial: true, notes: false});
    for (const report of noteSelection) {
        const current = selected.get(report.l.url);
        selected.set(report.l.url, {report, financial: !!current?.financial, notes: true});
    }
    return [...selected.values()].flatMap(({report: pickedReport, financial: includeFinancial, notes: includeNotes}) => {
        const {alts, ...report} = pickedReport;
        if (report.l.originalTitle) report.l = {...report.l, title: report.l.originalTitle};
        let url;
        try {
            const candidate = new URL(d(report.l.url));
            if (["codal.ir", "www.codal.ir"].includes(candidate.hostname) &&
                ["codal.ir", "www.codal.ir"].includes(location.hostname)) {
                url = location.origin + candidate.pathname + candidate.search;
            } else url = candidate.href;
        } catch {
            Y("نشانی اطلاعیه نامعتبر است.", "warn");
            return [];
        }
        if (new URL(url).origin !== location.origin) {
            Y("لینک گزارش خارج از مبدأ فعلی کدال است: " + url, "warn");
            return [];
        }
        const serial = u(url);
        const base = {sym: {symbol: stock.symbol, codal: stock.codal}, code, companyType: isHoldingEligible(stock) ? "holding" : "operating", p: report, url, serial};
        if (type === "fin") return [
            ...(settings.fin && includeFinancial ? [{...base, kind: "pl", sheet: 1}, {...base, kind: "bs", sheet: 0}] : []),
            ...(settings.notes && includeNotes ? [{...base, kind: "notes", sheet: null}] : []),
        ];
        return [{...base, kind: type, sheet: null}];
    });
}


function jobKey(job) {
    return `${job.sym.symbol}|${job.kind}|${job.serial || job.url}`;
}

async function extractCodalJob(job) {
    if (detailKinds.has(job.kind)) return extractDetailedCodalJob(job);
    const url = job.sheet == null ? job.url : p(job.url, job.sheet);
    const parsed = await extractReport(url, job.kind, job.serial, job.p.info.periodEnd);
    requestQueue.check();
    const header = parsed.header;
    const audited = l(header.audited);
    const record = {
        k: jobKey(job), symbol: job.sym.symbol, codalSymbol: job.sym.codal,
        companyType: job.companyType || "operating", kind: job.kind, letterCode: job.code, periodEnd: a(l(header.periodEnd)) || job.p.info.periodEnd,
        months: parseInt(l(header.period), 10) || job.p.info.months || null,
        fiscalYearEnd: l(header.fiscalYearEnd), audited: !/نشده/.test(audited) && (/شده/.test(audited) || job.p.info.audited),
        isRevision: job.p.info.revision, consolidated: parsed.consolidated || job.p.info.consolidated,
        publishedAt: job.p.l.published || job.p.l.sent || "", title: job.p.l.title, url: job.url,
        letterSerial: job.serial, pageSymbol: header.symbol, companyName: header.company,
        capturedAt: new Date().toISOString(), tsv: parsed.tsv,
    };
    if (job.kind === "div") Object.assign(record, {columns: parsed.columns, rows: parsed.divRows});
    if (parsed.tableStrategy > 2) record.tableStrategy = parsed.tableStrategy;
    if (parsed.tableStrategy === 2) record.tableKind = "service";
    return record;
}

function isHoldingEligible(stock) {
    const known = stock?.have || stock || {};
    const name = tableKeyText(stock?.name || known.name || "");
    const businessType = tableKeyText(known.businessType || known.companyType || "");
    const nature = tableKeyText(known.companyNature || known.nature || known.companyNatureName || "");
    const industry = tableKeyText(known.industry || "");
    if (known.isHolding === true) return true;
    // The Codal company nature can identify an investment company even when its industry
    // is pharmaceutical, chemical, etc. A descriptive issuer name is also a useful signal.
    if (/هلدینگ|سرمایهگذاری/.test(name + businessType + nature + industry) ||
        /^(holding|investmentholding|investmentcompany|investment|سرمایهگذاری)$/.test(businessType) ||
        /^(investment|سرمایهگذاری)$/.test(nature)) return true;
    if (known.isHolding === false) return false;
    return /هلدینگ|شرکتهایسرمایهگذاری|شرکتسرمایهگذاری/.test(industry);
}

const extractionConfigKey = "cbc-codal-extraction-config-v1";
const defaultExtractionConfig = {
 schema:"codal-extraction-config/1",version:1,
 profiles:[
 {id:"monthly-production",name:"گزارش ماهانه شرکت‌های تولیدی",dataType:"monthly",companyType:"production",letterCode:"ن-30",enabled:true,priority:100,sheetRules:[{include:["فعالیت ماهانه","فروش"],exclude:[]}],columnAliases:{"product":["نام محصول","شرح محصول"],"quantity":["مقدار فروش","تعداد فروش"],"amount":["مبلغ فروش","فروش"],"rate":["نرخ فروش","نرخ"]}},
 {id:"financial-statements",name:"صورت‌های مالی",dataType:"fin",companyType:"all",letterCode:"ن-10",enabled:true,priority:100,sheetRules:[],columnAliases:{}},
 {id:"dividend",name:"تقسیم سود مجمع",dataType:"div",companyType:"all",letterCode:"ن-52",enabled:true,priority:100,sheetRules:[],columnAliases:{}},
 {id:"holding-portfolio",name:"پرتفوی هلدینگ",dataType:"portfolio",companyType:"holding",letterCode:"ن-31",enabled:true,priority:90,sheetRules:[{include:["پرتفوی","سرمایه‌گذاری"],exclude:[]}],columnAliases:{"company":["شرکت سرمایه‌پذیر","نام شرکت"],"ownership":["درصد مالکیت"],"cost":["بهای تمام‌شده"],"marketValue":["ارزش بازار"]}}
]};
const cloneExtractionConfig = value => JSON.parse(JSON.stringify(value));
let extractionConfig = (() => {
 try { const parsed=JSON.parse(localStorage.getItem(extractionConfigKey)||"null");
  return parsed?.schema==="codal-extraction-config/1"&&Array.isArray(parsed.profiles)?parsed:cloneExtractionConfig(defaultExtractionConfig);
 } catch (_) { return cloneExtractionConfig(defaultExtractionConfig); }
})();
function validateExtractionConfig(config) {
 if(!config||config.schema!=="codal-extraction-config/1"||!Array.isArray(config.profiles)) throw new Error("ساختار تنظیمات معتبر نیست.");
 const ids=new Set();
 for(const [index,p] of config.profiles.entries()){
  if(!p||!String(p.id||"").trim()) throw new Error(`شناسه الگوی ردیف ${index+1} الزامی است.`);
  if(ids.has(p.id)) throw new Error(`شناسه تکراری: ${p.id}`); ids.add(p.id);
  if(!["monthly","fin","div","portfolio","notes"].includes(p.dataType)) throw new Error(`نوع داده نامعتبر در ${p.id}`);
  if(!["production","holding","all"].includes(p.companyType)) throw new Error(`نوع شرکت نامعتبر در ${p.id}`);
  if(!/^ن-\d+$/.test(String(p.letterCode||"").replace(/\s/g,""))) throw new Error(`کد اطلاعیه نامعتبر در ${p.id}`);
  if(p.sheetRules!=null&&!Array.isArray(p.sheetRules)) throw new Error(`sheetRules در ${p.id} باید آرایه باشد.`);
  if(p.columnAliases!=null&&(typeof p.columnAliases!=="object"||Array.isArray(p.columnAliases))) throw new Error(`columnAliases در ${p.id} باید شیء باشد.`);
 }
 for(const type of ["monthly","fin","div","portfolio"]) if(!config.profiles.some(p=>p.enabled!==false&&p.dataType===type)) throw new Error(`حداقل یک الگوی فعال برای ${type} لازم است.`);
 return true;
}
function saveExtractionConfig(config){validateExtractionConfig(config);extractionConfig={...config,version:1};localStorage.setItem(extractionConfigKey,JSON.stringify(extractionConfig));return extractionConfig;}
function extractionProfile(stock,dataType){
 const normalizeConfigSymbol=value=>String(value||"").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\\s\\u200c\\u200d]/g,"").trim();
 const companyType=isHoldingEligible(stock)?"holding":"production",symbol=normalizeConfigSymbol(stock?.symbol||stock?.codal||"");
 return extractionConfig.profiles.filter(p=>p.enabled!==false&&p.dataType===dataType&&(p.companyType==="all"||p.companyType===companyType)&&(!p.symbols?.length||p.symbols.some(v=>normalizeConfigSymbol(v)===symbol))).sort((a,b)=>(Number(b.priority)||0)-(Number(a.priority)||0))[0]||null;
}
function configuredLetterCode(stock,dataType,fallback){return extractionProfile(stock,dataType)?.letterCode||fallback;}
function configHtml(value) {
 return String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 }[ch]));
}
const extractionTypeLabels = {
 monthly:"فروش ماهانه", fin:"صورت‌های مالی ن–۱۰", div:"تقسیم سود ن–۵۲",
 portfolio:"پرتفوی هلدینگ ن–۳۱", notes:"یادداشت‌های توضیحی"
};
const companyTypeLabels = {all:"همه شرکت‌ها",production:"عملیاتی / تولیدی",holding:"هلدینگ"};
const aliasLabels = {
 product:"نام محصول",quantity:"مقدار فروش",amount:"مبلغ فروش",rate:"نرخ فروش",
 company:"نام شرکت سرمایه‌پذیر",ownership:"درصد مالکیت",cost:"بهای تمام‌شده",marketValue:"ارزش بازار"
};
function profileAliasKeys(profile) {
 const standard = profile.dataType === "monthly"
  ? ["product","quantity","amount","rate"]
  : profile.dataType === "portfolio" ? ["company","ownership","cost","marketValue"] : [];
 return [...new Set([...standard, ...Object.keys(profile.columnAliases || {})])];
}
function renderVisualExtractionConfig() {
 const host = R("profileEditor");
 if (!host) return;
 host.innerHTML = extractionConfig.profiles.map((profile,index) => {
  const p = profile || {};
  const rules = (p.sheetRules || []).reduce((out,rule) => ({
   include:[...out.include,...(rule.include||[])],
   exclude:[...out.exclude,...(rule.exclude||[])]
  }),{include:[],exclude:[]});
  const aliases = profileAliasKeys(p).map(key => `
   <label>${configHtml(aliasLabels[key] || key)}
    <textarea data-alias-key="${configHtml(key)}" rows="2" placeholder="عنوان‌های معادل را با ویرگول جدا کنید">${configHtml((p.columnAliases?.[key] || []).join("، "))}</textarea>
   </label>`).join("");
  return `<article class="profile-card" data-profile-index="${index}">
   <div class="profile-head">
    <strong>${configHtml(p.name || "الگوی بدون نام")}</strong>
    <label class="profile-active"><input type="checkbox" data-field="enabled" ${p.enabled!==false?"checked":""}> فعال</label>
   </div>
   <div class="profile-fields">
    <label>نام الگو<input data-field="name" value="${configHtml(p.name||"")}"></label>
    <label>کد اطلاعیه<input data-field="letterCode" value="${configHtml(p.letterCode||"")}" placeholder="ن-۳۰" dir="rtl"></label>
    <label>نوع گزارش<select data-field="dataType">${Object.entries(extractionTypeLabels).map(([v,l])=>`<option value="${v}" ${p.dataType===v?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>نوع شرکت<select data-field="companyType">${Object.entries(companyTypeLabels).map(([v,l])=>`<option value="${v}" ${p.companyType===v?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>اولویت اجرا<input type="number" data-field="priority" value="${Number(p.priority)||50}" min="0" max="1000"></label>
    <label>شناسه الگو<input value="${configHtml(p.id||"")}" disabled dir="ltr"></label>
    <label class="wide">نمادهای محدودشده (اختیاری)<input data-field="symbols" value="${configHtml((p.symbols||[]).join("، "))}" placeholder="مثلاً وبملت، شستا؛ خالی = همه نمادهای نوع شرکت"></label>
    <label class="wide">عبارت‌های مجاز در عنوان برگه<textarea data-field="include" rows="2" placeholder="مثلاً فروش، فعالیت ماهانه">${configHtml(rules.include.join("، "))}</textarea></label>
    <label class="wide">عبارت‌های حذف‌شونده از عنوان برگه<textarea data-field="exclude" rows="2" placeholder="مثلاً خلاصه، توضیحات">${configHtml(rules.exclude.join("، "))}</textarea></label>
   </div>
   ${aliases?`<div class="profile-aliases">${aliases}</div>`:""}
   <div class="profile-tools"><button type="button" data-remove-profile="${index}" class="st">حذف این الگو</button><span class="m">اولویت بالاتر زودتر انتخاب می‌شود.</span></div>
  </article>`;
 }).join("");
 host.querySelectorAll("[data-remove-profile]").forEach(button => button.addEventListener("click",() => {
  const index=Number(button.dataset.removeProfile);
  if (!Number.isInteger(index)) return;
  extractionConfig.profiles.splice(index,1);
  renderVisualExtractionConfig();
 }));
}
function readVisualExtractionConfig() {
 const profiles = [...R("profileEditor").querySelectorAll("[data-profile-index]")].map(card => {
  const index=Number(card.dataset.profileIndex), base=extractionConfig.profiles[index] || {};
  const read=key=>card.querySelector(`[data-field="${key}"]`);
  const split=value=>String(value||"").split(/[،,؛;\n]+/).map(x=>x.trim()).filter(Boolean);
  const aliases={};
  card.querySelectorAll("[data-alias-key]").forEach(node=>{
   const values=split(node.value);
   if(values.length) aliases[node.dataset.aliasKey]=values;
  });
  const include=split(read("include")?.value),exclude=split(read("exclude")?.value);
  const letterCode=String(read("letterCode")?.value||"").replace(/[–—]/g,"-").replace(/\s/g,"");
  return {
   ...base,
   name:String(read("name")?.value||"").trim(),
   letterCode,
   dataType:read("dataType")?.value||base.dataType,
   companyType:read("companyType")?.value||base.companyType,
   priority:Number(read("priority")?.value)||0,
   enabled:!!read("enabled")?.checked,
   symbols:split(read("symbols")?.value),
   sheetRules:(include.length||exclude.length)?[{include,exclude}]:[],
   columnAliases:aliases
  };
 });
 return {...extractionConfig,profiles};
}
function renderExtractionConfig(){renderVisualExtractionConfig();}
function initExtractionConfigUI(){
 renderExtractionConfig();
 const status=message=>{if(R("configStatus"))R("configStatus").textContent=message;};
 R("configLoad").onclick=()=>{
  try {
   const saved=JSON.parse(localStorage.getItem(extractionConfigKey)||"null");
   extractionConfig=saved?.schema==="codal-extraction-config/1"&&Array.isArray(saved.profiles)
    ? saved : cloneExtractionConfig(defaultExtractionConfig);
   renderExtractionConfig();status("تنظیمات ذخیره‌شده بارگذاری شد.");
  } catch(error) { status("خواندن تنظیمات ناموفق بود: "+error.message); }
 };
 R("configAdd").onclick=()=>{
  extractionConfig.profiles.push({
   id:"custom-"+Date.now(),name:"الگوی جدید",dataType:"monthly",companyType:"all",
   letterCode:"ن-30",enabled:true,priority:50,sheetRules:[],columnAliases:{},symbols:[]
  });
  renderExtractionConfig();
  status("الگوی جدید اضافه شد؛ فیلدها را تکمیل و ذخیره کنید.");
 };
 R("configSave").onclick=()=>{
  try {
   saveExtractionConfig(readVisualExtractionConfig());
   renderExtractionConfig();
   status(`تنظیمات ذخیره شد؛ ${extractionConfig.profiles.length} الگو.`);
   Y("الگوهای استخراج ذخیره شدند.","ok");
  } catch(error) {
   status("خطا: "+error.message);
   Y("ذخیره تنظیمات ناموفق: "+error.message,"err");
  }
 };
 R("configExport").onclick=()=>downloadObject(extractionConfig,"codal-extraction-config.json");
 R("configImport").onclick=()=>R("configFile").click();
 R("configFile").onchange=async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try {
   saveExtractionConfig(JSON.parse(await file.text()));
   renderExtractionConfig();
   status(`تنظیمات وارد شد؛ ${extractionConfig.profiles.length} الگو.`);
  } catch(error) { status("ورود ناموفق: "+error.message); }
  event.target.value="";
 };
}
// Monthly reports are routed by the issuer's business type:
// operating / manufacturing companies => N-30; holding / investment companies => N-31.
function monthlyLetterCode(stock) {
    const fallback = isHoldingEligible(stock) ? "ن-31" : "ن-30";
    return configuredLetterCode(stock, "monthly", fallback);
}

function codalTypesForRun(settings, symbols) {
    const hasVerifiedHolding = (symbols || []).some(isHoldingEligible);
    const types = [["monthly", null], ["fin", null], ["div", null], ["portfolio", null]]
        .filter(([type]) => type === "portfolio"
            ? hasVerifiedHolding && !!settings.portfolio
            : !!settings[type] || (type === "fin" && !!settings.notes));
    return {types, hasVerifiedHolding};
}

function codalSkipReason(type, stock) {
    const holding = isHoldingEligible(stock);
    if (type === "monthly" && holding) return "holding-monthly-is-portfolio";
    if (type === "portfolio" && !holding) return "not-a-holding";
    return "";
}

function monthlyRecordLetterCode(record) {
    if (record?.companyType === "holding") return "ن-31";
    if (record?.companyType === "operating") return "ن-30";
    const keys = [record?.codalSymbol, record?.symbol].filter(Boolean).map(value => r(value));
    let known = null;
    for (const key of keys) {
        known = z[key] || backup?.stocks?.[key] || null;
        if (known) break;
    }
    if (!known && backup?.stocks) {
        known = Object.values(backup.stocks).find(item =>
            keys.includes(r(item?.symbol || ""))) || null;
    }
    return monthlyLetterCode({name: record?.companyName || record?.title || "", have: known || {name: record?.companyName || record?.title || ""}});
}

function filterMonthlyRecordsByCompanyType(records) {
    return records.filter(record => {
        if (record?.kind !== "monthly") return true;
        // Bours stores monthlySales only for operating companies. N-31 is a
        // holding portfolio report and must never be exported as kind=monthly.
        const expected = monthlyRecordLetterCode(record);
        if (codalApiLetterCode(expected) !== codalApiLetterCode("ن-30")) return false;
        return !record.letterCode ||
            codalApiLetterCode(record.letterCode) === codalApiLetterCode("ن-30");
    });
}

async function runCodal(state, persist) {
    const {settings, symbols, jobs} = state;
    // Resolve issuer names for manually entered symbols as well as backup symbols.
    // This is needed before deciding whether monthly reports use N-30 or N-31.
    for (const stock of symbols) {
        if (stock.name || isHoldingEligible(stock)) continue;
        try {
            const match = await resolveCodalName(stock.codal);
            if (match) {
                Object.assign(stock, {symbol: match.symbol, codal: match.symbol, name: match.name,
                    have: {...(stock.have || {}), name: match.name}});
            }
        } catch (error) {
            if (mustPause(error)) throw error;
            Y(`تشخیص نوع شرکت ${stock.symbol} برای انتخاب کد گزارش ماهانه ناموفق بود: ${error.message}`, "warn");
        }
    }
    const {types, hasVerifiedHolding} = codalTypesForRun(settings, symbols);
    if (!types.length) {
        throw new Error(settings.portfolio
            ? "در فهرست نمادها شرکت هلدینگی شناسایی نشد؛ فایل مادر را متصل کنید یا وضعیت هلدینگی نماد را مشخص کنید."
            : "هیچ نوع گزارشی برای استخراج انتخاب نشده است.");
    }
    if (settings.portfolio && !hasVerifiedHolding) {
        Y("پرتفوی ن-۳۱ انتخاب شده، اما در نمادهای فعلی شرکت هلدینگی شناسایی نشد؛ این بخش اجرا نمی‌شود.", "warn");
    }
    while (state.symbolIndex < symbols.length) {
        requestQueue.check();
        const stock = symbols[state.symbolIndex];
        const [type, configuredCode] = types[state.typeIndex];
        const skipReason = codalSkipReason(type, stock);
        if (skipReason) {
            if (skipReason === "holding-monthly-is-portfolio") {
                Y(`${stock.symbol}: گزارش ن-۳۱ فروش ماهانه نیست؛ پردازش آن فقط از مسیر اختصاصی پرتفوی هلدینگ انجام می‌شود.`, "info");
            }
            state.listing = {page: 1, letters: [], done: false};
            if (++state.typeIndex === types.length) {
                state.typeIndex = 0;
                state.symbolIndex++;
            }
            await persist();
            continue;
        }
        const fallbackCode = type === "monthly" ? monthlyLetterCode(stock) :
            type === "fin" ? "ن-10" : type === "div" ? "ن-52" : "ن-31";
        const code = configuredLetterCode(stock, type, fallbackCode);
        state.current = {symbol: stock.symbol, type, code, page: state.listing.page};
        if (type === "monthly") {
            Y(`${stock.symbol}: نوع شرکت ${isHoldingEligible(stock) ? "هلدینگی/سرمایه‌گذاری" : "عملیاتی/تولیدی"}؛ گزارش ماهانه از کد ${code} دریافت می‌شود.`, "ok");
        }
        await persist();
        J(`لیست گزارش‌ها: ${stock.symbol} — ${code} (LetterCode=${codalApiLetterCode(code)})، صفحهٔ ${state.listing.page}`);
        const saveListing = async () => {
            state.current.page = state.listing.page;
            state.lastSuccess = new Date().toISOString();
            await persist();
        };
        const selectionType = type === "portfolio" ? "monthly" : type;
        const notesFallbackCount = settings.notes ? Math.min(32, Math.max(1, settings.notesCount) + 8) : 0;
        const listSettings = type === "portfolio" ? {...settings, monthlyCount: settings.portfolioCount}
            : type === "fin" ? {...settings, finCount: Math.max(settings.fin ? financialCandidateCount(settings) : 0, notesFallbackCount, settings.notes ? settings.notesCount : 0, 1)} : settings;
        let letters = await listCodalLetters(stock, code, listSettings, selectionType, state.listing, saveListing);
        if (!stock.checkedName && !letters.some(letter => !letter.symbol || r(letter.symbol) === stock.codal)) {
            const match = await resolveCodalName(stock.codal);
            stock.checkedName = true;
            if (match && match.symbol !== stock.codal) {
                Object.assign(stock, {symbol: match.symbol, codal: match.symbol, name: match.name});
                state.listing = {page: 1, letters: [], done: false};
                await persist();
                letters = await listCodalLetters(stock, code, listSettings, selectionType, state.listing, saveListing);
            }
        } else stock.checkedName = true;
        jobs.push(...selectJobs(stock, code, type, letters, settings));
        state.listing = {page: 1, letters: [], done: false};
        if (++state.typeIndex === types.length) {
            state.typeIndex = 0;
            state.symbolIndex++;
        }
        await persist();
    }

    if (!jobs.length) {
        const holdingSymbols = symbols.filter(isHoldingEligible).map(stock => stock.symbol);
        if (settings.monthly && holdingSymbols.length && !settings.portfolio) {
            Y("نماد هلدینگی انتخاب شده است؛ ن-۳۱ فروش ماهانه نیست. برای دریافت پرتفوی، گزینه «پرتفوی هلدینگ از گزارش ن-۳۱» را روشن کنید.", "warn");
        } else {
            Y("اطلاعیه جدیدی برای گزارش‌های انتخاب‌شده پیدا نشد؛ اطلاعات قبلی حفظ شده‌اند.", "warn");
        }
    }

    // Keep the requested number of newest explanatory-note reports per symbol.
    // A saved 7.3.7 run may already have only one note job queued; start a fresh
    // run to add periods that were never queued by that older version.
    const notesLimit = settings.notes ? Math.min(32, Math.max(1, Math.trunc(+settings.notesCount) || 1) + 8) : 0;
    const noteGroups = new Map();
    for (const job of jobs.slice(state.index)) {
        if (job.kind !== "notes") continue;
        const key = job.sym.codal || job.sym.symbol;
        if (!noteGroups.has(key)) noteGroups.set(key, []);
        noteGroups.get(key).push(job);
    }
    const keepNoteJobs = new Set();
    for (const group of noteGroups.values()) {
        group.sort((first, second) => {
            const a = `${first.p.info.periodEnd || ""}|${first.p.info.pubKey || ""}`;
            const b = `${second.p.info.periodEnd || ""}|${second.p.info.pubKey || ""}`;
            return b.localeCompare(a);
        });
        group.slice(0, notesLimit).forEach(job => keepNoteJobs.add(job));
    }
    const pendingJobs = jobs.slice(state.index).filter(job => job.kind !== "notes" || keepNoteJobs.has(job));
    if (pendingJobs.length !== jobs.length - state.index) {
        jobs.splice(state.index, jobs.length - state.index, ...pendingJobs);
        await persist();
    }
    const stored = new Set(I.filter(item => !item.warnings?.length).map(item => item.k));
    while (state.index < jobs.length) {
        requestQueue.check();
        const job = jobs[state.index];
        const key = jobKey(job);
        if (job.kind === "notes") {
            const targetCount = Math.min(24, Math.max(1, Math.trunc(+settings.notesCount) || 1));
            const backupStock = backup ? stockForDetail(backup, {codalSymbol: job.sym.codal, symbol: job.sym.symbol}) : null;
            const capturedKeys = new Set([
                ...I.filter(item => item.kind === "notes" &&
                    r(item.codalSymbol || item.symbol) === r(job.sym.codal || job.sym.symbol) &&
                    Array.isArray(item.sections) && item.sections.length > 0 &&
                    !!item.consolidated === !!job.p.info.consolidated),
                ...(backupStock?.incomeNotesReports || []).filter(item =>
                    Array.isArray(item.sections) && item.sections.length > 0 &&
                    !!item.consolidated === !!job.p.info.consolidated),
            ].map(item => `${item.letterSerial || item.periodEnd || item.sourceUrl || item.url}|${item.periodEnd || ""}|${!!item.consolidated}`));
            const capturedCount = capturedKeys.size;
            if (capturedCount >= targetCount) {
                state.index++;
                await persist();
                continue;
            }
        }
        state.current = {symbol: job.sym.symbol, type: job.kind, code: job.code, report: job.serial || job.url};
        H(state.index, jobs.length);
        J(`${state.index + 1}/${jobs.length} — ${job.sym.symbol} — ${reportTypes[job.kind]} — ${job.p.info.periodEnd || ""}`);
        if (!stored.has(key)) {
            await persist();
            let record;
            for (let attempt = 0; attempt <= settings.retries; attempt++) {
                try {
                    record = await extractCodalJob(job);
                    break;
                } catch (error) {
                    if (mustPause(error) || /پاپ‌آپ بلاک/.test(error.message)) throw error;
                    if (attempt < settings.retries && !(error instanceof RequestFailure)) {
                        Y(`تلاش مجدد ${job.sym.symbol} — ${error.message}`, "warn");
                        continue;
                    }
                    if (job.kind === "notes" && error.code === "notes-unavailable") {
                        Y(`${job.sym.symbol} — ${job.p.info.periodEnd || ""}: گزارش توضیحی قابل استخراج نیست؛ بررسی اطلاعیه قدیمی‌تر ادامه می‌یابد.`, "warn");
                        break;
                    }
                    const failure = {symbol: job.sym.symbol, kind: job.kind, periodEnd: job.p.info.periodEnd, url: job.url, error: error.message};
                    if (error.snap) {
                        failure.tables = error.snap.tables;
                        failure.body = error.snap.body;
                        if (B.filter(item => item.html).length < 6) failure.html = error.snap.html;
                    }
                    B.push(failure);
                    Y(`ناموفق: ${job.sym.symbol} — ${reportTypes[job.kind]} — ${error.message}`, "err");
                    break;
                }
            }
            if (record) {
                state.success++;
                state.lastSuccess = new Date().toISOString();
                state.index++;
                if (record.kind === "portfolio") {
                    Y(`${record.symbol} ن-۳۱: بورسی ${record.items?.length || 0} ردیف؛ غیربورسی ${record.unlistedItems?.length || 0} ردیف.`, "ok");
                    for (const source of record.sources || []) Y(`برگه ${source.sheetId} — ${source.title}: بورسی ${source.listedItems}، غیربورسی ${source.unlistedItems}`);
                }
                for (const warning of record.warnings || []) {
                    B.push({symbol: record.symbol, kind: record.kind, periodEnd: record.periodEnd, ...warning});
                    Y(`${record.symbol} — ${warning.error}`, "warn");
                }
                await saveCodalResult(record, state);
                stored.add(key);
                continue;
            }
        }
        state.index++;
        await persist();
    }
}

async function testCodalList() {
    const stock = X()[0];
    if (!stock) throw new Error("اول نماد وارد کن.");
    const settings = K();
    if (!stock.name && !isHoldingEligible(stock)) {
        const match = await resolveCodalName(stock.codal);
        if (match) Object.assign(stock, {symbol: match.symbol, codal: match.symbol, name: match.name,
            have: {...(stock.have || {}), name: match.name}});
    }
    const shouldTestPortfolio = isHoldingEligible(stock);
    const monthlyCode = monthlyLetterCode(stock);
    Y(`${stock.symbol}: تست گزارش ماهانه با کد ${monthlyCode} بر اساس نوع شرکت.`, "ok");
    const tests = [["monthly", monthlyCode], ["fin", "ن-10"], ["div", "ن-52"], ["portfolio", "ن-31"]];
    for (const [type, code] of tests) {
        if (type === "portfolio" && !shouldTestPortfolio) continue;
        if (type !== "portfolio" && !settings[type] && !(type === "fin" && settings.notes)) continue;
        const apiCode = codalApiLetterCode(code);
        const letters = b(await requestQueue.request(s(stock.codal, apiCode, 1), codalSearchOptions));
        const returnedCodes = [...new Set(letters.map(letter => letter.letterCode).filter(Boolean))].join("، ") || "کد در پاسخ درج نشده";
        Y(`${stock.symbol} ${code} — LetterCode=${apiCode}: ${letters.length} اطلاعیه در صفحهٔ اول؛ کدهای پاسخ: ${returnedCodes}`,
            letters.length ? "ok" : "warn");
        letters.slice(0, 5).forEach(letter => Y(`${letter.title} | ${letter.published}`));
    }
}

const reportRenderPolicy = {
    maxWait: 120000, frameWait: 6500, poll: 250, fallbackDelay: 10000,
    tableWait: 15000, staleWait: 20000,
};

async function extractReport(url, kind, serial, periodEnd) {
    async function readReport(reportUrl) {
        const raw = await requestQueue.request(reportUrl, reportOptions);
        const document = new DOMParser().parseFromString(raw, "text/html");
        return E({document, location: new URL(reportUrl), DOMParser}, kind, serial, periodEnd, true);
    }

    let parsed = await readReport(url);
    if (parsed.ok) return parsed;
    const initialUrl = parsed.wrongSheet && parsed.wantValue != null ? p(url, parsed.wantValue) : url;
    if (initialUrl !== url) {
        parsed = await readReport(initialUrl);
        if (parsed.ok) return parsed;
    }
    let reportUrl = initialUrl;
    let reportWindow;
    async function open(nextUrl, prechecked = false) {
        reportUrl = nextUrl;
        if (!prechecked) {
            const result = await readReport(reportUrl);
            if (result.ok) return result;
        }
        reportWindow = await requestQueue.navigation(() => G(reportUrl));
        return null;
    }

    const {maxWait, frameWait, poll, fallbackDelay, tableWait, staleWait} = reportRenderPolicy;
    const started = Date.now();
    const financial = kind === "pl" || kind === "bs";
    let result;
    let currentIssue = "";
    let since = started;
    let fallbackCount = 0;
    let tableSince = 0;
    let staleSince = 0;
    let wantedSheet = null;
    try {
        await open(initialUrl, true);
        while (Date.now() - started < maxWait) {
            requestQueue.check();
            let doc;
            try { doc = reportWindow.document; } catch {}
            if (doc) {
                const body = doc.body?.innerText || "";
                if (accessPage(body, doc.URL)) {
                    await requestQueue.suspend(reportUrl, {...reportOptions, rate: ratePage(body)});
                }
            } else if (q === "iframe" && Date.now() - started > frameWait) {
                q = "popup";
                Q();
                await open(initialUrl, true);
                continue;
            }
            result = E(reportWindow, kind, serial, periodEnd, Date.now() - started > 4000);
            if (result.ok) return result;
            if (result.fatal) {
                if (/مسدود|کپچا/.test(result.fatal)) await requestQueue.suspend(reportUrl, reportOptions);
                throw new Error(result.fatal);
            }
            if (result.wantValue != null) wantedSheet = result.wantValue;
            if (result.wait === "target-table") {
                tableSince ||= Date.now();
                if (Date.now() - tableSince > tableWait) break;
            } else tableSince = 0;
            if (financial) {
                const issue = result.wrongSheet ? "wrongSheet"
                    : ["stale-page", "table", "sheet-mismatch"].includes(result.wait) ? "stale" : "";
                if (issue !== currentIssue) {
                    currentIssue = issue;
                    since = Date.now();
                }
                const delay = fallbackCount === 0 && issue === "wrongSheet" ? 0 : fallbackDelay;
                if (issue && Date.now() - since >= delay) {
                    const action = f(issue, fallbackCount++);
                    const sheet = wantedSheet ?? (kind === "pl" ? 1 : 0);
                    since = Date.now();
                    if (action === "postback") await requestQueue.navigation(() => T(reportWindow, sheet));
                    else if (action === "decision" && serial) {
                        const staticResult = await open(m(serial, sheet));
                        if (staticResult) return staticResult;
                    } else if (action === "base") {
                        const staticResult = await open(h(url));
                        if (staticResult) return staticResult;
                    } else if (!action) break;
                }
            } else if (result.wait === "stale-page") {
                staleSince ||= Date.now();
                if (Date.now() - staleSince > staleWait) {
                    staleSince = 0;
                    const staticResult = await open(url);
                    if (staticResult) return staticResult;
                }
            } else staleSince = 0;
            await n(poll);
        }

        const error = new Error("زمان انتظار گزارش تمام شد (" +
            (result?.wait || result?.err || result?.cur || "جدول نامشخص") + ").");
        try {
            const doc = reportWindow.document;
            error.snap = {
                url: doc.URL,
                title: doc.title,
                tables: [...doc.querySelectorAll("table")].slice(0, 12).map(table => ({
                    id: table.id, rows: table.rows.length, text: r(table.textContent).slice(0, 90),
                })),
                body: r(doc.body?.innerText).slice(0, 1500),
                html: doc.documentElement.outerHTML.slice(0, 1500000),
            };
        } catch {}
        throw error;
    } finally {
        Q();
    }
}

const tsetApi = "https://cdn.tsetmc.com/api";
const maxMarketGapDays = 30;
const dayMs = 86400000;
const persianDate = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC",
});

function formatJalali(date, formatter = persianDate) {
    const parts = Object.fromEntries(formatter.formatToParts(date).map(({type, value}) => [type, value]));
    return `${parts.year}/${parts.month}/${parts.day}`;
}

function jalaliDate(value) {
    const match = l(value).match(/^\s*(\d{4})\/(\d{1,2})\/(\d{1,2})(?:\s|$)/);
    return match ? a(match.slice(1).join("/")) : "";
}

function jalaliToGregorian(value) {
    if (!value) return null;
    const [year, month, day] = value.split("/").map(Number);
    if (year < 1200 || year > 1600 || month < 1 || month > 12 || day < 1 || day > 31) return null;
    const target = year * 10000 + month * 100 + day;
    let low = Math.floor(Date.UTC(year + 621, 0, 1) / dayMs);
    let high = Math.floor(Date.UTC(year + 622, 6, 1) / dayMs);
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const date = new Date(mid * dayMs);
        const parts = Object.fromEntries(persianDate.formatToParts(date).map(part => [part.type, part.value]));
        const candidate = Number(parts.year + parts.month + parts.day);
        if (candidate === target) return Number(date.toISOString().slice(0, 10).replace(/-/g, ""));
        if (candidate < target) low = mid + 1;
        else high = mid - 1;
    }
    return null;
}

function dateEpoch(day) {
    const value = String(day);
    if (!/^\d{8}$/.test(value)) return NaN;
    const date = Date.parse(`${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6)}T00:00:00Z`);
    return Number.isFinite(date) && Number(new Date(date).toISOString().slice(0, 10).replace(/-/g, "")) === Number(day) ? date : NaN;
}

function commodityJobs(value) {
    if (!value?.stocks || typeof value.stocks !== "object") return [];
    return Object.entries(value.stocks).flatMap(([stockKey, stock]) => {
        if (!stock || !["gold", "silver"].includes(stock.commodityType)) return [];
        const savedCode = stock.commodityQuote?.insCode;
        const stringCode = typeof stock.tsetmcInsCode === "string" ? stock.tsetmcInsCode : "";
        const insCode = /^\d{10,20}$/.test(String(savedCode || "")) ? String(savedCode)
            : /^\d{10,20}$/.test(stringCode) ? stringCode : "";
        return [{stockKey, symbol: stock.symbol || stockKey, commodityType: stock.commodityType, insCode}];
    });
}

function loadCommoditySymbols(value) {
    const jobs = commodityJobs(value);
    R("syms").value = jobs.map(job => job.symbol).join("\n");
    return jobs.length;
}

async function fetchCommodityQuote(job, stock) {
    const insCode = job.insCode || (await findMarketInstrument(job.symbol)).insCode;
    if (!/^\d{10,20}$/.test(insCode)) throw new Error("شناسهٔ TSETMC صندوق معتبر نیست.");
    const credentials = "omit";
    const priceResponse = await requestQueue.request(`${tsetApi}/ClosingPrice/GetClosingPriceInfo/${insCode}`, {shape: "closingPriceInfo", credentials});
    const info = priceResponse.closingPriceInfo;
    if (!info || typeof info !== "object" || Array.isArray(info)) throw new Error("اطلاعات قیمت صندوق در TSETMC خالی است.");
    let daily = [];
    try {
        const dailyResponse = await requestQueue.request(`${tsetApi}/ClosingPrice/GetClosingPriceDailyList/${insCode}/40`, {shape: "closingPriceDaily", credentials});
        daily = Array.isArray(dailyResponse.closingPriceDaily) ? dailyResponse.closingPriceDaily : [];
    } catch (error) {
        if (mustPause(error)) throw error;
        Y(`${job.symbol}: تاریخچهٔ کوتاه حجم در دسترس نبود؛ میانگین قبلی حفظ می‌شود (${error.message})`, "warn");
    }
    const ordered = daily.filter(row => Number.isFinite(Number(row.dEven)) && Number(row.dEven) > 0)
        .sort((a, b) => Number(b.dEven) - Number(a.dEven));
    const latest = ordered[0] || {};
    const volumes = ordered.map(row => Number(row.qTotTran5J))
        .filter(value => Number.isFinite(value) && value > 0).slice(0, 30);
    const old = stock.commodityQuote || {};
    let etf = null;
    try {
        const navResponse = await requestQueue.request(`${tsetApi}/Fund/GetETFByInsCode/${insCode}`, {shape: "etf", credentials});
        etf = navResponse.etf && typeof navResponse.etf === "object" && !Array.isArray(navResponse.etf) ? navResponse.etf : null;
    } catch (error) {
        if (mustPause(error)) throw error;
        Y(`${job.symbol}: دریافت NAV ناموفق بود؛ مقدار قبلی حفظ می‌شود (${error.message})`, "warn");
    }
    const numericOrPrevious = (value, previous, divisor = 1) => {
        const number = Number(value);
        return value !== null && value !== undefined && Number.isFinite(number) && number > 0 ? number / divisor : previous ?? null;
    };
    const volumeValue = info.qTotTran5J ?? latest.qTotTran5J;
    const tradeVolume = volumeValue != null && Number.isFinite(Number(volumeValue)) && Number(volumeValue) >= 0
        ? Number(volumeValue) : old.tradeVolume ?? null;
    const tradeValueRaw = info.qTotCap ?? latest.qTotCap;
    const tradeValue = tradeValueRaw != null && Number.isFinite(Number(tradeValueRaw)) && Number(tradeValueRaw) >= 0
        ? Number(tradeValueRaw) / 10 : old.tradeValue ?? null;
    const tradeDate = String(info.dEven || latest.dEven || old.tradeDate || "");
    return {
        insCode,
        symbol: stock.symbol || old.symbol || job.symbol,
        name: old.name || stock.name || "",
        lastPrice: numericOrPrevious(Number(info.pDrCotVal) > 0 ? info.pDrCotVal : latest.pDrCotVal, old.lastPrice, 10),
        closingPrice: numericOrPrevious(Number(info.pClosing) > 0 ? info.pClosing : latest.pClosing, old.closingPrice, 10),
        redemptionNav: numericOrPrevious(etf?.pRedTran, old.redemptionNav, 10),
        monthlyAverageVolume: volumes.length ? Math.round(volumes.reduce((sum, value) => sum + value, 0) / volumes.length)
            : old.monthlyAverageVolume ?? null,
        tradeValue,
        tradeVolume,
        tradeDate,
        navDate: String(etf?.deven || old.navDate || ""),
        navTime: String(etf?.hEven || old.navTime || ""),
        fetchedAt: new Date().toISOString(),
        priceUnit: "toman",
        source: "TSETMC",
    };
}

async function runCommodity(state, persist) {
    if (!Array.isArray(state.records)) state.records = [];
    const completed = new Set(state.records.map(record => record.stockKey));
    while (state.index < state.jobs.length) {
        requestQueue.check();
        const job = state.jobs[state.index];
        state.current = {symbol: job.symbol, type: "اطلاعات روزانه صندوق از TSETMC"};
        await persist();
        J(`${state.index + 1}/${state.jobs.length} — دریافت اطلاعات صندوق ${job.symbol} از TSETMC`);
        const stock = backup?.stocks?.[job.stockKey] || {symbol: job.symbol, commodityQuote: {}};
        if (!completed.has(job.stockKey)) {
            try {
                const quote = await fetchCommodityQuote(job, stock);
                state.records.push({stockKey: job.stockKey, symbol: job.symbol, commodityType: job.commodityType, quote});
                completed.add(job.stockKey);
                state.success++;
                state.lastSuccess = new Date().toISOString();
                Y(`${job.symbol}: قیمت، NAV و آمار معاملات دریافت شد.`, "ok");
            } catch (error) {
                if (mustPause(error)) {
                    if (error.code === "network" || error.code === "timeout") {
                        throw new RequestFailure(error.code, `ارتباط با API سایت TSETMC برای صندوق «${job.symbol}» برقرار نشد. اتصال به TSETMC را بررسی کن و «ادامهٔ استخراج» را بزن.`, {cause: error});
                    }
                    throw error;
                }
                B.push({symbol: job.symbol, kind: "commodityQuote", error: error.message});
                Y(`${job.symbol} — ${error.message}`, "err");
            }
        }
        state.index++;
        await persist();
        H(state.index, state.jobs.length);
    }
}

function storedReportPeriods(stock) {
    const periods = new Map();
    const normalizeDate = value => {
        const candidate = jalaliDate(String(value || "").trim().replaceAll("-", "/"));
        return candidate && jalaliToGregorian(candidate) ? candidate : "";
    };
    const holdingReports = Array.isArray(stock?.holdingFinancialReports) ? stock.holdingFinancialReports : [];
    const holdingDate = (fiscalYear, months) => holdingReports
        .filter(report => Number(report.fiscalYear) === Number(fiscalYear) && Number(report.months) === Number(months) && report.periodEnd)
        .sort((a,b) => String(b.publishedAt || b.capturedAt || "").localeCompare(String(a.publishedAt || a.capturedAt || "")))
        .map(report => normalizeDate(report.periodEnd)).find(Boolean) || "";
    const add = (fiscalYear, months, rawDate, source) => {
        const fy = Number(fiscalYear), periodMonths = Number(months);
        if (!Number.isInteger(fy) || fy < 1300 || fy > 1600 || ![3,6,9,12].includes(periodMonths)) return;
        const reportDate = normalizeDate(rawDate) || holdingDate(fy, periodMonths);
        if (!reportDate) return;
        const period = `${fy}-${periodMonths}`;
        const previous = periods.get(period);
        if (!previous || reportDate > previous.reportDate) periods.set(period, {
            period, fiscalYear: fy, months: periodMonths, reportDate, source: source || "stored-period"
        });
    };
    for (const period of (Array.isArray(stock?.periods) ? stock.periods : [])) {
        add(period?.fiscalYear, period?.months,
            period?.reportDate || period?.periodEnd || period?.endDate || period?.sourcePeriodEnd,
            "stored-period");
    }
    for (const report of holdingReports) {
        add(report?.fiscalYear, report?.months, report?.periodEnd, "stored-holding-n10");
    }
    for (const [period, publication] of Object.entries(stock?.reportPublications || {})) {
        const match = /^(\d{4})-(3|6|9|12)$/.exec(period);
        if (match) add(Number(match[1]), Number(match[2]), publication?.periodEnd, "stored-report-publication-period");
    }
    return [...periods.values()].sort((a,b) => b.reportDate.localeCompare(a.reportDate));
}

function marketJobs(data, symbols) {
    const stocks = Object.entries(data?.stocks || {}).filter(([, stock]) => stock);
    const chosen = new Set();
    for (const {codal} of symbols) {
        const bySymbol = stocks.filter(([key, stock]) => r(stock.symbol || key) === r(codal));
        const matches = bySymbol.length ? bySymbol : stocks.filter(([, stock]) => nameKey(stock.name) === nameKey(codal));
        if (matches.length === 1) chosen.add(matches[0][0]);
        else Y(`«${codal}» در فایل مادر یک نماد یکتا ندارد.`, "warn");
    }
    return stocks.flatMap(([stockKey, stock]) => {
        if (!chosen.has(stockKey)) return [];
        const dates = storedReportPeriods(stock);
        if (!dates.length) Y(`${stock.symbol || stockKey}: تاریخ پایان دوره در گزارش‌های ذخیره‌شده پیدا نشد؛ کدال برای کشف تاریخ فراخوانی نمی‌شود.`, "warn");
        return dates.filter(item => !stock.historicalMarket?.[item.period]?.market).map(item => ({
            stockKey, symbol: stock.symbol || stockKey, period: item.period,
            publication: {source: "stored-report-period", reportDate: item.reportDate,
                periodEnd: item.reportDate, months: item.months}
        }));
    });
}

async function marketInstrument(stock, symbol) {
    const code = String(stock.tsetmcInsCode || "").trim();
    if (typeof stock.tsetmcInsCode === "number" && !Number.isSafeInteger(stock.tsetmcInsCode)) {
        throw new Error("شناسهٔ عددی نماد در بکاپ دقت کافی ندارد؛ آن را به‌صورت متن ثبت کن.");
    }
    if (/^\d{10,20}$/.test(code)) return code;
    return (await findMarketInstrument(symbol, stock?.name || stock?.companyName || "")).insCode;
}

function normalizeTsetmcSymbol(value) {
    let valueKey = nameKey(value).replace(/[يى]/g, "ی").replace(/ك/g, "ک");
    // TSETMC sometimes appends market/list suffixes such as -1 or 1 to lVal18AFC.
    valueKey = valueKey.replace(/[-_](?:1|2|3)$/, "");
    if (/[\u0600-\u06ff]/.test(valueKey)) valueKey = valueKey.replace(/(?:1|2|3)$/, "");
    return valueKey;
}

async function findMarketInstrument(input, companyName = "") {
    const queries = [...new Set([String(input || "").trim(), String(companyName || "").trim()].filter(Boolean))];
    const byCode = new Map();
    const errors = [];
    for (const query of queries) {
        try {
            const result = await requestQueue.request(`${tsetApi}/Instrument/GetInstrumentSearch/${encodeURIComponent(r(query))}`,
                {shape: "instrumentSearch", cache: false});
            const rows = Array.isArray(result?.instrumentSearch) ? result.instrumentSearch : [];
            for (const item of rows) {
                const rawCode = item?.insCode;
                const insCode = typeof rawCode === "string" ? rawCode : Number.isSafeInteger(rawCode) ? String(rawCode) : "";
                if (!/^\d{10,20}$/.test(insCode) || !item?.lVal18AFC) continue;
                byCode.set(insCode, {...item, insCode});
            }
        } catch (error) { errors.push(error?.message || String(error)); }
    }
    const candidates = [...byCode.values()];
    const wanted = normalizeTsetmcSymbol(input);
    let matches = candidates.filter(item => normalizeTsetmcSymbol(item.lVal18AFC) === wanted);
    if (!matches.length && companyName) {
        const companyKey = nameKey(companyName);
        matches = candidates.filter(item => nameKey(item.lVal30) === companyKey ||
            (companyKey.length >= 5 && nameKey(item.lVal30).includes(companyKey)));
    }
    if (!matches.length) {
        const nearby = candidates.slice(0, 8).map(item => `${item.lVal18AFC} (${item.lVal30 || "بدون نام شرکت"})`).join("، ");
        throw new Error(`نماد «${input}» در جستجوی TSETMC پیدا نشد. ${nearby ? "نتایج نزدیک: " + nearby : "پاسخ جستجو نماد قابل‌استفاده نداشت."} ${errors.length ? "جزئیات: " + errors.join("؛ ") : "نام شرکت را در بکاپ بررسی کن یا insCode معتبر را دستی ثبت کن."}`);
    }
    const unique = new Map(matches.map(item => [item.insCode, item]));
    let item;
    if (unique.size === 1) {
        item = [...unique.values()][0];
    } else {
        const cacheKey = `bours_tsetmc_instrument_${normalizeTsetmcSymbol(input)}_${nameKey(companyName)}`;
        let remembered = "";
        try { remembered = localStorage.getItem(cacheKey) || ""; } catch (_) {}
        if (remembered && unique.has(remembered)) item = unique.get(remembered);
        if (!item) {
            const choices = [...unique.values()].slice(0, 12);
            const options = choices.map((candidate,index) =>
                `${index+1}) ${candidate.lVal18AFC} — ${candidate.lVal30 || "بدون نام شرکت"} — شناسه: ${candidate.insCode}`).join("\n");
            const answer = window.prompt(
                `برای نماد «${input}» چند شناسه در TSETMC پیدا شد.\nنام شرکت در بکاپ: ${companyName || "ثبت نشده"}\n\n`+
                options+`\n\nشماره گزینه صحیح را وارد کن. انتخاب برای دفعات بعد ذخیره می‌شود.`
            );
            const selectedIndex = Number(String(answer || "").trim()) - 1;
            if (answer === null || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= choices.length)
                throw new Error(`برای «${input}» انتخاب شناسه TSETMC انجام نشد؛ استخراج این نماد متوقف شد.`);
            item = choices[selectedIndex];
            try { localStorage.setItem(cacheKey, item.insCode); } catch (_) {}
        }
    }
    return {insCode: item.insCode, symbol: r(item.lVal18AFC), company: r(item.lVal30 || "")};
}

async function discoverMarketJobs(state, persist) {
    while (state.lookupIndex < state.symbols.length) {
        requestQueue.check();
        const input = state.symbols[state.lookupIndex];
        state.current = {symbol: input, type: "خواندن تاریخ گزارش ذخیره‌شده و نماد TSETMC"};
        J(`خواندن گزارش‌های ذخیره‌شده: ${input}`);
        try {
            const matches = Object.entries(backup?.stocks || {}).filter(([key, stock]) =>
                stock && r(stock.symbol || key) === r(input));
            if (matches.length > 1) throw new Error("نماد در فایل مادر یکتا نیست.");
            const [stockKey, stock] = matches[0] || [input, null];
            let periodsForSymbol = [];
            const missionRange = window.__boursExtractionRequest?.dateRange;
            if (!backup?.stocks && missionRange?.from && missionRange?.to) {
                const {insCode} = state.instrument || await marketInstrument(stock || {}, input);
                state.instrument = {insCode, symbol: stock?.symbol || input};
                const parseMonth = value => { const m = l(value).match(/^(1[34]\d{2})\/(0?[1-9]|1[0-2])$/); return m ? {year:+m[1],month:+m[2]} : null; };
                const from = parseMonth(missionRange.from), to = parseMonth(missionRange.to);
                if (!from || !to || from.year*12+from.month > to.year*12+to.month) throw new Error("بازه ماهانه شمسی دستور استخراج معتبر نیست.");
                const months=[];let y=from.year,m=from.month;while(y*12+m<=to.year*12+to.month){const period=`month:${y}-${String(m).padStart(2,"0")}`;months.push({period,publication:{source:"month-start",targetJalali:`${y}/${String(m).padStart(2,"0")}/01`,reportDate:`${y}/${String(m).padStart(2,"0")}/01`,months:m}});m++;if(m>12){m=1;y++;}}
                periodsForSymbol=months;
            } else if (state.manualDate) {
                const {insCode} = state.instrument || await marketInstrument(stock || {}, input);
                state.instrument = {insCode, symbol: stock?.symbol || input};
                periodsForSymbol = [{period: state.manualDate, publication: {
                    source: "manual", targetJalali: state.manualDate, reportDate: state.manualDate
                }}];
            } else {
                if (!stock) throw new Error("فایل مادر متصل نیست یا نماد در آن وجود ندارد؛ برای استخراج مستقل تاریخ را دستی وارد کنید.");
                const {insCode} = state.instrument || await marketInstrument(stock, input);
                state.instrument = {insCode, symbol: stock.symbol || input};
                const stored = storedReportPeriods(stock);
                periodsForSymbol = stored.filter(item => !stock.historicalMarket?.[item.period]?.market).map(item => ({
                    period: item.period, publication: {source: "stored-report-period",
                        reportDate: item.reportDate, periodEnd: item.reportDate, months: item.months}
                }));
                if (!periodsForSymbol.length) throw new Error("برای این نماد تاریخ گزارش مالی ذخیره‌شده و بدون ارزش بازار پیدا نشد؛ ابتدا گزارش را در برنامه ثبت کنید یا تاریخ را دستی وارد کنید.");
            }
            for (const job of periodsForSymbol) {
                if (!state.jobs.some(saved => saved.insCode === state.instrument.insCode && saved.period === job.period)) {
                    state.jobs.push({...job, stockKey, symbol: state.instrument.symbol, insCode: state.instrument.insCode});
                }
            }
        } catch (error) {
            if (mustPause(error)) throw error;
            B.push({symbol: input, error: error.message});
            Y(`${input} — ${error.message}`, "err");
        }
        state.lookupIndex++;
        state.instrument = null;
        await persist();
    }
}

async function historicalShares(insCode, tradingDate) {
    const historyUrl = `${tsetApi}/Instrument/GetInstrumentHistory/${insCode}/${tradingDate}`;
    try {
        const data = await requestQueue.request(historyUrl, {shape: "instrumentHistory"});
        const shares = Number(data.instrumentHistory?.zTitad);
        if (Number.isSafeInteger(shares) && shares > 0) return {shares, source: historyUrl};
    } catch (error) {
        if (mustPause(error) || (error.code === "http" && ![404, 500].includes(error.status))) throw error;
    }
    const changeUrl = `${tsetApi}/Instrument/GetInstrumentShareChange/${insCode}`;
    const data = await requestQueue.request(changeUrl, {shape: "instrumentShareChange"});
    const events = data.instrumentShareChange ?? data.instrumentShareChanges;
    if (!Array.isArray(events) || !events.length) throw new Error("تعداد سهام تاریخی برای این تاریخ در دسترس نیست.");
    const byDate = new Map();
    for (const row of events) {
        const date = Number(row.dEven);
        const old = Number(row.numberOfShareOld);
        const current = Number(row.numberOfShareNew);
        if (!Number.isFinite(dateEpoch(date)) || !Number.isSafeInteger(old) || old <= 0 ||
            !Number.isSafeInteger(current) || current <= 0) continue;
        const previous = byDate.get(date);
        if (previous && (previous.old !== old || previous.current !== current)) throw new Error("سابقهٔ تغییر تعداد سهام در یک تاریخ متناقض است.");
        byDate.set(date, {date, old, current});
    }
    const ordered = [...byDate.values()].sort((a, b) => a.date - b.date);
    if (!ordered.length) throw new Error("سابقهٔ معتبر تغییر تعداد سهام پیدا نشد.");
    const nextIndex = ordered.findIndex(event => event.date > tradingDate);
    const previous = nextIndex === -1 ? ordered.at(-1) : ordered[nextIndex - 1];
    const next = nextIndex === -1 ? null : ordered[nextIndex];
    if (previous && next && previous.current !== next.old) throw new Error("تعداد سهام بین دو رویداد تاریخی قابل تعیین نیست.");
    return {shares: previous?.current ?? next.old, source: changeUrl};
}

async function getHistoricalMarket(job, stock) {
    const publication = job.publication || {};
    const targetJalali = jalaliDate(publication.reportDate || publication.periodEnd || publication.targetJalali);
    const requestedDate = jalaliToGregorian(targetJalali);
    if (!requestedDate) throw new Error("تاریخ پایان دوره گزارش در فایل مادر ثبت نشده یا معتبر نیست؛ تاریخ از کدال دریافت نمی‌شود.");
    const insCode = job.insCode || await marketInstrument(stock || {}, job.symbol);
    const priceSource = `${tsetApi}/ClosingPrice/GetClosingPriceDailyList/${insCode}/0`;
    const data = await requestQueue.request(priceSource, {shape: "closingPriceDaily"});
    const targetEpoch = dateEpoch(requestedDate);
    let trading;
    const monthStart = publication.source === "month-start";
    for (const row of data.closingPriceDaily) {
        const date = Number(row.dEven), epoch = dateEpoch(date);
        if (!Number.isFinite(epoch) || Number(row.zTotTran) <= 0 || Number(row.pClosing) <= 0 ||
            !Number.isFinite(Number(row.zTotTran)) || !Number.isFinite(Number(row.pClosing))) continue;
        if (monthStart) {
            const jalali = formatJalali(new Date(epoch));
            if (jalali.slice(0,7) !== targetJalali.slice(0,7) || date < requestedDate) continue;
            const gap = (epoch - targetEpoch) / dayMs;
            if (gap >= 0 && gap <= 10 && (!trading || date < trading.date)) trading = {row,date,gap};
        } else {
            if (date > requestedDate) continue;
            const gap = (targetEpoch - epoch) / dayMs;
            if (gap >= 0 && gap <= maxMarketGapDays && (!trading || date > trading.date)) trading = {row,date,gap};
        }
    }
    if (!trading) throw new Error(monthStart ? "در ابتدای این ماه شمسی معامله معتبر در ۱۰ روز نخست پیدا نشد." : `در ${maxMarketGapDays} روز منتهی به تاریخ پایان دوره گزارش، معاملهٔ معتبر پیدا نشد.`);
    const {shares, source} = await historicalShares(insCode, trading.date);
    const closeRial = Number(trading.row.pClosing);
    const dailyValue = Number(trading.row.qTotCap);
    return {
        targetJalali, dateBasis: publication.source === "month-start" ? "month-start" : publication.source === "manual" ? "manual" : "stored-report-date",
        reportDate: targetJalali, letterSerial: publication.letterSerial || "",
        publicationSource: publication.url || "",
        market: {
            insCode, requestedDate, tradingDate: trading.date, gapDays: trading.gap, afterTarget: false,
            closeRial, sharesOnDate: shares, marketCapBillionToman: closeRial * (shares / 1e10),
            dailyTradeValueRial: trading.row.qTotCap != null && Number.isFinite(dailyValue) && dailyValue >= 0 ? dailyValue : null,
            priceSource, sharesSource: source, unit: "rial",
        },
    };
}

async function runMarket(state, persist) {
    if (state.standalone) await discoverMarketJobs(state, persist);
    if (!state.jobs.length) Y("برای ورودی‌های انتخابی، دوره‌ای برای استخراج پیدا نشد.", "warn");
    while (state.index < state.jobs.length) {
        requestQueue.check();
        const job = state.jobs[state.index];
        state.current = {symbol: job.symbol, type: "TSETMC", report: job.publication.letterSerial || job.period};
        await persist();
        J(`${state.index + 1}/${state.jobs.length} — ${job.symbol} — ${job.period}`);
        const stock = backup?.stocks[job.stockKey];
        if (!stock?.historicalMarket?.[job.period]?.market) {
            let record;
            try {
                record = await getHistoricalMarket(job, stock);
                requestQueue.check();
            } catch (error) {
                if (mustPause(error)) throw error;
                B.push({symbol: job.symbol, period: job.period, error: error.message});
                Y(`${job.symbol} ${job.period} — ${error.message}`, "err");
            }
            if (record) {
                const previous = stock?.historicalMarket?.[job.period] || {};
                state.index++;
                state.success++;
                state.lastSuccess = new Date().toISOString();
                // Persist the small period record and checkpoint together. The source backup stays intact.
                await transaction(stateStore, "readwrite", tx => {
                    const store = tx.objectStore(stateStore);
                    store.put({...state, failures: B}, "run");
                    store.put({stockKey: job.stockKey, period: job.period, record, symbol: job.symbol, publication: job.publication}, `market:${state.id}:${state.index}`);
                });
                if (stock) {
                    stock.historicalMarket ||= {};
                    stock.historicalMarket[job.period] = {...previous, ...record};
                }
                scheduleMasterSync();
                Y(`${job.symbol} ${job.period}: ${record.market.marketCapBillionToman.toLocaleString("fa-IR")} میلیارد تومان`, "ok");
                H(state.index, state.jobs.length);
                continue;
            }
        }
        state.index++;
        await persist();
    }
}

function marketRecords(state) {
    const prefix = `market:${state.id}:`;
    return transaction(stateStore, "readonly", tx => tx.objectStore(stateStore)
        .getAll(IDBKeyRange.bound(prefix, prefix + "\uffff")));
}

async function restoreMarketRecords(state, target = backup) {
    if (!state || !target) return;
    for (const {stockKey, period, record} of await marketRecords(state)) {
        const stock = target.stocks[stockKey];
        if (!stock) continue;
        stock.historicalMarket ||= {};
        stock.historicalMarket[period] = {...stock.historicalMarket[period], ...record};
    }
}

const tgjuUrl = "https://www.tgju.org/";
const quoteFields = [
    {id: "gold18k", key: "gold18kMarketToday", slugs: ["geram18"], labels: /^(طلای? 18 عیار|طلا 18)$/, local: true},
    {id: "coin", key: "coinToday", slugs: ["sekee"], labels: /^سکه امامی$/, local: true},
    {id: "dollar", key: "dollarToday", slugs: ["price_dollar_rl"], labels: /^(دلار|دلار آمریکا)$/, local: true},
    {id: "tether", key: "tetherToday", slugs: ["crypto-tether-irr", "price_tether"], labels: /^تتر$/, local: true},
    {id: "goldOunce", key: "goldOunceToday", slugs: ["ons"], labels: /^انس طلا$/},
    {id: "silverOunce", key: "silverOunceToday", slugs: ["silver", "ons-silver"], labels: /^انس نقره$/},
    {id: "silver999", key: "silver999GramMarketToday", slugs: ["silver_999"], labels: /^گرم نقره 999$/, local: true},
];

function tgjuQuotes(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const rows = [...doc.querySelectorAll("tr")];
    return quoteFields.map(field => {
        let row;
        for (const slug of field.slugs) {
            row = rows.find(candidate => candidate.getAttribute("data-market-row") === slug ||
                candidate.querySelector(`a[href$="/profile/${slug}"]`));
            if (row) break;
        }
        row ||= rows.find(candidate => {
            const label = candidate.querySelector("th,td");
            return label && field.labels.test(l(r(label.textContent)).replace(/^اونس/, "انس"));
        });
        if (!row) return {field};
        const label = row.querySelector("th") || row.cells[0];
        const cell = row.querySelector(".nf, [data-col='price'], td.price") || row.cells[1];
        const priceText = l(row.getAttribute("data-price") || cell?.textContent).trim().replace(/[,٬]/g, "").replace(/٫/g, ".");
        const rawValue = /^\d+(?:\.\d+)?$/.test(priceText) ? Number(priceText) : NaN;
        if (!Number.isFinite(rawValue) || rawValue <= 0) return {field};
        return {field, value: {
            rawValue, rawUnit: field.local ? "ریال" : "دلار/انس",
            sourceLabel: r(label?.textContent), sourceTime: r((row.querySelector(".time") || [...row.cells].filter(cell => !cell.classList.contains("chart-td")).at(-1))?.textContent),
        }};
    });
}

async function runGold(state) {
    if (state.index) return;
    state.current = {type: "TGJU"};
    await saveState(state);
    J("در حال خواندن نرخ‌های طلا، نقره و ارز…");
    const html = await requestQueue.request(tgjuUrl, {format: "html", cache: false});
    requestQueue.check();
    const previous = backup?.goldMarket || {};
    const next = {...previous, tgjuSourceValues: {...previous.tgjuSourceValues}};
    for (const {field, value} of tgjuQuotes(html)) {
        if (!value) {
            B.push({kind: field.id, error: "نرخ معتبر در صفحه پیدا نشد."});
            continue;
        }
        next.tgjuSourceValues[field.id] = value;
        if (!previous.tgjuManualOverrides?.[field.id] && !previous.tgjuManualOverrides?.[field.key]) {
            next[field.key] = field.local ? value.rawValue / 10 : value.rawValue;
        }
        state.success++;
    }
    if (state.success) {
        next.tgjuUpdatedAt = new Date().toISOString();
        next.tgjuSource = tgjuUrl;
    }
    state.index = 1;
    state.lastSuccess = state.success ? new Date().toISOString() : null;
    await transaction(stateStore, "readwrite", tx => {
        const store = tx.objectStore(stateStore);
        store.put(next, `gold:${state.id}`);
        store.put({...state, failures: B}, "run");
    });
    if (backup && state.success) backup.goldMarket = next;
    if (state.success) scheduleMasterSync();
    for (const failure of B) Y(`${failure.kind}: ${failure.error}`, "warn");
}

const dollarHistoryPage = "https://www.tgju.org/profile/price_dollar_rl/history";
const dollarHistoryApi = "https://api.tgju.org/v1/market/indicator/summary-table-data/price_dollar_rl";
const dollarMethod = "first_available_daily_open_in_jalali_month";
const numeric = new Intl.NumberFormat("fa-IR", {maximumFractionDigits: 2});
const tehranDate = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Tehran",
});
const todayInIran = () => formatJalali(new Date(), tehranDate);

function readDollarJobs() {
    const readMonth = input => {
        const value = l(input.trim()).replaceAll("-", "/");
        if (!/^\d{4}\/\d{1,2}(?:\/\d{1,2})?$/.test(value)) return "";
        const date = jalaliDate(value.split("/").length === 2 ? value + "/01" : value);
        return jalaliToGregorian(date) ? date.slice(0, 7) : "";
    };
    const from = readMonth(R("usdFrom").value);
    const to = R("usdTo").value.trim() ? readMonth(R("usdTo").value) : todayInIran().slice(0, 7);
    if (!from || !to || from > to || to > todayInIran().slice(0, 7)) {
        throw new Error("بازهٔ شمسی معتبر وارد کن. نمونه ۱۴۰۴/۰۱ تا ۱۴۰۴/۱۲. ماه پایان باید حداکثر ماه جاری باشد.");
    }
    const toIndex = value => Number(value.slice(0, 4)) * 12 + Number(value.slice(5)) - 1;
    const count = toIndex(to) - toIndex(from) + 1;
    if (count > 120) throw new Error("برای هر اجرا بازه‌ای حداکثر ۱۲۰ ماهه انتخاب کن.");
    return Array.from({length: count}, (_, offset) => {
        const index = toIndex(from) + offset;
        const month = `${Math.floor(index / 12)}/${String(index % 12 + 1).padStart(2, "0")}`;
        return {month};
    });
}

async function dollarMonthRate(month) {
    const filterFrom = month + "/01";
    const lastDay = [31, 30, 29].map(day => month + "/" + day).find(jalaliToGregorian);
    const today = todayInIran();
    const filterTo = lastDay > today ? today : lastDay;
    const query = new URLSearchParams({
        lang: "fa", draw: "1", start: "0", length: "31", from: filterFrom, to: filterTo, convert_to_ad: "1",
    });
    const source = dollarHistoryApi + "?" + query;
    const response = await requestQueue.request(source, {shape: "data", cache: false});
    requestQueue.check();
    if (Number(response.recordsFiltered) > response.data.length) {
        throw new Error("آرشیو TGJU پاسخ کامل این ماه را نداد.");
    }
    const rows = response.data.map(row => {
        const jalali = jalaliDate(row?.[7] ?? "");
        const date = jalaliToGregorian(jalali);
        const gregorian = l(row?.[6] ?? "").replace(/\//g, "");
        const raw = l(row?.[0] ?? "").trim().replace(/[,٬]/g, "");
        const rialPerDollar = /^\d+$/.test(raw) ? Number(raw) : NaN;
        return {date, jalali, gregorian, rialPerDollar};
    });
    if (rows.some(row => !row.date || row.jalali < filterFrom || row.jalali > filterTo || String(row.date) !== row.gregorian)) {
        throw new Error("تاریخ ردیف‌های آرشیو با بازهٔ این ماه هم‌خوانی ندارد.");
    }
    const available = rows.filter(row => Number.isSafeInteger(row.rialPerDollar) && row.rialPerDollar > 0)
        .sort((first, second) => first.date - second.date);
    if (!available.length) throw new Error("برای این ماه نرخ بازگشایی معتبری در آرشیو پیدا نشد.");
    const {date, jalali, rialPerDollar} = available[0];
    if (available.some(row => row.date === date && row.rialPerDollar !== rialPerDollar)) {
        throw new Error("آرشیو برای نخستین روز دو نرخ بازگشایی متفاوت برگرداند.");
    }
    const requestedDate = jalaliToGregorian(filterFrom);
    return {
        month, requestedDate, date, jalali, rialPerDollar, tomanPerDollar: rialPerDollar / 10,
        gapDays: (dateEpoch(date) - dateEpoch(requestedDate)) / dayMs, afterTarget: date > requestedDate,
        source, historyPage: dollarHistoryPage, filterFrom, filterTo, pagesChecked: 1,
        unit: "rial_per_dollar", method: dollarMethod,
    };
}

async function runDollar(state, persist) {
    // Re-apply any already fetched rates before continuing a resumed run.
    if (masterConfigured && (state.rates || []).length) {
        masterSyncPending = true;
        await flushMasterSync();
        if (masterSyncPending) throw new Error("نرخ‌های قبلی هنوز در فایل مادر ذخیره نشده‌اند؛ اتصال و مجوز فایل مادر را بررسی کن.");
    }
    while (state.index < state.jobs.length) {
        requestQueue.check();
        const {month} = state.jobs[state.index];
        state.current = {type: month};
        await persist();
        J(`در حال دریافت نرخ دلار ماه ${month}…`);
        let rate;
        try {
            rate = await dollarMonthRate(month);
        } catch (error) {
            if (mustPause(error)) throw error;
            B.push({month, error: error.message});
            Y(`${month} — ${error.message}`, "warn");
        }
        if (rate) {
            state.rates.push(rate);
            state.success++;
            state.lastSuccess = new Date().toISOString();
        }
        state.index++;
        await persist();
        // Do not rely on the debounced timer for monthly currency data: write each
        // successful month to the master file before starting the next month.
        if (rate && masterConfigured) {
            masterSyncPending = true;
            await flushMasterSync();
            if (masterSyncPending) throw new Error(`نرخ دلار ${month} دریافت شد اما هنوز در فایل مادر ذخیره نشده است؛ مجوز فایل مادر را بررسی و سپس ادامه استخراج را بزن.`);
        }
        showRun(state);
        showDollarResults(state);
    }
}

function dollarBackup(target, state) {
    applyPeriodDollars(target, state.rates || [], state.fillPeriods !== false);
    return target;
}

async function downloadDollarCsv() {
    if (O) return;
    try {
        await ready;
        const state = await stateGet("dollarRun");
        if (!state?.rates?.length) return Y("برای دانلود CSV، ابتدا نرخ‌ها را استخراج کن.", "warn");
        const rows = ["month_jalali,month_start_jalali,quote_date_jalali,quote_date_gregorian,rial_per_usd,toman_per_usd"];
        for (const rate of state.rates) {
            const date = String(rate.date);
            rows.push([rate.month, rate.filterFrom, rate.jalali, `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6)}`, rate.rialPerDollar, rate.tomanPerDollar].join(","));
        }
        downloadBlob(new Blob([rows.join("\r\n") + "\r\n"], {type: "text/csv;charset=utf-8"}), "usd-month-start-tgju.csv");
    } catch (error) {
        showFailure(error);
    }
}

function embeddedCodalData(doc) {
    for (const script of doc.scripts) {
        const content = script.textContent;
        const start = /\b(?:var|let|const)\s+datasource\s*=\s*(?=\{)/i.exec(content);
        if (!start) continue;
        const offset = start.index + start[0].length;
        let depth = 0, quoted = false, escaped = false;
        for (let index = offset; index < content.length; index++) {
            const char = content[index];
            if (quoted) {
                if (escaped) escaped = false;
                else if (char === "\\") escaped = true;
                else if (char === '"') quoted = false;
            } else if (char === '"') quoted = true;
            else if (char === "{") depth++;
            else if (char === "}" && --depth === 0) {
                try {
                    const parsed = JSON.parse(content.slice(offset, index + 1));
                    if (Array.isArray(parsed.sheets)) return parsed;
                } catch {}
                break;
            }
        }
    }
    return null;
}

function embeddedCodalTable(table, index, sheet) {
    if (!Array.isArray(table?.cells)) return null;
    const cells = table.cells.filter(cell => cell && Number.isInteger(+cell.rowSequence) &&
        Number.isInteger(+cell.columnSequence) && +cell.rowSequence >= 0 && +cell.columnSequence >= 0 && +cell.columnSequence < 500);
    const rowIds = [...new Set(cells.map(cell => +cell.rowSequence))].sort((a, b) => a - b);
    const columnIds = [...new Set(cells.map(cell => +cell.columnSequence))].sort((a, b) => a - b);
    if (!rowIds.length || columnIds.length < 2) return null;
    const columns = new Map(columnIds.map((id, position) => [id, position]));
    const rows = new Map(rowIds.map(id => [id, []]));
    for (const cell of cells) rows.get(+cell.rowSequence).push(cell);
    const text = value => value == null ? "" : String(value).trim();
    const rawRows = [];
    const layout = [];
    let headerRows = 0;
    const visibleRows = [...rows.values()].filter(row => row.some(cell => cell.isVisible !== false));
    const expanded = visibleRows.map(() => Array(columnIds.length));
    for (const [index, row] of visibleRows.entries()) {
        const values = expanded[index];
        const entries = [];
        for (const cell of row.sort((first, second) => +first.columnSequence - +second.columnSequence)) {
            const column = columns.get(+cell.columnSequence);
            const value = text(cell.value);
            const header = /header|fixedrow/i.test((cell.cellGroupName || "") + " " + (cell.rowTypeName || ""));
            const rowSpan = Math.min(expanded.length - index, Math.max(1, Math.trunc(+cell.rowSpan) || 1));
            const colSpan = Math.min(values.length - column, Math.max(1, Math.trunc(+cell.colSpan) || 1));
            for (let y = index; y < index + rowSpan; y++) {
                for (let x = column; x < column + colSpan; x++) expanded[y][x] ??= value;
            }
            values[column] = value;
            entries.push({text: value, column, rowSpan, colSpan, header});
        }
        const isHeading = entries.some(cell => cell.header) ||
            (rawRows.length === 0 && /^(شرح|عنوان|نامشرکت)$/.test(tableKeyText(values[0])));
        if (isHeading && headerRows === rawRows.length) headerRows++;
        rawRows.push(Array.from(values, cell => cell ?? ""));
        layout.push(entries);
    }
    if (!rawRows.some(row => row.some(Boolean))) return null;
    return {title: text(table.title_Fa || table.titleFa || table.title || sheet.title_Fa),
        tableIndex: index, rawRows, layout, headerRows};
}

function embeddedCodalTables(data, expectedId, expectedTitle, pageConfirmed) {
    const sheets = data?.sheets || [];
    const byId = sheets.filter(sheet => sheet && [sheet.sheetId, sheet.SheetId].some(value =>
        value != null && String(value) === String(expectedId)));
    const byTitle = expectedTitle && sheets.filter(sheet => tableKeyText(sheet?.title_Fa) === tableKeyText(expectedTitle));
    const selected = byId.length ? byId : byTitle?.length ? byTitle : pageConfirmed && sheets.length === 1 ? sheets : [];
    return selected.flatMap(sheet => Array.isArray(sheet.tables) ? sheet.tables.map((table, index) =>
        embeddedCodalTable(table, index, sheet)).filter(Boolean) : []);
}

const codalQuery = (address, key) => [...new URL(address).searchParams]
    .find(([name]) => name.toLowerCase() === key.toLowerCase())?.[1] || "";

function codalSheetUrl(address, id) {
    const url = new URL(address);
    for (const key of [...url.searchParams.keys()]) {
        if (key.toLowerCase() === "sheetid") url.searchParams.delete(key);
    }
    if (id != null) url.searchParams.set("sheetId", String(id));
    return url.href;
}

const tableKeyText = value => r(l(value)).replace(/[آأإ]/g, "ا").replace(/[^\p{L}\p{N}]/gu, "");
function portfolioSheetKind(value) {
    const key = tableKeyText(value);
    if (/غیربورسی|غیرقابل|خارجازبورس|سایرشرکتها|شرکتهایغیرپذیرفته|غیرپذیرفتهشده/.test(key)) return "unlisted";
    if (/بورسی|قابلمعامله|پذیرفتهشده|بازارسرمایه/.test(key)) return "listed";
    // The report's two portfolio sections can be tabs under one LetterSerial.
    if (/پ[و]?رتفوی|صورتوضعیتپرتفوی|سرمایهگذاری.*شرکت|شرکتها/.test(key)) return "generic";
    return null;
}
const portfolioTitle = value => portfolioSheetKind(value) !== null;
const holdingDetailTitle = value => /جزئیاتدرامد.*عملیاتی.*سرمایهگذاری/.test(tableKeyText(value));
const incomeTitle = value => {
    const key = tableKeyText(value);
    // Accept the explanatory-note section headers exactly as encountered,
    // including captions that only say "سایر درآمدها" or "سایر هزینه‌ها".
    return /سایر(?:درامد|هزینه)(?:ها|های)?/.test(key) ||
        /(?:درامد|هزینه).{0,40}(?:عملیاتی|غیرپیمانی|غیرعملیاتی)|(?:درامد|هزینه)(?:ها|های)?(?:سرمایهگذاری|مالی)|سودسرمایهگذاری|هزینههای(?:عمومی|اداری|فروش)|بهایتمامشدهدرامد/.test(key);
};
const textOf = node => (node?.textContent || "").replace(/\s+/g, " ").trim();

function tableCellText(cell) {
    const form = cell.querySelector("input:not([type=hidden]),textarea,select");
    const formatted = cell.querySelector(".spanFormattedValue");
    return textOf(formatted) || textOf(cell) || form?.value || "";
}

function tableGrid(table) {
    const rows = [...table.rows];
    const grid = Array.from(rows, () => []);
    const layout = [];
    rows.forEach((row, ri) => {
        let ci = 0;
        layout.push([...row.cells].map(cell => {
            while (grid[ri][ci] !== undefined) ci++;
            const text = tableCellText(cell);
            const rowSpan = cell.rowSpan || rows.length - ri;
            const colSpan = cell.colSpan || 1;
            const entry = {text, column: ci, rowSpan, colSpan, header: cell.tagName === "TH"};
            for (let y = ri; y < Math.min(rows.length, ri + rowSpan); y++) {
                for (let x = ci; x < ci + colSpan; x++) grid[y][x] = text;
            }
            ci += colSpan;
            return entry;
        }));
    });
    const width = Math.max(0, ...grid.map(row => row.length));
    const rawRows = grid.map(row => Array.from({length: width}, (_, col) => row[col] ?? ""));
    let headerRows = table.tHead?.rows.length || 0;
    if (!headerRows) {
        for (const row of rows) {
            if (!row.cells.length || ![...row.cells].every(cell => cell.tagName === "TH")) break;
            headerRows++;
        }
    }
    if (!headerRows && /^(شرح|نامشرکت)/.test(tableKeyText(rawRows[0]?.[0]))) headerRows = 1;
    return {rawRows, layout, headerRows};
}

function codalNumber(value) {
    const str = l(value).replace(/[٬,\s\u200e\u200f]/g, "").replace(/٫/g, ".").replace(/[−–]/g, "-")
        .replace(/[٪%]$/, "").replace(/^\((.+)\)$/, "-$1");
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(str) && Number.isFinite(Number(str)) ? Number(str) : null;
}

function portfolioHeaderRows(table) {
    const rows = table.rawRows || [];
    let count = Math.max(0, Math.min(rows.length, Number(table.headerRows) || 0));
    const headerPattern = /انتهای?دوره|پایاندوره|ابتدای?دوره|تغییرات|درصدمالکیت|بهایتمامشده|ارزشبازار|ارزشبراوردی|سودبراوردی|سودپیشبینی|تکراردر(?:دوره)?بعد|تعدادسهام|تعدادسهم|نامشرکت|نامسرمایهپذیر/;
    for (let index = 0; index < Math.min(6, rows.length); index++) {
        const normalized = rows[index].map(tableKeyText);
        const numericCells = rows[index].slice(1).filter(value => codalNumber(value) != null).length;
        const headerLike = normalized.some(value => headerPattern.test(value));
        if (headerLike && numericCells === 0) count = Math.max(count, index + 1);
        else if (numericCells > 0) break;
    }
    return count;
}

function headingsFor(table) {
    const headerRows = portfolioHeaderRows(table);
    return (table.rawRows[0] || []).map((_, col) => [...new Set(table.rawRows.slice(0, headerRows)
        .map(row => row[col]).filter(Boolean))]);
}

function sheetMenu(doc) {
    const selects = [...doc.querySelectorAll("select")];
    const hasReportSheets = candidate => [...candidate.options].some(option =>
        /گزارشتفسیری|یادداشت|توضیحی/i.test(tableKeyText(textOf(option))));
    const preferred = selects.find(select =>
        select.matches('select#ddlTable, select[id$="ddlTable"], select[name$="$ddlTable"]'));
    const select = preferred || selects.find(hasReportSheets) || selects.find(candidate =>
        [...candidate.options].some(option =>
            /صورتسودوزیان|صورتوضعیتمالی/i.test(tableKeyText(textOf(option)))));
    if (!select) return [];
    return [...select.options].flatMap(option => {
        const raw = String(option.value || option.getAttribute("data-sheet-id") || "").trim();
        return /^\d+$/.test(raw)
            ? [{id: Number(raw), title: textOf(option), selected: option.selected}]
            : [];
    });
}

function sheetTables(doc) {
    const headings = [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6,legend,label,div,span,p,strong,[aria-level]')]
        .filter(element => !element.closest("table, select, nav") && !element.querySelector("table") &&
            textOf(element).length > 2 && textOf(element).length < 210 &&
            ![...element.children].some(child => textOf(child) === textOf(element)));
    const tables = [...doc.querySelectorAll("table")].filter(table => !table.querySelector("table") &&
        !table.closest('[hidden]') && table.rows.length &&
        ![...table.rows].some(row => /\{\{/.test(textOf(row))));
    let headingIndex = 0;
    let activeIncomeHeading = "";
    return tables.map((table, index) => {
        while (headingIndex < headings.length && (headings[headingIndex].compareDocumentPosition(table) & 4)) {
            const element = headings[headingIndex++];
            const candidate = textOf(element);
            if (incomeTitle(candidate)) activeIncomeHeading = candidate;
            else if (/^H[1-6]$/.test(element.tagName) && candidate.length > 5 &&
                !/^(?:جدول|شرح|ردیف|مبالغ|واحد|صفحه|یادداشت)/.test(tableKeyText(candidate))) activeIncomeHeading = "";
        }
        const caption = textOf(table.caption) || textOf(doc.getElementById(table.getAttribute("aria-labelledby"))) ||
            table.getAttribute("aria-label") || table.getAttribute("data-title") || "";
        const previous = tables[index - 1];
        const adjacent = headings.findLast(heading => (heading.compareDocumentPosition(table) & 4) &&
            (!previous || (previous.compareDocumentPosition(heading) & 4)) &&
            !/کلیه|واحد.*ریال|مبالغ.*ریال|اطلاعات.*گزارش.*دستورالعمل/.test(r(textOf(heading))));
        const inline = table.rows[0]?.cells[0];
        const inlineTitle = inline?.colSpan > 1 && table.rows[0].cells.length === 1 ? textOf(inline) : "";
        const localTitle = caption || inlineTitle || textOf(adjacent);
        // A section title such as "سایر درآمدها" applies to every following
        // table in that section, not only the first table immediately below it.
        const title = incomeTitle(localTitle) ? localTitle : activeIncomeHeading || localTitle;
        const grid = tableGrid(table);
        if (!grid.rawRows.some(row => row.some(Boolean))) return null;
        return {...grid, title, sectionTitle: activeIncomeHeading, tableIndex: index};
    }).filter(Boolean);
}

function reportSheetData(doc, expectedId, expectedTitle, address = "") {
    const menu = sheetMenu(doc);
    const selected = menu.find(option => option.selected);
    const heading = doc.querySelector("#ctl00_lblReportName,#ctl00_lblDisplaySymbol,#ctl00_txbSymbol");
    const expectedPage = notePage(expectedTitle);
    const selectedPage = selected ? notePage(selected.title) : null;
    const matchesSelected = selected && (expectedPage != null
        ? selectedPage === expectedPage
        : selected.id === expectedId || (expectedTitle && tableKeyText(selected.title) === tableKeyText(expectedTitle)));
    const matchesAddress = expectedPage == null && !!address &&
        codalQuery(address, "sheetId") === String(expectedId);
    const pageConfirmed = !!matchesSelected || (!selected && matchesAddress);
    const data = embeddedCodalData(doc);
    const embedded = embeddedCodalTables(data, expectedId, expectedTitle, pageConfirmed);
    const rendered = pageConfirmed ? sheetTables(doc) : [];
    const relevant = tables => tables.filter(table => incomeTitle(table.title)).length;
    const portfolioRelevant = tables => tables.filter(table => portfolioTableKind(table, expectedTitle) !== null).length;
    const isPortfolioPage = portfolioTitle(expectedTitle);
    const tables = isPortfolioPage
        ? (!rendered.length || portfolioRelevant(embedded) > portfolioRelevant(rendered) ? embedded : rendered)
        : (!rendered.length || relevant(embedded) > relevant(rendered) ? embedded : rendered);
    if (!heading && !menu.length && !data && !tables.length) return null;
    if (!tables.some(table => table.rawRows.length > 1 && table.rawRows[0].length > 1 &&
        (table.headerRows || incomeTitle(table.title) || table.rawRows.some(row => row.slice(1).some(cell => codalNumber(cell) != null))))) return null;
    const body = r(doc.querySelector("#ctl00_pPriceNote")?.textContent || doc.body?.textContent);
    const unit = /میلیون\s*ریال/.test(body) ? "million_rial"
        : /(?:مبالغ|ارقام).{0,30}(?:به\s*)ریال/.test(body) ? "rial" : null;
    return {tables, unit, menu, metadata: data};
}

async function readCodalDetailSheet(url, id, title, accept = () => true) {
    const wantedPage = notePage(title);
    const targetFor = doc => {
        const menu = sheetMenu(doc);
        return wantedPage != null
            ? menu.find(item => notePage(item.title) === wantedPage)
            : menu.find(item => item.id === id);
    };
    const inspect = (doc, address) => {
        const target = targetFor(doc);
        const result = reportSheetData(doc, target?.id ?? id, target?.title || title, address);
        return result && accept(result) ? result : null;
    };
    const html = await requestQueue.request(url, reportOptions);
    const parsed = inspect(new DOMParser().parseFromString(html, "text/html"), url);
    if (parsed) return parsed;
    const {poll, frameWait, tableWait} = reportRenderPolicy;
    let frame;
    let changedDoc;
    let beforeChange;
    let observed = "";
    const open = () => requestQueue.navigation(() => G(url));
    try {
        frame = await open();
        const started = Date.now();
        while (Date.now() - started < tableWait) {
            requestQueue.check();
            let doc;
            try { doc = frame.document; } catch {}
            if (doc && doc.URL !== "about:blank") {
                const body = doc.body?.innerText || doc.body?.textContent || "";
                if (accessPage(body, doc.URL)) await requestQueue.suspend(url, {...reportOptions, rate: ratePage(body)});
                const address = new URL(doc.URL);
                if (address.origin === location.origin && codalQuery(doc.URL, "LetterSerial") === codalQuery(url, "LetterSerial") &&
                    doc.readyState === "complete") {
                    const menu = sheetMenu(doc);
                    const selected = menu.find(item => item.selected);
                    const target = targetFor(doc);
                    observed = selected?.title || "";
                    const selectedCorrectly = selected && (wantedPage != null
                        ? notePage(selected.title) === wantedPage
                        : selected.id === (target?.id ?? id));
                    if (!selectedCorrectly && target && (!changedDoc || changedDoc !== doc ||
                        beforeChange !== textOf(doc.body))) {
                        changedDoc = doc;
                        beforeChange = textOf(doc.body);
                        await requestQueue.navigation(() => T(frame, target.id));
                    }
                    const result = inspect(doc, doc.URL);
                    if (result && (doc !== changedDoc || textOf(doc.body) !== beforeChange)) return result;
                }
            } else if (q === "iframe" && Date.now() - started > frameWait) {
                Q();
                q = "popup";
                frame = await open();
            }
            await n(poll);
        }
        throw new RequestFailure("invalid", `محتوای برگهٔ «${title || id}» در کدال قابل تأیید نبود.` +
            (observed ? ` برگهٔ مشاهده‌شده «${observed}» بود.` : ""));
    } finally {
        Q();
    }
}


const notePage = title => {
    const value = tableKeyText(l(r(title)));
    if (!/(گزارشتفسیری|یادداشت|توضیحی)/.test(value)) return null;
    const match = value.match(/(?:صفحه(?:شماره)?|شمارهصفحه)([345])/) ||
        value.match(/(?:گزارشتفسیری|یادداشت(?:های)?توضیحی)(?:صفحه)?([345])$/);
    return match ? +match[1] : null;
};

function codalReportPageCandidates(address) {
    const base = new URL(address);
    base.searchParams.delete("sheetId");
    const candidates = [base.href];
    const path = base.pathname.toLowerCase();
    const alternate = new URL(base.href);
    if (path.endsWith("/decision.aspx")) {
        alternate.pathname = alternate.pathname.replace(/decision\.aspx$/i, "InterimStatement.aspx");
        candidates.push(alternate.href);
    } else if (path.endsWith("/interimstatement.aspx")) {
        alternate.pathname = alternate.pathname.replace(/interimstatement\.aspx$/i, "Decision.aspx");
        candidates.push(alternate.href);
    }
    return [...new Set(candidates)];
}

async function liveCodalSheetMenu(address) {
    let frame;
    let lastMenu = [];
    try {
        frame = await requestQueue.navigation(() => G(codalSheetUrl(address, null)));
        const started = Date.now();
        while (Date.now() - started < Math.max(reportRenderPolicy.tableWait, 20000)) {
            requestQueue.check();
            let doc;
            try { doc = frame.document; } catch {}
            if (doc && doc.URL !== "about:blank") {
                const body = doc.body?.innerText || doc.body?.textContent || "";
                if (accessPage(body, doc.URL)) await requestQueue.suspend(address, {...reportOptions, rate: ratePage(body)});
                if (doc.readyState === "complete") {
                    const menu = sheetMenu(doc);
                    if (menu.some(item => notePage(item.title) != null)) return menu;
                    if (menu.length) lastMenu = menu;
                }
            } else if (q === "iframe" && Date.now() - started > reportRenderPolicy.frameWait) {
                Q();
                q = "popup";
                frame = await requestQueue.navigation(() => G(codalSheetUrl(address, null)));
            }
            await n(reportRenderPolicy.poll);
        }
        return lastMenu || [];
    } finally {
        Q();
    }
}

async function resolveNotesSheetMenu(address) {
    let fallback = {url: address, menu: []};
    let lastError = "";
    for (const candidate of codalReportPageCandidates(address)) {
        try {
            const html = await requestQueue.request(codalSheetUrl(candidate, null), reportOptions);
            const doc = new DOMParser().parseFromString(html, "text/html");
            const menu = sheetMenu(doc);
            if (menu.some(item => notePage(item.title) != null)) return {url: candidate, menu};
            if (menu.length && !fallback.menu.length) fallback = {url: candidate, menu};
        } catch (error) {
            if (mustPause(error) || /پاپ‌آپ بلاک/.test(error.message)) throw error;
            lastError = error.message;
        }
    }
    for (const candidate of codalReportPageCandidates(address)) {
        const menu = await liveCodalSheetMenu(candidate);
        if (menu.some(item => notePage(item.title) != null)) return {url: candidate, menu};
        if (menu.length && !fallback.menu.length) fallback = {url: candidate, menu};
    }
    return {...fallback, error: lastError};
}

async function digestKey(value) {
    const data = new TextEncoder().encode(JSON.stringify(value));
    const hash = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

async function incomeSection(table, meta, occurrence) {
    const paths = headingsFor(table);
    const columns = paths.map(path => path.join(" | "));
    if (!columns[0]) columns[0] = "شرح";
    const labelColumn = Math.max(0, columns.findIndex(value => /^(شرح|عنوان|ردیفشرح)/.test(tableKeyText(value))));
    const titleKey = tableKeyText(table.title);
    const rows = await Promise.all(table.rawRows.slice(table.headerRows).map(async (cells, index) => {
        const rowIndex = index + table.headerRows;
        const label = cells[labelColumn];
        const semanticKey = await digestKey([titleKey, occurrence, tableKeyText(label)]);
        const key = await digestKey([meta.page, meta.tableIndex ?? table.tableIndex, semanticKey, rowIndex]);
        return {label, cells, amounts: cells.filter((_, col) => col !== labelColumn).map(codalNumber),
            rowIndex, key, legacyKey: key, semanticKey};
    }));
    return {...table, ...meta, columns, columnPaths: paths, labelColumn, rows};
}

function codalDetailsBase(job) {
    const {info, l: letter} = job.p;
    return {k: jobKey(job), symbol: job.sym.symbol, codalSymbol: job.sym.codal, kind: job.kind,
        letterCode: job.code, periodEnd: info.periodEnd, months: info.months || (job.kind === "portfolio" ? 1 : null),
        audited: !!info.audited, consolidated: info.consolidated, isRevision: info.revision,
        title: letter.title, publishedAt: letter.published || letter.sent || "", url: job.url, letterSerial: job.serial,
        capturedAt: new Date().toISOString()};
}

async function extractIncomeNotes(job, menu) {
    const available = menu.map(item => ({...item, page: notePage(item.title)}))
        .filter(item => item.page != null);
    if (!available.length) {
        const menuTitles = menu.map(item => item.title).filter(Boolean).join(" | ") || "منوی برگه‌ها دریافت نشد";
        throw new RequestFailure("invalid",
            `برگه‌های گزارش تفسیری ۳ تا ۵ در منوی واقعی این گزارش شناسایی نشدند. عناوین منو: ${menuTitles}`);
    }
    const sources = [];
    const sections = [];
    const pageMap = {};
    const warnings = [];
    const occurrences = new Map();
    for (const page of [3, 4, 5]) {
        requestQueue.check();
        const option = available.find(item => item.page === page);
        if (!option) {
            sources.push({page, sheetId: null, url: "", tables: 0, available: false});
            continue;
        }
        const sheetId = option.id;
        const pageTitle = option.title;
        const url = codalSheetUrl(job.url, sheetId);
        pageMap[page] = sheetId;
        let data;
        try {
            data = await readCodalDetailSheet(url, sheetId, pageTitle);
        } catch (error) {
            if (mustPause(error) || /پاپ‌آپ بلاک/.test(error.message)) throw error;
            warnings.push({page, sheetId, url, error: error.message});
            continue;
        }
        const matched = data.tables.filter(table => incomeTitle(table.title));
        sources.push({page, sheetId, url, tables: matched.length, available: true});
        for (const table of matched) {
            const key = tableKeyText(table.title);
            const occurrence = occurrences.get(key) || 0;
            occurrences.set(key, occurrence + 1);
            sections.push(await incomeSection(table, {sheetId, sourceUrl: url, unit: data.unit, page}, occurrence));
        }
    }
    if (!sections.length) throw new RequestFailure("notes-unavailable", "در صفحات ۳ تا ۵ این اطلاعیه جدول درآمد یا هزینهٔ قابل استخراج وجود ندارد؛ اطلاعیهٔ قدیمی‌تر بررسی می‌شود. " +
        warnings.map(item => `صفحهٔ ${item.page}: ${item.error}`).join(" "));
    const first = sections[0];
    return {...codalDetailsBase(job), sections, sources, pageMap, warnings, unit: first.unit,
        sheetId: first.sheetId, sheetIds: [...new Set(sections.map(section => section.sheetId))], sourceUrl: first.sourceUrl};
}

function portfolioColumns(table) {
    const paths = headingsFor(table).map(path => path.map(tableKeyText));
    const isEndPeriod = path => path.some(part => /انتهای?دوره|پایاندوره/.test(part));
    const leaf = path => path.at(-1) || "";
    const endColumn = pattern => {
        const matches = paths.map((path, index) => ({path, index})).filter(item => pattern.test(leaf(item.path)));
        const atEnd = matches.filter(item => isEndPeriod(item.path));
        return (atEnd.at(-1) || matches.at(-1))?.index ?? -1;
    };
    const anyColumn = pattern => paths.findIndex(path => path.some(part => pattern.test(part)));
    const company = anyColumn(/^(?:نامشرکت|نامسرمایهپذیر|نامشرکتسرمایهپذیر|شرحنامشرکت|شرکت|شرکتسرمایهپذیر|نامدارایی)$/);
    return {
        company,
        shares: endColumn(/^(?:تعدادسهام|تعدادسهم)(?:عدد)?$/),
        ownershipPercent: endColumn(/^درصدمالکیت(?:درصد)?$/),
        bookCost: endColumn(/^بهایتمامشده(?:سرمایهگذاری)?(?:میلیونریال|ریال)?$/),
        marketValue: endColumn(/^(?:ارزشبازار|ارزشروز)(?:میلیونریال|ریال)?$/),
        estimatedValue: endColumn(/^ارزش(?:براوردی|تخمینی|کارشناسی|تقریبی)(?:میلیونریال|ریال)?$/),
        estimatedProfit: endColumn(/^(?:سود|زیان)(?:براوردی|تخمینی|پیشبینی(?:شده)?)(?:میلیونریال|ریال)?$/),
        repeatMode: anyColumn(/^(?:تکراردر(?:دوره)?بعد|تکرار|ادامهدر(?:دوره)?بعد)$/)
    };
}

function portfolioTableKind(table, sheetTitle = "") {
    const columns = portfolioColumns(table);
    const tableContext = tableKeyText([table?.title, table?.sectionTitle,
        ...(table?.rawRows || []).slice(0, 5).flat()].filter(Boolean).join(" "));
    const sheetContext = tableKeyText(sheetTitle);
    if (/غیربورسی|غیرقابل|خارجازبورس|سایرشرکتها|شرکتهایغیرپذیرفته|غیرپذیرفتهشده/.test(tableContext)) return "unlisted";
    if (/بورسی|قابلمعامله|پذیرفتهشده|بازارسرمایه/.test(tableContext)) return "listed";
    if (/غیربورسی|غیرقابل|خارجازبورس|سایرشرکتها|شرکتهایغیرپذیرفته|غیرپذیرفتهشده/.test(sheetContext)) return "unlisted";
    if (/بورسی|قابلمعامله|پذیرفتهشده|بازارسرمایه/.test(sheetContext)) return "listed";
    if (columns.estimatedValue >= 0 || columns.estimatedProfit >= 0 || columns.repeatMode >= 0) return "unlisted";
    if (columns.marketValue >= 0 || columns.shares >= 0) return "listed";
    return null;
}

function portfolioData(table, unit, kind = "listed") {
    const selectedColumns = portfolioColumns(table);
    const required = kind === "unlisted"
        ? [selectedColumns.company, selectedColumns.ownershipPercent, selectedColumns.bookCost]
        : [selectedColumns.company, selectedColumns.ownershipPercent, selectedColumns.bookCost, selectedColumns.marketValue];
    if (required.some(index => index < 0) || (kind === "unlisted" &&
        selectedColumns.estimatedValue < 0 && selectedColumns.estimatedProfit < 0 && selectedColumns.repeatMode < 0)) return null;
    const headerRows = portfolioHeaderRows(table);
    const headerText = (table.rawRows || []).slice(0, headerRows).flat().join(" ");
    const confirmedUnit = unit || (/میلیون\s*ریال/.test(headerText) ? "million_rial"
        : /ریال/.test(headerText) ? "rial" : null);
    const factor = confirmedUnit === "million_rial" ? 1 / 10000
        : confirmedUnit === "rial" ? 1 / 10000000000 : null;
    const amount = (row, index) => index >= 0 ? codalNumber(row[index]) : null;
    const repeatMode = value => {
        const key = tableKeyText(value);
        if (!key) return null;
        if (/^(?:بله|بلی|دارد|تکرار|ادامه|۱|1|true)$/.test(key)) return "recurring";
        if (/^(?:خیر|نه|ندارد|عدم|۰|0|false)$/.test(key)) return "once";
        return null;
    };
    const items = table.rawRows.slice(headerRows).flatMap(row => {
        const name = row[selectedColumns.company];
        if (!name || /^(?:جمع|مجموع)(?:کل|سرمایهگذاریها|پرتفوی)?$/.test(tableKeyText(name))) return [];
        const shares = amount(row, selectedColumns.shares);
        const costRaw = amount(row, selectedColumns.bookCost);
        const marketRaw = amount(row, selectedColumns.marketValue);
        const estimatedValueRaw = amount(row, selectedColumns.estimatedValue);
        const estimatedProfitRaw = amount(row, selectedColumns.estimatedProfit);
        const ownershipPercent = amount(row, selectedColumns.ownershipPercent);
        const repeat = selectedColumns.repeatMode >= 0 ? repeatMode(row[selectedColumns.repeatMode]) : null;
        const numeric = [costRaw, marketRaw, estimatedValueRaw, estimatedProfitRaw, ownershipPercent].some(value => value != null);
        if (!numeric) return [];
        const base = {name: String(name).trim(), ownershipPercent, bookCost: factor && costRaw != null ? costRaw * factor : null,
            costRaw, linkedSymbol: "", useLinkedMarket: false, repeatMode: repeat || "recurring", source: "codal-n31"};
        if (kind === "unlisted") return [{...base, estimatedValue: factor && estimatedValueRaw != null ? estimatedValueRaw * factor : null,
            estimatedProfit: factor && estimatedProfitRaw != null ? estimatedProfitRaw * factor : null,
            profitRaw: estimatedProfitRaw, valueRaw: estimatedValueRaw, shares: null, marketValue: null}];
        return [{...base, shares, marketValue: factor && marketRaw != null ? marketRaw * factor : null,
            marketRaw, estimatedProfit: null, profitRaw: null}];
    });
    return {kind, selectedColumns, items, unitsConfirmed: !!factor,
        units: confirmedUnit === "million_rial" ? "میلیون ریال" : confirmedUnit === "rial" ? "ریال" : null};
}

async function extractHoldingPortfolio(job, menu) {
    // A single N-31 LetterSerial contains separate listed and unlisted portfolio sections.
    // Codal exposes those sections as sheetId options on the same InterimStatement page.
    let options = menu.filter(item => portfolioTitle(item.title));
    if (!options.length) options = menu.filter(item => !notePage(item.title));
    if (!options.length) throw new RequestFailure("invalid", "فهرست برگه‌های گزارش ن-۳۱ خالی است.");

    const listed = [], unlisted = [], sources = [], warnings = [];
    for (const option of options) {
        const sheetId = option.id;
        const url = codalSheetUrl(job.url, sheetId);
        const hint = portfolioSheetKind(option.title) || "generic";
        let data;
        try {
            data = await readCodalDetailSheet(url, sheetId, option.title,
                result => result.tables.some(table => portfolioTableKind(table, option.title) !== null));
        } catch (error) {
            if (mustPause(error) || /پاپ‌آپ بلاک/.test(error.message)) throw error;
            warnings.push({sheetId, title: option.title, url, error: error.message});
            continue;
        }
        let listedCount = 0, unlistedCount = 0;
        for (const table of data.tables) {
            const kind = portfolioTableKind(table, option.title) || hint;
            const parsed = portfolioData(table, data.unit, kind === "unlisted" ? "unlisted" : "listed");
            if (!parsed?.items.length) continue;
            if (kind === "unlisted") { unlisted.push({table, parsed, sheetId, url, title: option.title}); unlistedCount += parsed.items.length; }
            else { listed.push({table, parsed, sheetId, url, title: option.title}); listedCount += parsed.items.length; }
        }
        sources.push({sheetId, title: option.title, url, listedItems: listedCount, unlistedItems: unlistedCount,
            available: true, unit: data.unit || null});
    }

    const items = listed.flatMap(item => item.parsed.items);
    const unlistedItems = unlisted.flatMap(item => item.parsed.items);
    if (!items.length && !unlistedItems.length) {
        throw new RequestFailure("invalid", "در برگه‌های ن-۳۱ هیچ جدول قابل تشخیص برای پرتفوی بورسی یا غیربورسی پیدا نشد. " +
            warnings.map(item => `${item.title || item.sheetId}: ${item.error}`).join(" | "));
    }
    const allParsed = [...listed, ...unlisted].map(item => item.parsed);
    if (allParsed.some(parsed => !parsed.unitsConfirmed)) throw new RequestFailure("invalid",
        "واحد مبلغ دست‌کم یکی از جدول‌های بورسی/غیربورسی ن-۳۱ مشخص نشد؛ برای جلوگیری از ذخیره مبالغ با مقیاس اشتباه، این گزارش ثبت نشد.");
    const firstListed = listed[0], firstUnlisted = unlisted[0], first = firstListed || firstUnlisted;
    if (!items.length) warnings.push({error: "جدول بورسی در این گزارش پیدا نشد؛ فقط بخش غیربورسی استخراج شد."});
    if (!unlistedItems.length) warnings.push({error: "جدول غیربورسی در این گزارش پیدا نشد؛ فقط بخش بورسی استخراج شد."});
    return {...codalDetailsBase(job), items, unlistedItems,
        listedExtracted: listed.length > 0, unlistedExtracted: unlisted.length > 0,
        unitsConfirmed: allParsed.length > 0 && allParsed.every(parsed => parsed.unitsConfirmed),
        unlistedUnitsConfirmed: !unlisted.length || unlisted.every(item => item.parsed.unitsConfirmed),
        units: first.parsed.units, selectedColumns: firstListed?.parsed.selectedColumns || {},
        unlistedSelectedColumns: firstUnlisted?.parsed.selectedColumns || {},
        sheetId: firstListed?.sheetId ?? firstUnlisted?.sheetId ?? null,
        sheetIds: [...new Set([...listed, ...unlisted].map(item => item.sheetId))],
        sourceSheetUrl: firstListed?.url || firstUnlisted?.url || job.url,
        unlistedSourceSheetUrl: firstUnlisted?.url || "", sources, warnings,
        source: "codal-n31", periodGroup: "end"};
}

async function extractDetailedCodalJob(job) {
    if (job.kind === "notes") {
        const resolved = await resolveNotesSheetMenu(job.url);
        if (!resolved.menu.some(item => notePage(item.title) != null)) {
            const titles = resolved.menu.map(item => item.title).filter(Boolean).join(" | ") || "منوی برگه‌ها خالی است";
            throw new RequestFailure("notes-unavailable", `فهرست صفحات گزارش توضیحی ۳ تا ۵ وجود ندارد؛ اطلاعیهٔ قدیمی‌تر بررسی می‌شود. ${resolved.error || ""} عناوین منو: ${titles}`);
        }
        return extractIncomeNotes({...job, url: resolved.url}, resolved.menu);
    }
    const html = await requestQueue.request(codalSheetUrl(job.url, null), reportOptions);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const menu = sheetMenu(doc);
    return extractHoldingPortfolio(job, menu);
}

function currentNoteOption() {
    const address = location.href;
    if (!/\/Reports\//i.test(location.pathname) || !codalQuery(address, "LetterSerial")) return null;
    const menu = sheetMenu(document);
    const selected = menu.find(option => option.selected);
    if (selected && notePage(selected.title) != null) return selected;
    const id = codalQuery(address, "sheetId");
    const byId = menu.find(option => String(option.id) === id);
    return byId && notePage(byId.title) != null ? byId : null;
}

async function importCurrentNote() {
    await runExclusive(async () => {
        const option = currentNoteOption();
        if (!option) throw new Error("در گزارش کدال، یکی از برگه‌های تفسیری ۳ تا ۵ را باز کن.");
        const page = notePage(option.title);
        const serial = codalQuery(location.href, "LetterSerial");
        const data = reportSheetData(document, option.id, option.title, location.href);
        const matched = data?.tables.filter(table => incomeTitle(table.title));
        if (!matched?.length) throw new Error("در برگهٔ باز جدول درآمد یا هزینه پیدا نشد. اگر جدول هنوز در حال بارگذاری است، پس از نمایش دوباره امتحان کن.");
        const saved = await stateGet("run");
        const job = saved?.jobs.find(item => item.kind === "notes" && item.serial === serial);
        const header = id => textOf(document.getElementById(id));
        const symbol = job?.sym.codal || r(header("ctl00_txbSymbol") || header("ctl00_lblDisplaySymbol")).replace(/^نماد\s*:?\s*/, "");
        const date = jalaliDate(job?.p.info.periodEnd || data.metadata?.periodEndToDate || header("ctl00_lblPeriodEndToDate"));
        if (!symbol || !jalaliToGregorian(date)) throw new Error("نماد یا تاریخ پایان دوره در برگهٔ باز پیدا نشد.");
        const previous = (await loadResults()).find(item => item.kind === "notes" && item.letterSerial === serial && r(item.codalSymbol || item.symbol) === symbol);
        const sections = (previous?.sections || []).filter(section => section.page !== page);
        const occurrences = new Map();
        for (const table of matched) {
            const key = tableKeyText(table.title);
            const occurrence = occurrences.get(key) || 0;
            occurrences.set(key, occurrence + 1);
            sections.push(await incomeSection(table, {page, sheetId: option.id, sourceUrl: location.href, unit: data.unit}, occurrence));
        }
        sections.sort((first, second) => second.page - first.page);
        const sources = [...(previous?.sources || []).filter(source => source.page !== page),
            {page, sheetId: option.id, url: location.href, tables: matched.length}].sort((first, second) => second.page - first.page);
        const pageMap = {...previous?.pageMap, [page]: option.id};
        const first = sections[0];
        const record = {...(job ? codalDetailsBase(job) : previous), k: previous?.k || (job ? jobKey(job) : `${symbol}|notes|${serial}`),
            symbol: job?.sym.symbol || symbol, codalSymbol: symbol, kind: "notes", letterCode: "ن-10",
            periodEnd: date, months: job?.p.info.months || Number(data.metadata?.period || l(header("ctl00_lblPeriod")).match(/\d+/)?.[0]) || null,
            letterSerial: serial, publishedAt: job?.p.l.published || previous?.publishedAt || data.metadata?.sentDateTime || "",
            title: job?.p.l.title || previous?.title || header("ctl00_lblReportName") || "",
            consolidated: job?.p.info.consolidated ?? !!data.metadata?.isConsolidated,
            audited: job?.p.info.audited ?? !!data.metadata?.isAudited, url: codalSheetUrl(location.href, null),
            capturedAt: new Date().toISOString(), sections, sources, pageMap, unit: first.unit,
            sheetId: first.sheetId, sourceUrl: first.sourceUrl, sheetIds: [...new Set(sections.map(section => section.sheetId))],
            warnings: [5, 4, 3].filter(number => !sources.some(source => source.page === number))
                .map(number => ({page: number, error: "این برگه هنوز بررسی نشده است."}))};
        await transaction("items", "readwrite", tx => tx.objectStore("items").put(record));
        I = await loadResults();
        scheduleMasterSync();
        if (masterConfigured) await flushMasterSync();
        J(`${matched.length} جدول از برگهٔ ${page} برای ${symbol} ذخیره شد.`);
    });
}

const detailKinds = new Set(["notes", "portfolio"]);
const stockForDetail = (data, record) => {
    const key = r(record.codalSymbol || record.symbol);
    const matches = Object.entries(data.stocks).filter(([symbol, stock]) => stock && r(stock.symbol || symbol) === key);
    return matches.length === 1 ? matches[0][1] : null;
};

const publicationOrder = value => l(value || "").replace(/\D/g, "");
const reportIdentity = value => {
    const source = value.sourceUrl || value.sourceSheetUrl || value.url || "";
    return value.letterSerial || (source.startsWith("https:") ? u(source) : "") || source;
};

function appendCodalReport(reports, report) {
    const list = Array.isArray(reports) ? [...reports] : [];
    const index = list.findIndex(item => reportIdentity(item) === reportIdentity(report) && (!item.kind || item.kind === report.kind) && !!item.consolidated === !!report.consolidated);
    if (index < 0) list.push(report);
    else if (!(report.warnings?.length && !list[index].warnings?.length)) list[index] = report;
    return list.sort((a, b) => (b.periodEnd || "").localeCompare(a.periodEnd || "") ||
        publicationOrder(b.publishedAt).localeCompare(publicationOrder(a.publishedAt)));
}

function correspondingNoteRow(sections, section, row) {
    const matching = sections.filter(candidate => tableKeyText(candidate.title) === tableKeyText(section.title));
    if (matching.length !== 1) return null;
    const rows = matching[0].rows.filter(candidate => tableKeyText(candidate.label) === tableKeyText(row.label));
    return rows.length === 1 ? {section: matching[0], row: rows[0]} : null;
}

function linkNoteRules(stock, report) {
    const original = stock.incomeNotesRules;
    if (!original || Array.isArray(original)) return;
    const sources = (stock.incomeNotesReports || []).filter(old => !!old.consolidated === !!report.consolidated);
    const rules = {...original};
    const roles = (section, row) => section.columns.filter((_, index) => index !== (section.labelColumn ?? 0))
        .slice(0, row.amounts.length).map(column => {
            const text = tableKeyText(column);
            if (/برآورد|براورد|پیشبینی/.test(text)) return /سالمالی/.test(text) ? "estimate-year" : "estimate-period";
            const dates = l(column).match(/\d{4}\/\d{1,2}\/\d{1,2}/g);
            if (dates?.some(date => a(date) === row.periodEnd)) return "current";
            if (/سالمالی/.test(text)) return "prior-year";
            return tableKeyText(l(column).replace(/\d{4}\/\d{1,2}\/\d{1,2}/g, "#"));
        });
    const mapRule = (rule, oldReport, oldMatch, newSection, newRow) => {
        const from = roles(oldMatch.section, {...oldMatch.row, periodEnd: oldReport.periodEnd});
        const to = roles(newSection, {...newRow, periodEnd: report.periodEnd});
        const indexFor = index => {
            const role = from[index];
            return role && from.filter(value => value === role).length === 1 && to.filter(value => value === role).length === 1
                ? to.indexOf(role) : -1;
        };
        const terms = (rule.terms || []).map(term => ({...term, column: indexFor(term.column)}));
        const priorColumn = rule.priorColumn == null ? null : indexFor(rule.priorColumn);
        if (terms.some(term => term.column < 0) || priorColumn === -1 || (rule.floorPriorYear && priorColumn == null)) return null;
        return {...rule, terms, priorColumn};
    };
    for (const section of report.sections) {
        for (const row of section.rows) {
            if (rules[row.key] || !correspondingNoteRow(report.sections, section, row)) continue;
            const possible = [];
            for (const oldReport of sources) {
                const old = correspondingNoteRow(oldReport.sections || [], section, row);
                const rule = old && (original[old.row.key] || original[old.row.semanticKey] || original[old.row.legacyKey]);
                if (!rule) continue;
                const mapped = mapRule(rule, oldReport, old, section, row);
                if (mapped) possible.push(mapped);
            }
            if (possible.length && possible.every(value => JSON.stringify(value) === JSON.stringify(possible[0]))) rules[row.key] = possible[0];
        }
    }
    stock.incomeNotesRules = rules;
}

function mergePortfolio(stock, record) {
    const previous = stock.holdingPortfolio || {};
    let history = stock.holdingPortfolioReports;
    const previousIdentity = reportIdentity(previous);
    if (previous.items?.length && previousIdentity && previousIdentity !== reportIdentity(record) &&
        !history?.some(item => reportIdentity(item) === previousIdentity)) {
        history = appendCodalReport(history, {...previous, kind: "portfolio"});
    }
    stock.holdingPortfolioReports = appendCodalReport(history, record);

    const listedPreviousDate = previous.periodEnd || g({title: previous.title}).periodEnd || "";
    const listedNewer = record.unitsConfirmed && (record.periodEnd > listedPreviousDate ||
        (record.periodEnd === listedPreviousDate && publicationOrder(record.publishedAt) >= publicationOrder(previous.publishedAt)));
    if (record.listedExtracted !== false && Array.isArray(record.items) && listedNewer) {
        const items = record.items.map(item => {
            const matches = (previous.items || []).filter(old => tableKeyText(old.name) === tableKeyText(item.name));
            const old = matches.length === 1 ? matches[0] : null;
            if (!old) return item;
            return {...old, ...item, shares: item.shares ?? old.shares ?? null, linkedSymbol: old.linkedSymbol || "",
                useLinkedMarket: !!old.useLinkedMarket, carriedForward: false};
        });
        const {tables, selectedColumns, units, unitsConfirmed, source, title, url, sourceSheetUrl,
            periodEnd, publishedAt, sheetId, periodGroup} = record;
        stock.holdingPortfolio = {...previous, tables, selectedColumns, units, unitsConfirmed, source, title, url, sourceSheetUrl,
            periodEnd, publishedAt, sheetId, periodGroup, items};
    }

    if (record.unlistedExtracted && record.unlistedUnitsConfirmed !== false && Array.isArray(record.unlistedItems)) {
        const oldDate = stock.unlistedHoldingsPeriodEnd || "";
        const unlistedNewer = record.periodEnd > oldDate ||
            (record.periodEnd === oldDate && publicationOrder(record.publishedAt) >= publicationOrder(stock.unlistedHoldingsPublishedAt));
        if (unlistedNewer) {
            const previousUnlisted = Array.isArray(stock.unlistedHoldings) ? stock.unlistedHoldings : [];
            stock.unlistedHoldings = record.unlistedItems.map(item => {
                const matches = previousUnlisted.filter(old => tableKeyText(old.name) === tableKeyText(item.name));
                const old = matches.length === 1 ? matches[0] : null;
                return old ? {...old, ...item, repeatMode: item.repeatMode || old.repeatMode || "recurring"} : item;
            });
            stock.unlistedHoldingsPeriodEnd = record.periodEnd;
            stock.unlistedHoldingsPublishedAt = record.publishedAt || "";
            stock.unlistedHoldingsSource = "codal-n31";
            stock.unlistedHoldingsUrl = record.unlistedSourceSheetUrl || record.url || "";
        }
    }
}

function holdingFinancialRecord(record, stock = {}) {
    const lines = String(record.tsv || "").split(/\r?\n/);
    const kind = record.kind === "bs" ? "bs" : "pl";
    const valuesRaw = kind === "pl"
        ? {operatingRevenue:null, dividendIncome:null, investmentSaleProfit:null, continuingNetProfit:null}
        : {totalAssets:null, equity:null};
    const rows = [], warnings = [];
    let numericCount = 0;
    const numberAfter = (cells, index) => {
        for (let i = index + 1; i < cells.length; i++) {
            const value = codalNumber(cells[i]);
            if (value !== null) return value;
            if (tableKeyText(cells[i])) break;
        }
        return null;
    };
    const classifyPL = key => {
        if (/^(?:جمعدرامدهایعملیاتی|جمعکلدرامدهایعملیاتی|درامدهایعملیاتی)$/.test(key)) return "operatingRevenue";
        if (/^(?:درامدسودسهام|درامدحاصلازسودسهام|سودسهامدریافتی|درامدسودسهامشرکتهایسرمایهپذیر)$/.test(key)) return "dividendIncome";
        if (/^(?:سودزیانفروشسرمایهگذاریها|سودفروشسرمایهگذاریها|درامدسودفروشسرمایهگذاریها|سودحاصلازفروشسرمایهگذاریها)$/.test(key)) return "investmentSaleProfit";
        if (/^(?:جمع)?(?:سودزیانخالصعملیاتدرحالتداوم|سودزیانخالصدرحالتداوم|سودخالصعملیاتدرحالتداوم|سودخالصدرحالتداوم)$/.test(key)) return "continuingNetProfit";
        return null;
    };
    for (const line of lines) {
        const cells = line.split("\t").map(value => String(value).trim());
        if (cells.length < 2 || ["شرح","شرحاقلام","ردیف"].includes(tableKeyText(cells[0]))) continue;
        let label = "", labelIndex = -1;
        for (let i = 0; i < cells.length; i++) {
            const value = cells[i];
            if (value && /[\u0600-\u06ff]/.test(value) &&
                !/^(?:شرح|ردیف|مبلغ|تاریخ|دوره)$/.test(value)) {
                label = value;
                labelIndex = i;
                break;
            }
        }
        if (labelIndex < 0) continue;
        let amountRaw = null, rawText = "";
        for (let i = labelIndex + 1; i < cells.length; i++) {
            const value = codalNumber(cells[i]);
            if (value !== null) { amountRaw = value; rawText = cells[i]; break; }
        }
        const key = tableKeyText(label);
        if (["شرح","شرحاقلام","نامشرکت","مبالغبههزارریال","مبالغبهمیلیونریال"].includes(key)) continue;
        rows.push({label, amountRaw, rawText, cells, key});
        if (amountRaw !== null) numericCount++;
        if (kind === "pl" && amountRaw !== null) {
            const field = classifyPL(key);
            if (field) valuesRaw[field] = amountRaw;
        } else if (kind === "bs") {
            for (let i = 0; i < cells.length; i++) {
                const caption = tableKeyText(cells[i]);
                const isAssets = ["جمعداراییها","جمعدارایی","کلداراییها","کلدارایی"].includes(caption);
                const isEquity = ["جمعحقوقمالکانه","جمعحقوقصاحبانسهام","حقوقمالکانه","حقوقصاحبانسهام"].includes(caption);
                if (!isAssets && !isEquity) continue;
                const value = numberAfter(cells, i);
                if (isAssets && value !== null) valuesRaw.totalAssets = value;
                if (isEquity && value !== null) valuesRaw.equity = value;
            }
        }
    }
    if (!numericCount) warnings.push("هیچ ردیف عددی از جدول صورت مالی استخراج نشد.");
    if (kind === "pl") {
        for (const [key, value] of Object.entries(valuesRaw)) {
            if (value === null) warnings.push("ردیف شاخص «" + key + "» در صورت سود و زیان پیدا نشد.");
        }
    } else {
        if (valuesRaw.totalAssets === null) warnings.push("جمع دارایی‌ها در جدول پیدا نشد.");
        if (valuesRaw.equity === null) warnings.push("جمع حقوق مالکانه در جدول پیدا نشد.");
    }

    const headerText = [record.title || "", ...lines.slice(0, 5)].join(" ");
    const compactHeader = tableKeyText(headerText);
    let unit = "unconfirmed", factor = null;
    if (/میلیونریال/.test(compactHeader)) { unit = "million_rial"; factor = 0.0001; }
    else if (/هزارریال/.test(compactHeader)) { unit = "thousand_rial"; factor = 0.0000001; }
    else if (/میلیاردریال/.test(compactHeader)) { unit = "billion_rial"; factor = 0.1; }
    else if (/میلیاردتومان/.test(compactHeader)) { unit = "billion_toman"; factor = 1; }
    if (factor === null) warnings.push("واحد مبالغ از متن گزارش به‌طور قطعی تشخیص داده نشد؛ ارقام خام بدون تبدیل نگهداری شدند.");

    const values = Object.fromEntries(Object.entries(valuesRaw).map(([key, value]) =>
        [key, factor !== null && value !== null ? value * factor : null]));
    const normalizedRows = rows.map(row => ({...row,
        amount: factor !== null && row.amountRaw !== null ? row.amountRaw * factor : null}));
    const periodEnd = String(record.periodEnd || "");
    const dateMatch = /^(\d{4})\/(\d{1,2})\//.exec(periodEnd);
    const fiscalYear = dateMatch
        ? $(Number(dateMatch[1]), Number(dateMatch[2]), Number(stock?.fiscalYearEndMonth || 12), stock?.fyChange)
        : null;
    return {
        kind, rows:normalizedRows, valuesRaw, values, warnings, rowCount:rows.length,
        periodColumn:"اولین ستون عددی پس از شرح", unit, title:record.title || "",
        url:record.url || "", sourceUrl:record.url || "", periodEnd, fiscalYear,
        months:Number(record.months) || null, consolidated:!!record.consolidated,
        audited:record.audited ?? null, letterSerial:record.letterSerial || "",
        publishedAt:record.publishedAt || "", source:"Codal N-10",
        capturedAt:record.capturedAt || new Date().toISOString()
    };
}

function storeHoldingFinancialRecord(stock, sourceRecord) {
    const report = holdingFinancialRecord(sourceRecord, stock);
    stock.holdingFinancialReports = appendCodalReport(stock.holdingFinancialReports, report);
    stock.rawSheets ||= {};
    stock.rawSheets["holding-" + report.kind] = {raw:sourceRecord.tsv || ""};
    if (report.fiscalYear && report.months && Object.values(report.values || {}).some(value => value !== null)) {
        stock.periods ||= [];
        let period = stock.periods.find(item =>
            Number(item.fiscalYear) === Number(report.fiscalYear) &&
            Number(item.months) === Number(report.months));
        if (!period) {
            period = {id:"holding-" + report.fiscalYear + "-" + report.months,
                fiscalYear:report.fiscalYear, months:report.months};
            stock.periods.push(period);
        }
        if (report.kind === "bs") {
            if (report.values.totalAssets !== null) period.totalAssets = report.values.totalAssets;
            if (report.values.equity !== null) period.equity = report.values.equity;
        } else {
            period.holdingOperatingRevenue = report.values.operatingRevenue;
            period.holdingDividendIncome = report.values.dividendIncome;
            period.holdingInvestmentSaleProfit = report.values.investmentSaleProfit;
            period.holdingContinuingNetProfit = report.values.continuingNetProfit;
        }
    }
    return report;
}

function mergeCodalDetails(data, records) {
    let matched = 0;
    for (const record of records) {
        const stock = stockForDetail(data, record);
        if (!stock) continue;
        if (record.kind === "notes") {
            const prior = (stock.incomeNotesReports || []).find(old => reportIdentity(old) === reportIdentity(record) &&
                !!old.consolidated === !!record.consolidated);
            if (prior && record.warnings?.length && !prior.warnings?.length) continue;
            linkNoteRules(stock, record);
            stock.incomeNotesReports = appendCodalReport(stock.incomeNotesReports, record);
        } else if (record.kind === "portfolio") mergePortfolio(stock, record);
        else if (isHoldingEligible(stock)) {
            storeHoldingFinancialRecord(stock, record);
        } else continue;
        matched++;
    }
    return matched;
}

function noteAsCodalBatchItem(record) {
    const item = {...record, kind: "incomeNotes",
        noteSourceUrl: record.noteSourceUrl || record.sourceUrl || record.url || "",
        noteSheetId: record.noteSheetId ?? record.sheetId ?? null,
        noteSheetIds: record.noteSheetIds || record.sheetIds || [],
        noteSources: record.noteSources || record.sources || [],
        notePageMap: record.notePageMap || record.pageMap || {},
        noteWarnings: record.noteWarnings || record.warnings || [],
        noteUnit: record.noteUnit || record.unit || "unknown"};
    delete item.k;
    return item;
}

function codalDetailRecords() {
    const notes = C(I.filter(record => record.kind === "notes" && Array.isArray(record.sections) && record.sections.length), K().pref);
    const otherDetails = C(I.filter(record => ["portfolio", "pl", "bs"].includes(record.kind)), K().pref);
    return [...otherDetails, ...notes].map(({k, ...record}) => record);
}

function exportCodalDetails() {
    if (O) return;
    const records = codalDetailRecords();
    const hasHoldingFinancials = records.some(record =>
        ["pl", "bs"].includes(record.kind) &&
        (!backup || isHoldingEligible(stockForDetail(backup, record))));
    if (!records.some(record => detailKinds.has(record.kind)) && !hasHoldingFinancials) {
        return Y("ابتدا گزارش پرتفوی ن‑۳۱، یادداشت درآمد و هزینه یا صورت مالی هلدینگ را استخراج کن.", "warn");
    }
    if (!backup) {
        downloadObject({schema: "codal-detail/1", createdAt: new Date().toISOString(),
            items: records.map(record => {
                if (detailKinds.has(record.kind)) return record;
                const holdingReport = holdingFinancialRecord(record, {});
                return {...record, holdingMetrics:holdingReport.valuesRaw, holdingFinancialReport:holdingReport};
            })},
        "codal-details.json");
        Y(`${records.length} گزارش جزئیات کدال (از جمله پرتفوی) برای دانلود آماده شد.`, "ok");
        return;
    }
    const output = structuredClone(backup);
    const matched = mergeCodalDetails(output, records);
    if (!matched) return Y("نمادهای استخراج‌شده در این بکاپ پیدا نشدند.", "warn");
    downloadObject(output, "backup-fundamental-codal-details.json");
    Y(`${matched} گزارش به نسخهٔ خروجی بکاپ اضافه شد.`, "ok");
}

function pastedPortfolio(text, html) {
    const doc = html ? new DOMParser().parseFromString(html, "text/html") : null;
    if (doc?.querySelector("table")) return tableGrid(doc.querySelector("table"));
    const rawRows = text.trimEnd().split(/\r?\n/).map(row => row.split("\t"));
    if (rawRows.length < 2 || !rawRows.some(row => row.length > 1)) return null;
    const leafRow = rawRows.findIndex(row => row.some(cell => /درصد\s*مالکیت/.test(r(cell))) &&
        row.some(cell => /ارزش\s*بازار/.test(r(cell))));
    if (leafRow < 0) return null;
    const width = Math.max(...rawRows.map(row => row.length));
    return {headerRows: leafRow + 1, rawRows: rawRows.map((row, index) => {
        let group = "";
        return Array.from({length: width}, (_, col) => {
            const cell = row[col]?.trim() || "";
            if (cell) group = cell;
            return index < leafRow ? group : cell;
        });
    })};
}

let portfolioClipboard = null;
async function importPastedPortfolio() {
    if (O) return;
    await runExclusive(async () => {
        const symbol = r(R("pasteSymbol").value);
        const periodEnd = jalaliDate(R("pastePeriod").value);
        if (!symbol || !jalaliToGregorian(periodEnd)) throw new Error("نماد و تاریخ شمسی پایان دوره را وارد کن.");
        const text = R("pastePortfolio").value;
        const table = pastedPortfolio(text, portfolioClipboard?.text === text ? portfolioClipboard.html : "");
        const data = table && portfolioData(table, R("pasteUnit").value);
        if (!data?.items.length) throw new Error("جدول باید نام شرکت و ستون‌های درصد مالکیت، بهای تمام‌شده و ارزش بازار در انتهای دوره را داشته باشد.");
        const record = {k: `${symbol}|portfolio|paste:${periodEnd}`, symbol, codalSymbol: symbol, kind: "portfolio", letterCode: "ن-31",
            periodEnd, months: 1, source: "manual-paste", periodGroup: "end", title: "پرتفوی واردشده از جدول", publishedAt: "",
            capturedAt: new Date().toISOString(), tables: [{...table, title: "پرتفوی سهام قابل معامله", unit: R("pasteUnit").value}], ...data};
        record.sourceUrl = `paste:${symbol}:${periodEnd}`;
        await transaction("items", "readwrite", tx => tx.objectStore("items").put(record));
        I = await loadResults();
        scheduleMasterSync();
        if (masterConfigured) await flushMasterSync();
        J(`${data.items.length} ردیف پرتفوی ذخیره شد.`);
    });
}

const extractionSchema = "fundamental-extraction/1";
const packageResults = sections => ({schema: extractionSchema, createdAt: new Date().toISOString(), sections});

async function siteResults() {
    if (mode === "codal") {
        const details = codalDetailRecords();
        const noteItems = details.filter(record => record.kind === "notes").map(noteAsCodalBatchItem);
        const regularRecords = filterMonthlyRecordsByCompanyType(I.filter(record => !detailKinds.has(record.kind)));
        const items = C([...regularRecords, ...noteItems], K().pref)
            .map(({k, ...record}) => record);
        const exportDetails = details.map(record => {
            if (detailKinds.has(record.kind)) return record;
            const stock = backup ? stockForDetail(backup, record) : {};
            const holdingReport = holdingFinancialRecord(record, stock || {});
            return {...record, holdingMetrics:holdingReport.valuesRaw, holdingFinancialReport:holdingReport};
        });
        return {
            ...(items.length ? {codal: {schema: "codal-batch/1", items}} : {}),
            ...(exportDetails.length ? {codalDetails: {schema: "codal-detail/1", items: exportDetails}} : {}),
        };
    }
    if (mode === "commodity") {
        const state = await stateGet("commodityRun");
        const items = (state?.records || []).filter(record => record?.quote).map(record => ({...record}));
        return items.length ? {commodity: {schema: "tsetmc-commodity-quotes/1", createdAt: state.lastSuccess, items}} : {};
    }
    if (mode === "market") {
        const state = await stateGet("run");
        if (!state?.success) return {};
        const items = (await marketRecords(state)).map(({symbol, period, publication, record}) =>
            ({symbol, period, publication, ...record}));
        return {market: {schema: "tsetmc-history/1", createdAt: state.lastSuccess, items}};
    }
    const [quoteRun, dollarRun] = await Promise.all([stateGet("run"), stateGet("dollarRun")]);
    const goldMarket = quoteRun?.success ? await stateGet(`gold:${quoteRun.id}`) : null;
    const sections = {};
    if (goldMarket) {
        const failed = new Set(quoteRun.failures?.map(item => item.kind));
        const tgjuSourceValues = Object.fromEntries(quoteFields.filter(field =>
            goldMarket.tgjuSourceValues?.[field.id] && !failed.has(field.id))
            .map(field => [field.id, goldMarket.tgjuSourceValues[field.id]]));
        const rates = Object.fromEntries(quoteFields.filter(field => tgjuSourceValues[field.id]).map(field => {
            const value = tgjuSourceValues[field.id].rawValue;
            return [field.key, field.local ? value / 10 : value];
        }));
        sections.quotes = {schema: "tgju-quotes/1", createdAt: quoteRun.lastSuccess,
            goldMarket: {...rates, tgjuUpdatedAt: goldMarket.tgjuUpdatedAt, tgjuSource: goldMarket.tgjuSource, tgjuSourceValues}};
    }
    if (dollarRun?.rates?.length) sections.dollar = {schema: "tgju-usd-month-start/1",
        createdAt: dollarRun.lastSuccess, calendar: "persian", method: dollarMethod, items: dollarRun.rates};
    return sections;
}

async function handoffResults(download = false) {
    if (O) return;
    try {
        await ready;
        const sections = await siteResults();
        if (!Object.keys(sections).length) return J("برای جمع‌کردن نتایج، ابتدا استخراج این سایت را انجام بده.");
        const data = mode === "codal" ? appImportPackage(sections) : packageResults(sections);
        // Mission bridge: forward this site's completed, schema-tagged section to the extension worker.
        try { window.postMessage({type:"BOURS_EXTRACTION_STAGE_RESULT", source:mode, sections}, "*"); } catch (_) {}
        if (!download) {
            try {
                await navigator.clipboard.writeText(JSON.stringify(data));
                J("بستهٔ سازگار با برنامه کپی شد؛ برای ورود از فایل JSON دانلودشده یا پنجره ورود دسته‌ای برنامه استفاده کن.");
                return;
            } catch {
                J("کپی در مرورگر در دسترس نیست. فایل نتیجه را در صفحهٔ نصب اضافه کن.");
            }
        }
        downloadObject(data, `extraction-${mode === "dollar" ? "tgju" : mode}.json`);
    } catch (error) {
        showFailure(error);
    }
}

const sections = [
    ["codal", "کدال", "https://www.codal.ir/"],
    ["commodity", "صندوق‌های طلا و نقره", "https://www.tsetmc.com/"],
    ["market", "ارزش بازار تاریخی", "https://www.tsetmc.com/"],
    ["gold", "نرخ‌های روز TGJU", "https://www.tgju.org/"],
    ["dollar", "دلار ماهانه", "https://www.tgju.org/profile/price_dollar_rl/history"],
];
const intro = {
    codal: "صنعت را انتخاب کن و نمادهای موردنظر را تیک بزن؛ می‌توانی یک سهم، چند سهم یا همه نمادهای همه صنایع را بدون تایپ دستی استخراج کنی.",
    commodity: "به‌روزرسانی قیمت صندوق‌های کالایی: نماد صندوق‌های طلا یا نقره را انتخاب یا دستی وارد کن؛ اتصال فایل مادر لازم نیست. از TSETMC قیمت آخرین معامله، قیمت پایانی، NAV ابطال، حجم و ارزش معاملات دریافت می‌شود. خروجی با قالب tsetmc-commodity-quotes/1 برای ورود به Bours آماده است.",
    market: "ارزش بازار بر اساس تاریخ پایان دوره گزارش‌هایی که قبلاً در فایل مادر ذخیره شده‌اند محاسبه می‌شود؛ این بخش برای تعیین تاریخ به کدال درخواست نمی‌فرستد و فقط از TSETMC استفاده می‌کند.",
    gold: "نرخ‌های طلا، نقره و ارز از TGJU، بدون نیاز به نماد یا فایل.",
    dollar: "نرخ بازگشایی دلار بازار آزاد در ابتدای هر ماه شمسی، از آرشیو TGJU.",
};

function showPanelMode() {
    R("sources").replaceChildren();
    for (const [section, label, url] of sections) {
        const local = (isTgju && (section === "gold" || section === "dollar")) ||
            (isTsetmc && (section === "commodity" || section === "market"));
        const element = document.createElement(section === mode ? "strong" : local ? "button" : "a");
        element.textContent = label;
        if (section === mode) element.setAttribute("aria-current", "true");
        else if (local) {
            element.type = "button";
            element.onclick = () => switchLocalMode(section);
        } else {
            element.href = url;
            element.target = "_blank";
            element.rel = "noopener noreferrer";
            element.title = "در سایت مقصد دوباره بوکمارک را اجرا کن.";
        }
        R("sources").append(element);
    }
    R("intro").textContent = intro[mode];
    R("backupOptions").querySelector("summary").textContent = masterConfigured
        ? "فایل مادر فعال است؛ بارگذاری بکاپ جایگزین غیرفعال است"
        : mode === "commodity" ? "بارگذاری بکاپ برنامه (اختیاری)" : "بارگذاری بکاپ موقت (در صورت نداشتن فایل مادر)";
    for (const id of ["codalSettings", "test", "clr", "detailExport", "pasteOptions"]) R(id).hidden = mode !== "codal";
    R("symbolPicker").hidden = !["codal", "market"].includes(mode);
    R("manualSymbolEntry").hidden = !(mode === "codal" || mode === "market" || (mode === "commodity" && !backup));
    R("symbolsLabel").hidden = isTgju || (mode === "commodity" && !!backup);
    R("commodityStandaloneControls").hidden = mode !== "commodity" || !!backup;
    R("symbolActions").hidden = !["codal", "market"].includes(mode);
    R("loadAllSymbols").disabled = !backup;
    R("dollarControls").hidden = mode !== "dollar";
    R("csv").hidden = mode !== "dollar";
    R("preview").hidden = true;
    R("preview").replaceChildren();
    updateOutputOptions();
    showBackup();
}

function showBackup(label) {
    R("noBackup").hidden = !backup;
    R("loadAllSymbols").disabled = !backup || O;
    R("symbolPicker").hidden = !["codal", "market"].includes(mode);
    R("manualSymbolEntry").hidden = !(mode === "codal" || mode === "market" || (mode === "commodity" && !backup));
    R("symbolsLabel").hidden = isTgju || (mode === "commodity" && !!backup);
    R("commodityStandaloneControls").hidden = mode !== "commodity" || !!backup;
    R("marketDateLabel").hidden = mode !== "market" || !!backup;
    R("fillPeriodsLabel").hidden = mode !== "dollar" || !backup;
    R("backupLabel").textContent = backup ? label || "بکاپ برنامه انتخاب شده است." : "";
    if (backup) R("backupOptions").open = true;
    updateStorageModeUi();
    updateOutputOptions();
    updateActions(activeState, requestQueue.gate);
}

function updateActions(state, gate) {
    const resumable = state && state.status !== "complete";
    // Start always means a new run with the symbols currently typed by the user.
    // Resume is the only action that continues the previously saved job list.
    R("restart").hidden = true;
    R("start").hidden = false;
    const selectedCount = mode === "codal" ? X().length : 0;
    R("start").textContent = resumable
        ? (selectedCount ? `شروع استخراج جدید برای ${selectedCount.toLocaleString("fa-IR")} نماد` : "شروع استخراج جدید")
        : (selectedCount ? `شروع استخراج برای ${selectedCount.toLocaleString("fa-IR")} نماد` : "شروع استخراج");
    R("resume").hidden = !resumable;
    R("resume").disabled = O || !resumable;
    R("resume").textContent = resumable && gate ? "بررسی دسترسی و ادامهٔ استخراج قبلی" : "ادامهٔ استخراج قبلی";
    R("detailExport").textContent = backup ? "دانلود بکاپ با یادداشت‌ها و جزئیات کدال" : "دانلود جداول یادداشت و پرتفوی";
    R("dlj").textContent = mode === "codal" ? codalDownloadLabel() : (state && !state.standalone ? "دانلود بکاپ تکمیل‌شده" : "دانلود JSON");
    if (mode === "codal") V();
}

function showTable(headers, rows) {
    const container = document.createElement("div");
    container.className = "table";
    const table = document.createElement("table");
    const appendRow = (section, values, tag) => {
        const row = document.createElement("tr");
        for (const value of values) {
            const cell = document.createElement(tag);
            if (tag === "th") cell.scope = "col";
            cell.textContent = value;
            row.append(cell);
        }
        section.append(row);
    };
    const head = document.createElement("thead");
    const body = document.createElement("tbody");
    appendRow(head, headers, "th");
    for (const row of rows) appendRow(body, row, "td");
    table.append(head, body);
    container.append(table);
    R("preview").replaceChildren(container);
    R("preview").hidden = false;
}

function showDollarResults(state) {
    if (!state.rates.length && !state.failures.length) return;
    const rates = new Map(state.rates.map(rate => [rate.month, rate]));
    const failures = new Set(state.failures.map(item => item.month));
    showTable(["ماه شمسی", "تاریخ نرخ", "ریال / دلار", "تومان / دلار"],
        state.jobs.flatMap(({month}) => {
            const rate = rates.get(month);
            if (rate) return [[month, rate.jalali, numeric.format(rate.rialPerDollar), numeric.format(rate.tomanPerDollar)]];
            return failures.has(month) ? [[month, "ثبت نشد", "—", "—"]] : [];
        }));
}

async function renderPreview(state) {
    if (!state) return;
    if (mode === "dollar") return showDollarResults(state);
    if (!state.success) return;
    if (mode === "commodity") {
        const rows = (state.records || []).map(record => [record.symbol,
            record.quote.tradeDate || "—", numeric.format(record.quote.lastPrice ?? 0),
            numeric.format(record.quote.closingPrice ?? 0),
            record.quote.redemptionNav == null ? "—" : numeric.format(record.quote.redemptionNav),
            record.quote.monthlyAverageVolume == null ? "—" : numeric.format(record.quote.monthlyAverageVolume)]);
        if (rows.length) showTable(["نماد", "تاریخ معامله", "آخرین قیمت (تومان)", "قیمت پایانی (تومان)", "NAV ابطال (تومان)", "میانگین حجم ۳۰ روز"], rows);
    } else if (mode === "market") {
        const records = await marketRecords(state);
        if (records.length) showTable(["نماد", "انتشار", "معامله", "ارزش بازار (میلیارد تومان)"], records.map(({symbol, record}) => [
            symbol, record.targetJalali, formatJalali(new Date(dateEpoch(record.market.tradingDate))) +
                (record.market.gapDays ? " (روز قبلی)" : ""), numeric.format(record.market.marketCapBillionToman),
        ]));
    } else if (mode === "gold") {
        const data = await stateGet(`gold:${state.id}`);
        if (!data) return;
        const cards = document.createElement("div");
        cards.className = "quotes";
        const missing = new Set(state.failures.map(item => item.kind));
        for (const field of quoteFields) {
            const value = data.tgjuSourceValues[field.id];
            if (!value || missing.has(field.id)) continue;
            const card = document.createElement("div");
            card.className = "quote";
            const price = document.createElement("strong");
            price.textContent = numeric.format(field.local ? value.rawValue / 10 : value.rawValue) +
                (field.local ? " تومان" : " دلار/انس");
            card.append(value.sourceLabel, price, value.sourceTime || "");
            cards.append(card);
        }
        R("preview").replaceChildren(cards);
        R("preview").hidden = !cards.childElementCount;
    }
}

function ie() {
    const settings = K();
    const detailRecords = codalDetailRecords();
    const noteItems = detailRecords.filter(record => record.kind === "notes").map(noteAsCodalBatchItem);
    const mainRecords = [...filterMonthlyRecordsByCompanyType(I.filter(record => !detailKinds.has(record.kind))), ...noteItems];
    const noteCount = noteItems.length;
    if (!mainRecords.length) {
        // A portfolio-only run is stored as a detailed Codal record, not a regular
        // monthly/financial batch row. Export those saved details instead of showing
        // a misleading "nothing to download" message.
        if (detailRecords.some(record => detailKinds.has(record.kind))) {
            Y("گزارش اصلی وجود ندارد؛ خروجی جزئیات پرتفوی/یادداشت ساخته می‌شود.", "ok");
            return exportCodalDetails();
        }
        return Y("هیچ گزارش اصلی یا جزئیات قابل دانلودی وجود ندارد.", "warn");
    }
    const items = C(mainRecords, settings.pref).map(record => {
        const copy = {...record};
        delete copy.k;
        return copy;
    });
    const output = {
        schema: t,
        createdAt: new Date().toISOString(),
        options: {cons: settings.cons, monthlyCount: settings.monthlyCount,
            finCount: settings.finCount, autoSupport: settings.autoSupport !== false,
            supportPolicy: "financial-support-periods/1", pref: settings.pref,
            notesRequested: settings.notes, notesCount: settings.notesCount, notesCaptured: noteCount},
        items: items.sort((first, second) =>
            first.symbol + first.kind + first.periodEnd < second.symbol + second.kind + second.periodEnd ? -1 : 1),
    };
    const blob = new Blob([JSON.stringify(output)], {type: "application/json"});
    const anchor = document.createElement("a");
    const now = new Date();
    const pad = value => String(value).padStart(2, "0");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = `codal-batch-${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 5000);
    Y(`فایل کدال ساخته شد: ${items.length} مورد؛ شامل ${noteCount} گزارش یادداشت تفسیری با قالب قابل ورود به برنامه است.`, "ok");
}

function symbolKey(value) { return r(value).toLocaleLowerCase(); }
function refreshSymbolCatalog(value = null) {
    const bySymbol = new Map(BUILTIN_SYMBOL_CATALOG.map(item => [symbolKey(item.symbol), {...item}]));
    const sourceStocks = value?.stocks && typeof value.stocks === "object" ? value.stocks : {};
    let backupCount = 0;
    for (const [stockKey, stock] of Object.entries(sourceStocks)) {
        if (!stock || typeof (stock.symbol || stockKey) !== "string") continue;
        const symbol = String(stock.symbol || stockKey).trim();
        if (!symbol) continue;
        backupCount++;
        const key = symbolKey(symbol);
        const previous = bySymbol.get(key) || {};
        bySymbol.set(key, {
            ...previous,
            symbol,
            name: stock.name || previous.name || "",
            industry: stock.industry || stock.industryName || stock.industry_name || previous.industry || "بدون صنعت",
            isHolding: typeof stock.isHolding === "boolean" ? stock.isHolding : !!previous.isHolding,
            businessType: stock.businessType || stock.companyType || previous.businessType || "",
            commodityType: stock.commodityType || previous.commodityType || "",
            sortOrder: Number.isFinite(previous.sortOrder) ? previous.sortOrder : 100000 + backupCount,
        });
    }
    symbolCatalog = [...bySymbol.values()].sort((a,b) =>
        (Number(a.sortOrder) - Number(b.sortOrder)) || a.industry.localeCompare(b.industry, "fa") || a.symbol.localeCompare(b.symbol, "fa"));

    // z is the existing lookup used by the extraction planner. Seed it with the
    // bundled catalog so holding/industry metadata exists even without a backup.
    z = Object.create(null);
    for (const item of symbolCatalog) z[r(item.symbol)] = {
        name: item.name || "", industry: item.industry || "بدون صنعت",
        isHolding: !!item.isHolding, businessType: item.businessType || "",
        companyNature: "", fyEnd: 12, fyChange: null,
        monthly: [], pl: [], bs: [], div: [],
    };
    for (const [stockKey, stock] of Object.entries(sourceStocks)) {
        if (!stock || typeof (stock.symbol || stockKey) !== "string") continue;
        const symbol = String(stock.symbol || stockKey).trim();
        if (!symbol) continue;
        const periods = Array.isArray(stock.periods) ? stock.periods : [];
        const dividends = Array.isArray(stock.dividendHistory) ? stock.dividendHistory : [];
        const key = r(symbol);
        z[key] = {
            ...(z[key] || {}),
            name: stock.name || z[key]?.name || "",
            isHolding: typeof stock.isHolding === "boolean" ? stock.isHolding : !!z[key]?.isHolding,
            industry: stock.industry || stock.industryName || stock.industry_name || z[key]?.industry || "بدون صنعت",
            businessType: stock.businessType || stock.companyType || z[key]?.businessType || "",
            companyNature: stock.companyNature || stock.nature || stock.companyNatureName || "",
            fyEnd: stock.fiscalYearEndMonth || 12, fyChange: stock.fyChange || null,
            monthly: Object.keys(stock.monthlySales || {}).filter(key => stock.monthlySales[key] != null),
            pl: periods.filter(period => period?.sales != null).map(period => `${period.fiscalYear}|${period.months}`),
            bs: periods.filter(period => period?.totalAssets != null).map(period => `${period.fiscalYear}|${period.months}`),
            div: dividends.filter(item => item?.dividendApproved != null).map(item => item.fiscalYear),
        };
    }
    renderSymbolPicker();
    return backupCount;
}
function selectedSymbolValues() { return [...selectedSymbolSet.values()]; }
function syncSymbolSelectionToInput() {
    R("syms").value = selectedSymbolValues().join("\n");
    updateSymbolPickerStatus();
    updateActions(activeState, requestQueue?.gate);
}
function updateSymbolPickerStatus() {
    const count = selectedSymbolSet.size;
    const total = symbolCatalog.length;
    const selected = symbolCatalog.filter(item => selectedSymbolSet.has(symbolKey(item.symbol)));
    const holdings = selected.filter(item => item.isHolding).length;
    const funds = selected.filter(item => item.businessType === "commodity_fund").length;
    const operating = selected.length - holdings - funds;
    R("selectedSymbolCount").textContent = `${count.toLocaleString("fa-IR")} نماد انتخاب شده`;
    R("symbolPickerStatus").textContent = `${total.toLocaleString("fa-IR")} نماد در ${new Set(symbolCatalog.map(item => item.industry)).size.toLocaleString("fa-IR")} صنعت · انتخاب فعلی: ${holdings.toLocaleString("fa-IR")} هلدینگ، ${operating.toLocaleString("fa-IR")} عملیاتی و ${funds.toLocaleString("fa-IR")} صندوق کالایی. ${count ? `آماده استخراج ${count.toLocaleString("fa-IR")} نماد.` : "برای شروع، یک نماد یا همه نمادهای صنعت را انتخاب کن."}`;
}
function visibleSymbolItems() {
    const query = symbolKey(symbolSearchText);
    return symbolCatalog.filter(item =>
        (symbolIndustryFilter === "__all__" || symbolKey(item.industry) === symbolIndustryFilter) &&
        (symbolCompanyTypeFilter === "all" || (symbolCompanyTypeFilter === "holding" ? !!item.isHolding : !item.isHolding && item.businessType !== "commodity_fund")) &&
        (!query || symbolKey(item.symbol).includes(query) || symbolKey(item.name).includes(query)));
}
function renderSymbolPicker() {
    const industrySelect = R("industrySelect");
    if (!industrySelect) return;
    const selectedIndustry = symbolIndustryFilter;
    const counts = new Map();
    for (const item of symbolCatalog) counts.set(item.industry || "بدون صنعت", (counts.get(item.industry || "بدون صنعت") || 0) + 1);
    industrySelect.replaceChildren();
    const allOption = document.createElement("option");
    allOption.value = "__all__";
    allOption.textContent = `همه صنایع (${symbolCatalog.length})`;
    industrySelect.append(allOption);
    for (const industry of [...counts.keys()].sort((a,b) => a.localeCompare(b, "fa"))) {
        const option = document.createElement("option");
        option.value = symbolKey(industry);
        option.textContent = `${industry} (${counts.get(industry)})`;
        industrySelect.append(option);
    }
    industrySelect.value = selectedIndustry === "__all__" || counts.has(symbolCatalog.find(item => symbolKey(item.industry) === selectedIndustry)?.industry)
        ? selectedIndustry : "__all__";
    symbolIndustryFilter = industrySelect.value;
    const companyTypeSelect = R("companyTypeSelect");
    if (companyTypeSelect) companyTypeSelect.value = symbolCompanyTypeFilter;
    const list = R("symbolList");
    list.replaceChildren();
    const visible = visibleSymbolItems();
    for (const item of visible) {
        const label = document.createElement("label");
        label.className = "symbol-option";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = selectedSymbolSet.has(symbolKey(item.symbol));
        checkbox.setAttribute("aria-label", `انتخاب ${item.symbol}`);
        checkbox.addEventListener("change", () => {
            const key = symbolKey(item.symbol);
            if (checkbox.checked) selectedSymbolSet.set(key, item.symbol);
            else selectedSymbolSet.delete(key);
            syncSymbolSelectionToInput();
            // Update the current checkboxes and counts without losing the filter/search.
            updateSymbolPickerStatus();
            updateActions(activeState, requestQueue?.gate);
        });
        const meta = document.createElement("span");
        meta.className = "symbol-meta";
        const title = document.createElement("strong");
        title.textContent = item.symbol;
        const sub = document.createElement("small");
        sub.textContent = item.name || item.industry;
        meta.append(title, sub);
        if (item.isHolding) {
            const badge = document.createElement("em");
            badge.textContent = "هلدینگ";
            meta.append(badge);
        } else if (item.commodityType) {
            const badge = document.createElement("em");
            badge.textContent = "صندوق کالایی";
            meta.append(badge);
        }
        label.append(checkbox, meta);
        list.append(label);
    }
    if (!visible.length) {
        const empty = document.createElement("p");
        empty.className = "m";
        empty.textContent = "نمادی با این فیلتر پیدا نشد.";
        list.append(empty);
    }
    updateSymbolPickerStatus();
}
function initSymbolPicker() {
    refreshSymbolCatalog(null);
    R("industrySelect").addEventListener("change", event => {
        symbolIndustryFilter = event.target.value;
        renderSymbolPicker();
    });
    R("companyTypeSelect").addEventListener("change", event => {
        symbolCompanyTypeFilter = ["all", "holding", "operating"].includes(event.target.value) ? event.target.value : "all";
        renderSymbolPicker();
    });
    R("symbolSearch").addEventListener("input", event => {
        symbolSearchText = event.target.value || "";
        renderSymbolPicker();
    });
    R("selectVisibleSymbols").onclick = () => {
        for (const item of visibleSymbolItems()) selectedSymbolSet.set(symbolKey(item.symbol), item.symbol);
        syncSymbolSelectionToInput();
        renderSymbolPicker();
    };
    R("selectAllSymbols").onclick = () => {
        for (const item of symbolCatalog) selectedSymbolSet.set(symbolKey(item.symbol), item.symbol);
        syncSymbolSelectionToInput();
        renderSymbolPicker();
    };
    R("clearSymbolSelection").onclick = () => {
        selectedSymbolSet.clear();
        syncSymbolSelectionToInput();
        renderSymbolPicker();
    };
    R("syms").addEventListener("input", () => {
        selectedSymbolSet.clear();
        for (const value of R("syms").value.split(/[\n,،;]+/).map(item => item.trim()).filter(Boolean))
            selectedSymbolSet.set(symbolKey(value), value);
        updateSymbolPickerStatus();
        renderSymbolPicker();
        updateActions(activeState, requestQueue?.gate);
    });
}

function loadSymbols(value, populateInput = true) {
    const count = refreshSymbolCatalog(value);
    R("loadAllSymbols").disabled = !value?.stocks || !Object.keys(value.stocks).length;
    // Symbol selection is explicit in the industry picker. Connecting a backup
    // updates the catalog and metadata but does not silently launch all symbols.
    if (populateInput && selectedSymbolSet.size) syncSymbolSelectionToInput();
    return count;
}

showPanelMode();
initSymbolPicker();

async function loadPanelState() {
    const masterLoaded = await refreshMasterFromDisk().catch(error => {
        updateMasterStatus("خواندن فایل مادر ناموفق بود: " + (error?.message || error), "err");
        return false;
    });
    const saved = await stateGet(runKey());
    activeState = saved || null;
    B = saved?.failures || [];
    R("counts").textContent = "";
    R("log").textContent = "";
    H(0, 0);
    if (mode !== "codal") {
        if (!masterLoaded) backup = await stateGet("backup");
        if (!backup && mode === "dollar") {
            backup = await stateGet("dollarBackup") || null;
            if (backup) await statePut("backup", backup);
        }
        if (backup) {
            if (mode === "market") loadSymbols(backup, false);
            else if (mode === "commodity") loadCommoditySymbols(backup);
        } else if (mode === "market" && saved?.standalone) {
            R("syms").value = saved.symbols.join("\n");
            R("marketDate").value = saved.manualDate;
        }
        if (mode === "dollar" && saved?.jobs.length) {
            R("usdFrom").value = saved.jobs[0].month;
            R("usdTo").value = saved.jobs.at(-1).month;
            R("fillPeriods").checked = saved.fillPeriods || !backup;
        }
        if (mode === "market") await restoreMarketRecords(saved);
    } else {
        if (!masterLoaded) backup = await stateGet("backup") || null;
        if (backup) loadSymbols(backup, false);
        if (saved && saved.status !== "complete") {
            // The unfinished run remains available through the explicit Resume button.
            // Do not repopulate its potentially huge symbol list into the editable input.
            const settings = saved.settings;
            for (const [id, key] of [["cM", "monthly"], ["cF", "fin"], ["cD", "div"], ["cNotes", "notes"],
                ["cPortfolio", "portfolio"], ["cSupport", "autoSupport"], ["inc", "incremental"]]) {
                if (settings[key] != null) R(id).checked = !!settings[key];
            }
            if (saved.monthlyRoutingVersion !== monthlyRoutingVersion && settings.monthly &&
                (saved.symbols || []).some(isHoldingEligible)) R("cPortfolio").checked = true;
            for (const [id, key] of [["nM", "monthlyCount"], ["nF", "finCount"], ["nNotes", "notesCount"], ["nD", "divCount"],
                ["nPortfolio", "portfolioCount"], ["pref", "pref"], ["cons", "cons"], ["dl", "delay"], ["rt", "retries"]]) {
                if (settings[key] != null) R(id).value = settings[key];
            }
        }
    }
    const gate = await stateGet("gate");
    requestQueue.restore(gate);
    showBackup();
    R("verifyLink").hidden = !gate;
    if (gate) {
        R("verifyLink").href = gate.probe.url;
        R("verifyLink").hidden = false;
    }
    if (saved) {
        const paused = saved.status !== "complete";
        const hint = gate?.code === "rate" && gate.until > Date.now() ? " زمان مجاز ادامه: " +
            new Date(gate.until).toLocaleString("fa-IR") : gate?.code === "access" ? " ابتدا تأیید امنیتی سایت را کامل کن." : "";
        J(paused ? "اجرای ذخیره‌شده آمادهٔ ادامه است." + hint : "آخرین اجرا پایان یافته است.");
        showRun(saved);
        await renderPreview(saved);
    } else {
        J("آماده.");
        Y("آماده.");
    }
    V();
}

const ready = openStorage().then(async () => {
    I = await loadResults();
    await loadPanelState();
});

async function switchLocalMode(section) {
    if (O) return;
    W(true);
    try {
        await ready;
        if (masterConfigured && masterSyncPending) await flushMasterSync();
        mode = section;
        showPanelMode();
        await loadPanelState();
    } catch (error) {
        showFailure(error);
    } finally {
        W(false);
        R("sources").querySelector("[aria-current]")?.scrollIntoView?.({block: "nearest"});
    }
}
ready.catch(showFailure);
R("hide").onclick = () => { D.style.display = "none"; };
R("fromFile").onclick = () => R("bk").click();
R("loadAllSymbols").onclick = async () => {
    if (O) return;
    try {
        await ready;
        const count = backup?.stocks ? loadSymbols(backup, false) : (refreshSymbolCatalog(null), symbolCatalog.length);
        Y(backup?.stocks
            ? `${count} نماد از بکاپ با فهرست پایه ادغام شد. اکنون صنعت و نمادهای موردنظر را انتخاب کن.`
            : `${count} نماد از فهرست پایه داخلی افزونه بارگذاری شد؛ اتصال فایل مادر لازم نیست. اکنون صنعت و نمادهای موردنظر را انتخاب کن.`, "ok");
    } catch (error) { showFailure(error); }
};
R("masterChoose").onclick = async () => {
    if (O) return;
    const button = R("masterChoose");
    button.disabled = true;
    // Start the native picker synchronously inside the click gesture.
    const pickTask = chooseConsoleMasterFromGesture();
    try {
        await pickTask;
        standaloneMode = false;
        localStorage.setItem("cbcStandaloneMode", "0");
        localStorage.setItem("cbcIndependentMode", "0");
        updateStorageModeUi();
        await ready;
        const loaded = await refreshMasterFromDisk();
        if (!loaded) throw new Error("فایل انتخاب شد اما خواندن آن موفق نبود؛ دوباره فایل را انتخاب کن یا حالت مستقل را فعال نگه دار.");
        await loadPanelState();
        const pendingSections = await siteResults();
        if (Object.keys(pendingSections).length) {
            masterSyncPending = true;
            await flushMasterSync();
            if (masterSyncPending) throw new Error("فایل مادر متصل شد، اما ادغام نتایج استخراج‌شده هنوز کامل نشده است. وضعیت مجوز و تب مدیریت فایل را بررسی کن.");
            Y("فایل مادر متصل شد و نتایج استخراج‌شدهٔ همین سایت بدون استخراج مجدد روی آن ادغام شد.", "ok");
        } else {
            Y("فایل مادر متصل شد. استخراج‌های بعدی مستقیماً در همین فایل ذخیره می‌شوند.", "ok");
        }
        updateStorageModeUi();
    } catch (error) {
        if (error?.name !== "AbortError") showFailure(error);
        // A failed/stale master selection never blocks the independent workflow.
        if (standaloneMode) updateMasterStatus("اتصال فایل مادر انجام نشد؛ حالت مستقل همچنان فعال است و استخراج قابل اجراست.", "warn");
    } finally { button.disabled = false; }
};
R("masterRefresh").onclick = async () => {
    if (O) return;
    try {
        await ready;
        const loaded = await refreshMasterFromDisk();
        if (!loaded) throw new Error("فایل مادر هنوز قابل خواندن نیست؛ دکمه «انتخاب / اتصال فایل مادر» را بزن و مجوز را تأیید کن.");
        if (masterSyncPending) await flushMasterSync();
        await loadPanelState();
        Y("فایل مادر دوباره خوانده شد.", "ok");
    } catch (error) { showFailure(error); }
};
R("standaloneMode").onclick = async () => {
    if (O) return;
    standaloneMode = true;
    localStorage.setItem("cbcStandaloneMode", "1");
    localStorage.setItem("cbcIndependentMode", "1");
    masterConfigured = false;
    masterFingerprint = null;
    masterSyncPending = false;
    masterSyncTimer && clearTimeout(masterSyncTimer);
    masterSyncTimer = null;
    consoleMasterHandle = null;
    try { await consoleMasterDbDelete("masterHandle"); } catch {}
    if (backup) await statePut(backupKey(), backup);
    updateMasterStatus("حالت مستقل فعال شد. استخراج بدون فایل مادر انجام می‌شود؛ برای ورود اطلاعات به برنامه، خروجی «فایل قابل ورود به برنامه» را دانلود کنید.", "ok");
    updateStorageModeUi();
    showBackup(backup ? "بکاپ محلی برای ساخت خروجی کامل در دسترس است." : "بدون فایل مادر؛ نتایج در حافظه محلی افزونه نگهداری می‌شوند.");
    Y("حالت استخراج مستقل فعال شد؛ اتصال فایل مادر دیگر مانع استخراج نیست.", "ok");
};
R("independentStorageMode").onchange = async event => {
    const enabled = !!event.target.checked;
    if (enabled) { R("standaloneMode").click(); return; }
    standaloneMode = false;
    localStorage.setItem("cbcStandaloneMode", "0");
    localStorage.setItem("cbcIndependentMode", "0");
    updateStorageModeUi();
    if (!masterConfigured) {
        updateMasterStatus("حالت اتصال مستقیم اختیاری شد؛ چون فایل مادری متصل نیست، استخراج همچنان مستقل و در حافظه محلی انجام می‌شود. برای اتصال مستقیم، دکمه «انتخاب / اتصال فایل مادر» را بزن.", "info");
        showBackup(backup ? "بکاپ محلی برای ساخت خروجی کامل در دسترس است." : "بدون فایل مادر؛ نتایج در حافظه محلی افزونه نگهداری می‌شوند.");
        Y("اتصال فایل مادر اختیاری است؛ تا زمان اتصال، استخراج محلی ادامه دارد.", "ok");
    } else updateMasterStatus("اتصال فایل مادر فعال است و ذخیره مستقیم فقط پس از تأیید مجوز انجام می‌شود.", "ok");
};

R("masterFallbackImport").onclick = () => R("masterFallbackFile").click();
R("masterFallbackFile").onchange = async event => {
    const file = event.target.files?.[0];
    if (!file || O) return;
    try {
        const data = JSON.parse(await file.text());
        validateConsoleMaster(data);
        backup = data;
        standaloneMode = true;
        localStorage.setItem("cbcStandaloneMode", "1");
        localStorage.setItem("cbcIndependentMode", "1");
        masterConfigured = false;
        masterFingerprint = null;
        await statePut(backupKey(), data);
        const count = loadSymbols(data, false);
        updateMasterStatus(`بکاپ «${file.name}» فقط برای این نشست بارگذاری شد. ${count.toLocaleString("fa-IR")} نماد با فهرست پایه ادغام شد؛ ذخیره مستقیم غیرفعال است.`, "ok");
        showBackup(`بکاپ محلی: ${file.name}`);
        updateStorageModeUi();
        Y("بکاپ برای استخراج مستقل بارگذاری شد؛ پس از استخراج می‌توانید بکاپ کامل را دانلود کنید.", "ok");
    } catch (error) {
        showFailure(error);
        updateMasterStatus("بارگذاری بکاپ ناموفق بود: " + (error?.message || error), "err");
    } finally {
        event.target.value = "";
    }
};
R("noBackup").onclick = async () => {
    backup = null;
    refreshSymbolCatalog(null);
    await transaction(stateStore, "readwrite", tx => {
        tx.objectStore(stateStore).delete("backup");
        tx.objectStore(stateStore).delete("dollarBackup");
    });
    showBackup();
    Y("بکاپ کنار گذاشته شد. برای اجرای بعدی، بدون فایل ادامه بده.", "ok");
};
R("bk").onchange = async event => {
    const file = event.target.files[0];
    if (!file || O) return;
    try {
        if (masterConfigured) throw new Error("فایل مادر فعال است. برای تغییر آن، ابتدا اتصال را از ابزار کنسولی تازه‌سازی کن یا از نسخه افزونه استفاده کن.");
        await ready;
        const data = JSON.parse(await file.text());
        if (!data?.stocks || typeof data.stocks !== "object" || Array.isArray(data.stocks)) {
            throw new Error("ساختار بکاپ برنامه (stocks) پیدا نشد.");
        }
        const count = isTgju ? Object.keys(data.stocks).length : mode === "commodity" ? loadCommoditySymbols(data) : loadSymbols(data, mode !== "codal");
        backup = data;
        await statePut("backup", data);
        showBackup(file.name);
        Y(`${count} نماد از بکاپ خوانده شد.`, "ok");
        if (mode !== "codal") {
            const previous = await stateGet(runKey());
            if (previous && previous.status !== "complete") Y("برای ادامهٔ اجرای قبلی از «ادامهٔ استخراج» و برای این فایل از «اجرای تازه» استفاده کن.", "warn");
        }
    } catch (error) {
        showFailure(error);
    } finally {
        event.target.value = "";
    }
};
R("openNote").hidden = mode !== "codal" || !/\/Reports\//i.test(location.pathname);
R("openNote").onclick = importCurrentNote;
R("start").onclick = () => executeRun();
R("resume").onclick = () => executeRun("resume");
R("restart").onclick = () => executeRun("restart");
R("stop").onclick = () => {
    stopRequested = true;
    requestQueue.stop();
    Q();
    J("در حال توقف…");
};
R("test").onclick = () => runExclusive(async () => {
    requestQueue.configure(K().delay * 1000);
    if (requestQueue.gate) {
        J("برای بررسی دسترسی و ادامهٔ اجرای ذخیره‌شده، «ادامهٔ استخراج» را بزن.");
        return;
    }
    requestQueue.clearCache();
    try {
        await testCodalList();
    } catch (error) {
        if (requestQueue.gate) {
            R("verifyLink").href = requestQueue.gate.probe.url;
            R("verifyLink").hidden = false;
        }
        throw error;
    }
});
R("downloadSelectedOutput").onclick = downloadSelectedOutput;
R("outputFormat").onchange = updateOutputOptions;
R("nativeExport").onclick = () => { R("outputFormat").value = "native"; downloadSelectedOutput(); };
R("dlj").onclick = mode === "codal" ? ie : downloadExtraction;
R("csv").onclick = downloadDollarCsv;
R("copyFinal").onclick = () => handoffResults();
R("fileFinal").onclick = () => handoffResults(true);
R("detailExport").onclick = exportCodalDetails;
R("pasteSave").onclick = importPastedPortfolio;
R("pastePortfolio").addEventListener("paste", event => {
    const text = event.clipboardData?.getData("text/plain");
    if (!text) return;
    event.preventDefault();
    portfolioClipboard = {text, html: event.clipboardData.getData("text/html")};
    R("pastePortfolio").value = text;
});
R("fdl").onclick = () => {
    if (!B.length) return Y("خطایی ثبت نشده.", "warn");
    downloadObject({createdAt: new Date().toISOString(), runId: activeState?.id, failures: B}, `extractor-failures-${Date.now()}.json`);
};
R("clr").onclick = () => runExclusive(async () => {
    if (!confirm("همهٔ نتایج و نقطهٔ ادامه پاک شوند؟")) return;
    await transaction(["items", stateStore], "readwrite", tx => {
        tx.objectStore("items").clear();
        tx.objectStore(stateStore).delete("run");
    });
    I = [];
    B = [];
    activeState = null;
    H(0, 0);
    Y("نتایج پاک شد.");
});
if (isTgju && location.pathname.replace(/\/$/, "") === "/profile/price_dollar_rl/history") {
    // Select the historical section before the asynchronous initial storage read.
    mode = "dollar";
    showPanelMode();
}


const consoleNative = (() => {
"use strict";
const i = "https://www.codal.ir";
const l=e=>String(null==e?"":e).replace(/[۰-۹]/g,e=>"۰۱۲۳۴۵۶۷۸۹".indexOf(e)).replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(e)),r=e=>String(null==e?"":e).replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\u200d\u200e\u200f]/g,"").replace(/\s+/g," ").trim(),a=e=>e.split("/").map((e,t)=>t?e.padStart(2,"0"):e).join("/")
const u=e=>{try{return new URL(e,i+"/").searchParams.get("LetterSerial")||""}catch(e){return""}};
function g(e){const t=l(r(e.title||"")),n=/تلفیقی/.test(t),o=/اصلاحیه/.test(t),i=!/حسابرسی\s*نشده/.test(t)&&(!!/حسابرسی\s*شده/.test(t)||null);let s,c=null,d=null;if(s=/(\d+)\s*ماهه\s*(?:منتهی\s*)?به\s*(\d{4}\/\d{1,2}\/\d{1,2})/.exec(t))d=+s[1],c=a(s[2]);else if(s=/سال\s*مالی\s*(?:منتهی\s*)?به\s*(\d{4}\/\d{1,2}\/\d{1,2})/.exec(t))d=12,c=a(s[1]);else{const e=t.match(/\d{4}\/\d{1,2}\/\d{1,2}/g);e&&(c=a(e[e.length-1]))}return{consolidated:n,revision:o,audited:i,periodEnd:c,months:d,pubKey:l(e.published||e.sent||"").replace(/\D/g,"")}}
function $(e,t,n,o){const l=(e,t,n)=>12===(n=n||12)?e:t>n?e+1:e;return o?e===o.effectiveFiscalYear?t<=o.newEndMonth?e:e+1:e>o.effectiveFiscalYear?l(e,t,o.newEndMonth):l(e,t,o.oldEndMonth):l(e,t,n)}
const tableKeyText = value => r(l(value)).replace(/[آأإ]/g, "ا").replace(/[^\p{L}\p{N}]/gu, "");

function codalNumber(value) {
    const str = l(value).replace(/[٬,\s\u200e\u200f]/g, "").replace(/٫/g, ".").replace(/[−–]/g, "-")
        .replace(/[٪%]$/, "").replace(/^\((.+)\)$/, "-$1");
    return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(str) && Number.isFinite(Number(str)) ? Number(str) : null;
}


function jalaliDate(value) {
    const match = l(value).match(/^\s*(\d{4})\/(\d{1,2})\/(\d{1,2})(?:\s|$)/);
    return match ? a(match.slice(1).join("/")) : "";
}


const quoteFields = [
    {id: "gold18k", key: "gold18kMarketToday", slugs: ["geram18"], labels: /^(طلای? 18 عیار|طلا 18)$/, local: true},
    {id: "coin", key: "coinToday", slugs: ["sekee"], labels: /^سکه امامی$/, local: true},
    {id: "dollar", key: "dollarToday", slugs: ["price_dollar_rl"], labels: /^(دلار|دلار آمریکا)$/, local: true},
    {id: "tether", key: "tetherToday", slugs: ["crypto-tether-irr", "price_tether"], labels: /^تتر$/, local: true},
    {id: "goldOunce", key: "goldOunceToday", slugs: ["ons"], labels: /^انس طلا$/},
    {id: "silverOunce", key: "silverOunceToday", slugs: ["silver", "ons-silver"], labels: /^انس نقره$/},
    {id: "silver999", key: "silver999GramMarketToday", slugs: ["silver_999"], labels: /^گرم نقره 999$/, local: true},
];


function dollarBackup(target, state) {
    applyPeriodDollars(target, state.rates || [], state.fillPeriods !== false);
    return target;
}


const detailKinds = new Set(["notes", "portfolio"]);
const stockForDetail = (data, record) => {
    const key = r(record.codalSymbol || record.symbol);
    const matches = Object.entries(data.stocks).filter(([symbol, stock]) => stock && r(stock.symbol || symbol) === key);
    return matches.length === 1 ? matches[0][1] : null;
};
const isHoldingStock = stock => !!stock && (
    stock.isHolding === true ||
    ["holding","investmentholding","investmentcompany"].includes(String(stock.businessType || stock.companyType || "").toLowerCase()) ||
    /هلدینگ|شرکتهایسرمایهگذاری|شرکتسرمایهگذاری/.test(tableKeyText(stock.industry || stock.name || ""))
);

const publicationOrder = value => l(value || "").replace(/\D/g, "");
const reportIdentity = value => {
    const source = value.sourceUrl || value.sourceSheetUrl || value.url || "";
    return value.letterSerial || (source.startsWith("https:") ? u(source) : "") || source;
};

function appendCodalReport(reports, report) {
    const list = Array.isArray(reports) ? [...reports] : [];
    const index = list.findIndex(item => reportIdentity(item) === reportIdentity(report) && (!item.kind || item.kind === report.kind) && !!item.consolidated === !!report.consolidated);
    if (index < 0) list.push(report);
    else if (!(report.warnings?.length && !list[index].warnings?.length)) list[index] = report;
    return list.sort((a, b) => (b.periodEnd || "").localeCompare(a.periodEnd || "") ||
        publicationOrder(b.publishedAt).localeCompare(publicationOrder(a.publishedAt)));
}

function correspondingNoteRow(sections, section, row) {
    const matching = sections.filter(candidate => tableKeyText(candidate.title) === tableKeyText(section.title));
    if (matching.length !== 1) return null;
    const rows = matching[0].rows.filter(candidate => tableKeyText(candidate.label) === tableKeyText(row.label));
    return rows.length === 1 ? {section: matching[0], row: rows[0]} : null;
}

function linkNoteRules(stock, report) {
    const original = stock.incomeNotesRules;
    if (!original || Array.isArray(original)) return;
    const sources = (stock.incomeNotesReports || []).filter(old => !!old.consolidated === !!report.consolidated);
    const rules = {...original};
    const roles = (section, row) => section.columns.filter((_, index) => index !== (section.labelColumn ?? 0))
        .slice(0, row.amounts.length).map(column => {
            const text = tableKeyText(column);
            if (/برآورد|براورد|پیشبینی/.test(text)) return /سالمالی/.test(text) ? "estimate-year" : "estimate-period";
            const dates = l(column).match(/\d{4}\/\d{1,2}\/\d{1,2}/g);
            if (dates?.some(date => a(date) === row.periodEnd)) return "current";
            if (/سالمالی/.test(text)) return "prior-year";
            return tableKeyText(l(column).replace(/\d{4}\/\d{1,2}\/\d{1,2}/g, "#"));
        });
    const mapRule = (rule, oldReport, oldMatch, newSection, newRow) => {
        const from = roles(oldMatch.section, {...oldMatch.row, periodEnd: oldReport.periodEnd});
        const to = roles(newSection, {...newRow, periodEnd: report.periodEnd});
        const indexFor = index => {
            const role = from[index];
            return role && from.filter(value => value === role).length === 1 && to.filter(value => value === role).length === 1
                ? to.indexOf(role) : -1;
        };
        const terms = (rule.terms || []).map(term => ({...term, column: indexFor(term.column)}));
        const priorColumn = rule.priorColumn == null ? null : indexFor(rule.priorColumn);
        if (terms.some(term => term.column < 0) || priorColumn === -1 || (rule.floorPriorYear && priorColumn == null)) return null;
        return {...rule, terms, priorColumn};
    };
    for (const section of report.sections) {
        for (const row of section.rows) {
            if (rules[row.key] || !correspondingNoteRow(report.sections, section, row)) continue;
            const possible = [];
            for (const oldReport of sources) {
                const old = correspondingNoteRow(oldReport.sections || [], section, row);
                const rule = old && (original[old.row.key] || original[old.row.semanticKey] || original[old.row.legacyKey]);
                if (!rule) continue;
                const mapped = mapRule(rule, oldReport, old, section, row);
                if (mapped) possible.push(mapped);
            }
            if (possible.length && possible.every(value => JSON.stringify(value) === JSON.stringify(possible[0]))) rules[row.key] = possible[0];
        }
    }
    stock.incomeNotesRules = rules;
}

function mergePortfolio(stock, record) {
    const previous = stock.holdingPortfolio || {};
    let history = stock.holdingPortfolioReports;
    const previousIdentity = reportIdentity(previous);
    if (previous.items?.length && previousIdentity && previousIdentity !== reportIdentity(record) &&
        !history?.some(item => reportIdentity(item) === previousIdentity)) {
        history = appendCodalReport(history, {...previous, kind: "portfolio"});
    }
    stock.holdingPortfolioReports = appendCodalReport(history, record);

    const listedPreviousDate = previous.periodEnd || g({title: previous.title}).periodEnd || "";
    const listedNewer = record.unitsConfirmed && (record.periodEnd > listedPreviousDate ||
        (record.periodEnd === listedPreviousDate && publicationOrder(record.publishedAt) >= publicationOrder(previous.publishedAt)));
    if (record.listedExtracted !== false && Array.isArray(record.items) && listedNewer) {
        const items = record.items.map(item => {
            const matches = (previous.items || []).filter(old => tableKeyText(old.name) === tableKeyText(item.name));
            const old = matches.length === 1 ? matches[0] : null;
            if (!old) return item;
            return {...old, ...item, shares: item.shares ?? old.shares ?? null, linkedSymbol: old.linkedSymbol || "",
                useLinkedMarket: !!old.useLinkedMarket, carriedForward: false};
        });
        const {tables, selectedColumns, units, unitsConfirmed, source, title, url, sourceSheetUrl,
            periodEnd, publishedAt, sheetId, periodGroup} = record;
        stock.holdingPortfolio = {...previous, tables, selectedColumns, units, unitsConfirmed, source, title, url, sourceSheetUrl,
            periodEnd, publishedAt, sheetId, periodGroup, items};
    }

    if (record.unlistedExtracted && record.unlistedUnitsConfirmed !== false && Array.isArray(record.unlistedItems)) {
        const oldDate = stock.unlistedHoldingsPeriodEnd || "";
        const unlistedNewer = record.periodEnd > oldDate ||
            (record.periodEnd === oldDate && publicationOrder(record.publishedAt) >= publicationOrder(stock.unlistedHoldingsPublishedAt));
        if (unlistedNewer) {
            const previousUnlisted = Array.isArray(stock.unlistedHoldings) ? stock.unlistedHoldings : [];
            stock.unlistedHoldings = record.unlistedItems.map(item => {
                const matches = previousUnlisted.filter(old => tableKeyText(old.name) === tableKeyText(item.name));
                const old = matches.length === 1 ? matches[0] : null;
                return old ? {...old, ...item, repeatMode: item.repeatMode || old.repeatMode || "recurring"} : item;
            });
            stock.unlistedHoldingsPeriodEnd = record.periodEnd;
            stock.unlistedHoldingsPublishedAt = record.publishedAt || "";
            stock.unlistedHoldingsSource = "codal-n31";
            stock.unlistedHoldingsUrl = record.unlistedSourceSheetUrl || record.url || "";
        }
    }
}

function holdingFinancialRecord(record, stock = {}) {
    const lines = String(record.tsv || "").split(/\r?\n/);
    const kind = record.kind === "bs" ? "bs" : "pl";
    const valuesRaw = kind === "pl"
        ? {operatingRevenue:null, dividendIncome:null, investmentSaleProfit:null, continuingNetProfit:null}
        : {totalAssets:null, equity:null};
    const rows = [], warnings = [];
    let numericCount = 0;
    const numberAfter = (cells, index) => {
        for (let i = index + 1; i < cells.length; i++) {
            const value = codalNumber(cells[i]);
            if (value !== null) return value;
            if (tableKeyText(cells[i])) break;
        }
        return null;
    };
    const classifyPL = key => {
        if (/^(?:جمعدرامدهایعملیاتی|جمعکلدرامدهایعملیاتی|درامدهایعملیاتی)$/.test(key)) return "operatingRevenue";
        if (/^(?:درامدسودسهام|درامدحاصلازسودسهام|سودسهامدریافتی|درامدسودسهامشرکتهایسرمایهپذیر)$/.test(key)) return "dividendIncome";
        if (/^(?:سودزیانفروشسرمایهگذاریها|سودفروشسرمایهگذاریها|درامدسودفروشسرمایهگذاریها|سودحاصلازفروشسرمایهگذاریها)$/.test(key)) return "investmentSaleProfit";
        if (/^(?:جمع)?(?:سودزیانخالصعملیاتدرحالتداوم|سودزیانخالصدرحالتداوم|سودخالصعملیاتدرحالتداوم|سودخالصدرحالتداوم)$/.test(key)) return "continuingNetProfit";
        return null;
    };
    for (const line of lines) {
        const cells = line.split("\t").map(value => String(value).trim());
        if (cells.length < 2 || ["شرح","شرحاقلام","ردیف"].includes(tableKeyText(cells[0]))) continue;
        let label = "", labelIndex = -1;
        for (let i = 0; i < cells.length; i++) {
            const value = cells[i];
            if (value && /[\u0600-\u06ff]/.test(value) &&
                !/^(?:شرح|ردیف|مبلغ|تاریخ|دوره)$/.test(value)) {
                label = value;
                labelIndex = i;
                break;
            }
        }
        if (labelIndex < 0) continue;
        let amountRaw = null, rawText = "";
        for (let i = labelIndex + 1; i < cells.length; i++) {
            const value = codalNumber(cells[i]);
            if (value !== null) { amountRaw = value; rawText = cells[i]; break; }
        }
        const key = tableKeyText(label);
        if (["شرح","شرحاقلام","نامشرکت","مبالغبههزارریال","مبالغبهمیلیونریال"].includes(key)) continue;
        rows.push({label, amountRaw, rawText, cells, key});
        if (amountRaw !== null) numericCount++;
        if (kind === "pl" && amountRaw !== null) {
            const field = classifyPL(key);
            if (field) valuesRaw[field] = amountRaw;
        } else if (kind === "bs") {
            for (let i = 0; i < cells.length; i++) {
                const caption = tableKeyText(cells[i]);
                const isAssets = ["جمعداراییها","جمعدارایی","کلداراییها","کلدارایی"].includes(caption);
                const isEquity = ["جمعحقوقمالکانه","جمعحقوقصاحبانسهام","حقوقمالکانه","حقوقصاحبانسهام"].includes(caption);
                if (!isAssets && !isEquity) continue;
                const value = numberAfter(cells, i);
                if (isAssets && value !== null) valuesRaw.totalAssets = value;
                if (isEquity && value !== null) valuesRaw.equity = value;
            }
        }
    }
    if (!numericCount) warnings.push("هیچ ردیف عددی از جدول صورت مالی استخراج نشد.");
    if (kind === "pl") {
        for (const [key, value] of Object.entries(valuesRaw)) {
            if (value === null) warnings.push("ردیف شاخص «" + key + "» در صورت سود و زیان پیدا نشد.");
        }
    } else {
        if (valuesRaw.totalAssets === null) warnings.push("جمع دارایی‌ها در جدول پیدا نشد.");
        if (valuesRaw.equity === null) warnings.push("جمع حقوق مالکانه در جدول پیدا نشد.");
    }

    const headerText = [record.title || "", ...lines.slice(0, 5)].join(" ");
    const compactHeader = tableKeyText(headerText);
    let unit = "unconfirmed", factor = null;
    if (/میلیونریال/.test(compactHeader)) { unit = "million_rial"; factor = 0.0001; }
    else if (/هزارریال/.test(compactHeader)) { unit = "thousand_rial"; factor = 0.0000001; }
    else if (/میلیاردریال/.test(compactHeader)) { unit = "billion_rial"; factor = 0.1; }
    else if (/میلیاردتومان/.test(compactHeader)) { unit = "billion_toman"; factor = 1; }
    if (factor === null) warnings.push("واحد مبالغ از متن گزارش به‌طور قطعی تشخیص داده نشد؛ ارقام خام بدون تبدیل نگهداری شدند.");

    const values = Object.fromEntries(Object.entries(valuesRaw).map(([key, value]) =>
        [key, factor !== null && value !== null ? value * factor : null]));
    const normalizedRows = rows.map(row => ({...row,
        amount: factor !== null && row.amountRaw !== null ? row.amountRaw * factor : null}));
    const periodEnd = String(record.periodEnd || "");
    const dateMatch = /^(\d{4})\/(\d{1,2})\//.exec(periodEnd);
    const fiscalYear = dateMatch
        ? $(Number(dateMatch[1]), Number(dateMatch[2]), Number(stock?.fiscalYearEndMonth || 12), stock?.fyChange)
        : null;
    return {
        kind, rows:normalizedRows, valuesRaw, values, warnings, rowCount:rows.length,
        periodColumn:"اولین ستون عددی پس از شرح", unit, title:record.title || "",
        url:record.url || "", sourceUrl:record.url || "", periodEnd, fiscalYear,
        months:Number(record.months) || null, consolidated:!!record.consolidated,
        audited:record.audited ?? null, letterSerial:record.letterSerial || "",
        publishedAt:record.publishedAt || "", source:"Codal N-10",
        capturedAt:record.capturedAt || new Date().toISOString()
    };
}

function storeHoldingFinancialRecord(stock, sourceRecord) {
    const report = holdingFinancialRecord(sourceRecord, stock);
    stock.holdingFinancialReports = appendCodalReport(stock.holdingFinancialReports, report);
    stock.rawSheets ||= {};
    stock.rawSheets["holding-" + report.kind] = {raw:sourceRecord.tsv || ""};
    if (report.fiscalYear && report.months && Object.values(report.values || {}).some(value => value !== null)) {
        stock.periods ||= [];
        let period = stock.periods.find(item =>
            Number(item.fiscalYear) === Number(report.fiscalYear) &&
            Number(item.months) === Number(report.months));
        if (!period) {
            period = {id:"holding-" + report.fiscalYear + "-" + report.months,
                fiscalYear:report.fiscalYear, months:report.months};
            stock.periods.push(period);
        }
        if (report.kind === "bs") {
            if (report.values.totalAssets !== null) period.totalAssets = report.values.totalAssets;
            if (report.values.equity !== null) period.equity = report.values.equity;
        } else {
            period.holdingOperatingRevenue = report.values.operatingRevenue;
            period.holdingDividendIncome = report.values.dividendIncome;
            period.holdingInvestmentSaleProfit = report.values.investmentSaleProfit;
            period.holdingContinuingNetProfit = report.values.continuingNetProfit;
        }
    }
    return report;
}

function mergeCodalDetails(data, records) {
    let matched = 0;
    for (const record of records) {
        const stock = stockForDetail(data, record);
        if (!stock) continue;
        if (record.kind === "notes") {
            const prior = (stock.incomeNotesReports || []).find(old => reportIdentity(old) === reportIdentity(record) &&
                !!old.consolidated === !!record.consolidated);
            if (prior && record.warnings?.length && !prior.warnings?.length) continue;
            linkNoteRules(stock, record);
            stock.incomeNotesReports = appendCodalReport(stock.incomeNotesReports, record);
        } else if (record.kind === "portfolio") mergePortfolio(stock, record);
        else if (isHoldingStock(stock)) {
            storeHoldingFinancialRecord(stock, record);
        } else continue;
        matched++;
    }
    return matched;
}


const extractionSchema = "fundamental-extraction/1";
const sectionSpecs = {
    codal: {schema: "codal-batch/1", label: "گزارش‌های کدال"},
    codalDetails: {schema: "codal-detail/1", label: "یادداشت‌ها و پرتفوی کدال"},
    market: {schema: "tsetmc-history/1", label: "ارزش بازار TSETMC"},
    commodity: {schema: "tsetmc-commodity-quotes/1", label: "اطلاعات روزانه صندوق‌های طلا و نقره"},
    quotes: {schema: "tgju-quotes/1", label: "طلا، نقره و ارز روز"},
    dollar: {schema: "tgju-usd-month-start/1", label: "دلار ماهانه"},
};

function objectData(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

const normalizedSymbol = item => r(item.codalSymbol || item.symbol);
const hasMonth = value => typeof value === "string" && /^\d{4}\/(?:0[1-9]|1[0-2])$/.test(value);
const positiveNumber = value => typeof value === "number" && Number.isFinite(value) && value > 0;

function extractSections(input) {
    const entries = input?.schema === extractionSchema ? Object.entries(input.sections || {})
        : Object.entries(sectionSpecs).flatMap(([key, spec]) => spec.schema === input?.schema ? [[key, input]] : []);
    if (!entries.length) throw new Error("ساختار فایل نتیجه شناسایی نشد. از دکمهٔ «کپی نتایج برای فایل نهایی» یا «دانلود نتیجهٔ این سایت» استفاده کن.");
    return Object.fromEntries(entries.map(([key, section]) => {
        if (!Object.hasOwn(sectionSpecs, key) || section?.schema !== sectionSpecs[key].schema) {
            throw new Error("یکی از بخش‌های فایل نتیجه ساختار نامعتبر دارد.");
        }
        if (key === "quotes") {
            if (!objectData(section.goldMarket?.tgjuSourceValues)) throw new Error("جدول نرخ‌های روز در فایل TGJU پیدا نشد.");
        } else if (!Array.isArray(section.items) || section.items.some(item => !objectData(item) || (
            key === "dollar" ? !hasMonth(item.month) || !positiveNumber(item.rialPerDollar)
                : key === "commodity" ? !item.stockKey || !objectData(item.quote) || !/^\d{10,20}$/.test(String(item.quote.insCode || ""))
                    : !normalizedSymbol(item) || (key === "market" ? !objectData(item.market) || !positiveNumber(item.market.marketCapBillionToman)
                        : typeof item.kind !== "string")
        ))) throw new Error("یک یا چند ردیف نتیجه ناقص‌اند.");
        return [key, section];
    }));
}

function itemKey(section, item) {
    if (section === "dollar") return item.month;
    if (section === "commodity") return item.stockKey || item.quote?.insCode;
    if (section === "market") return JSON.stringify([normalizedSymbol(item), item.period, item.letterSerial || item.publication?.letterSerial]);
    if (item.kind === "notes") return JSON.stringify([normalizedSymbol(item), item.kind]);
    return JSON.stringify([normalizedSymbol(item), item.kind, item.periodEnd || item.letterSerial || item.url, !!item.consolidated]);
}

function itemOrder(section, item, bundle) {
    if (section === "dollar" || section === "market" || section === "commodity") return bundle.createdAt || item.quote?.fetchedAt || "";
    return (item.periodEnd || "") + "|" + publicationOrder(item.publishedAt) + "|" + (item.warnings?.length ? "0" : "1");
}

function mergeSections(base, incoming) {
    const merged = {...base};
    for (const [key, section] of Object.entries(incoming)) {
        const prior = merged[key];
        if (!prior && key === "quotes") {
            merged[key] = section;
            continue;
        }
        const priorTime = prior?.createdAt || prior?.goldMarket?.tgjuUpdatedAt || "";
        const newTime = section.createdAt || section.goldMarket?.tgjuUpdatedAt || "";
        const [oldest, newest] = priorTime > newTime ? [section, prior] : [prior, section];
        if (key === "quotes") {
            merged[key] = {...newest, goldMarket: {...oldest.goldMarket, ...newest.goldMarket,
                tgjuSourceValues: {...oldest.goldMarket.tgjuSourceValues, ...newest.goldMarket.tgjuSourceValues}}};
            continue;
        }
        const items = new Map();
        for (const bundle of [oldest, newest].filter(Boolean)) {
            for (const item of bundle.items) {
                const id = itemKey(key, item);
                const order = itemOrder(key, item, bundle);
                if (!items.has(id) || order >= items.get(id).order) items.set(id, {item, order});
            }
        }
        merged[key] = {...newest, items: [...items.values()].map(entry => entry.item)};
    }
    return merged;
}

function applyQuotes(target, section) {
    const incoming = section.goldMarket;
    const previous = target.goldMarket || {};
    if (previous.tgjuUpdatedAt && incoming.tgjuUpdatedAt && previous.tgjuUpdatedAt > incoming.tgjuUpdatedAt) return;
    const next = {...previous, tgjuSourceValues: {...previous.tgjuSourceValues}};
    for (const field of quoteFields) {
        const rate = incoming.tgjuSourceValues[field.id];
        if (!positiveNumber(rate?.rawValue) || rate.rawUnit !== (field.local ? "ریال" : "دلار/انس")) continue;
        next.tgjuSourceValues[field.id] = rate;
        if (!previous.tgjuManualOverrides?.[field.id] && !previous.tgjuManualOverrides?.[field.key]) {
            next[field.key] = field.local ? rate.rawValue / 10 : rate.rawValue;
        }
    }
    if (incoming.tgjuUpdatedAt) next.tgjuUpdatedAt = incoming.tgjuUpdatedAt;
    if (incoming.tgjuSource) next.tgjuSource = incoming.tgjuSource;
    target.goldMarket = next;
}

function applyCommodityQuotes(target, items) {
    let remaining = 0;
    for (const item of items) {
        const stock = target.stocks?.[item.stockKey];
        if (!stock || !["gold", "silver"].includes(stock.commodityType) || !objectData(item.quote)) {
            remaining++;
            continue;
        }
        const incoming = item.quote;
        const previous = stock.commodityQuote || {};
        const next = {...previous};
        for (const key of ["insCode", "symbol", "name", "lastPrice", "closingPrice", "redemptionNav",
            "monthlyAverageVolume", "tradeValue", "tradeVolume", "tradeDate", "navDate", "navTime", "fetchedAt", "priceUnit", "source"]) {
            if (incoming[key] !== null && incoming[key] !== undefined && incoming[key] !== "") next[key] = incoming[key];
        }
        if (!/^\d{10,20}$/.test(String(next.insCode || ""))) {
            remaining++;
            continue;
        }
        stock.commodityQuote = next;
    }
    return remaining;
}

function applyMarket(target, items) {
    let remaining = 0;
    for (const item of items) {
        const stock = stockForDetail(target, item);
        const publication = item.publication || {};
        const serial = item.letterSerial || publication.letterSerial;
        const direct = typeof item.period === "string" && /^\d{4}-(?:3|6|9|12)$/.test(item.period);
        const matches = Object.entries(stock?.reportPublications || {}).filter(([key, stored]) =>
            /^\d{4}-(?:3|6|9|12)$/.test(key) && stored && (
                (serial && stored.letterSerial === serial) ||
                (!stored.letterSerial && publication.periodEnd && stored.periodEnd === publication.periodEnd &&
                    Number(stored.months) === Number(publication.months))));
        let inferred = null;
        const reportEnd = jalaliDate(publication.periodEnd);
        if (!matches.length && !direct && reportEnd && publication.source === "codal-n10" && stock) {
            const [year, month] = reportEnd.split("/").map(Number);
            const fiscalYear = $(year, month, stock.fiscalYearEndMonth || 12, stock.fyChange);
            const months = Number(publication.months);
            if ([3, 6, 9, 12].includes(months) && Array.isArray(stock.periods) &&
                stock.periods.some(saved => saved.fiscalYear === fiscalYear && saved.months === months)) {
                inferred = `${fiscalYear}-${months}`;
            }
        }
        const period = matches.length === 1 ? matches[0][0] : matches.length ? null : direct ? item.period : inferred;
        const knownPublication = period && stock?.reportPublications?.[period];
        const previous = period && stock?.historicalMarket?.[period];
        const storedPeriodDate = period && stock ? storedReportPeriods(stock).find(saved => saved.period === period)?.reportDate : "";
        const sameDate = item.dateBasis === "stored-report-date"
            ? (!storedPeriodDate || storedPeriodDate === item.targetJalali)
            : (!knownPublication?.publishDate || !item.targetJalali || knownPublication.publishDate === item.targetJalali);
        if (!stock || !period || !sameDate || (serial && [knownPublication?.letterSerial, previous?.letterSerial]
            .some(existing => existing && existing !== serial))) {
            remaining++;
            continue;
        }
        stock.historicalMarket ||= {};
        stock.historicalMarket[period] = {...previous, targetJalali: item.targetJalali, dateBasis: item.dateBasis,
            letterSerial: serial || previous?.letterSerial || "", publicationSource: item.publicationSource || previous?.publicationSource || "",
            market: item.market};
    }
    return remaining;
}

function storedSectionsWithIncoming(target, incoming) {
    const previous = target?.extractionBundle;
    let base = previous?.schema === extractionSchema ? extractSections(previous) : {};
    // Backward compatibility: read rates saved by earlier 7.3.3 builds,
    // but never create a new non-native goldMarket.dollarMonthStarts field.
    if (!base.dollar && objectData(target?.goldMarket?.dollarMonthStarts)) {
        const legacyRates = Object.values(target.goldMarket.dollarMonthStarts).filter(rate =>
            objectData(rate) && hasMonth(rate.month) && positiveNumber(rate.rialPerDollar));
        if (legacyRates.length) base.dollar = {
            schema: sectionSpecs.dollar.schema,
            createdAt: target.goldMarket.tgjuUpdatedAt || "",
            calendar: "persian",
            method: dollarMethod,
            items: legacyRates,
        };
    }
    return Object.keys(base).length ? mergeSections(base, incoming) : incoming;
}

function buildFinalResult(sections, backup, fillPeriods) {
    const all = backup ? storedSectionsWithIncoming(backup, sections) : sections;
    const bundle = {schema: extractionSchema, createdAt: new Date().toISOString(), sections: all};
    if (!backup) return {data: bundle, remainingMarket: 0};
    const output = structuredClone(backup);
    const remainingMarket = sections.market ? applyMarket(output, sections.market.items) : 0;
    const remainingCommodity = sections.commodity ? applyCommodityQuotes(output, sections.commodity.items) : 0;
    if (sections.quotes) applyQuotes(output, sections.quotes);
    applyPeriodDollars(output, all.dollar?.items || [], fillPeriods, sections.dollar?.items || []);
    const records = [...(sections.codalDetails?.items || []), ...(sections.codal?.items || []).filter(item => ["pl", "bs"].includes(item.kind))];
    if (records.length) mergeCodalDetails(output, records);
    output.extractionBundle = bundle;
    return {data: output, remainingMarket, remainingCommodity};
}


const dayMs = 86400000;
const persianDate = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", {
    year: "numeric", month: "2-digit", day: "2-digit", timeZone: "UTC",
});


function jalaliToGregorian(value) {
    if (!value) return null;
    const [year, month, day] = value.split("/").map(Number);
    if (year < 1200 || year > 1600 || month < 1 || month > 12 || day < 1 || day > 31) return null;
    const target = year * 10000 + month * 100 + day;
    let low = Math.floor(Date.UTC(year + 621, 0, 1) / dayMs);
    let high = Math.floor(Date.UTC(year + 622, 6, 1) / dayMs);
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const date = new Date(mid * dayMs);
        const parts = Object.fromEntries(persianDate.formatToParts(date).map(part => [part.type, part.value]));
        const candidate = Number(parts.year + parts.month + parts.day);
        if (candidate === target) return Number(date.toISOString().slice(0, 10).replace(/-/g, ""));
        if (candidate < target) low = mid + 1;
        else high = mid - 1;
    }
    return null;
}

function dateEpoch(day) {
    const value = String(day);
    if (!/^\d{8}$/.test(value)) return NaN;
    const date = Date.parse(`${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6)}T00:00:00Z`);
    return Number.isFinite(date) && Number(new Date(date).toISOString().slice(0, 10).replace(/-/g, "")) === Number(day) ? date : NaN;
}


const reportMonth = value => jalaliDate(value).slice(0, 7);
const validPeriodEnd = value => {
    const date = jalaliDate(value);
    return date && jalaliToGregorian(date) ? date : "";
};
const formatPublication = record => ({
    publishedAt: record.publishedAt || "", publishDate: jalaliDate(record.publishedAt),
    letterSerial: record.letterSerial || "", url: record.url || "", title: record.title || "",
    source: "codal-n10", consolidated: false,
});

function keepNewestRaw(stock, key, record) {
    const previous = stock.rawSheets?.[key];
    const priorDate = l(previous?.raw || "").split("\n").slice(0, 4).join("\t").match(/\d{4}\/\d{1,2}\/\d{1,2}/)?.[0];
    if (priorDate && a(priorDate) > record.periodEnd) return;
    stock.rawSheets ||= {};
    stock.rawSheets[key] = {...previous, raw: record.tsv};
}

function applyCodalStatement(target, stock, record, date, rows) {
    const months = Number(record.months);
    if (record.consolidated || ![3, 6, 9, 12].includes(months)) return false;
    const [year, month] = date.split("/").map(Number);
    const fiscalYear = $(year, month, stock.fiscalYearEndMonth || 12, stock.fyChange);
    const key = `${fiscalYear}-${months}`;
    const reports = stock.reportPublications || {};
    const previous = reports[key];
    const newer = publicationOrder(previous?.publishedAt) > publicationOrder(record.publishedAt);
    const sameLetter = !!record.letterSerial && previous?.letterSerial === record.letterSerial;
    if (newer && !sameLetter) return false;
    const columns = new Set(rows.slice(0, 4).flatMap(row => row.flatMap((cell, index) =>
        index > 0 && l(cell).includes(date) ? [index] : [])));
    if (columns.size !== 1) return false;
    const [column] = columns;
    const mapping = target.rawMapping?.[record.kind] || {};
    const known = record.kind === "pl" ? ["sales", "cogs", "netIncomeQ", "otherIncomeQ", "otherNonOperatingQ"]
        : ["inventory", "receivables", "totalAssets", "equity", "currentAssets", "prepaid", "currentLiabilities"];
    const amounts = {};
    for (const field of known) {
        const label = tableKeyText(mapping[field]);
        if (!label) continue;
        const matches = rows.filter(row => tableKeyText(row[0]) === label && codalNumber(row[column]) !== null);
        if (matches.length === 1) amounts[field] = codalNumber(matches[0][column]) / 10000;
    }
    if (!Object.keys(amounts).length) return false;
    stock.periods ||= [];
    const existing = stock.periods.filter(period => period.fiscalYear === fiscalYear && period.months === months);
    if (existing.length > 1 || (existing[0]?.reportDate && existing[0].reportDate !== date) ||
        publicationOrder(existing[0]?.publishedAt) > publicationOrder(record.publishedAt)) return false;
    const row = existing[0] || {id: crypto.randomUUID(), fiscalYear, months};
    Object.assign(row, amounts);
    if (record.publishedAt) row.publishedAt = record.publishedAt;
    if (record.letterSerial) row.codalLetterSerial = record.letterSerial;
    if (record.url) row.codalSourceUrl = record.url;
    row.reportDate = date;
    if (!existing.length) stock.periods.push(row);
    if (record.publishedAt && record.letterSerial) {
        stock.reportPublications ||= {};
        stock.reportPublications[key] = {...previous, ...formatPublication(record), fiscalYear, months, periodEnd: date};
    }
    keepNewestRaw(stock, record.kind, {...record, periodEnd: date});
    return true;
}

function productNormalizedText(value) {
    return l(r(value)).replace(/[\u064b-\u065f\u0640]/g, "").replace(/\s+/g, "");
}

function productDateFromLabel(value) {
    const match = l(value).match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);
    return match ? a(match.slice(1).join("/")) : "";
}

function productHeaderGroups(row) {
    const groups = [];
    let current = null;
    (row || []).forEach((cell, index) => {
        const text = String(cell || "").trim();
        if (text && (!current || text !== current.label)) {
            current = {label:text, startCol:index, endCol:index};
            groups.push(current);
        } else if (current) current.endCol = index;
    });
    return groups;
}

function productHeaderRowCount(grid) {
    for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
        const numericCount = (grid[rowIndex] || []).filter(cell => {
            if (cell === null || cell === undefined || String(cell).trim() === "") return false;
            const value = l(cell).trim();
            if (/[\u0600-\u06FF\u0750-\u077Fa-zA-Z]/.test(value)) return false;
            return codalNumber(value) !== null;
        }).length;
        if (numericCount >= 2) return rowIndex;
    }
    return Math.min(2, grid.length);
}

function productFindQuantityColumn(group, subHeader, wanted) {
    for (let column = group.startCol; column <= group.endCol; column++) {
        const header = productNormalizedText(subHeader(column));
        if (!header || header.includes("مبلغ")) continue;
        if (!(header.includes("تعداد") || header.includes("مقدار"))) continue;
        if (wanted === "production" && header.includes("تولید")) return column;
        if (wanted === "sales" && header.includes("فروش")) return column;
    }
    return null;
}

function productFindPriceColumn(group, subHeader) {
    for (let column = group.startCol; column <= group.endCol; column++) {
        const header = productNormalizedText(subHeader(column));
        if (header && header.includes("نرخ")) return column;
    }
    return null;
}

function productFindAmountColumn(group, subHeader) {
    for (let column = group.startCol; column <= group.endCol; column++) {
        const header = productNormalizedText(subHeader(column));
        if (header && header.includes("مبلغ") && header.includes("فروش")) return column;
    }
    for (let column = group.startCol; column <= group.endCol; column++) {
        if (productNormalizedText(subHeader(column)).includes("مبلغ")) return column;
    }
    return null;
}

function productSectionMarket(label) {
    const raw = String(label || "").trim();
    if (!/:\s*$/.test(raw)) return undefined;
    const normalized = productNormalizedText(raw);
    if (normalized.includes("داخلی")) return "domestic";
    if (normalized.includes("صادراتی")) return "export";
    return "skip";
}

function productClassifyRow(label, sectionMarket) {
    const raw = String(label || "").trim();
    if (!raw) return null;
    const normalized = productNormalizedText(raw);
    if (normalized.startsWith("جمع") || /:\s*$/.test(raw)) return null;
    const domestic = /داخلی$/.test(normalized);
    const exported = /صادراتی$/.test(normalized);
    if (domestic || exported) {
        const base = raw.replace(/\s*(داخلی|داخلي|صادراتی|صادراتي)\s*$/, "")
            .replace(/[-–—]\s*$/, "").trim();
        return base ? {base, market:domestic ? "domestic" : "export"} : null;
    }
    if (sectionMarket === "domestic" || sectionMarket === "export") return {base:raw, market:sectionMarket};
    return null;
}

function parseProductGroup(grid, groups, headerCount, group) {
    if (!group) return null;
    const subHeader = column => grid.slice(1, headerCount)
        .map(row => String(row?.[column] ?? "").trim()).filter(Boolean).join(" / ");
    const productionColumn = productFindQuantityColumn(group, subHeader, "production");
    const salesQuantityColumn = productFindQuantityColumn(group, subHeader, "sales");
    const priceColumn = productFindPriceColumn(group, subHeader);
    const amountColumn = productFindAmountColumn(group, subHeader);
    if (productionColumn === null && salesQuantityColumn === null && amountColumn === null) return null;

    const amountHeader = amountColumn === null ? "" : productNormalizedText(subHeader(amountColumn));
    const amountScale = amountHeader.includes("میلیون") ? 1000000
        : amountHeader.includes("هزار") ? 1000 : 1;
    const labelColumn = groups[0]?.startCol ?? 0;
    const byName = {};
    let sectionMarket;

    grid.forEach(row => {
        const label = row[labelColumn];
        const section = productSectionMarket(label);
        if (section !== undefined) { sectionMarket = section; return; }
        const classified = productClassifyRow(label, sectionMarket);
        if (!classified) return;

        const production = productionColumn === null ? null : codalNumber(row[productionColumn]);
        const salesQuantity = salesQuantityColumn === null ? null : codalNumber(row[salesQuantityColumn]);
        const price = priceColumn === null ? null : codalNumber(row[priceColumn]);
        const amount = amountColumn === null ? null : codalNumber(row[amountColumn]);
        if ([production, salesQuantity, price, amount].every(value => value === null)) return;

        if (!byName[classified.base]) byName[classified.base] = {
            production:0, hasProduction:false,
            domesticSalesQty:null, exportSalesQty:null,
            domesticPrice:null, exportPrice:null,
            domesticAmountRial:null, exportAmountRial:null,
        };
        const item = byName[classified.base];
        if (production !== null) { item.production += production; item.hasProduction = true; }
        if (salesQuantity !== null) {
            if (classified.market === "domestic") item.domesticSalesQty = (item.domesticSalesQty || 0) + salesQuantity;
            else item.exportSalesQty = (item.exportSalesQty || 0) + salesQuantity;
        }
        if (price !== null) {
            if (classified.market === "domestic") item.domesticPrice = price;
            else item.exportPrice = price;
        }
        if (amount !== null) {
            const amountRial = amount * amountScale;
            if (classified.market === "domestic") item.domesticAmountRial = (item.domesticAmountRial || 0) + amountRial;
            else item.exportAmountRial = (item.exportAmountRial || 0) + amountRial;
        }
    });

    const products = Object.entries(byName)
        .filter(([, item]) => item.hasProduction || item.domesticSalesQty !== null || item.exportSalesQty !== null ||
            item.domesticPrice !== null || item.exportPrice !== null ||
            item.domesticAmountRial !== null || item.exportAmountRial !== null)
        .map(([name, item]) => ({
            name,
            production:item.hasProduction ? item.production : null,
            domesticSalesQty:item.domesticSalesQty,
            exportSalesQty:item.exportSalesQty,
            domesticPrice:item.domesticPrice,
            exportPrice:item.exportPrice,
            domesticAmountRial:item.domesticAmountRial,
            exportAmountRial:item.exportAmountRial,
        }));
    return {products};
}

function parseMonthlyProductGroups(rows, targetDate) {
    const grid = (rows || []).filter(row => (row || []).some(cell => String(cell ?? "").trim() !== ""));
    if (grid.length < 4) return null;
    const groups = productHeaderGroups(grid[0]);
    if (!groups.length) return null;
    const headerCount = productHeaderRowCount(grid);
    const oneMonthGroups = groups.filter(group => productNormalizedText(group.label).includes("یکماهه") ||
        productNormalizedText(group.label).includes("1ماهه"));
    const oneMonthGroup = oneMonthGroups.find(group => productDateFromLabel(group.label) === targetDate) || oneMonthGroups[0];
    if (!oneMonthGroup) return null;

    let currentYtdGroup = null;
    for (const group of groups) {
        const label = productNormalizedText(group.label);
        if (label.includes("ازابتدای") && !label.includes("اصلاح") && productDateFromLabel(group.label) === targetDate) {
            currentYtdGroup = group;
        }
    }
    return {
        monthly:parseProductGroup(grid, groups, headerCount, oneMonthGroup),
        currentYtd:parseProductGroup(grid, groups, headerCount, currentYtdGroup),
    };
}

function productSalesQuantity(record) {
    if (!record) return null;
    const values = [record.domesticSalesQty, record.exportSalesQty].filter(value => value !== null && value !== undefined).map(Number);
    return values.length ? values.reduce((sum, value) => sum + value, 0) : null;
}

function productSalesRate(record) {
    if (!record) return null;
    const domesticQty = record.domesticSalesQty != null ? Number(record.domesticSalesQty) : null;
    const exportQty = record.exportSalesQty != null ? Number(record.exportSalesQty) : null;
    const domesticPrice = record.domesticPrice != null ? Number(record.domesticPrice) : null;
    const exportPrice = record.exportPrice != null ? Number(record.exportPrice) : null;
    const weighted = (domesticQty != null && domesticPrice != null ? domesticQty * domesticPrice : 0) +
        (exportQty != null && exportPrice != null ? exportQty * exportPrice : 0);
    const quantity = (domesticQty != null && domesticPrice != null ? domesticQty : 0) +
        (exportQty != null && exportPrice != null ? exportQty : 0);
    if (quantity > 0) return weighted / quantity;
    const prices = [domesticPrice, exportPrice].filter(value => value !== null);
    return prices.length ? prices.reduce((sum, value) => sum + value, 0) / prices.length : null;
}

function productCompanyEligible(stock) {
    if (!stock || stock.isHolding === true || isHoldingStock(stock)) return false;
    const type = tableKeyText(stock.businessType || stock.companyType || "");
    const industry = tableKeyText(stock.industry || "");
    if (type && !/(manufactur|production|operating|عملیاتی|تولیدی)/.test(type)) return false;
    if (!type && /(بانک|بیمه|هلدینگ|سرمایهگذاری|خدمات|حملونقل|کارگزاری|صندوق)/.test(industry)) return false;
    return true;
}

function productYtdSnapshot(products) {
    return Object.fromEntries((products || []).map(item => [item.name, {
        production:item.production,
        domesticSalesQty:item.domesticSalesQty,
        exportSalesQty:item.exportSalesQty,
        domesticAmountRial:item.domesticAmountRial,
        exportAmountRial:item.exportAmountRial,
    }]));
}

function productCumulativeDelta(current, previous, field) {
    if (current?.[field] == null) return null;
    if (!previous) return Number(current[field]);
    if (previous[field] == null) return null;
    return Number(current[field]) - Number(previous[field]);
}

function deriveMonthlyProductsFromYtd(currentProducts, previousSnapshot) {
    const previousByName = previousSnapshot?.byName || {};
    return (currentProducts || []).map(current => {
        const previous = Object.hasOwn(previousByName, current.name) ? previousByName[current.name] : null;
        const production = productCumulativeDelta(current, previous, "production");
        const domesticSalesQty = productCumulativeDelta(current, previous, "domesticSalesQty");
        const exportSalesQty = productCumulativeDelta(current, previous, "exportSalesQty");
        const domesticAmount = productCumulativeDelta(current, previous, "domesticAmountRial");
        const exportAmount = productCumulativeDelta(current, previous, "exportAmountRial");
        const domesticPrice = domesticSalesQty != null && domesticSalesQty !== 0 && domesticAmount != null
            ? domesticAmount / domesticSalesQty : null;
        const exportPrice = exportSalesQty != null && exportSalesQty !== 0 && exportAmount != null
            ? exportAmount / exportSalesQty : null;
        return {name:current.name, production, domesticSalesQty, exportSalesQty, domesticPrice, exportPrice};
    }).filter(item => [item.production, item.domesticSalesQty, item.exportSalesQty, item.domesticPrice, item.exportPrice]
        .some(value => value !== null));
}

function applyProductReports(target, items) {
    const stats = {reports:0, records:0, symbolSet:new Set(), directReports:0, ytdDerivedReports:0,
        unresolvedReports:0, classifiedSymbols:0};
    // Older backups can already contain productProduction while businessType is
    // blank. A non-empty product map is strong evidence of a production issuer;
    // repair only blank types and never overwrite an explicit service/holding type.
    for (const stock of Object.values(target?.stocks || {})) {
        if (!stock || stock.businessType || stock.isHolding === true || isHoldingStock(stock) ||
            !stock.productProduction || !Object.keys(stock.productProduction).length) continue;
        const industry = tableKeyText(stock.industry || "");
        if (/(بانک|بیمه|هلدینگ|سرمایهگذاری|خدمات|حملونقل|کارگزاری|صندوق)/.test(industry)) continue;
        stock.businessType = "manufacturing";
        stats.classifiedSymbols++;
    }
    const byPeriod = new Map();
    const score = item => [item.consolidated ? 0 : 1, item.audited === true ? 1 : 0,
        publicationOrder(item.publishedAt), item.isRevision ? 1 : 0];
    const isBetter = (candidate, current) => {
        const first = score(candidate), second = score(current);
        for (let index = 0; index < first.length; index++) {
            if (first[index] !== second[index]) return first[index] > second[index];
        }
        return false;
    };
    for (const item of items || []) {
        if (item?.kind !== "monthly" || typeof item.tsv !== "string") continue;
        const symbol = r(item.codalSymbol || item.symbol);
        const date = jalaliDate(item.periodEnd);
        if (!symbol || !date) continue;
        const key = `${symbol}|${date}`;
        const previous = byPeriod.get(key);
        if (!previous || isBetter(item, previous)) byPeriod.set(key, item);
    }

    const ordered = [...byPeriod.values()].sort((first, second) =>
        String(first.periodEnd || "").localeCompare(String(second.periodEnd || "")) ||
        publicationOrder(first.publishedAt).localeCompare(publicationOrder(second.publishedAt)));
    const snapshots = new Map();

    for (const item of ordered) {
        const stock = stockForDetail(target, item);
        if (!productCompanyEligible(stock)) continue;
        const date = jalaliDate(item.periodEnd);
        const [year, month] = date.split("/").map(Number);
        const parsed = parseMonthlyProductGroups(item.tsv.split(/\r?\n/).map(line => line.split("\t")), date);
        if (!parsed) continue;
        // Amount-only cells in a monthly group can be zero placeholders while
        // quantity/production lives only in the current-YTD group. Match the
        // application's product parser: a usable product row needs a quantity.
        const hasProductQuantity = product => product.production !== null ||
            product.domesticSalesQty !== null || product.exportSalesQty !== null;
        const monthlyProducts = (parsed.monthly?.products || []).filter(hasProductQuantity);
        const ytdProducts = (parsed.currentYtd?.products || []).filter(hasProductQuantity);
        const endMonth = Number(stock.fiscalYearEndMonth || 12);
        const fiscalYear = $(year, month, endMonth, stock.fyChange || null);
        const monthInFY = ((month - endMonth - 1 + 12) % 12) + 1;
        const snapshotKey = `${r(stock.symbol || item.codalSymbol || item.symbol)}|${fiscalYear}`;
        const previousSnapshot = snapshots.get(snapshotKey);
        let products = monthlyProducts;
        let source = "monthly";

        if (ytdProducts.length) {
            if (!products.length) {
                if (monthInFY === 1) {
                    products = ytdProducts;
                    source = "ytd-first-month";
                } else if (previousSnapshot && previousSnapshot.throughMonth === monthInFY - 1) {
                    products = deriveMonthlyProductsFromYtd(ytdProducts, previousSnapshot);
                    source = "ytd-delta";
                    if (!products.length) stats.unresolvedReports++;
                } else {
                    stats.unresolvedReports++;
                }
            }
            snapshots.set(snapshotKey, {throughMonth:monthInFY, byName:productYtdSnapshot(ytdProducts)});
        }

        if (!products.length) continue;
        if (!stock.businessType || !/^(manufacturing|تولیدی)$/i.test(String(stock.businessType).trim())) {
            stock.businessType = "manufacturing";
        }
        if (!stock.productProduction || typeof stock.productProduction !== "object" || Array.isArray(stock.productProduction)) {
            stock.productProduction = {};
        }
        const monthKey = `${year}-${month}`;
        for (const product of products) {
            if (!product?.name) continue;
            const record = {
                production:product.production,
                domesticSalesQty:product.domesticSalesQty,
                exportSalesQty:product.exportSalesQty,
                domesticPrice:product.domesticPrice,
                exportPrice:product.exportPrice,
            };
            record.salesQty = productSalesQuantity(record);
            record.salesRate = productSalesRate(record);
            if (!stock.productProduction[product.name] || typeof stock.productProduction[product.name] !== "object" ||
                Array.isArray(stock.productProduction[product.name])) stock.productProduction[product.name] = {};
            stock.productProduction[product.name][monthKey] = record;
        }
        stats.reports++;
        stats.records += products.length;
        stats.symbolSet.add(r(stock.symbol || item.codalSymbol || item.symbol));
        if (source === "monthly") stats.directReports++;
        else stats.ytdDerivedReports++;
    }

    return {reports:stats.reports, records:stats.records, symbolCount:stats.symbolSet.size,
        directReports:stats.directReports, ytdDerivedReports:stats.ytdDerivedReports,
        unresolvedReports:stats.unresolvedReports, classifiedSymbols:stats.classifiedSymbols};
}


function applyMonthly(stock, record, date, rows) {
    if (!Array.isArray(rows) || rows.length < 3) return false;
    const targetDate = jalaliDate(date);
    if (!targetDate) return false;
    const headerRow = rows[0] || [];
    const groups = [];
    let current = null;
    headerRow.forEach((cell, index) => {
        const text = String(cell || "").trim();
        if (text && (!current || text !== current.label)) {
            current = {label:text, startCol:index, endCol:index};
            groups.push(current);
        } else if (current) current.endCol = index;
    });
    const dateInLabel = value => {
        const match = l(value).match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);
        return match ? a(match.slice(1).join("/")) : "";
    };
    const monthGroups = groups.filter(group => {
        const label = tableKeyText(group.label);
        return label.includes("یکماهه") || label.includes("1ماهه");
    });
    const group = monthGroups.find(item => dateInLabel(item.label) === targetDate) || monthGroups[0];
    if (!group) return false;

    // Detect how many rows belong to the header. Codal sometimes splits the
    // subheading across two or three rows, so reading only row 1 is insufficient.
    let headerCount = Math.min(2, rows.length);
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const numericCount = (rows[rowIndex] || []).filter(cell =>
            cell !== null && cell !== undefined && String(cell).trim() !== "" && codalNumber(cell) !== null).length;
        if (numericCount >= 2) { headerCount = rowIndex; break; }
    }
    const subHeader = column => rows.slice(1, headerCount)
        .map(row => String(row?.[column] || "").trim()).filter(Boolean).join(" / ");
    let amountColumn = null;
    for (let column = group.startCol; column <= group.endCol; column++) {
        const label = tableKeyText(subHeader(column));
        if (label.includes("مبلغ") && label.includes("فروش")) { amountColumn = column; break; }
    }
    if (amountColumn === null) {
        for (let column = group.startCol; column <= group.endCol; column++) {
            if (tableKeyText(subHeader(column)).includes("مبلغ")) { amountColumn = column; break; }
        }
    }
    if (amountColumn === null) return false;

    const entries = rows.map((row, index) => ({index, label:tableKeyText(row?.[0] || "")}))
        .filter(item => item.index >= headerCount && item.label);
    const lastIndex = predicate => {
        let found = null;
        for (const item of entries) if (predicate(item.label)) found = item.index;
        return found;
    };
    const domesticIndex = lastIndex(label => label.includes("جمعفروشداخلی")) ?? lastIndex(label => label.includes("داخلی"));
    const exportIndex = lastIndex(label => label.includes("جمعفروشصادراتی")) ?? lastIndex(label => label.includes("صادراتی"));
    const totalIndex = lastIndex(label => label === "جمع");
    const valueAt = (rowIndex, column) => rowIndex === null ? null : codalNumber(rows[rowIndex]?.[column]);
    const domesticRaw = valueAt(domesticIndex, amountColumn);
    const exportRaw = valueAt(exportIndex, amountColumn);
    const totalRaw = valueAt(totalIndex, amountColumn);

    let totalRawValue = totalRaw;
    let domesticValue = domesticRaw;
    let exportValue = exportRaw;
    let service = false;
    if (totalRawValue === null && (domesticRaw !== null || exportRaw !== null)) {
        totalRawValue = (domesticRaw || 0) + (exportRaw || 0);
    }

    // Services/transport reports may use a single "درآمد شناسایی‌شده" column
    // rather than domestic/export sales. Use the exact total row where available.
    if (totalRawValue === null) {
        const maxColumns = Math.max(0, ...rows.slice(0, headerCount).map(row => row.length));
        let serviceColumn = null;
        for (let column = 0; column < maxColumns; column++) {
            const label = tableKeyText([headerRow[column], ...rows.slice(1, headerCount).map(row => row?.[column] || "")].join(" "));
            if (label.includes("یکماهه") && (label.includes("درآمد") || label.includes("مبلغ"))) {
                serviceColumn = column; break;
            }
        }
        if (serviceColumn !== null) {
            const serviceTotalIndex = lastIndex(label => label === "جمع");
            totalRawValue = valueAt(serviceTotalIndex, serviceColumn);
            if (totalRawValue === null) {
                let sum = 0, found = false;
                for (const item of entries) {
                    if (item.label.startsWith("جمع") || item.label.endsWith(":")) continue;
                    const value = valueAt(item.index, serviceColumn);
                    if (value !== null) { sum += value; found = true; }
                }
                if (found) totalRawValue = sum;
            }
            if (totalRawValue !== null) {
                domesticValue = totalRawValue;
                exportValue = 0;
                service = true;
                amountColumn = serviceColumn;
            }
        }
    }
    if (totalRawValue === null) return false;
    if (domesticValue === null) domesticValue = service ? totalRawValue : 0;
    if (exportValue === null) exportValue = 0;

    const [year, month] = targetDate.split("/").map(Number);
    const key = `${year}-${month}`;
    stock.monthlySales ||= {};
    stock.monthlySales[key] = totalRawValue / 10000;
    stock.monthlySalesSplit ||= {};
    stock.monthlySalesSplit[key] = {domestic:domesticValue / 10000, export:exportValue / 10000};
    stock.monthlySalesReportDates ||= {};
    stock.monthlySalesReportDates[key] = {
        periodEnd:targetDate, publishedAt:String(record.publishedAt || ""),
        letterSerial:String(record.letterSerial || ""), sourceUrl:String(record.url || ""), source:"codal-n30"
    };

    // Preserve the current/prior-year YTD totals when those grouped columns exist.
    const oneDate = targetDate;
    const [targetYear, targetMonth, targetDay] = oneDate.split("/").map(Number);
    let currentYtdGroup = null, priorYtdGroup = null;
    for (const candidate of groups) {
        if (candidate === group) continue;
        const label = tableKeyText(candidate.label);
        if (!label.includes("ازابتدای") || label.includes("اصلاح")) continue;
        const candidateDate = dateInLabel(candidate.label);
        if (!candidateDate) continue;
        const [candidateYear, candidateMonth, candidateDay] = candidateDate.split("/").map(Number);
        if (candidateMonth !== targetMonth || candidateDay !== targetDay) continue;
        if (candidateYear === targetYear) currentYtdGroup = candidate;
        else if (candidateYear === targetYear - 1) priorYtdGroup = candidate;
    }
    const groupTotal = candidate => {
        if (!candidate) return null;
        let column = null;
        for (let index = candidate.startCol; index <= candidate.endCol; index++) {
            const label = tableKeyText(subHeader(index));
            if (label.includes("مبلغ") && label.includes("فروش")) { column = index; break; }
        }
        if (column === null) {
            for (let index = candidate.startCol; index <= candidate.endCol; index++) {
                if (tableKeyText(subHeader(index)).includes("مبلغ")) { column = index; break; }
            }
        }
        if (column === null) return null;
        const exactTotal = valueAt(totalIndex, column);
        if (exactTotal !== null) return exactTotal;
        const domestic = valueAt(domesticIndex, column), exported = valueAt(exportIndex, column);
        return domestic === null && exported === null ? null : (domestic || 0) + (exported || 0);
    };
    const currentYtdRaw = groupTotal(currentYtdGroup);
    const priorYtdRaw = groupTotal(priorYtdGroup);
    if (currentYtdRaw !== null || priorYtdRaw !== null) {
        const change = stock.fyChange || null;
        let endMonth = Number(stock.fiscalYearEndMonth || 12);
        if (change?.effectiveFiscalYear != null) {
            endMonth = year < Number(change.effectiveFiscalYear)
                ? Number(change.oldEndMonth || endMonth) : Number(change.newEndMonth || endMonth);
        }
        const fiscalYear = $(year, month, endMonth, change);
        const monthInFY = ((month - endMonth - 1 + 12) % 12) + 1;
        stock.monthlySalesYTD ||= {};
        const previous = stock.monthlySalesYTD[fiscalYear] || {};
        // A full backup may contain monthly reports in capture/insertion order,
        // not chronological order. Never let an older report roll back a newer
        // YTD throughMonth/value already present in the same fiscal year.
        const previousThroughMonth = Number(previous.throughMonth) || 0;
        const isLatestOrEqualPeriod = monthInFY >= previousThroughMonth;
        // The latest report is applied first. If it omits one comparative YTD
        // column, an older report may fill only that missing field; it must never
        // replace a non-null value or roll back the current YTD/throughMonth.
        stock.monthlySalesYTD[fiscalYear] = {
            ...previous,
            throughMonth:Math.max(previousThroughMonth, monthInFY),
            currentYTD:currentYtdRaw !== null && isLatestOrEqualPeriod
                ? currentYtdRaw / 10000 : (previous.currentYTD ?? (currentYtdRaw !== null ? currentYtdRaw / 10000 : null)),
            priorYearYTD:priorYtdRaw !== null && isLatestOrEqualPeriod
                ? priorYtdRaw / 10000 : (previous.priorYearYTD ?? (priorYtdRaw !== null ? priorYtdRaw / 10000 : null))
        };
    }

    const oldRaw = stock.rawSheets?.monthlyActivity?.raw || "";
    const priorDate = l(oldRaw.split("\n")[0] || "").match(/\d{4}\/\d{1,2}\/\d{1,2}/)?.[0];
    if (!priorDate || a(priorDate) <= targetDate) {
        stock.rawSheets ||= {};
        stock.rawSheets.monthlyActivity = {...stock.rawSheets.monthlyActivity, raw:record.tsv};
    }
    return true;
}

function applyDividend(target, stock, record, date) {
    const mapping = target.rawMapping?.dividendBatch;
    if (!mapping || !Array.isArray(record.columns) || !Array.isArray(record.rows)) return false;
    const column = record.columns.findIndex(item => validPeriodEnd(item.periodEnd) === date);
    const get = key => mapping[key] ? codalNumber(record.rows.find(row => row.key === mapping[key])?.values?.[column]) : null;
    const profit = get("profit");
    const approved = get("approved");
    if (column < 0 || profit == null || approved == null) return false;
    const fiscalYear = Number(date.slice(0, 4));
    stock.dividendHistory ||= [];
    const existing = stock.dividendHistory.find(item => item.fiscalYear === fiscalYear);
    const fields = {fiscalYear, profitEndOfPeriod: profit / 10000, dividendApproved: Math.abs(approved) / 10000};
    if (existing) Object.assign(existing, fields);
    else stock.dividendHistory.push(fields);
    keepNewestRaw(stock, "dividendPaste", {...record, periodEnd: date});
    return true;
}

function applyCodalBatch(target, items) {
    let remaining = 0;
    // Apply monthly reports newest-first. This preserves an already newer YTD
    // snapshot and lets the most recent older report fill a missing prior-year
    // comparative value when the newest report does not contain that column.
    const orderedItems = [
        ...items.filter(record => record.kind !== "monthly"),
        ...items.filter(record => record.kind === "monthly").sort((first, second) =>
            String(second.periodEnd || "").localeCompare(String(first.periodEnd || "")) ||
            publicationOrder(second.publishedAt).localeCompare(publicationOrder(first.publishedAt)))
    ];
    for (const record of orderedItems) {
        // Detailed notes are merged by applyNativeDetails from codalDetails.
        // Their codal-batch mirror exists for the app's regular JSON importer.
        if (record.kind === "incomeNotes") continue;
        const stock = stockForDetail(target, record);
        if (stock && ["pl", "bs"].includes(record.kind) && isHoldingStock(stock)) continue;
        const date = validPeriodEnd(record.periodEnd);
        const rows = typeof record.tsv === "string" ? record.tsv.split(/\r?\n/).map(row => row.split("\t")) : [];
        const mapped = stock && date && (
            record.kind === "monthly" ? applyMonthly(stock, record, date, rows)
            : record.kind === "div" ? applyDividend(target, stock, record, date)
            : ["pl", "bs"].includes(record.kind) && applyCodalStatement(target, stock, record, date, rows)
        );
        if (!mapped) remaining++;
    }
    return remaining;
}

function applyNativeDetails(target, items) {
    let remaining = 0;
    const reportFields = ["periodEnd", "months", "letterSerial", "consolidated", "sourceUrl", "sheetId", "sheetIds",
        "sources", "pageMap", "warnings", "publishedAt", "audited", "unit", "sections"];
    const sectionFields = ["title", "columns", "rawRows", "rows", "sheetId", "sourceUrl", "tableIndex", "unit", "page"];
    const select = (value, fields) => Object.fromEntries(fields.filter(key => Object.hasOwn(value, key)).map(key => [key, value[key]]));
    for (const record of items) {
        const stock = stockForDetail(target, record);
        if (!stock) { remaining++; continue; }
        if (record.kind === "notes") {
            if (!Array.isArray(record.sections)) { remaining++; continue; }
            const previous = (stock.incomeNotesReports || []).find(item => reportIdentity(item) === reportIdentity(record));
            if (previous && record.warnings?.length && !previous.warnings?.length) continue;
            linkNoteRules(stock, record);
            const {k, ...cleanedRecord} = record;
            stock.incomeNotesReports = appendCodalReport(stock.incomeNotesReports, cleanedRecord);
        } else if (record.kind === "portfolio") {
            if (!record.unitsConfirmed || !Array.isArray(record.items) || !validPeriodEnd(record.periodEnd) ||
                (record.unlistedExtracted && !Array.isArray(record.unlistedItems))) { remaining++; continue; }
            mergePortfolio(stock, record);
        } else if (["pl", "bs"].includes(record.kind) && isHoldingStock(stock)) {
            storeHoldingFinancialRecord(stock, record);
        } else {
            remaining++;
        }
    }
    return remaining;
}


function normalizeBackupMaps(target) {
    const mapFields = ["monthlySales", "manual", "rawSheets", "monthlySalesSplit", "monthlySalesYTD",
        "productProduction", "reportPublications", "historicalMarket", "incomeNotesRules", "incomeNotesOverrides"];
    for (const stock of Object.values(target.stocks || {})) {
        if (!stock || typeof stock !== "object" || Array.isArray(stock)) continue;
        for (const key of mapFields) {
            if (!Array.isArray(stock[key])) continue;
            if (key === "monthlySalesYTD" || key === "productProduction") {
                // Legacy sparse arrays cannot safely hold named fiscal-year/product keys:
                // JSON.stringify would silently omit those named properties.
                stock[key] = Object.fromEntries(Object.entries(stock[key]).filter(([, value]) =>
                    value && typeof value === "object" && !Array.isArray(value)));
            } else if (stock[key].length === 0) {
                stock[key] = {};
            }
        }
    }
}

function validateFullBackup(backup) {
    const shape = {
        industries: "array", stocks: "object", portfolio: "array", portfolioAssets: "array", goldMarket: "object",
        goldFunds: "array", valueChains: "array", formulas: "array", settings: "array", formulaSchemaVersion: "number",
        fundamentalValueConfig: "object", valueChainWeights: "object", valueChainSelectedKeys: "array",
        valueChainDirections: "object", managerRecommendations: "object", layout: "object", rawMapping: "object",
    };
    const missing = Object.entries(shape).filter(([key, type]) => {
        const value = backup?.[key];
        if (type === "array") return !Array.isArray(value);
        if (type === "object") return !objectData(value);
        return typeof value !== type || !Number.isFinite(value);
    }).map(([key]) => key);
    if (missing.length) throw new Error("این فایل بکاپ کاملِ سازگار با ساختار برنامه نیست. بخش‌های نامعتبر یا مفقود: " + missing.join("، "));
}

function applyPeriodDollars(target, rates, fillPeriods = true, newlyExtractedRates = rates) {
    // Dollar rates live in extractionBundle.sections.dollar. Do not add
    // dollarMonthStarts to goldMarket: it is not part of the native backup schema.
    const byMonth = new Map();
    for (const rate of rates || []) {
        if (hasMonth(rate?.month) && positiveNumber(rate?.rialPerDollar) &&
            jalaliDate(rate?.jalali) && reportMonth(rate.jalali) === rate.month &&
            Number(jalaliToGregorian(jalaliDate(rate.jalali))) === Number(rate.date)) {
            byMonth.set(rate.month, rate);
        }
    }

    if (!fillPeriods) return {
        linkedReports: 0, totalReports: 0, missingReports: 0, undatedReports: 0,
        unusedMonths: (newlyExtractedRates || []).filter(rate => hasMonth(rate?.month) && positiveNumber(rate?.rialPerDollar)).length
    };

    const usedMonths = new Set();
    let totalReports = 0;
    let linkedReports = 0;
    let missingReports = 0;
    let undatedReports = 0;

    const makeDollarRecord = (rate, targetDate) => {
        const requestedDate = jalaliToGregorian(targetDate);
        return {
            requestedDate,
            date: rate.date,
            jalali: rate.jalali,
            rialPerDollar: rate.rialPerDollar,
            tomanPerDollar: rate.tomanPerDollar ?? rate.rialPerDollar / 10,
            gapDays: Math.abs(dateEpoch(rate.date) - dateEpoch(requestedDate)) / dayMs,
            afterTarget: rate.date > requestedDate,
            source: rate.source || "TGJU",
            historyPage: rate.historyPage || dollarHistoryPage,
            filterFrom: rate.filterFrom || `${rate.month}/01`,
            filterTo: rate.filterTo || "",
            pagesChecked: rate.pagesChecked || 1,
            unit: "rial_per_dollar",
            method: rate.method || dollarMethod,
        };
    };

    for (const stock of Object.values(target.stocks || {})) {
        if (!stock || typeof stock !== "object" || Array.isArray(stock)) continue;
        const reports = Array.isArray(stock.periods) ? stock.periods : [];
        const publications = objectData(stock.reportPublications) ? stock.reportPublications : {};
        const historical = objectData(stock.historicalMarket) ? {...stock.historicalMarket} : {};
        let changed = false;

        for (const report of reports) {
            if (!report || !Number.isFinite(Number(report.fiscalYear)) || !Number.isFinite(Number(report.months))) continue;
            totalReports++;
            const key = `${Number(report.fiscalYear)}-${Number(report.months)}`;
            const existing = objectData(historical[key]) ? historical[key] : {};
            const publication = objectData(publications[key]) ? publications[key] : {};
            const holdingReport = (Array.isArray(stock.holdingFinancialReports) ? stock.holdingFinancialReports : [])
                .find(item => Number(item?.fiscalYear) === Number(report.fiscalYear) &&
                    Number(item?.months) === Number(report.months) && item?.periodEnd);
            const storedPeriodEnd = jalaliDate(report.reportDate || report.periodEnd || publication.periodEnd || holdingReport?.periodEnd || "");
            const priorNonPublicationDate = existing.dateBasis && existing.dateBasis !== "publication"
                ? jalaliDate(existing.targetJalali) : "";
            const targetDate = storedPeriodEnd || priorNonPublicationDate;
            if (!targetDate || !jalaliToGregorian(targetDate)) {
                undatedReports++;
                continue;
            }
            const month = reportMonth(targetDate);
            const rate = byMonth.get(month);
            if (!rate || reportMonth(rate.jalali) !== rate.month ||
                Number(jalaliToGregorian(jalaliDate(rate.jalali))) !== Number(rate.date)) {
                missingReports++;
                continue;
            }
            historical[key] = {
                ...existing,
                targetJalali: targetDate,
                dateBasis: storedPeriodEnd ? "stored-report-date" : (existing.dateBasis || "manual"),
                dollar: makeDollarRecord(rate, targetDate),
            };
            usedMonths.add(month);
            linkedReports++;
            changed = true;
        }

        const reportKeys = new Set(reports.map(report =>
            Number.isFinite(Number(report?.fiscalYear)) && Number.isFinite(Number(report?.months))
                ? `${Number(report.fiscalYear)}-${Number(report.months)}` : ""));
        for (const [key, existing] of Object.entries(historical)) {
            if (!objectData(existing) || reportKeys.has(key)) continue;
            const targetDate = jalaliDate(existing.targetJalali || "");
            const rate = byMonth.get(reportMonth(targetDate));
            if (!targetDate || !rate || reportMonth(rate.jalali) !== rate.month ||
                Number(jalaliToGregorian(jalaliDate(rate.jalali))) !== Number(rate.date)) continue;
            historical[key] = {...existing, dollar: makeDollarRecord(rate, targetDate)};
            usedMonths.add(rate.month);
            changed = true;
        }

        if (changed || Object.keys(historical).length) stock.historicalMarket = historical;
    }

    const currentMonths = new Set((newlyExtractedRates || [])
        .filter(rate => hasMonth(rate?.month) && positiveNumber(rate?.rialPerDollar))
        .map(rate => rate.month));
    const unusedMonths = [...currentMonths].filter(month => !usedMonths.has(month)).length;
    return {linkedReports, totalReports, missingReports, undatedReports, unusedMonths};
}

function buildNativeBackup(sections, backup, fillPeriods) {
    validateFullBackup(backup);
    const output = structuredClone(backup);
    normalizeBackupMaps(output);
    const remainingCodal = applyCodalBatch(output, sections.codal?.items || []);
    const holdingStatements = (sections.codal?.items || []).filter(record =>
        ["pl", "bs"].includes(record.kind) && isHoldingStock(stockForDetail(output, record)));
    const detailItems = [
        ...(sections.codalDetails?.items || []).filter(record => {
            if (["notes", "portfolio"].includes(record.kind)) return true;
            if (["pl", "bs"].includes(record.kind)) return isHoldingStock(stockForDetail(output, record));
            return false;
        }),
        ...holdingStatements,
    ];
    const uniqueDetails = new Map();
    for (const record of detailItems) {
        const key = itemKey("codalDetails", record);
        uniqueDetails.set(key, record);
    }
    const remainingDetails = applyNativeDetails(output, [...uniqueDetails.values()]);
    const remainingMarket = applyMarket(output, sections.market?.items || []);
    const remainingCommodity = applyCommodityQuotes(output, sections.commodity?.items || []);
    if (sections.quotes) applyQuotes(output, sections.quotes);

    // Merge the existing extraction archive before linking dollars. This makes
    // TGJU rates available to future Codal/TSETMC runs, even across sessions.
    const allSections = storedSectionsWithIncoming(backup, sections);
    // Product rows are stored separately from monthly total sales. Re-parse the
    // merged archive (not just this run) to backfill older reports and keep the
    // native productProduction map aligned with the Codal source tables.
    const productSync = applyProductReports(output, allSections.codal?.items || []);
    const rates = allSections.dollar?.items || [];
    const newRates = sections.dollar?.items || [];
    const dollarResult = applyPeriodDollars(output, rates, fillPeriods, newRates);
    const remainingDollar = dollarResult.unusedMonths;
    output.extractionBundle = {schema: extractionSchema, createdAt: new Date().toISOString(), sections: allSections};
    return {data: output, remainingCodal, remainingDetails, remainingMarket, remainingCommodity, remainingDollar,
        productSync, dollarLinkedReports: dollarResult.linkedReports, dollarMissingReports: dollarResult.missingReports,
        dollarUndatedReports: dollarResult.undatedReports};
}

function nativeSummary(result) {
    const messages = [];
    if (result.remainingCodal) messages.push(`${result.remainingCodal} گزارش کدال نیازمند ورود دسته‌ای است`);
    if (result.remainingDetails) messages.push(`${result.remainingDetails} گزارش جزئیات به بکاپ منتقل نشد`);
    if (result.remainingMarket) messages.push(`${result.remainingMarket} رکورد ارزش بازار دورهٔ قابل تطبیق نداشت`);
    if (result.remainingCommodity) messages.push(`${result.remainingCommodity} رکورد صندوق طلا/نقره با بکاپ تطبیق داده نشد`);
    if (result.dollarLinkedReports) messages.push(`نرخ دلار به ${result.dollarLinkedReports} گزارش مالی متصل شد`);
    if (result.dollarMissingReports) messages.push(`برای ${result.dollarMissingReports} گزارش مالی، نرخ ماه مربوط در آرشیو دلار موجود نیست`);
    if (result.dollarUndatedReports) messages.push(`${result.dollarUndatedReports} گزارش قدیمی تاریخ انتشار/پایان دوره ندارد و به نرخ ماهانه وصل نشد`);
    if (result.remainingDollar) messages.push(`${result.remainingDollar} ماه نرخ دلار ذخیره شد، اما به گزارش مالی متناظر وصل نشد`);
    if (result.productSync?.reports) messages.push(`${result.productSync.records.toLocaleString("fa-IR")} رکورد محصول-ماه در ${result.productSync.reports.toLocaleString("fa-IR")} گزارش از ${result.productSync.symbolCount.toLocaleString("fa-IR")} نماد به‌روزرسانی شد`);
    if (result.productSync?.ytdDerivedReports) messages.push(`${result.productSync.ytdDerivedReports.toLocaleString("fa-IR")} گزارش محصول با تفاضل اطلاعات تجمعی ماه قبل بازسازی شد`);
    if (result.productSync?.classifiedSymbols) messages.push(`نوع فعالیت ${result.productSync.classifiedSymbols.toLocaleString("fa-IR")} نماد فاقد نوع، بر اساس سوابق تفکیکی محصول به تولیدی تنظیم شد`);
    if (result.productSync?.unresolvedReports) messages.push(`${result.productSync.unresolvedReports.toLocaleString("fa-IR")} گزارش دارای اطلاعات تجمعی محصول بود، اما گزارش ماه قبل برای محاسبه دقیق در آرشیو موجود نبود`);
    return messages.length ? ". " + messages.join("، ") + "." : ".";
}

    return {buildNativeBackup, nativeSummary};
})();
R("nativeExport").onclick = async () => {
    if (O) return;
    try {
        await ready;
        if (!backup) throw new Error("بکاپ اصلی برنامه را از گزینهٔ افزودن بکاپ انتخاب کن.");
        const sections = await siteResults();
        if (!Object.keys(sections).length) throw new Error("ابتدا استخراج را انجام بده.");
        if (masterConfigured) {
            masterSyncPending = true;
            const saved = await flushMasterSync();
            if (!saved?.ok || masterSyncPending) throw new Error("فایل مادر ذخیره و بازخوانی نشد؛ نسخه تأییدنشده دانلود نمی‌شود.");
            downloadObject(backup, "backup-fundamental-compatible.json");
            showBackup(`فایل مادر ذخیره و تأیید شد: ${masterFileName}`);
            J("بکاپ کامل ذخیره و بازخوانی شد؛ نسخه تأییدشده دانلود شد.");
        } else {
            const result = consoleNative.buildNativeBackup(sections, backup, true);
            backup = result.data;
            await statePut(backupKey(), backup);
            downloadObject(backup, "backup-fundamental-compatible.json");
            showBackup("بکاپ کامل به‌روزرسانی و برای استخراج بعدی نگهداری شد.");
            J("بکاپ کامل ساخته شد" + consoleNative.nativeSummary(result));
        }
    } catch (error) {
        showFailure(error);
    }
};

initExtractionConfigUI();

// Apply the imported Bours task list to the existing extraction panel without changing its extraction engines.
window.addEventListener("message", event => {
    if (event.source !== window || event.data?.type !== "BOURS_APPLY_EXTRACTION_REQUEST") return;
    const request = event.data.request;
    if (!request || request.schema !== "bours-extraction-request/1" || !Array.isArray(request.items)) return;
    window.__boursExtractionRequest = request;
    const source = event.data.source;
    const requiredFor = key => request.items.filter(item => (item.required || []).includes(key)).map(item => item.symbol).filter(Boolean);
    const keys = source === "codal" ? ["monthly_sales","quarterly_financials","financial_reports","codal_reports"]
        : source === "commodity" ? ["commodity_quotes","commodity_fund_quotes","fund_prices","commodity_prices","fund_nav","commodity_nav","gold_fund_prices","silver_fund_prices"]
        : source === "tsetmc" ? ["historical_market_cap","current_market_cap","daily_price","shares_outstanding","market_history"]
        : ["historical_fx","monthly_usd","monthly_fx"];
    const symbols = [...new Set(keys.flatMap(requiredFor))];
    if (!symbols.length) { J("این مرحله نماد یا نیاز قابل اجرا ندارد؛ استخراجی آغاز نشد.", "warn"); return; }
    if (source === "codal") mode = "codal";
    else if (source === "commodity") mode = "commodity";
    else if (source === "tsetmc") mode = "market";
    else mode = "dollar";
    if (R("syms") && symbols.length) R("syms").value = symbols.join("\n");
    const dateRange = request.dateRange || {};
    if (source === "tgju") {
        if (R("usdFrom") && dateRange.from) R("usdFrom").value = dateRange.from;
        if (R("usdTo") && dateRange.to) R("usdTo").value = dateRange.to;
    }
    if (source === "codal") {
        R("cM").checked = requiredFor("monthly_sales").length > 0;
        R("cF").checked = requiredFor("quarterly_financials").length > 0 || requiredFor("financial_reports").length > 0;
        R("cSupport").checked = request.allowExpansion === true && request.items.some(item => (item.required || []).includes("financial_support_periods"));
        R("cD").checked = false;
        R("cNotes").checked = false;
        R("cPortfolio").checked = false;
    }
    showPanelMode();
    J(`دستور برنامه Bours دریافت شد؛ ${symbols.length} نماد برای این سایت شناسایی شد. تنظیمات را بررسی و استخراج را شروع کن.`);
});


// Bours request import for Console/Bookmarklet users. Additive UI only; existing extraction engines remain unchanged.
(function installBoursRequestImport(){
    if (window.__boursRequestImportPanel) return;
    const host = location.hostname.toLowerCase();
    const requestedMode = new URLSearchParams(location.search).get("boursMode");
    const source = /(^|\.)codal\.ir$/.test(host) ? "codal"
        : /(^|\.)tsetmc\.com$/.test(host) ? (requestedMode === "commodity" ? "commodity" : "tsetmc")
        : /(^|\.)tgju\.org$/.test(host) ? "tgju" : "";
    if (!source) return;
    const panel = document.createElement("section");
    panel.id = "bours-request-import-panel";
    panel.dir = "rtl";
    panel.style.cssText = "position:fixed;z-index:2147483647;top:16px;right:16px;width:min(390px,calc(100vw - 32px));box-sizing:border-box;background:#10263b;color:#f5f8fc;border:1px solid #54718c;border-radius:14px;padding:13px;font:13px/1.8 Tahoma,sans-serif;box-shadow:0 12px 38px #0006";
    panel.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
        <b style="font-size:14px">دستور استخراج برنامه Bours</b>
        <button type="button" data-close aria-label="بستن" style="background:transparent;color:#fff;border:0;font-size:20px;cursor:pointer">×</button>
      </div>
      <div style="color:#c6d6e5;font-size:11px;margin-bottom:8px">ورودی با کد / فایل JSON مخصوص سایت فعلی: ${source.toUpperCase()}</div>
      <input data-file type="file" accept=".json,application/json" style="display:block;width:100%;max-width:100%;margin:7px 0;color:#eaf1f7;font:12px Tahoma,sans-serif">
      <textarea data-code rows="5" spellcheck="false" placeholder="کد BRSREQ1 را اینجا Paste کن یا محتوای JSON را وارد کن…" style="display:block;box-sizing:border-box;width:100%;resize:vertical;min-height:92px;border:1px solid #607b94;border-radius:8px;padding:8px;background:#f8fbff;color:#152b40;direction:ltr;text-align:left;font:11px/1.5 Consolas,monospace"></textarea>
      <button type="button" data-apply style="display:block;width:100%;margin-top:9px;padding:9px;border:0;border-radius:8px;background:#20a37a;color:white;font:bold 13px Tahoma,sans-serif;cursor:pointer">دریافت دستور و اعمال در این سایت</button>
      <div data-status role="status" aria-live="polite" style="margin-top:7px;color:#c6d6e5;font-size:11px">سایت فعلی: ${source.toUpperCase()}</div>`;
    document.documentElement.appendChild(panel);
    window.__boursRequestImportPanel = panel;
    const codeBox = panel.querySelector('[data-code]');
    const status = panel.querySelector('[data-status]');
    panel.querySelector('[data-close]').addEventListener('click', () => { panel.remove(); delete window.__boursRequestImportPanel; });
    panel.querySelector('[data-file]').addEventListener('change', async event => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        try { codeBox.value = await file.text(); status.textContent = 'فایل خوانده شد؛ برای اعمال دستور کلیک کن.'; }
        catch (error) { status.textContent = 'خواندن فایل ناموفق بود: ' + error.message; }
    });
    panel.querySelector('[data-apply]').addEventListener('click', () => {
        try {
            let raw = String(codeBox.value || '').trim();
            if (!raw) throw new Error('ابتدا کد دستور یا فایل JSON را وارد کن.');
            if (raw.startsWith('BRSREQ1.')) {
                let encoded = raw.slice(8).replace(/-/g, '+').replace(/_/g, '/');
                encoded += '='.repeat((4 - encoded.length % 4) % 4);
                const binary = atob(encoded);
                const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
                raw = new TextDecoder('utf-8').decode(bytes);
            }
            const request = JSON.parse(raw);
            if (!request || request.schema !== 'bours-extraction-request/1' || !Array.isArray(request.items) || !request.items.length)
                throw new Error('ساختار دستور معتبر نیست؛ باید schema برابر bours-extraction-request/1 و فهرست items موجود باشد.');
            const invalid = request.items.find(item => !item || typeof item.symbol !== 'string' || !item.symbol.trim() || !Array.isArray(item.required));
            if (invalid) throw new Error('یکی از ردیف‌های دستور، نماد یا فهرست required معتبر ندارد.');
            const sourceKeys = source === 'codal' ? ['monthly_sales','quarterly_financials','financial_reports','codal_reports','active_ratios']
                : source === 'commodity' ? ['commodity_quotes','commodity_fund_quotes','fund_prices','commodity_prices','fund_nav','commodity_nav','gold_fund_prices','silver_fund_prices']
                : source === 'tsetmc' ? ['historical_market_cap','current_market_cap','daily_price','shares_outstanding','market_history']
                : ['historical_fx','monthly_usd','monthly_fx'];
            const scopedItems = request.items.map(item => ({...item, required:item.required.filter(key => sourceKeys.includes(key))})).filter(item => item.required.length);
            if (!scopedItems.length) throw new Error(`این دستور برای ${source.toUpperCase()} موردی ندارد؛ کد یا فایل مخصوص همین منبع را وارد کن.`);
            const cohorts = new Map();
            for (const item of scopedItems) { const signature=[...new Set(item.required)].sort().join('|'); if(!cohorts.has(signature))cohorts.set(signature,[]);cohorts.get(signature).push(item); }
            if (cohorts.size > 1) throw new Error(`این دستور ${cohorts.size} گروه با نیازهای متفاوت دارد. برای جلوگیری از استخراج اضافه، در نسخه Console هر گروه را جداگانه از برنامه خروجی بگیر؛ برای اجرای خودکار همه گروه‌ها از افزونه نصب‌شدنی 7.9.15 استفاده کن.`);
            const scopedRequest = {...request,items:scopedItems, sourceScope:source,scope:'exact-items-and-requirements',allowExpansion:false};
            window.postMessage({type:'BOURS_APPLY_EXTRACTION_REQUEST', request:scopedRequest, source}, '*');
            status.textContent = `دستور مخصوص ${source.toUpperCase()} دریافت شد؛ ${scopedItems.length} نماد و فقط نیازهای همین سایت ارسال شد.`;
        } catch (error) {
            status.textContent = 'خطا: ' + (error && error.message ? error.message : String(error));
        }
    });
})();


// Bours Console GitHub Bridge 7.9.12 — serialized read-merge-write, commit-pinned verification, and remembered ambiguous instrument selection.
(function installBoursConsoleGitHubBridge(){
  if (window.__boursConsoleGithubInstalled) return;
  window.__boursConsoleGithubInstalled = true;
  const GH_DEFAULT={owner:'jahanbakhshengineer-max',repo:'boors-fis',branch:'main',path:'data/backup.json'};
  const GH_SPLIT_MARKER='BOURS_GITHUB_SPLIT_BACKUP_V1';
  function ghSplitText(text,limit=600000){const out=[];let cur='',bytes=0;for(const cp of text){const n=new TextEncoder().encode(cp).length;if(bytes+n>limit&&cur){out.push(cur);cur='';bytes=0;}cur+=cp;bytes+=n;}if(cur)out.push(cur);return out;}
  function ghUtf8B64(s){const a=new TextEncoder().encode(s);let b='';for(let i=0;i<a.length;i+=0x8000)b+=String.fromCharCode(...a.subarray(i,i+0x8000));return btoa(b);}
  async function ghGitApi(path,opts={}){const base=`https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}`;const r=await fetch(base+path,{...opts,headers:{...ghHeaders(ghConfig.token,false),'Content-Type':'application/json',...(opts.headers||{})}});const t=await r.text();let j={};try{j=JSON.parse(t)}catch(_){}if(!r.ok)throw new Error(`GitHub ${r.status}: ${j.message||t}`);return j;}

  const GH_SESSION_KEY='bours_console_gh_config_v793';
  let ghConfig=null;
  try { const saved=sessionStorage.getItem(GH_SESSION_KEY); if(saved) ghConfig={...GH_DEFAULT,...JSON.parse(saved)}; } catch(_) {}
  const ghHash=async text=>{const b=new TextEncoder().encode(text),h=await crypto.subtle.digest('SHA-256',b);return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('');};
  const ghHeaders=(token,raw=false)=>({'Authorization':'Bearer '+token,'Accept':raw?'application/vnd.github.raw+json':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'});
  const ghUrl=()=>`https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/contents/${ghConfig.path.split('/').filter(Boolean).map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ghConfig.branch||'main')}`;
  function ghDecodeBase64Utf8(value){
    const compact=String(value||'').replace(/\s/g,'');
    const binary=atob(compact);
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    return new TextDecoder('utf-8',{fatal:true}).decode(bytes);
  }
  const ghApiBase=()=>`https://api.github.com/repos/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}`;
  const ghRawUrl=(path,refOverride)=>`https://raw.githubusercontent.com/${encodeURIComponent(ghConfig.owner)}/${encodeURIComponent(ghConfig.repo)}/${encodeURIComponent(refOverride||ghConfig.branch||'main')}/${path.split('/').map(encodeURIComponent).join('/')}?v=${Date.now()}`;
  async function ghReadRaw(path,binary=false,refOverride){
    const r=await fetch(ghRawUrl(path,refOverride),{method:'GET',cache:'no-store',mode:'cors'});
    if(!r.ok)throw new Error(`خواندن فایل عمومی ${path} از Raw GitHub ناموفق بود (${r.status}).`);
    return binary?new Uint8Array(await r.arrayBuffer()):await r.text();
  }
  async function ghReadApi(path,refOverride){
    const u=`${ghApiBase()}/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(refOverride||ghConfig.branch||'main')}`;
    const r=await fetch(u,{headers:ghHeaders(ghConfig.token,false)});
    if(!r.ok)throw new Error(`GitHub Contents API (${r.status}): ${await r.text()}`);
    const m=await r.json();
    if(m?.encoding==='base64'&&typeof m.content==='string')return new TextDecoder('utf-8',{fatal:true}).decode(ghBytes(m.content));
    if(typeof m?.download_url==='string'){const d=await fetch(m.download_url);if(d.ok)return await d.text();}
    throw new Error('GitHub API محتوای فایل را برنگرداند.');
  }
  async function ghReadText(path,refOverride){
    try{return await ghReadRaw(path,false,refOverride);}
    catch(rawError){
      try{return await ghReadApi(path,refOverride);}
      catch(apiError){throw new Error(`خواندن از Raw و API گیت‌هاب هر دو ناموفق شدند. Raw: ${rawError.message} | API: ${apiError.message}`);}
    }
  }
  async function ghReadBinary(path,refOverride){
    try{return await ghReadRaw(path,true,refOverride);}
    catch(rawError){
      try{const t=await ghReadApi(path,refOverride);return ghBytes(btoa(unescape(encodeURIComponent(t))));}
      catch(apiError){throw new Error(`دریافت فایل فشرده ناموفق بود. Raw: ${rawError.message} | API: ${apiError.message}`);}
    }
  }
  async function ghRead(refOverride){
    if(!ghConfig?.owner||!ghConfig?.repo||!ghConfig?.token)throw new Error('Owner، Repository و توکن GitHub را کامل وارد کن.');
    let text=await ghReadText(ghConfig.path,refOverride),data;
    try{data=JSON.parse(text);}catch(e){throw new Error(`فایل شاخص GitHub JSON معتبر نیست: ${e.message}`);}
    if(data?._format==='BOURS_GITHUB_GZIP_BACKUP_V1'){
      const gzipPath=data.compressedPath||ghConfig.path+'.gz';
      const bytes=await ghReadBinary(gzipPath,refOverride);
      if(!('DecompressionStream'in window))throw new Error('مرورگر از GZIP پشتیبانی نمی‌کند؛ Chrome را به‌روزرسانی کن.');
      text=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
      if(Number(data.originalBytes)&&new TextEncoder().encode(text).length!==Number(data.originalBytes))throw new Error('حجم بکاپ بازشده با Manifest یکسان نیست.');
      try{data=JSON.parse(text);}catch(e){throw new Error('محتوای GZIP پس از بازشدن JSON معتبر نیست: '+e.message);}
    }else if(data?._format==='BOURS_GITHUB_SPLIT_BACKUP_V1'){
      if(!Array.isArray(data.chunks)||!data.chunks.length||Number(data.chunkCount)!==data.chunks.length)throw new Error('Manifest قدیمی چندبخشی ناقص است.');
      const parts=[];for(const p of data.chunks){if(typeof p!=='string')throw new Error('مسیر بخش بکاپ نامعتبر است.');parts.push(await ghReadText(p,refOverride));}
      text=parts.join('');
      if(Number(data.totalBytes)&&new TextEncoder().encode(text).length!==Number(data.totalBytes))throw new Error('حجم بخش‌های قدیمی با Manifest مطابقت ندارد.');
      data=JSON.parse(text);
    }
    if(!data||typeof data!=='object'||Array.isArray(data)||!data.stocks||typeof data.stocks!=='object')throw new Error(`فایل GitHub بکاپ Bours نیست؛ فیلد stocks پیدا نشد. فیلدهای ریشه: ${Object.keys(data||{}).slice(0,12).join(', ')}`);
    return {data,text,fingerprint:await ghHash(text),sha:refOverride||null,name:ghConfig.path,size:new TextEncoder().encode(text).length};
  }
  // All autosaves are serialized in this tab. This prevents concurrent commits
  // from racing on the same Git ref and producing "Update is not a fast forward".
  let ghSaveQueue=Promise.resolve();
  function ghSave(payload){
    const task=ghSaveQueue.then(()=>ghSaveNow(payload));
    ghSaveQueue=task.catch(()=>{});
    return task;
  }
  async function ghSaveNow(payload){
    if(!payload?.data?.stocks)throw new Error('داده ارسالی بکاپ معتبر نیست.');
    if(!('CompressionStream'in window))throw new Error('مرورگر از GZIP پشتیبانی نمی‌کند.');
    const branch=ghConfig.branch||'main',refPath=`/git/ref/heads/${encodeURIComponent(branch)}`;
    const gzipPath=ghConfig.path+'.gz';
    const incomingSections=payload.data?.extractionBundle?.sections;
    let lastError=null;
    // Read the backup from the exact commit used as parent, then re-apply
    // extraction sections to preserve commits from other tabs/devices.
    for(let attempt=1;attempt<=5;attempt++){
      const ref=await ghGitApi(refPath),parent=ref?.object?.sha;
      if(!parent)throw new Error('شاخه GitHub فاقد Commit معتبر است؛ ذخیره متوقف شد.');
      const latest=await ghRead(parent);
      let mergedData;
      if(incomingSections && typeof incomingSections==='object'){
        if(typeof consoleNative==='undefined'||!consoleNative?.buildNativeBackup)throw new Error('موتور ادغام Bours در دسترس نیست؛ برای جلوگیری از جایگزینی بکاپ ذخیره متوقف شد.');
        mergedData=consoleNative.buildNativeBackup(incomingSections,latest.data,true).data;
      }else{
        if(payload.expectedFingerprint && payload.expectedFingerprint!==latest.fingerprint)
          throw Object.assign(new Error('نسخه بکاپ GitHub هم‌زمان تغییر کرده است؛ ابتدا بکاپ تازه را دریافت و دوباره ادغام کن.'),{code:'conflict'});
        mergedData=payload.data;
      }
      if(!mergedData?.stocks)throw new Error('ادغام با فایل مادر ساختار stocks معتبر تولید نکرد.');
      const output=JSON.stringify(mergedData),raw=new TextEncoder().encode(output);
      const gz=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
      let bin='';for(let i=0;i<gz.length;i+=0x4000)bin+=String.fromCharCode(...gz.subarray(i,i+0x4000));
      const blob=await ghGitApi('/git/blobs',{method:'POST',body:JSON.stringify({content:btoa(bin),encoding:'base64'})});
      const manifest={_format:'BOURS_GITHUB_GZIP_BACKUP_V1',version:1,encoding:'gzip+utf-8',originalPath:ghConfig.path,compressedPath:gzipPath,compressedBytes:gz.length,originalBytes:raw.length,updatedAt:new Date().toISOString()};
      const mb=await ghGitApi('/git/blobs',{method:'POST',body:JSON.stringify({content:ghUtf8B64(JSON.stringify(manifest,null,2)),encoding:'base64'})});
      const pc=await ghGitApi(`/git/commits/${parent}`);
      const tree=await ghGitApi('/git/trees',{method:'POST',body:JSON.stringify({base_tree:pc.tree.sha,tree:[
        {path:gzipPath,mode:'100644',type:'blob',sha:blob.sha},
        {path:ghConfig.path,mode:'100644',type:'blob',sha:mb.sha}
      ]})});
      const commit=await ghGitApi('/git/commits',{method:'POST',body:JSON.stringify({message:'Bours gzip backup '+new Date().toISOString(),tree:tree.sha,parents:[parent]})});
      try{
        await ghGitApi(`/git/refs/heads/${encodeURIComponent(branch)}`,{method:'PATCH',body:JSON.stringify({sha:commit.sha,force:false})});
        const check=await ghGitApi(refPath);
        if(check.object?.sha!==commit.sha)throw new Error('شاخه GitHub پس از ذخیره به Commit جدید اشاره نمی‌کند.');
        const verified=await ghRead(commit.sha);
        if(verified.fingerprint!==await ghHash(output))throw new Error('کنترل صحت بکاپ پس از ذخیره ناموفق بود؛ داده تأییدنشده به‌عنوان موفق اعلام نشد.');
        return {ok:true,verified:true,name:ghConfig.path,bytes:raw.length,compressedBytes:gz.length,commitSha:commit.sha,fingerprint:verified.fingerprint,savedAt:new Date().toISOString(),data:verified.data};
      }catch(e){
        lastError=e;
        const msg=String(e?.message||e);
        const isRace=/not a fast forward|fast-forward|reference update failed|422|شاخه GitHub پس از ذخیره/i.test(msg);
        if(!isRace||attempt===5)throw e;
        await new Promise(r=>setTimeout(r,300*attempt));
      }
    }
    throw lastError||new Error('ذخیره GitHub پس از چند تلاش ناموفق بود.');
  }
  // Replace the console's local-file adapter only while GitHub is configured.
  const localMasterRequest=masterRequest;
  masterRequest=async function(type,payload={}){
    if(!ghConfig?.token) return localMasterRequest(type,payload);
    try{
      if(type==='STATUS') return {ok:true,configured:true,name:ghConfig.path,permission:'granted',provider:'github'};
      if(type==='GET'){const r=await ghRead();return {ok:true,...r};}
      if(type==='SAVE') return await ghSave(payload);
      if(type==='REMOVE_HANDLE') return {ok:true};
      return {ok:false,code:'unknown-message',message:'درخواست GitHub ناشناخته است.'};
    }catch(error){return {ok:false,code:'error',message:error?.message||String(error)};}
  };
  function mount(){
    const card=P.querySelector('#masterCard'); if(!card||card.querySelector('#boursConsoleGithubCard'))return;
    const section=document.createElement('details');section.id='boursConsoleGithubCard';section.open=true;section.style.cssText='margin-top:10px;padding:12px;border:1px solid #b9d8d1;border-radius:12px;background:#f5fbf9;direction:rtl';
    section.innerHTML=`<summary style="font-weight:800;color:#155d55;cursor:pointer">اتصال مستقیم GitHub (ویژه نسخه Console)</summary>
      <p style="font-size:11px;color:#526b7a;margin:8px 0">مخزن برنامه Build20 از پیش تنظیم شده است. توکن فقط در حافظه نشست همین تب نگهداری می‌شود و داخل فایل بکاپ یا خروجی قرار نمی‌گیرد.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">
       <label style="font-size:11px">Owner<input data-gh-owner value="jahanbakhshengineer-max" style="width:100%;box-sizing:border-box"></label>
       <label style="font-size:11px">Repository<input data-gh-repo value="boors-fis" style="width:100%;box-sizing:border-box"></label>
       <label style="font-size:11px">Branch<input data-gh-branch value="main" style="width:100%;box-sizing:border-box"></label>
       <label style="font-size:11px">مسیر بکاپ<input data-gh-path value="data/backup.json" style="width:100%;box-sizing:border-box"></label>
       <label style="grid-column:1/-1;font-size:11px">GitHub Fine-grained Token<input data-gh-token type="password" autocomplete="off" placeholder="توکن را اینجا Paste کن" style="width:100%;box-sizing:border-box;direction:ltr"></label>
      </div>
      <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px"><button type="button" data-gh-connect style="background:#087f72;color:#fff;border:0;border-radius:8px;padding:8px 12px">ذخیره موقت و آزمایش اتصال</button><button type="button" data-gh-read style="border:1px solid #cbd7e4;border-radius:8px;padding:8px 12px">خواندن بکاپ</button><button type="button" data-gh-clear style="border:1px solid #e3caca;border-radius:8px;padding:8px 12px">پاک‌کردن توکن نشست</button></div>
      <div data-gh-status role="status" style="font-size:11px;color:#526b7a;margin-top:8px">هنوز به GitHub متصل نشده‌ای.</div>`;
    const master=card.querySelector('h3');master?.insertAdjacentElement('afterend',section)||card.prepend(section);
    const $q=s=>section.querySelector(s),status=$q('[data-gh-status]');
    if(ghConfig){$q('[data-gh-owner]').value=ghConfig.owner;$q('[data-gh-repo]').value=ghConfig.repo;$q('[data-gh-branch]').value=ghConfig.branch;$q('[data-gh-path]').value=ghConfig.path;status.textContent='تنظیمات این نشست بازیابی شد؛ برای تأیید، خواندن بکاپ را بزن.';}
    $q('[data-gh-connect]').onclick=async()=>{
      const token=$q('[data-gh-token]').value.trim();
      ghConfig={owner:$q('[data-gh-owner]').value.trim(),repo:$q('[data-gh-repo]').value.trim(),branch:$q('[data-gh-branch]').value.trim()||'main',path:$q('[data-gh-path]').value.trim()||'data/backup.json',token};
      if(!token){status.textContent='توکن GitHub را وارد کن.';return;}
      if(!ghConfig.owner||!ghConfig.repo||!ghConfig.path||ghConfig.path.startsWith('/')||ghConfig.path.split('/').some(part=>!part||part==='..')){status.textContent='Owner، Repository و مسیر نسبی معتبر بکاپ را وارد کن.';ghConfig=null;return;}
      try{const test=await ghRead();sessionStorage.setItem(GH_SESSION_KEY,JSON.stringify(ghConfig));masterConfigured=true;standaloneMode=false;localStorage.setItem('cbcIndependentMode','0');masterFingerprint=test.fingerprint;masterFileName=test.name;backup=test.data;standaloneMode=false;await cacheMasterBackup(backup);updateStorageModeUi();showBackup('GitHub: '+test.name);updateMasterStatus('اتصال GitHub موفق؛ بکاپ خوانده شد و برای ادغام افزایشی آماده است.','ok');status.textContent=`اتصال موفق؛ ${test.size.toLocaleString('fa-IR')} بایت خوانده شد. توکن فقط در نشست جاری نگهداری می‌شود.`;}
      catch(error){ghConfig=null;status.textContent='اتصال ناموفق: '+(error.message||error);updateMasterStatus(status.textContent,'err');}
    };
    $q('[data-gh-read]').onclick=async()=>{try{if(!ghConfig?.token)throw new Error('ابتدا توکن را وارد و اتصال را آزمایش کن.');const r=await ghRead();backup=r.data;masterConfigured=true;standaloneMode=false;localStorage.setItem('cbcIndependentMode','0');masterFingerprint=r.fingerprint;masterFileName=r.name;standaloneMode=false;await cacheMasterBackup(backup);updateStorageModeUi();showBackup('GitHub: '+r.name);status.textContent='بکاپ با موفقیت خوانده شد و آماده استخراج افزایشی است.';updateMasterStatus('GitHub آماده است: '+r.name,'ok');}catch(error){status.textContent=error.message;}};
    $q('[data-gh-clear]').onclick=()=>{ghConfig=null;try{sessionStorage.removeItem(GH_SESSION_KEY);}catch(_){}$q('[data-gh-token]').value='';masterConfigured=false;masterFingerprint=null;standaloneMode=true;localStorage.setItem('cbcIndependentMode','1');updateStorageModeUi();status.textContent='توکن و تنظیمات GitHub از نشست جاری پاک شد.';};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

window.__cbcRunner = {
    version: "7.9.15-console-exact-request-scope",
    toggle() { D.style.display = D.style.display === "none" ? "" : "none"; },
};

}();