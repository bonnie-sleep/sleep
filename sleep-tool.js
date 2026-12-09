/* 科學媽媽 Bonnie 睡眠存摺 sleep-tool.js（GitHub Pages 與 1shop 載入碼共用） */
(function(){
if(window.__skReady)return;
var BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');
var CSS="\n#skapp{all:initial;display:block;font:500 16px/1.6 \"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;color:#3b1838;background:#fdf3ee;-webkit-text-size-adjust:100%;text-align:left}\n#skapp h1,#skapp h2,#skapp p,#skapp ul,#skapp li,#skapp span,#skapp b,#skapp small,#skapp label,#skapp div,#skapp section,#skapp form{color:inherit;letter-spacing:0;text-transform:none;font-family:inherit;text-shadow:none}\n#skapp button,#skapp input,#skapp select,#skapp textarea{letter-spacing:0;text-transform:none;box-shadow:none;line-height:1.3;width:auto;height:auto;margin:0;float:none}\n#skapp img{max-width:none;border:0}\n#skapp li::before,#skapp li::after{content:none}\n#skapp{color-scheme:light;--bg:#fdf3ee;--ink:#3b1838;--soft:#6e4f74;--lav:#eadff6;--lav2:#f3ecfb;--lavline:#d2c0ea;--bar:#d3bdee;--deep:#8e6cc8;--yel:#fbe79a;--yel2:#fcd97a;--sun:#f6b21b}\n#skapp,#skapp *{box-sizing:border-box;min-width:0}\n#skapp{background:var(--bg);color:var(--ink);font:500 16px/1.6 \"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",sans-serif;overflow-x:clip}\n#skapp .wrap{max-width:560px;margin:0 auto;padding:28px max(5vw,16px) 40px}\n#skapp .top{position:relative;padding-right:min(150px,36vw);min-height:150px}\n#skapp .brand{display:inline-block;line-height:0;margin:0 0 16px;padding-bottom:9px;background:linear-gradient(var(--bar),var(--bar)) no-repeat 0 100%/100% 5px;border-radius:2px}\n#skapp h1{font-weight:900;font-size:clamp(28px,7vw,38px);line-height:1.15;margin:0 0 8px;text-wrap:balance}\n#skapp .brand img{display:block;height:clamp(20px,5.4vw,24px);width:auto}\n#skapp .top h1{line-height:0;margin:0 0 12px}\n#skapp .top h1 img{display:block;height:clamp(40px,11vw,52px);width:auto;max-width:100%}\n#skapp .lede,#skapp .sub,#skapp .hint,#skapp .tip,#skapp .notes,#skapp .plan small,#skapp .talk p,#skapp .talk small,#skapp .sum,#skapp .list li span,#skapp .legend,#skapp .foot,#skapp .msg,#skapp .empty,#skapp .alert,#skapp .sheet p,#skapp .badge,#skapp .days{font-family:\"Huninn\",\"Noto Sans TC\",\"PingFang TC\",sans-serif;font-weight:400}\n#skapp h2{font-weight:900;font-size:24px;line-height:1.2;margin:0 0 4px}\n#skapp .sub{margin:0 0 16px;color:var(--soft);font-weight:400;font-size:15px}\n#skapp .lede{margin:0;font-weight:400;font-size:17px}\n#skapp .bunny{position:absolute;right:-8px;top:-6px;width:min(150px,36vw);height:auto;pointer-events:none}\n#skapp .kids{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}\n#skapp .chip{min-height:44px;padding:8px 18px;border-radius:999px;background:#fff;color:var(--ink);border:1.5px solid var(--lavline);font:700 16px \"Noto Sans TC\",sans-serif}\n#skapp .chip:hover{background:var(--lav2)}\n#skapp .chip[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}\n#skapp .card{background:var(--lav);border-radius:24px;padding:22px 20px;margin-top:22px}\n#skapp .card.res{background:var(--lav2);border:1px solid var(--lavline)}\n#skapp label,#skapp .h{display:block;font-weight:700;font-size:18px;margin:0 0 8px}\n#skapp .field+.field{margin-top:18px}\n#skapp .actions [hidden]{display:none}\n#skapp .namerow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center}\n#skapp .namerow button{min-height:54px;padding:8px 18px}\n#skapp .kmsg:empty{display:none}\n#skapp .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n#skapp select,#skapp input[type=time],#skapp input[type=text],#skapp input[type=date],#skapp textarea{width:100%;font:500 19px \"Noto Sans TC\",sans-serif;color:var(--ink);background:#f8f3fd;border:1px solid var(--lavline);border-radius:14px;padding:12px 16px;min-height:54px;-webkit-appearance:none;appearance:none}\n#skapp textarea{font-size:14px;min-height:90px;resize:vertical}\n#skapp select{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%233b1838' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:right 16px center;padding-right:44px}\n#skapp select:focus,#skapp input:focus,#skapp textarea:focus,#skapp button:focus-visible{outline:3px solid #9b7fd6;outline-offset:2px}\n#skapp .hint{font-size:14px;color:var(--soft);font-weight:400;margin:8px 2px 0}\n#skapp .big{background:var(--yel);border-radius:22px;text-align:center;font-weight:900;font-size:clamp(40px,12vw,60px);line-height:1.1;padding:16px 10px;margin:4px 0 16px;white-space:nowrap}\n#skapp .hours{text-align:center;font-weight:700;font-size:22px;margin:0}\n#skapp .tip{text-align:center;font-weight:400;font-size:16px;margin:4px 0 0}\n#skapp .bar{position:relative;margin:44px 6px 0;height:22px;border-radius:11px;background:var(--yel2)}\n#skapp .bar .ex{position:absolute;left:0;top:0;bottom:0;background:var(--bar);border-radius:11px 0 0 11px}\n#skapp .mark{position:absolute;bottom:30px;transform:translateX(-50%);width:30px;height:30px}\n#skapp .labs{position:relative;height:50px;margin:8px 6px 0;font-size:14px}\n#skapp .labs span{position:absolute;white-space:nowrap;transform:translateX(-50%)}\n#skapp .labs span:first-child{transform:none;left:0}\n#skapp .labs span:last-child{transform:none;right:0;left:auto}\n#skapp .labs span.mid{top:24px;font-weight:700}\n#skapp .plan{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:10px}\n#skapp .plan li{display:grid;grid-template-columns:7.2em 1fr;gap:10px;align-items:baseline;background:#fff;border-radius:16px;padding:12px 16px}\n#skapp .plan b{font-weight:900;font-size:18px;white-space:nowrap}\n#skapp .plan li.key{background:var(--yel)}\n#skapp .plan small{display:block;color:var(--soft);font-weight:400;font-size:14px}\n#skapp .talk{margin-top:14px;background:#fff;border:2px dashed var(--bar);border-radius:18px;padding:14px 12px 14px 16px;display:grid;grid-template-columns:minmax(0,1fr) clamp(96px,28vw,128px);gap:10px;align-items:center}\n#skapp .talk .art{width:100%;height:auto}\n#skapp .sechead{display:grid;grid-template-columns:minmax(0,1fr) clamp(64px,19vw,84px);gap:12px;align-items:end;margin-bottom:4px}\n#skapp .sechead .art{width:100%;height:auto}\n#skapp .sechead .sub{margin-bottom:8px}\n#skapp .talk .h{font-size:15px;color:var(--soft);margin:0}\n#skapp .talk p{margin:2px 0 4px;font-size:21px;line-height:1.45}\n#skapp .talk small{color:var(--soft);font-weight:400;font-size:14px}\n#skapp .list li small{display:block;color:var(--soft);font-weight:400}\n#skapp .notes{margin-top:22px;padding-top:16px;border-top:1px solid var(--lavline);font-weight:400;font-size:15px}\n#skapp .notes p{margin:0 0 8px}\n#skapp .actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}\n#skapp button{font:700 17px \"Noto Sans TC\",sans-serif;min-height:48px;padding:10px 26px;border-radius:999px;border:0;background:var(--ink);color:#fff;cursor:pointer}\n#skapp button:hover{background:#55284f}\n#skapp button.ghost{background:#fff;color:var(--ink);border:1.5px solid var(--lavline)}\n#skapp button.ghost:hover{background:var(--lav2)}\n#skapp button.sm{min-height:44px;padding:8px 16px;font-size:15px}\n#skapp button.warn{background:#fff;color:#a2335a;border:1.5px solid #e6b3c4}\n#skapp .msg{min-height:1.6em;margin:10px 0 0;font-size:15px;text-align:center}\n#skapp .plot{position:relative;height:150px;margin-top:30px}\n#skapp .band{position:absolute;left:0;right:0;background:rgba(251,231,154,.75);border-radius:6px}\n#skapp .cols,#skapp .days{position:relative;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;height:100%}\n#skapp .col{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%}\n#skapp .col .v{font-size:13px;font-weight:700;white-space:nowrap;line-height:1.4}\n#skapp .col .b{width:62%;max-width:30px;background:var(--bar);border-radius:8px 8px 3px 3px}\n#skapp .col .b.ok{background:var(--deep)}\n#skapp .col .none{font-size:13px;color:var(--soft)}\n#skapp .days{height:auto;margin-top:6px;text-align:center;font-size:12px;line-height:1.3;color:var(--soft)}\n#skapp .days b{display:block;color:var(--ink);font-size:13px}\n#skapp .legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--soft);margin-top:10px}\n#skapp .legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}\n#skapp .sum{background:#fff;border-radius:16px;padding:12px 16px;margin-top:14px;font-size:16px}\n#skapp .list{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:6px}\n#skapp .list li{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.6);border-radius:12px;padding:6px 6px 6px 14px;font-size:15px}\n#skapp .list li span{flex:1}\n#skapp .list button{min-height:40px;padding:4px 14px;font-size:14px;background:transparent;color:var(--soft);border:1px solid var(--lavline)}\n#skapp .dots{display:flex;gap:8px;margin:10px 0 4px}\n#skapp .dots i{flex:1;height:14px;border-radius:7px;background:#fff;border:1px solid var(--lavline)}\n#skapp .dots i.on{background:var(--deep);border-color:var(--deep)}\n#skapp .badges{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin-top:16px}\n#skapp .badge{background:#fff;border-radius:16px;padding:12px;text-align:center;font-size:13px;color:var(--soft)}\n#skapp .badge b{display:block;font-size:16px;color:var(--ink)}\n#skapp .badge.lock{opacity:.5;background:transparent;border:1px dashed var(--lavline)}\n#skapp .weeks{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}\n#skapp .weeks li{background:#fff;border-radius:16px;padding:14px 16px}\n#skapp .weeks .actions{justify-content:flex-start;margin-top:10px}\n#skapp .empty{color:var(--soft);font-weight:400;font-size:15px;margin:12px 0 0}\n#skapp .alert{background:var(--yel);border-radius:14px;padding:10px 14px;margin:0 0 14px;font-size:15px}\n#skapp .foot{margin-top:24px;font-size:13px;font-weight:400;color:var(--soft);display:grid;gap:6px}\n#skapp .modal{position:fixed;z-index:2147483000;inset:0;background:rgba(59,24,56,.6);display:grid;place-items:center;padding:16px;z-index:9}\n#skapp .modal[hidden]{display:none}\n#skapp .sheet{background:#fff;border-radius:24px;padding:16px;max-width:460px;width:100%;max-height:94vh;overflow:auto;text-align:center}\n#skapp .sheet img{width:100%;height:auto;border-radius:12px;display:block;-webkit-touch-callout:default}\n#skapp .sheet p{font-size:15px;margin:12px 0}\n@media(max-width:400px){#skapp .plan li{grid-template-columns:6.4em 1fr}\n#skapp .row{grid-template-columns:1fr}\n}\n@media(prefers-reduced-motion:no-preference){#skapp .ex,#skapp .mark,#skapp .labs span,#skapp .col .b{transition:all .35s ease}\n}\n";
var HTML="\n<div class=\"wrap\">\n  <div class=\"top\">\n    <div class=\"brand\"><img src=\"__BASE__brand-bonnie.png\" alt=\"科學媽媽 Bonnie\" width=\"751\" height=\"106\"><\/div>\n    <h1><img src=\"__BASE__title-sleep.png\" alt=\"睡眠存摺\" width=\"910\" height=\"244\"><\/h1>\n    <p class=\"lede\">孩子每天該睡多久？選年齡和起床時間，看看今晚幾點要睡著。<\/p>\n    <img class=\"bunny\" src=\"__BASE__bunny.webp\" alt=\"在月亮上睡覺的小兔子\">\n  <\/div>\n\n  <div class=\"kids\" id=\"sk-kids\" aria-label=\"選擇孩子\"><\/div>\n\n  <form class=\"card\" id=\"sk-f\">\n    <div class=\"field\">\n      <label for=\"sk-kname\">孩子名字<\/label>\n      <div class=\"namerow\">\n        <input type=\"text\" id=\"sk-kname\" maxlength=\"10\" placeholder=\"例如：小寶\" autocomplete=\"off\">\n        <button type=\"button\" class=\"warn\" id=\"sk-kdel\">刪除<\/button>\n      <\/div>\n      <p class=\"hint kmsg\" id=\"sk-kmsg\" aria-live=\"polite\"><\/p>\n    <\/div>\n    <div class=\"field\">\n      <label for=\"sk-age\">孩子年齡<\/label>\n      <select id=\"sk-age\"><\/select>\n    <\/div>\n    <div class=\"field\">\n      <label for=\"sk-wake\">上學日起床時間<\/label>\n      <input type=\"time\" id=\"sk-wake\" value=\"07:30\" min=\"05:00\" max=\"10:00\" step=\"300\">\n      <p class=\"hint\">可輸入 05:00–10:00<\/p>\n    <\/div>\n  <\/form>\n\n  <section class=\"card res\" aria-live=\"polite\">\n    <span class=\"h\">最晚要睡著的時間<\/span>\n    <div class=\"big\" id=\"sk-latest\">晚上 9:30<\/div>\n    <p class=\"hours\" id=\"sk-hours\">建議每天睡 9–12 小時<\/p>\n    <p class=\"tip\">這是睡著的時間，記得提早一點上床。<\/p>\n\n    <div class=\"bar\" role=\"img\" aria-label=\"睡眠時間帶\">\n      <div class=\"ex\" id=\"sk-ex\"><\/div>\n      <svg class=\"mark\" id=\"sk-moon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 3a9 9 0 1 0 6 15A7.5 7.5 0 0 1 15 3z\" fill=\"#3b1838\"/><\/svg>\n      <svg class=\"mark\" style=\"left:100%\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"#f6b21b\"/><g stroke=\"#f6b21b\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1\"/><\/g><\/svg>\n    <\/div>\n    <div class=\"labs\"><span id=\"sk-l0\">晚上 6:30<\/span><span class=\"mid\" id=\"sk-l1\">晚上 9:30<\/span><span id=\"sk-l2\">早上 6:30<\/span><\/div>\n\n    <ul class=\"plan\">\n      <li><b id=\"sk-p1\">晚上 8:30<\/b><span>收心準備<small>關掉 3C，讓眼睛休息，洗澡、刷牙<\/small><\/span><\/li>\n      <li><b id=\"sk-p2\">晚上 9:10<\/b><span>上床熄燈<small>說個故事、抱一抱，慢慢放鬆<\/small><\/span><\/li>\n      <li class=\"key\"><b id=\"sk-p3\">晚上 9:30<\/b><span>最晚睡著<\/span><\/li>\n    <\/ul>\n\n    <div class=\"talk\">\n      <div>\n        <span class=\"h\">今晚聊聊<\/span>\n        <p id=\"sk-talk\">今天最開心的一件事是什麼？<\/p>\n        <small>上床後抱一抱，用這題開個頭，每天換一題。<\/small>\n      <\/div>\n      <img class=\"art\" src=\"__BASE__kids-pair.webp\" alt=\"抱著小兔子準備睡覺的哥哥和妹妹\" width=\"440\" height=\"383\">\n    <\/div>\n\n    <div class=\"notes\" id=\"sk-notes\"><\/div>\n    <div class=\"actions\"><button type=\"button\" id=\"sk-copy\">複製結果<\/button><\/div>\n  <\/section>\n\n  <section class=\"card\">\n    <div class=\"sechead\">\n      <div><h2>每日紀錄<\/h2>\n      <p class=\"sub\" id=\"sk-logsub\">每天記下孩子幾點睡著、幾點起床。<\/p><\/div>\n      <img class=\"art\" src=\"__BASE__kid-boy.webp\" alt=\"抱著星星的男孩\" width=\"205\" height=\"320\">\n    <\/div>\n    <div class=\"field\">\n      <label for=\"sk-rdate\">日期（起床那天）<\/label>\n      <input type=\"date\" id=\"sk-rdate\">\n    <\/div>\n    <div class=\"field row\">\n      <div><label for=\"sk-rsleep\">幾點睡著<\/label><input type=\"time\" id=\"sk-rsleep\" step=\"300\"><\/div>\n      <div><label for=\"sk-rwake\">幾點起床<\/label><input type=\"time\" id=\"sk-rwake\" step=\"300\"><\/div>\n    <\/div>\n    <div class=\"field\">\n      <label for=\"sk-rnote\">今晚聊了什麼（選填）<\/label>\n      <input type=\"text\" id=\"sk-rnote\" maxlength=\"60\" placeholder=\"例如：說今天和同學一起盪鞦韆\" autocomplete=\"off\">\n    <\/div>\n    <div class=\"actions\"><button type=\"button\" id=\"sk-rsave\">存入紀錄<\/button><button type=\"button\" class=\"ghost\" id=\"sk-rshare\" hidden>產生今日打卡卡片<\/button><\/div>\n    <p class=\"msg\" id=\"sk-rmsg\" aria-live=\"polite\"><\/p>\n\n    <span class=\"h\" style=\"margin-top:14px\">最近 7 天<\/span>\n    <div class=\"plot\"><div class=\"band\" id=\"sk-band\"><\/div><div class=\"cols\" id=\"sk-cols\"><\/div><\/div>\n    <div class=\"days\" id=\"sk-days\"><\/div>\n    <div class=\"legend\"><span><i style=\"background:var(--deep)\"><\/i>有睡夠<\/span><span><i style=\"background:var(--bar)\"><\/i>還不夠<\/span><span><i style=\"background:var(--yel)\"><\/i>建議時數<\/span><\/div>\n    <div class=\"sum\" id=\"sk-tsum\"><\/div>\n    <ul class=\"list\" id=\"sk-list\"><\/ul>\n  <\/section>\n\n  <section class=\"card\">\n    <div class=\"sechead\">\n      <div><h2>每週成就<\/h2>\n      <p class=\"sub\">每記錄滿 7 天（不需要連續），就能拿到一張電子獎狀和一份睡眠成果報告。<\/p><\/div>\n      <img class=\"art\" src=\"__BASE__kid-girl.webp\" alt=\"抱著星星的女孩\" width=\"235\" height=\"320\">\n    <\/div>\n    <div id=\"sk-prog\"><\/div>\n    <div class=\"badges\" id=\"sk-badges\"><\/div>\n    <ul class=\"weeks\" id=\"sk-weeks\"><\/ul>\n  <\/section>\n\n  <section class=\"card\">\n    <h2>資料保存<\/h2>\n    <p class=\"sub\">所有紀錄只存在這支手機的這個瀏覽器裡，換手機或清除瀏覽器資料就會不見，建議定期備份。<\/p>\n    <div id=\"sk-bkalert\"><\/div>\n    <div class=\"actions\" style=\"justify-content:flex-start;margin-top:0\">\n      <button type=\"button\" id=\"sk-bdl\">下載備份檔<\/button>\n      <button type=\"button\" class=\"ghost\" id=\"sk-bcopy\">複製備份碼<\/button>\n    <\/div>\n    <p class=\"hint\">下載備份檔存在手機，或複製備份碼貼到 LINE 記事本。要還原時，選擇備份檔或把備份碼貼到下面。<\/p>\n    <div class=\"field\" style=\"margin-top:14px\">\n      <label for=\"sk-bin\">匯入備份<\/label>\n      <textarea id=\"sk-bin\" placeholder=\"把備份碼貼在這裡\"><\/textarea>\n      <p class=\"hint\">也可以選擇備份檔：<input type=\"file\" id=\"sk-bfile\" accept=\".json,.txt,application/json,text/plain\"><\/p>\n    <\/div>\n    <div class=\"actions\" style=\"justify-content:flex-start\">\n      <button type=\"button\" class=\"ghost\" id=\"sk-bimport\">匯入<\/button>\n    <\/div>\n    <p class=\"msg\" id=\"sk-bmsg\" aria-live=\"polite\" style=\"text-align:left\"><\/p>\n  <\/section>\n\n  <div class=\"foot\">\n    <span>資料來源：美國睡眠醫學會兒童睡眠時數共識聲明（Journal of Clinical Sleep Medicine, 2016）。<\/span>\n    <span>本工具僅供一般衛教參考，不是醫療建議。孩子若有睡眠困擾，請諮詢醫師。<\/span>\n  <\/div>\n<\/div>\n\n<div class=\"modal\" id=\"sk-modal\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"圖片\">\n  <div class=\"sheet\">\n    <img id=\"sk-mimg\" alt=\"\">\n    <p>按「下載圖片」存起來；如果沒反應，手機請長按圖片儲存或分享。<\/p>\n    <div class=\"actions\"><button type=\"button\" id=\"sk-mdl\">下載圖片<\/button><button type=\"button\" class=\"ghost\" id=\"sk-mclose\">關閉<\/button><\/div>\n  <\/div>\n<\/div>\n\n".split('__BASE__').join(BASE);
function mount(){
  if(window.__skReady||!document.body)return;window.__skReady=true;
  var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&display=swap';document.head.appendChild(l);
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  var box=document.createElement('div');box.id='skapp';box.innerHTML=HTML;
  var spot=document.getElementById('sleep-tool');
  if(spot){spot.appendChild(box)}else{var f=document.querySelector('footer');if(f&&f.parentNode)f.parentNode.insertBefore(box,f);else document.body.appendChild(box)}
  run();
}
function run(){

const $=id=>document.getElementById('sk-'+id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups=[
  {min:3,max:5,lo:10,hi:13,name:'3–5 歲',nap:true},
  {min:6,max:12,lo:9,hi:12,name:'6–12 歲',nap:false},
  {min:13,max:17,lo:8,hi:10,name:'13–17 歲',nap:false}
];
const grp=a=>groups.find(x=>a>=x.min&&a<=x.max)||groups[1];
const TITLES=['好眠小新手','規律小達人','夢鄉探險家','月亮守護者','好眠小冠軍'];
const TALK_YOUNG=['今天最開心的事是什麼？','今天跟誰一起玩？玩了什麼？','今天吃到最好吃的東西是什麼？','如果你可以變成一種動物，你想當什麼？','今天有沒有不開心的時候？','你最喜歡家裡的哪個地方？','今天你幫忙做了什麼事？','今天看到最漂亮的顏色是什麼？','你今晚想夢到什麼？','如果你的玩具會說話，它會說什麼？','今天有沒有好笑的事？','你最喜歡和爸爸媽媽一起做什麼？','如果你會飛，你想飛去哪裡？','今天學會了什麼新東西？','你覺得月亮晚上在做什麼？','今天有沒有抱抱誰？','你最喜歡哪一本故事書？為什麼？','明天最想做什麼？','如果有一支魔法棒，你想變出什麼？','今天在外面看到了什麼？','你的好朋友是誰？他哪裡最好？','今天有沒有很勇敢的時候？','你最喜歡聽什麼聲音？','如果今天是一個顏色，會是什麼顏色？','你覺得你的布偶今天做了什麼？','今天吃了什麼水果？','你長大想做什麼？','今天有沒有跟別人說謝謝？跟誰說？','你喜歡下雨天還是晴天？為什麼？','今天最想給誰一個大大的抱抱？'];
const TALK_OLD=['今天最開心的一件事是什麼？','今天有沒有一件事讓你覺得有點難？','今天有沒有幫助別人，或被別人幫忙？','你最想跟誰說謝謝？為什麼？','如果明天可以變成一種動物，你想當什麼？','今天學到最有趣的東西是什麼？','如果今天可以重來一件事，你會改什麼？','最近有沒有什麼事讓你一直在想？','你覺得自己最近哪裡進步了？','如果有一天不用上學，你想怎麼過？','今天有沒有好笑的事？','你最近最喜歡的一首歌或一部卡通是什麼？','如果可以擁有一種超能力，你想要什麼？','今天班上有發生什麼特別的事嗎？','你覺得好朋友最重要的是什麼？','最近有沒有想學的新東西？','你希望爸爸媽媽多陪你做什麼？','今天有沒有讓你覺得很驕傲的時候？','如果可以去任何地方旅行，你想去哪裡？','你最喜歡自己的哪一點？','今天有沒有人讓你不開心？你怎麼處理？','如果你是老師，你會怎麼上課？','長大後想做什麼？為什麼？','你覺得今天的自己可以打幾分？','最近有沒有覺得很累的時候？','你最喜歡家裡的哪個時刻？','這個週末你最想做什麼？','如果可以發明一樣東西，你想發明什麼？','今天有沒有看到讓你覺得很美的東西？','明天最期待的一件事是什麼？'];
const talkFor=(a,ds)=>{const t=ds?pd(ds):new Date(),n=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5),L=a<=5?TALK_YOUNG:TALK_OLD;return L[n%L.length]};
const titleOf=w=>TITLES[Math.min(w,TITLES.length)-1];
const mod=m=>((m%1440)+1440)%1440;
const toMin=t=>{const [h,m]=String(t||'0:0').split(':').map(Number);return (h||0)*60+(m||0)};
const pad=n=>String(n).padStart(2,'0');
const hhmm=m=>{m=mod(m);return pad(Math.floor(m/60))+':'+pad(m%60)};
const label=m=>{m=mod(m);const h=Math.floor(m/60),mm=pad(m%60);
  const p=h<5?'凌晨':h<11?'早上':h<13?'中午':h<18?'下午':'晚上';
  return `${p} ${h%12===0?12:h%12}:${mm}`};
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const md=s=>{const d=pd(s);return `${d.getMonth()+1}/${d.getDate()}`};
const WD='日一二三四五六';
const dur=r=>mod(toMin(r.w)-toMin(r.s))/60;
const fmtH=h=>(Math.round(h*10)/10).toString();
const today=()=>ds(new Date());

/* ---------- storage ---------- */
const KEY='sleepkids_v1';
let S=null;
const reDate=/^\d{4}-\d\d-\d\d$/, reTime=/^\d\d:\d\d$/;
function clean(o){
  if(!o||!Array.isArray(o.kids)||!o.kids.length)return null;
  const kids=o.kids.slice(0,10).map((k,i)=>{
    const recs={};
    if(k&&k.recs&&typeof k.recs==='object')for(const d in k.recs){const r=k.recs[d];
      if(reDate.test(d)&&r&&reTime.test(r.s)&&reTime.test(r.w)){recs[d]={s:r.s,w:r.w};if(r.n)recs[d].n=String(r.n).slice(0,60)}}
    const age=Math.min(17,Math.max(3,parseInt(k&&k.age,10)||7));
    return {id:String(k&&k.id||'k'+Date.now()+i).slice(0,30),name:String(k&&k.name||'').slice(0,10),age,
      wake:reTime.test(k&&k.wake)?k.wake:'07:30',recs};
  });
  const cur=kids.find(k=>k.id===o.cur)?o.cur:kids[0].id;
  return {cur,kids,bk:+o.bk||0};
}
function load(){
  try{S=clean(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){S=null}
  if(!S){let old={};try{old=JSON.parse(localStorage.getItem('sleepcalc')||'{}')}catch(e){}
    S={cur:'k1',bk:0,kids:[{id:'k1',name:'',age:Math.min(17,Math.max(3,+old.age||7)),wake:reTime.test(old.wake)?old.wake:'07:30',recs:{}}]}}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const kid=()=>S.kids.find(k=>k.id===S.cur);
const kname=k=>k.name.trim()||'寶貝';
const total=()=>S.kids.reduce((n,k)=>n+Object.keys(k.recs).length,0);

/* ---------- kids ---------- */
function renderKids(){
  $('kids').innerHTML=S.kids.map(k=>`<button type="button" class="chip" data-id="${esc(k.id)}" aria-pressed="${k.id===S.cur}">${esc(kname(k))}</button>`).join('')
    +(S.kids.length<10?'<button type="button" class="chip" id="sk-kadd">＋ 新增孩子</button>':'');
}
$('kids').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='sk-kadd'){
    const blank=S.kids.find(k=>!k.name.trim()&&!Object.keys(k.recs).length);
    if(blank){S.cur=blank.id;save();renderAll();$('kname').focus();$('kmsg').textContent='已經有一位還沒取名的孩子，請先在這裡填好名字。';return}
    const id='k'+Date.now();S.kids.push({id,name:'',age:7,wake:'07:30',recs:{}});S.cur=id;save();renderAll();$('kname').focus();$('kmsg').textContent='已新增，請先填孩子的名字。';return}
  if(b.dataset.id){S.cur=b.dataset.id;save();renderAll()}
});

/* ---------- calculator ---------- */
const age=$('age'), wake=$('wake');
age.innerHTML=Array.from({length:15},(_,i)=>i+3).map(a=>`<option value="${a}">${a} 歲</option>`).join('');
let text='';
function calc(){
  const k=kid(), g=grp(k.age);
  const w=Math.min(Math.max(toMin(k.wake),300),600);
  return {k,g,w,latest:w-g.lo*60,earliest:w-g.hi*60};
}
function renderCalc(){
  const {k,g,w,latest,earliest}=calc();
  $('kname').value=k.name; age.value=String(k.age); wake.value=k.wake;
  const pct=(g.hi-g.lo)/g.hi*100;
  $('latest').textContent=label(latest);
  $('hours').textContent=`建議每天睡 ${g.lo}–${g.hi} 小時${g.nap?'（含午睡）':''}`;
  $('ex').style.width=pct+'%';
  $('moon').style.left=pct+'%';
  $('l0').textContent=label(earliest);
  $('l1').textContent=label(latest);$('l1').style.left=pct+'%';
  $('l2').textContent=label(w);
  $('p1').textContent=label(latest-60);
  $('p2').textContent=label(latest-20);
  $('p3').textContent=label(latest);
  const q=talkFor(k.age);$('talk').textContent=q;
  $('notes').innerHTML=(g.nap
    ?'<p>3–5 歲的建議時數包含午睡。如果孩子白天會午睡，晚上可以少睡一點。</p>'
    :`<p>${g.name}的建議時數是一整天的總和，這個年紀多數孩子在晚上睡足就夠了。</p>`);
  text=`${k.name.trim()?k.name.trim()+'，':''}${k.age} 歲，上學日 ${label(w)} 起床\n建議每天睡 ${g.lo}–${g.hi} 小時${g.nap?'（含午睡）':''}\n${label(latest-60)} 收心準備（關 3C）\n${label(latest-20)} 上床熄燈\n最晚 ${label(latest)} 要睡著\n今晚聊聊：${q}\n資料來源：美國睡眠醫學會兒童睡眠時數共識（2016）\n— 科學媽媽 Bonnie`;
}
$('kname').addEventListener('input',()=>{kid().name=$('kname').value.slice(0,10);save();renderKids();renderWeeks()});
age.addEventListener('change',()=>{kid().age=+age.value;save();renderCalc();renderLog();renderWeeks()});
wake.addEventListener('input',()=>{if(reTime.test(wake.value)){kid().wake=wake.value;save();renderCalc();fillRec()}});
$('f').addEventListener('submit',e=>e.preventDefault());
const btn=$('copy');
btn.addEventListener('click',()=>{
  const done=()=>{btn.textContent='已複製 ✓';setTimeout(()=>btn.textContent='複製結果',2000)};
  try{navigator.clipboard.writeText(text).then(done,()=>{btn.textContent='請手動複製'})}catch(e){btn.textContent='請手動複製'}
});

/* ---------- passbook ---------- */
function fillRec(){
  const k=kid(), d=$('rdate').value, r=k.recs[d], {latest}=calc();
  $('rsleep').value=r?r.s:hhmm(latest);
  $('rwake').value=r?r.w:k.wake;
  $('rshare').hidden=!r;
  $('rnote').value=r&&r.n?r.n:'';
  $('rsave').textContent=r?'更新紀錄':'存入紀錄';
}
$('rdate').addEventListener('change',()=>{$('rmsg').textContent='';fillRec()});
$('rsave').addEventListener('click',()=>{
  const d=$('rdate').value, s=$('rsleep').value, w=$('rwake').value, m=$('rmsg');
  if(!reDate.test(d)||!reTime.test(s)||!reTime.test(w)){m.textContent='請填好日期和時間。';return}
  if(d>today()){m.textContent='還不能記錄未來的日子喔。';return}
  const h=dur({s,w});
  if(h<3||h>16){m.textContent=`算起來睡了 ${fmtH(h)} 小時，時間好像不太對，請再確認一下。`;return}
  const k=kid(), before=Object.keys(k.recs).length, had=!!k.recs[d];
  const note=$('rnote').value.trim().slice(0,60);k.recs[d]=note?{s,w,n:note}:{s,w};save();
  const n=Object.keys(k.recs).length;
  m.textContent=`已記錄：${md(d)} 睡了 ${fmtH(h)} 小時`+(!had&&n%7===0?`，解鎖第 ${n/7} 週獎狀！`:'')+(had?'，可以按「產生今日打卡卡片」分享喔！':'');
  renderLog();renderWeeks();renderBackup();fillRec();
  if(!had)$('rshare').click();
});
$('list').addEventListener('click',e=>{
  const b=e.target.closest('button[data-del]');if(!b)return;
  if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='確定刪除？';return}
  delete kid().recs[b.dataset.del];save();renderLog();renderWeeks();renderBackup();fillRec();
});
function renderLog(){
  const k=kid(), g=grp(k.age), t=pd(today());
  $('logsub').textContent=`每天記下${kname(k)}幾點睡著、幾點起床。`;
  const days=[];for(let i=6;i>=0;i--){const d=new Date(t);d.setDate(t.getDate()-i);days.push(ds(d))}
  const hs=days.map(d=>k.recs[d]?dur(k.recs[d]):null);
  const max=Math.max(g.hi+2,...hs.filter(h=>h!=null).map(h=>Math.ceil(h)));
  $('band').style.bottom=(g.lo/max*100)+'%';$('band').style.height=((g.hi-g.lo)/max*100)+'%';
  $('cols').innerHTML=hs.map(h=>h==null?'<div class="col"><span class="none">—</span></div>'
    :`<div class="col"><span class="v">${fmtH(h)}</span><div class="b${h>=g.lo?' ok':''}" style="height:${h/max*100}%"></div></div>`).join('');
  $('days').innerHTML=days.map(d=>`<span><b>${WD[pd(d).getDay()]}</b>${md(d)}</span>`).join('');
  const got=hs.filter(h=>h!=null);
  $('tsum').innerHTML=got.length
    ?`這 7 天記錄了 <b>${got.length}</b> 天，平均每天睡 <b>${fmtH(got.reduce((a,b)=>a+b,0)/got.length)}</b> 小時，有 <b>${got.filter(h=>h>=g.lo).length}</b> 天睡夠 ${g.lo} 小時。`
      +(g.nap?'<br><small>這裡只計算晚上睡眠，有午睡的話一天總時數會更多。</small>':'')
    :'這 7 天還沒有紀錄，從今天開始記吧！';
  const all=Object.keys(k.recs).sort().reverse().slice(0,7);
  $('list').innerHTML=all.map(d=>{const r=k.recs[d];
    return `<li><span>${md(d)}（${WD[pd(d).getDay()]}）${label(toMin(r.s))} → ${label(toMin(r.w))}，${fmtH(dur(r))} 小時${r.n?`<small>聊了：${esc(r.n)}</small>`:''}</span><button type="button" data-del="${d}">刪除</button></li>`}).join('');
}

