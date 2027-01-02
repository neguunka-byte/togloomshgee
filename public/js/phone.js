// 📱 Нүүр дэлгэц: апп-ууд дэлгэц дээр шууд (start.js-ийн дараа ачаална)
(()=>{
const crown='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 58L17 24l19 13 14-25 14 25 19-13-7 34Z" fill="#ffd23a" stroke="#a86400" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="22" r="5" fill="#ffe89a"/><circle cx="50" cy="11" r="5" fill="#ffe89a"/><circle cx="83" cy="22" r="5" fill="#ffe89a"/><rect x="24" y="63" width="52" height="9" rx="4" fill="#ffd23a" stroke="#a86400" stroke-width="3"/><text x="50" y="91" text-anchor="middle" font-family="Rubik,system-ui" font-weight="900" font-size="17" fill="#fff">ТОГЛООМ</text></svg>';
const isle='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="76" cy="22" r="13" fill="#ffe27a"/><path d="M50 64L66 30h9l17 34Z" fill="#6a4a5e"/><path d="M66 30h9l4 8-5-3-4 6-6-4Z" fill="#ff7a1a"/><ellipse cx="46" cy="70" rx="42" ry="14" fill="#f2d48c"/><ellipse cx="46" cy="66" rx="33" ry="10" fill="#5cbf52"/><path d="M29 66q-1-19 6-31h6q-8 14-5 31Z" fill="#8a5a30"/><g fill="#2f9e4a"><path d="M38 36q-17-9-29 4 16-4 29-4Z"/><path d="M38 36q-4-19-22-18 15 5 22 18Z"/><path d="M38 36q9-18 27-13-17 2-27 13Z"/><path d="M38 36q18-3 24 13-11-11-24-13Z"/></g><circle cx="56" cy="61" r="9" fill="#ff5a3c"/><path d="M56 52q2-7 9-7-2 7-9 7Z" fill="#3fb85a"/><circle cx="53" cy="58" r="2.5" fill="#fff9"/><path d="M0 82q13-8 25 0t25 0 25 0 25 0v18H0Z" fill="#1c8fd6"/><path d="M0 91q13-7 25 0t25 0 25 0 25 0v9H0Z" fill="#1565b0"/></svg>';
const gun='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="42" r="30" fill="none" stroke="#fff" stroke-width="5"/><path d="M50 4v20M50 60v20M12 42h20M68 42h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="42" r="5" fill="#ffd23a"/><path d="M20 72h56v9H52l-4 15H35l3-15H20Z" fill="#1c1f33" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
const soon='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 20h40M30 80h40" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M35 22q0 18 15 28-15 10-15 28h30q0-18-15-28 15-10 15-28Z" fill="#ffffff33" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M41 74q2-10 9-13 7 3 9 13Z" fill="#ffd23a"/></svg>';
// Аавын тоглоом: сахалтай, нүдний шилтэй удирдлага
const dad='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M26 20h48q15 0 18 18l4 22q2 14-9 14-7 0-12-9l-3-5H28l-3 5q-5 9-12 9-11 0-9-14l4-22q3-18 18-18Z" fill="#fff"/><path d="M26 20h48q15 0 18 18l1 6H7l1-6q3-18 18-18Z" fill="#dff7e6"/><g fill="#bfe9ff" stroke="#16324a" stroke-width="4"><circle cx="35" cy="36" r="10"/><circle cx="65" cy="36" r="10"/></g><path d="M45 35q5-4 10 0" fill="none" stroke="#16324a" stroke-width="4"/><g fill="#16324a"><circle cx="36" cy="37" r="3.5"/><circle cx="64" cy="37" r="3.5"/><path d="M50 50q-9-6-16 0-5 4-11 1 5 10 16 9 7-1 11-5 4 4 11 5 11 1 16-9-6 3-11-1-7-6-16 0Z"/></g></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>
#phone{position:fixed;inset:0;z-index:6;display:flex;flex-direction:column;overflow:auto;color:#fff;font-family:Rubik,system-ui,sans-serif;background:radial-gradient(circle at 15% 20%,#ff7ac6cc,transparent 45%),radial-gradient(circle at 90% 55%,#33e0d0bb,transparent 45%),radial-gradient(circle at 20% 95%,#ffb347aa,transparent 45%),linear-gradient(160deg,#2b3bb8,#6a2fa8 55%,#1c1f5e)}
#phone[hidden],#tophone[hidden]{display:none}
#phone .clk{text-align:center;margin:clamp(24px,7vh,80px) 0 clamp(20px,5vh,56px);text-shadow:0 3px 14px #0006}#phone .clk b{display:block;font-size:66px;line-height:1;font-weight:800}#phone .clk small{font-size:15px;font-weight:600}
#phone .apps{display:grid;grid-template-columns:repeat(auto-fit,100px);justify-content:center;gap:24px 14px;padding:0 14px;width:100%;max-width:700px;margin:0 auto;box-sizing:border-box}
#phone button{background:none;border:0;padding:0;color:#fff;font:700 13px/1.2 Rubik,system-ui,sans-serif;cursor:pointer;display:grid;justify-items:center;gap:8px;text-shadow:0 1px 4px #000a;touch-action:manipulation}
#phone button i{position:relative;display:grid;place-items:center;width:78px;height:78px;border-radius:21px;box-shadow:0 8px 18px #0006,inset 0 2px 0 #fff6;font-style:normal;transition:transform .12s}
#phone button i svg{width:100%;height:100%;border-radius:21px}#phone button:hover i{transform:scale(1.06)}#phone button:active i{transform:scale(.9)}
#phone button:focus-visible{outline:3px solid #fff;outline-offset:4px;border-radius:14px}
#phone .a1 i{background:linear-gradient(#45a6ff,#2440c8)}#phone .a2 i{background:linear-gradient(#7fd8ff,#bfeaff)}#phone .a3 i{background:linear-gradient(#9a9fb8,#4a4f6a)}#phone .a4 i{background:linear-gradient(#ff6b4a,#b01f46)}
#phone .a10 i{background:radial-gradient(circle at 50% 30%,#3cc184,#0b3a28)}#phone .a9 i{background:radial-gradient(circle at 50% 30%,#6a4aa8,#12081f)}#phone .a8 i{background:linear-gradient(#bfe6ff 0 45%,#2a93b8 45%,#145a86)}#phone .a7 i{background:linear-gradient(#ff9a4a,#d7322a 70%,#4a4d58 70%)}#phone .a6 i{background:linear-gradient(#6fd0ff 0 62%,#55b843 62% 74%,#8a5a36 74%)}#phone .koca i{overflow:hidden;background:#4b0a0a}#phone .koca img{width:100%;height:100%;object-fit:cover}#koc{position:fixed;inset:0;z-index:40;width:100%;height:100%;border:0;background:#12303d}#phone .a5 i{background:linear-gradient(#3fce7a,#0d7a4c)}#phone .fold{position:fixed;inset:0;z-index:3;display:grid;place-content:center;gap:18px;justify-items:center;background:#1a1f5ecc;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);animation:ph-pop .2s}#phone .fold>b{font-size:26px;font-weight:800;text-shadow:0 2px 8px #0008}#phone .fold>div{display:grid;grid-template-columns:repeat(3,86px);gap:20px 10px;width:308px;min-height:250px;align-content:start;padding:24px 15px;border-radius:36px;background:#ffffff30}#phone .fold i svg{padding:9px;border-radius:0}
#phone i[data-n]::after{content:attr(data-n);position:absolute;right:-7px;top:-7px;min-width:26px;height:26px;padding:0 6px;border-radius:99px;background:#ff3b30;font-size:14px;line-height:26px;text-align:center;text-shadow:none;box-shadow:0 2px 6px #0006}
#phone .a3 i::after{content:'🔒';position:absolute;right:-6px;top:-6px;font-size:15px;background:#fff;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;box-shadow:0 2px 6px #0006}
#phone .toast{margin:22px auto 0;min-height:38px;font-weight:800;font-size:15px;text-align:center}#phone .toast span{display:inline-block;background:#000a;border-radius:99px;padding:9px 18px;animation:ph-pop .25s}
@keyframes ph-pop{from{transform:scale(.7);opacity:0}}
#phone .dock{margin:auto auto 18px;flex:none;display:flex;gap:44px;padding:12px 34px;border-radius:30px;background:#ffffff2e;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#phone .dock i{width:60px;height:60px;border-radius:18px;font-size:30px;overflow:hidden}#phone .dock i img{width:100%;height:100%;object-fit:cover}
#tophone{position:fixed;left:10px;top:10px;z-index:2;border:2px solid #fff8;border-radius:99px;background:#16265ccc;color:#fff;font:800 14px Rubik,system-ui,sans-serif;padding:9px 16px;cursor:pointer}
@media (max-width:699px){#phone .apps{grid-template-columns:repeat(3,96px);gap:22px 10px}}
@media (min-width:700px){#phone .apps{grid-template-columns:repeat(auto-fit,130px);gap:30px 22px}#phone .apps i{width:100px;height:100px;border-radius:26px}#phone .apps button{font-size:15px}}
#cards [data-g=g12],#cards [data-g=g13],#cards [data-g=g14],#cards [data-g=g15],#cards [data-g=g16],#cards [data-g=g17],#cards [data-g=g18],#start #rename,#start #exit{display:none!important}
</style>`);
const app=(cls,id,icon,name)=>`<button type="button" class="${cls}" id="${id}"><i>${icon}</i>${name}</button>`;
document.body.insertAdjacentHTML('beforeend',`<div id="phone"><div class="clk"><b></b><small></small></div><div class="apps">${app('a1','ap-games',crown,'Тоглоомшгээ')}${app('a2','ap-fruit',isle,'Жимсний Арал')}${app('a4','ap-shoot',gun,'Mongol-D')}${app('a6','ap-arena','<span style="font-size:46px">🧱</span>','Блок Арена 3D')}${app('a7','ap-race','<span style="font-size:46px">🏎️</span>','Говийн Уралдаан')}${app('a8','ap-fish','<span style="font-size:46px">🎣</span>','Загас барих')}${app('a9','ap-night','<span style="font-size:46px">👻</span>','Шөнийн сургууль')}${app('a10','ap-heist','<span style="font-size:46px">💰</span>','Их дээрэм')}${app('koca','ap-koc','<img src="games/chinggis/icon.webp" alt="">','King Of Chinggis')}${app('a5','ap-dad',dad,'Аавын тоглоом')}${app('a3','ap-soon',soon,'Тун удахгүй')}</div><p class="toast" role="status"></p><div class="dock">${app('','ap-top','<span style="line-height:1">🏆</span>','Жагсаалт')}${app('','ap-me','<span class="me">😎</span>','Профайл')}</div></div>`);
$('intro').insertAdjacentHTML('afterbegin','<button type="button" id="tophone">‹ Нүүр дэлгэц</button>');
const ph=$('phone'),p=s=>ph.querySelector(s),days=['Ням','Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба'];
let cur='',tm;
function tick(){const d=new Date(),t=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),n=get('nick');p('.clk b').textContent=t;p('.clk small').textContent=`${d.getMonth()+1}-р сарын ${d.getDate()}, ${days[d.getDay()]} гараг`+(n?` · Сайн уу, ${n}!`:'');
 const me=p('.me'),pic=face(60);if(pic){pic.style.cssText='';me.parentNode.replaceChildren(pic,me);me.hidden=true}else{me.hidden=false;me.parentNode.querySelector('img')?.remove();me.textContent=get('ava')||'😎'}}
const home=()=>{cur='';ph.hidden=false;tick()};
const open=(name,g)=>{cur=name;ph.hidden=true;if(g)document.querySelector(`#cards [data-g=${g}]`).click()};
$('ap-games').onclick=()=>open('games');
$('ap-fruit').onclick=()=>open('fruit','g13');
$('ap-shoot').onclick=()=>open('shoot','g12');
$('ap-arena').onclick=()=>open('arena','g14');
$('ap-race').onclick=()=>open('race','g15');
$('ap-fish').onclick=()=>open('fish','g16');
$('ap-night').onclick=()=>open('night','g17');
$('ap-heist').onclick=()=>open('heist','g18');
// 🐎 King Of Chinggis: тусдаа хуудас. Оноо нь win()-ээр нийт оноонд нэмэгдэж, явц нь account-тай хадгалагдана
$('ap-koc').onclick=()=>{load(get('nick')||'guest');cur='koc';const f=document.createElement('iframe');f.id='koc';f.title='King Of Chinggis';f.allow='autoplay';
 window.KOC_HOST={lang:window.LANG==='en'?'en':'mn',load:()=>s.koc,save:v=>{s.koc=v;save()},win,exit(){f.remove();home();$('ap-koc').focus()}};
 f.onload=()=>f.focus();f.src='games/chinggis/';document.body.append(f);ph.hidden=true};
$('ap-top').onclick=()=>open('top','top');
$('ap-me').onclick=()=>$('rename').click();
const toast=t=>{clearTimeout(tm);p('.toast').innerHTML=`<span>${t}</span>`;tm=setTimeout(()=>p('.toast').textContent='',1800)};
$('ap-soon').onclick=()=>toast('⏳ Тун удахгүй!');
// 👨 Аавын тоглоом = хавтас. Шинэ тоглоом нэмэхдээ DAD-д нэг мөр нэмнэ: id, нэр, өнгө, дүрс, нээх
const DAD=[
 ['chess','Шатар','linear-gradient(#5fc2b4,#1d6d72)',a=>a.piece('chess',2),()=>openDad('chess')],
 ['draughts','Даам','linear-gradient(#d8483c,#84181f)',a=>a.piece('draughts',1),()=>openDad('draughts')],
];
let news={};
const badge=(i,n)=>{if(n)i.dataset.n=n;else delete i.dataset.n};
const paintNews=()=>{badge($('ap-dad').querySelector('i'),Object.values(news).reduce((a,b)=>a+b,0));for(const[id]of DAD){const i=ph.querySelector(`#fd-${id} i`);if(i)badge(i,news[id])}};
const shutDad=()=>{const f=p('.fold');if(f){f.remove();$('ap-dad').focus()}};
const showDad=()=>import('../games/dad/art.js').then(a=>{p('.fold')?.remove();ph.insertAdjacentHTML('beforeend',`<div class="fold" role="dialog" aria-label="Аавын тоглоом"><b>Аавын тоглоом</b><div>${DAD.map(([id,name,bg,ic])=>app('dapp','fd-'+id,ic(a),name)).join('')}</div></div>`);
 for(const[id,,bg,,go]of DAD){const b=$('fd-'+id);b.querySelector('i').style.background=bg;b.onclick=go}
 const f=p('.fold');f.onclick=e=>{if(!e.target.closest('.fold>div'))shutDad()};f.onkeydown=e=>{if(e.key==='Escape')shutDad()};f.querySelector('button').focus({preventScroll:true});paintNews()}).catch(()=>toast('Ачаалж чадсангүй. Интернэтээ шалгаарай.'));
const openDad=t=>import('../games/dad/dad.js').then(m=>{cur='dad';ph.hidden=true;m.open(()=>{home();showDad();dadNews()},t)}).catch(()=>toast('Ачаалж чадсангүй. Интернэтээ шалгаарай.'));
// улаан тоо = хүлээж буй урилга, чиний нүүдэл
async function dadNews(){if(!get('acct'))return;try{const r=await api('dad/lobby',creds());news={};for(const g of r.games||[])if(g.st==='ask'?!g.asked:g.st==='on'&&g.turn===g.me)news[g.game]=(news[g.game]||0)+1;paintNews()}catch(e){}}
$('ap-dad').onclick=showDad;dadNews();setInterval(()=>{if(!ph.hidden&&!document.hidden)dadNews()},60000);
// найзын урилгын линк: ?dad=КОД&t=chess
const inq=new URLSearchParams(location.search),inv=inq.get('dad');if(inv){put('dad:join',inv.slice(0,8));history.replaceState(null,'',location.pathname);openDad(inq.get('t'))}
$('tophone').onclick=home;
// апп-аас гарахад нүүр дэлгэц рүү буцна
for(const id of['back','homebtn','gx'])$(id).addEventListener('click',()=>{if(cur==='fruit'||cur==='shoot'||cur==='arena'||cur==='race'||cur==='fish'||cur==='night'||cur==='heist'||cur==='top')home()});
$('pclose').addEventListener('click',()=>{if(!ph.hidden)tick()});
tick();setInterval(tick,5000)})();