/* ---------- weekly rewards ---------- */
function weekData(k,wi){
  const g=grp(k.age), dates=Object.keys(k.recs).sort().slice(wi*7,wi*7+7);
  const recs=dates.map(d=>({d,h:dur(k.recs[d])}));
  const avg=recs.reduce((a,r)=>a+r.h,0)/recs.length;
  return {name:kname(k),w:wi+1,title:titleOf(wi+1),recs,from:md(dates[0]),to:md(dates[dates.length-1]),
    avg:fmtH(avg),ok:recs.filter(r=>r.h>=g.lo).length,lo:g.lo,hi:g.hi,nap:g.nap};
}
function renderWeeks(){
  const k=kid(), n=Object.keys(k.recs).length, weeks=Math.floor(n/7), left=7-n%7;
  $('prog').innerHTML=`<span class="h">已記錄 ${n} 天，再 ${left} 天解鎖第 ${weeks+1} 週獎狀</span>`
    +`<div class="dots">${Array.from({length:7},(_,i)=>`<i class="${i<n%7?'on':''}"></i>`).join('')}</div>`;
  $('badges').innerHTML=TITLES.map((t,i)=>`<div class="badge${weeks>i?'':' lock'}"><b>${t}</b>${i<TITLES.length-1?`第 ${i+1} 週`:`第 ${i+1} 週起`}</div>`).join('');
  const items=[];for(let i=weeks-1;i>=0;i--){const d=weekData(k,i);
    items.push(`<li><b>第 ${d.w} 週・${esc(d.title)}</b><br><small>${d.from}–${d.to}，平均 ${d.avg} 小時，${d.ok} 天睡夠</small>
    <div class="actions"><button type="button" class="sm" data-img="cert" data-w="${i}">電子獎狀</button><button type="button" class="sm ghost" data-img="report" data-w="${i}">成果報告</button></div></li>`)}
  $('weeks').innerHTML=items.length?items.join(''):'';
  if(!items.length)$('weeks').innerHTML='<li class="empty" style="background:transparent;padding:0">記滿 7 天後，獎狀和成果報告會出現在這裡。</li>';
}
$('weeks').addEventListener('click',e=>{const b=e.target.closest('button[data-img]');if(b)showImage(b.dataset.img,+b.dataset.w,b)});

/* ---------- images ---------- */
const F=(w,s)=>`${w} ${s}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif`;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function fit(c,t,w,size,maxW){let s=size;c.font=F(w,s);while(c.measureText(t).width>maxW&&s>20){s-=2;c.font=F(w,s)}return s}
function txt(c,t,x,y,w,s,col,al){c.font=F(w,s);c.fillStyle=col;c.textAlign=al||'center';c.fillText(t,x,y)}
let bunnyP=null;
const getBunny=()=>bunnyP||(bunnyP=new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=document.querySelector('#skapp .bunny').src}));
const stamp=()=>{const d=new Date();return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}`};
function drawReport(c,d,img){
  c.fillStyle='#fdf3ee';c.fillRect(0,0,1080,1350);
  c.font=F(700,34);const bw=c.measureText('科學媽媽 Bonnie').width;
  c.fillStyle='#d3bdee';rr(c,72,122,bw,10,4);c.fill();
  txt(c,'科學媽媽 Bonnie',72,112,700,34,'#3b1838','left');
  const ttl=`${d.name} 的睡眠成果報告`;const s=fit(c,ttl,900,62,690);txt(c,ttl,72,212,900,s,'#3b1838','left');
  txt(c,`第 ${d.w} 週・${d.from} – ${d.to}`,72,268,500,34,'#6e4f74','left');
  if(img){const w=240,h=w*img.naturalHeight/img.naturalWidth;c.drawImage(img,800,30,w,h)}
  const stats=[['平均睡眠',d.avg,'小時'],['睡夠天數',String(d.ok),'／ 7 天'],['建議時數',`${d.lo}–${d.hi}`,'小時']];
  stats.forEach((st,i)=>{const x=72+i*320;c.fillStyle='#eadff6';rr(c,x,320,296,200,32);c.fill();
    txt(c,st[0],x+148,380,500,28,'#6e4f74');txt(c,st[1],x+148,462,900,64,'#3b1838');txt(c,st[2],x+148,500,500,26,'#6e4f74')});
  c.fillStyle='#f3ecfb';rr(c,72,560,936,540,32);c.fill();c.strokeStyle='#d2c0ea';c.lineWidth=2;c.stroke();
  txt(c,'這週每天的睡眠時數',112,620,700,32,'#3b1838','left');
  const x0=150,x1=968,top=680,bot=1010,max=Math.max(d.hi+2,...d.recs.map(r=>Math.ceil(r.h)));
  const Y=h=>bot-h/max*(bot-top);
  c.fillStyle='rgba(251,231,154,.85)';c.fillRect(x0,Y(d.hi),x1-x0,Y(d.lo)-Y(d.hi));
  txt(c,`${d.hi}h`,x0-14,Y(d.hi)+9,500,24,'#6e4f74','right');txt(c,`${d.lo}h`,x0-14,Y(d.lo)+9,500,24,'#6e4f74','right');
  c.strokeStyle='#d2c0ea';c.beginPath();c.moveTo(x0,bot);c.lineTo(x1,bot);c.stroke();
  const slot=(x1-x0)/7;
  d.recs.forEach((r,i)=>{const cx=x0+slot*i+slot/2,bwid=slot*.52,y=Y(r.h);
    c.fillStyle=r.h>=d.lo?'#8e6cc8':'#d3bdee';rr(c,cx-bwid/2,y,bwid,bot-y,12);c.fill();
    txt(c,fmtH(r.h),cx,y-14,700,26,'#3b1838');txt(c,md(r.d),cx,bot+44,500,24,'#6e4f74')});
  const msg=d.ok>=6?'太棒了，這週幾乎每天都睡飽了！':d.ok>=4?'做得很好，再多睡飽幾天會更棒！':'睡眠時間還可以再多一點，下週一起加油！';
  txt(c,msg,540,1170,900,s>50?40:38,'#3b1838');
  if(d.nap)txt(c,'這裡只計算晚上睡眠，有午睡的話一天總時數會更多',540,1222,400,26,'#6e4f74');
  txt(c,'依據：美國睡眠醫學會兒童睡眠時數共識（2016）　科學媽媽 Bonnie',540,1296,400,24,'#6e4f74');
}
function drawCert(c,d,img){
  c.fillStyle='#fdf3ee';c.fillRect(0,0,1080,1350);
  c.lineWidth=10;c.strokeStyle='#d3bdee';rr(c,40,40,1000,1270,48);c.stroke();
  c.fillStyle='#f8f3fd';rr(c,72,72,936,1206,32);c.fill();c.lineWidth=3;c.strokeStyle='#d2c0ea';c.stroke();
  txt(c,'科學媽媽 Bonnie',540,170,700,34,'#6e4f74');
  txt(c,'好眠獎狀',540,310,900,118,'#3b1838');
  if(img){let w=300,h=w*img.naturalHeight/img.naturalWidth;if(h>270){h=270;w=h*img.naturalWidth/img.naturalHeight}c.drawImage(img,540-w/2,355,w,h)}
  txt(c,'頒給',540,705,500,38,'#6e4f74');
  const ns=fit(c,d.name,900,96,760);const tw=c.measureText(d.name).width;
  c.fillStyle='#fbe79a';rr(c,540-tw/2-36,735,tw+72,128,64);c.fill();
  txt(c,d.name,540,800+ns*.38,900,ns,'#3b1838');
  const l1=`完成第 ${d.w} 週睡眠紀錄（${d.from}–${d.to}）`;txt(c,l1,540,950,500,fit(c,l1,500,40,840),'#3b1838');
  const l2=`榮獲「${d.title}」`;txt(c,l2,540,1045,900,fit(c,l2,900,60,840),'#3b1838');
  txt(c,`這週平均每天睡 ${d.avg} 小時`,540,1115,500,34,'#6e4f74');
  txt(c,`科學媽媽 Bonnie 頒發　${stamp()}`,540,1225,400,28,'#6e4f74');
}
let lastName='sleep.png';
const openM=()=>{$('modal').hidden=false;$('mclose').focus()};
async function showImage(kind,wi,b){
  const k=kid(), d=weekData(k,wi), old=b.textContent;b.textContent='製作中…';b.disabled=true;
  try{
    const sample=`${d.name}${d.title}科學媽媽好眠獎狀頒給完成第週睡眠紀錄榮獲這平均每天睡小時發的成果報告夠數建議時太棒了乎都飽做得很再多幾會更還可以點一起加油下裡只計算晚上有午總依據美國醫學兒童共識`+'0123456789–／（）「」：，！./';
    try{await Promise.all([400,500,700,900].map(w=>document.fonts.load(F(w,40),sample)))}catch(e){}
    const img=await getBunny();
    const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const c=cv.getContext('2d');
    const draw=im=>kind==='cert'?drawCert(c,d,im):drawReport(c,d,im);
    draw(img);let url;
    try{url=cv.toDataURL('image/png')}catch(e){draw(null);url=cv.toDataURL('image/png')}
    lastName=`${d.name}-第${d.w}週-${kind==='cert'?'好眠獎狀':'睡眠成果報告'}.png`;
    $('mimg').src=url;$('mimg').alt=kind==='cert'?`${d.name} 第 ${d.w} 週好眠獎狀`:`${d.name} 第 ${d.w} 週睡眠成果報告`;
    $('modal').hidden=false;$('mclose').focus();
  }catch(e){b.textContent='製作失敗，請再試一次';setTimeout(()=>{b.textContent=old},2000);b.disabled=false;return}
  b.textContent=old;b.disabled=false;
}

/* ---------- daily share card ---------- */
const loadImg=sel=>new Promise(r=>{const el=document.querySelector(sel);if(!el||!el.src)return r(null);const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=el.src});
function wrap(c,t,maxW){const out=[];let line='';for(const ch of t){if(c.measureText(line+ch).width>maxW&&line&&!'，。！？、：；）」』,.!?'.includes(ch)){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out}
const HF=(s)=>`400 ${s}px "Huninn","Noto Sans TC","PingFang TC",sans-serif`;
function drawImgH(c,im,x,y,h,align){if(!im)return 0;const w=h*im.naturalWidth/im.naturalHeight;c.drawImage(im,align==='right'?x-w:x,y,w,h);return w}
function drawDay(c,d,im){
  c.fillStyle='#fdf3ee';c.fillRect(0,0,1080,1920);
  // header
  const bw=drawImgH(c,im.brand,90,110,56);
  if(bw){c.fillStyle='#d3bdee';rr(c,90,176,bw,10,4);c.fill()}else txt(c,'科學媽媽 Bonnie',90,160,700,44,'#3b1838','left');
  if(!drawImgH(c,im.title,90,215,150))txt(c,'睡眠存摺',90,340,900,130,'#3b1838','left');
  if(im.bunny){const w=330,h=w*im.bunny.naturalHeight/im.bunny.naturalWidth;c.drawImage(im.bunny,1080-60-w,70,w,h)}
  // main panel
  c.fillStyle='#eadff6';rr(c,70,430,940,600,48);c.fill();
  const t1=`${d.name} 的第 ${d.n} 天`;txt(c,t1,130,530,900,fit(c,t1,900,64,820),'#3b1838','left');
  txt(c,d.dateLabel,130,592,500,36,'#6e4f74','left');
  c.font=F(900,210);const hw=c.measureText(d.hours).width;
  txt(c,d.hours,130,820,900,210,'#3b1838','left');txt(c,'小時',130+hw+18,820,700,56,'#3b1838','left');
  txt(c,`${d.sleep} 睡著 → ${d.wake} 起床`,130,890,500,36,'#3b1838','left');
  const tag=d.ok?'有睡夠，好棒！':'差一點點，今晚早點睡';
  c.font=F(700,36);const tw=c.measureText(tag).width;
  c.fillStyle=d.ok?'#fbe79a':'#ffffff';rr(c,130,925,tw+64,72,36);c.fill();
  txt(c,tag,162,974,700,36,'#3b1838','left');
  // progress
  c.fillStyle='#ffffff';rr(c,70,1070,940,200,40);c.fill();
  txt(c,d.prog,130,1150,700,42,'#3b1838','left');
  for(let i=0;i<7;i++){const x=130+i*118;c.fillStyle=i<d.dots?'#8e6cc8':'#f3ecfb';rr(c,x,1188,100,26,13);c.fill();if(i>=d.dots){c.strokeStyle='#d2c0ea';c.lineWidth=2;c.stroke()}}
  // talk
  c.fillStyle='#ffffff';rr(c,70,1310,940,440,40);c.fill();c.setLineDash([16,12]);c.strokeStyle='#d3bdee';c.lineWidth=4;c.stroke();c.setLineDash([]);
  txt(c,'今晚聊聊',130,1385,500,34,'#6e4f74','left');
  const artW=im.pair?260:0;
  if(im.pair){const h=artW*im.pair.naturalHeight/im.pair.naturalWidth;c.drawImage(im.pair,1010-40-artW,1750-30-h,artW,h)}
  c.font=HF(48);let y=1455;for(const l of wrap(c,d.q,940-120-artW-20).slice(0,3)){txt(c,l,130,y,400,48,'#3b1838','left');c.font=HF(48);y+=66}
  if(d.note){c.font=HF(38);y+=14;const ls=wrap(c,'孩子說：'+d.note,940-120-artW-20).slice(0,3);for(const l of ls){c.font=HF(38);c.fillStyle='#6e4f74';c.textAlign='left';c.fillText(l,130,y);y+=54}}
  // footer
  txt(c,'#睡眠存摺',90,1835,900,44,'#3b1838','left');
  txt(c,'科學媽媽 Bonnie',990,1835,700,34,'#6e4f74','right');
  txt(c,'bonnie-sleep.github.io/sleep',990,1880,500,28,'#6e4f74','right');
}
$('rshare').addEventListener('click',async()=>{
  const b=$('rshare'), k=kid(), ds=$('rdate').value, r=k.recs[ds];if(!r)return;
  const old=b.textContent;b.textContent='製作中…';b.disabled=true;
  try{
    const g=grp(k.age), dates=Object.keys(k.recs).sort(), n=dates.indexOf(ds)+1, h=dur(r), rem=n%7;
    const d={name:kname(k),n,dateLabel:`${md(ds)}（${WD[pd(ds).getDay()]}）`,hours:fmtH(h),sleep:label(toMin(r.s)),wake:label(toMin(r.w)),ok:h>=g.lo,
      dots:rem===0?7:rem,prog:rem===0?`完成第 ${n/7} 週，拿到好眠獎狀！`:`再 ${7-rem} 天，拿到第 ${Math.ceil(n/7)} 週獎狀`,q:talkFor(k.age,ds),note:r.n||''};
    const sample=`${d.name}${d.q}${d.note}的第天睡著起床小時有夠好棒差一點點今晚早再拿到週獎狀完成眠聊說孩子科學媽存摺`+'0123456789：，！？（）→#/.';
    try{await Promise.all([document.fonts.load(F(900,40),sample),document.fonts.load(F(700,40),sample),document.fonts.load(F(500,40),sample),document.fonts.load(HF(40),sample)])}catch(e){}
    const im={brand:await loadImg('.top .brand img'),title:await loadImg('.top h1 img'),bunny:await loadImg('.top .bunny'),pair:await loadImg('.talk .art')};
    const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const c=cv.getContext('2d');
    drawDay(c,d,im);let url;
    try{url=cv.toDataURL('image/png')}catch(e){drawDay(c,d,{});url=cv.toDataURL('image/png')}
    lastName=`${d.name}-睡眠存摺第${n}天.png`;
    $('mimg').src=url;$('mimg').alt=`${d.name} 睡眠存摺第 ${n} 天打卡卡片`;openM();
  }catch(e){b.textContent='製作失敗，請再試一次';setTimeout(()=>{b.textContent=old},2000);b.disabled=false;return}
  b.textContent=old;b.disabled=false;
});

const dl=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
$('mdl').addEventListener('click',()=>{const s=$('mimg').src;if(!s)return;fetch(s).then(r=>r.blob()).then(b=>dl(b,lastName)).catch(()=>{$('mdl').textContent='請長按圖片儲存'})});
$('bdl').addEventListener('click',()=>{const code=JSON.stringify({app:'sleepkids',v:1,cur:S.cur,kids:S.kids});
  try{dl(new Blob([code],{type:'application/json'}),`睡眠存摺備份-${today()}.json`);S.bk=total();save();renderBackup();$('bmsg').textContent='已下載備份檔，請留意存到哪個資料夾。'}catch(e){$('bmsg').textContent='無法下載，請改用「複製備份碼」。'}});
const closeM=()=>{$('modal').hidden=true};
$('mclose').addEventListener('click',closeM);
$('modal').addEventListener('click',e=>{if(e.target.id==='sk-modal')closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeM()});

/* ---------- backup ---------- */
function renderBackup(){
  const n=total();
  $('bkalert').innerHTML=n-S.bk>=7?`<div class="alert">已經新增 ${n-S.bk} 筆紀錄還沒備份，建議現在備份一次。</div>`:'';
}
$('bcopy').addEventListener('click',()=>{
  const code=JSON.stringify({app:'sleepkids',v:1,cur:S.cur,kids:S.kids}), m=$('bmsg'), b=$('bcopy');
  const ok=()=>{S.bk=total();save();renderBackup();m.textContent='已複製備份碼，請貼到 LINE 記事本或傳給自己保存。';b.textContent='已複製 ✓';setTimeout(()=>b.textContent='複製備份碼',2000)};
  const fail=()=>{$('bin').value=code;$('bin').select();m.textContent='無法自動複製，備份碼已放在下方框裡，請全選後手動複製。'};
  try{navigator.clipboard.writeText(code).then(ok,fail)}catch(e){fail()}
});
$('bfile').addEventListener('change',()=>{const f=$('bfile').files[0];if(!f)return;
  f.text().then(t=>{$('bin').value=t;$('bmsg').textContent='已讀取檔案，按「匯入」完成還原。'},()=>{$('bmsg').textContent='讀不到這個檔案。'})});
$('bimport').addEventListener('click',()=>{
  const b=$('bimport'), m=$('bmsg');let o=null;
  try{o=clean(JSON.parse($('bin').value.trim()))}catch(e){o=null}
  if(!o){m.textContent='備份碼好像不完整，請確認有整段貼上。';b.dataset.ok='';return}
  if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='確定匯入？';m.textContent=`備份裡有 ${o.kids.length} 位孩子的資料。匯入會取代這支手機上目前所有紀錄，再按一次確定。`;return}
  o.bk=o.kids.reduce((n,k)=>n+Object.keys(k.recs).length,0);S=o;save();
  b.dataset.ok='';b.textContent='匯入';$('bin').value='';m.textContent='匯入完成！';renderAll();
});
$('kdel').addEventListener('click',()=>{
  const b=$('kdel'), k=kid(), n=Object.keys(k.recs).length;
  if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='確定刪除？';$('kmsg').textContent=n?`會刪除「${kname(k)}」和 ${n} 筆睡眠紀錄，刪除後無法復原。再按一次「確定刪除？」。`:`要刪除「${kname(k)}」嗎？再按一次「確定刪除？」。`;return}
  const gone=kname(k);
  S.kids=S.kids.filter(x=>x.id!==k.id);
  if(!S.kids.length)S.kids=[{id:'k'+Date.now(),name:'',age:7,wake:'07:30',recs:{}}];
  S.cur=S.kids[0].id;S.bk=Math.min(S.bk,total());save();renderAll();$('kmsg').textContent=`已刪除「${gone}」。`;
});

function renderAll(){
  for(const id of ['kdel','bimport']){const b=$(id);b.dataset.ok=''}
  $('kdel').textContent='刪除';$('bimport').textContent='匯入';$('kmsg').textContent='';
  renderKids();renderCalc();renderLog();renderWeeks();renderBackup();fillRec();
}
load();
$('rdate').value=today();$('rdate').max=today();
renderAll();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
