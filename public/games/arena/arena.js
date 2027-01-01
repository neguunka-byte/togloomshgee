// 🧱 Блок Арена 3D: куб блоктой арлан дээр ботой 1:1 (өөрийн дүр, зураг; three.js)
(()=>{
const LV=[{n:'Амархан',sp:2.6,cd:1.1,hit:.5,dmg:2,bow:0},{n:'Дунд',sp:3.5,cd:.7,hit:.7,dmg:3,bow:3.2},{n:'Хэцүү',sp:4.4,cd:.45,hit:.88,dmg:4,bow:2}];
const ITEMS=[['🗡️','Сэлэм'],['🏹','Нум'],['🧱','Блок'],['🍎','Алим']];
let level=1;
document.head.insertAdjacentHTML('beforeend',`<style>
[data-g=g14]{--a:#63c95a;--b:#23804a;--edge:#12502c}
.ar{position:fixed;inset:0;z-index:7;overflow:hidden;background:#8fd3ff;color:#fff;font:800 16px Rubik,system-ui;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.ar canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ar button{position:absolute;border:3px solid #fff8;border-radius:16px;background:#16265cbb;color:#fff;font:800 16px Rubik,system-ui;cursor:pointer;touch-action:none}
.ar .lk{right:8px;top:calc(56px + env(safe-area-inset-top,0px));padding:8px 12px;font-size:13px}.ar .lk.on{background:linear-gradient(#ffd84a,#f09a10);color:#3a2300}
.ar .x{left:8px;top:calc(8px + env(safe-area-inset-top,0px));width:44px;height:44px}
.ar .top{position:absolute;left:60px;right:8px;top:calc(12px + env(safe-area-inset-top,0px));display:flex;gap:8px;justify-content:center;flex-wrap:wrap;pointer-events:none}
.ar .top span{background:#0009;border-radius:10px;padding:6px 10px;font-size:14px}
.ar .cross{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:26px;pointer-events:none;text-shadow:0 0 4px #000}
.ar .cross.hit{color:#ffd43a;font-size:38px}
.ar .bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom,0px));display:grid;gap:5px;justify-items:center}
.ar .hp{position:relative;width:248px;height:18px;background:#0009;border-radius:9px;overflow:hidden;font-size:12px;text-align:center;line-height:18px}
.ar .hp i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#ff7b86,#d01f3c)}.ar .hp b{position:relative}
.ar .slots{display:flex;gap:4px}.ar .slots button{position:relative;width:60px;height:56px;border-radius:10px;font-size:24px;line-height:1}.ar .slots small{display:block;font-size:10px}
.ar .slots button.on{border-color:#ffd43a;background:#3a3885ee;box-shadow:0 0 12px #ffd43a}
.ar .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:clamp(24px,5vw,40px);text-shadow:0 3px 0 #16265c,0 0 14px #000;pointer-events:none;padding:0 16px}
.ar .red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px #ff1f3f;opacity:0;transition:opacity .25s}
.ar .again{left:50%;top:52%;transform:translateX(-50%);padding:16px 34px;background:#2f9e4f;font-size:22px;white-space:nowrap}
.ar .act{position:absolute;width:74px;height:74px;border-radius:50%;font-size:28px}
.ar .hitb{right:16px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:92px;height:92px}
.ar .jmp{right:24px;bottom:calc(200px + env(safe-area-inset-bottom,0px))}.ar .put{right:122px;bottom:calc(112px + env(safe-area-inset-bottom,0px))}
.ar .joy{position:absolute;width:110px;height:110px;margin:-55px;border-radius:50%;border:3px solid #fff8;background:#fff2;pointer-events:none}
.ar .joy i{position:absolute;left:32px;top:32px;width:40px;height:40px;border-radius:50%;background:#fffc}
.ar .board{position:absolute;left:8px;top:calc(60px + env(safe-area-inset-top,0px));font-size:12px;line-height:1.6;pointer-events:none;background:#0007;border-radius:10px;padding:4px 10px;white-space:pre}.ar .board:empty{display:none}
.ar [hidden]{display:none!important}
.ar::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 140px #0007}
.ar.pick::after{display:none}
.ar button,.ar .bar{z-index:2}
.ar .num{position:absolute;transform:translate(-50%,-50%);font-size:26px;color:#fff;pointer-events:none;text-shadow:0 2px 0 #000,0 0 8px #000;animation:arnum .7s ease-out forwards}
.ar .num.crit{color:#ffd43a;font-size:38px}
@keyframes arnum{0%{scale:.4}25%{scale:1.3}100%{translate:0 -60px;opacity:0}}
.ar .msg:not(:empty){animation:arpop .35s cubic-bezier(.2,1.6,.4,1)}@keyframes arpop{from{scale:.3;opacity:0}}
.ar .top span{background:linear-gradient(#2b2a63ee,#17163cee);border:2px solid #ffffff33;box-shadow:0 4px 12px #0006}
.ar .hp{height:22px;line-height:22px;border:2px solid #fff6;border-radius:12px}.ar .hp i{transition:width .25s;box-shadow:inset 0 6px 0 #fff4}
.ar .slots{padding:6px;border-radius:18px;background:#0b143daa;border:2px solid #ffffff33}
.ar .slots button{background:linear-gradient(#3a3885,#1c1a4a)}.ar .slots button.on{translate:0 -6px;background:linear-gradient(#6f6ae8,#3a34a8)}
.ar .act{background:radial-gradient(circle at 35% 30%,#6f6ae8dd,#1c1a4add);box-shadow:0 6px 16px #0006,inset 0 2px 0 #fff5}.ar .act:active{scale:.9}.ar .hitb{background:radial-gradient(circle at 35% 30%,#ff8aa5ee,#c0184cdd)}
@media(pointer:fine){.ar .act{display:none}}
@media(pointer:coarse){.ar .lk{display:none}}
@media(pointer:coarse) and (orientation:portrait){.ar .hitb{bottom:calc(112px + env(safe-area-inset-bottom,0px))}.ar .jmp{bottom:calc(216px + env(safe-area-inset-bottom,0px))}.ar .put{bottom:calc(124px + env(safe-area-inset-bottom,0px))}}
.ar.pick{display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:14px;padding:64px 16px 24px;overflow:auto;text-align:center;touch-action:auto;background:radial-gradient(circle at 78% 14%,#fff6c8 0 34px,#fff6c855 52px,transparent 120px),linear-gradient(#2f7fe8,#8fd0ff 55%,#e6f7ff)}
.ar.pick>*{position:relative;flex:none;z-index:1}.ar.pick>.x{position:absolute;z-index:3}
.ar.pick .cl{position:absolute;z-index:0;height:22px;width:90px;background:#fff;box-shadow:24px -18px 0 -2px #fff,48px 6px 0 #fff;opacity:.85;animation:arcl 38s linear infinite}
@keyframes arcl{from{translate:-160px 0}to{translate:110vw 0}}
.ar.pick h2{margin:0;font-size:clamp(34px,9vw,56px);font-weight:900;color:#ffe14d;-webkit-text-stroke:2px #7a3b00;text-shadow:0 5px 0 #7a3b00,0 9px 16px #0006;line-height:1.1}
.ar.pick .isle{width:min(250px,64vw);animation:arbob 3s ease-in-out infinite alternate;filter:drop-shadow(0 16px 10px #0005)}@keyframes arbob{to{translate:0 -10px}}
.ar.pick .lv{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.ar.pick .lv button{position:static;width:108px;padding:12px 4px;border-radius:18px;display:grid;gap:4px;justify-items:center;background:linear-gradient(#3a3885,#1c1a4a);box-shadow:0 6px 0 #0b0a28;font-size:15px}
.ar.pick .lv i{font-style:normal;font-size:30px}
.ar.pick .lv button.sel{background:linear-gradient(#ffc933,#f08008);box-shadow:0 6px 0 #a85a00;translate:0 -6px;border-color:#fff}
.ar.pick .mk,.ar.pick .join button{position:static;padding:13px 18px;border-radius:16px;background:linear-gradient(#45a6ff,#2440c8);font-size:17px}.ar.pick .mk{width:min(340px,86vw)}
.ar.pick .join{display:flex;gap:8px}.ar.pick .join input{width:160px;text-align:center;font:800 17px Rubik,system-ui;border-radius:16px;border:3px solid #fff;color:#16265c;background:#fff;touch-action:auto;user-select:text;-webkit-user-select:text}
.ar.pick .err{color:#7a0015;min-height:1.2em;font-size:15px;background:#fff;border-radius:10px;padding:4px 12px}.ar.pick .err:empty{background:none}
.ar.pick .code{font-size:58px;font-weight:900;letter-spacing:10px;text-shadow:0 5px 0 #16265c}
.ar.pick .go{position:static;width:min(340px,86vw);padding:18px;font-size:24px;border-radius:22px;background:linear-gradient(#5ee06a,#1f9a45);box-shadow:0 7px 0 #0f5c28;text-shadow:0 3px 0 #0005;animation:argo 1s ease-in-out infinite alternate}@keyframes argo{to{scale:1.04}}
.ar.pick p{margin:0;max-width:360px;background:#0b143dcc;border:2px solid #fff4;border-radius:14px;padding:10px 14px;font-size:13px;line-height:1.6}
</style>`);
// 🌐 найзтайгаа 1:1. Mongol-D-тэй ижил өрөөний сервер; мөрийн төрлүүд: in, hit, shot, buy (найз → өрөөний эзэн)
 let room=null;
 function leave(){const R=room;room=null;if(R){R.ws.onclose=null;R.ws.close()}}
 function fail(t){leave();document.querySelector('.ar')?.quit?.();pick(t)}
 function open(code){leave();const create=!code;if(create)code=String(1000+rnd(9000));const name=get('nick')||'Тоглогч';let ws;
  try{ws=new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${wsHost()}/api/room?code=${code}&name=${encodeURIComponent(name)}${create?'&new=1':''}`)}catch(e){return fail('Найзтайгаа тоглох нь зөвхөн сайт дээр ажиллана.')}
  const R=room={ws,code,host:create,name:'Найз',friend:0,on:null,send:o=>{if(ws.readyState===1)ws.send(JSON.stringify(o))}};
  ws.onmessage=e=>{if(room!==R)return;const d=JSON.parse(e.data);
   if(d.t==='hi'){R.host=d.host;if(R.host)wait(code);return}
   if(d.t==='err'){if(d.why==='taken')return open('');return fail({none:'Ийм кодтой өрөө алга.',full:'Өрөө дүүрсэн байна.'}[d.why]||'Холбогдож чадсангүй.')}
   if(d.t==='closed')return fail('Өрөө нээсэн найз гарлаа.');
   if(R.host){
    if(d.t==='join'){if(R.friend)return R.send({t:'full',to:d.id});R.friend=d.id;R.name=d.name;R.send({t:'a-start',to:d.id,level,name:get('nick')||'Тоглогч'});start(R)}
    else if(d.t==='left'){if(d.from===R.friend)fail('Найз чинь гарлаа.')}
    else if(d.from===R.friend)R.on?.(d)}
   else{if(d.t==='a-start'){level=d.level;R.name=d.name;start(R)}else if(d.t==='full')fail('Өрөө дүүрсэн байна.');else if(d.t==='lobby'||d.t==='start'||d.t==='s')fail('Энэ код өөр тоглоомын өрөө байна.');else R.on?.(d)}};
  ws.onclose=()=>{if(room===R)fail('Холболт тасарлаа.')};
  wait(create?'····':code,'Холбогдож байна...')}
 function join(){leave();const name=get('nick')||'Тоглогч';let ws;
  try{ws=new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${wsHost()}/api/arena?name=${encodeURIComponent(name)}`)}catch(e){return fail('Сервер зөвхөн сайт дээр ажиллана.')}
  const R=room={ws,pub:true,host:false,on:null,send:o=>{if(ws.readyState===1)ws.send(JSON.stringify(o))}};
  ws.onmessage=e=>{if(room!==R)return;const d=JSON.parse(e.data);if(d.t==='hi'){R.hi=d;start(R)}else if(d.t==='err')fail(d.why==='full'?'Сервер дүүрэн байна (8 хүн).':'Холбогдож чадсангүй.');else R.on?.(d)};
  ws.onclose=()=>{if(room===R)fail('Холболт тасарлаа.')};
  wait('🌍','Серверт холбогдож байна...')}
 function start(R){document.querySelector('.ar')?.remove();go(R)}
 function wait(code,t){document.querySelector('.ar')?.remove();const el=document.createElement('div');el.className='ar pick';
  el.innerHTML=`<button type="button" class="x" aria-label="Гарах">✕</button><h2>🌐 Өрөөний код</h2><div class="code">${code}</div><p>${t||'Найздаа энэ кодыг хэлээрэй.<br>Найз орж ирмэгц тулаан өөрөө эхэлнэ.'}</p>`;
  document.body.append(el);el.querySelector('.x').onclick=()=>{el.remove();leave();pick()};
  const w=setInterval(()=>{if(!el.isConnected)return clearInterval(w);if($('mini').hidden||$('home').hidden){clearInterval(w);el.remove();leave()}},300)}
 function pick(err){say('');document.querySelector('.ar')?.remove();
 const el=document.createElement('div');el.className='ar pick';const pc=matchMedia('(pointer:fine)').matches;
 const cube=(x,y,t,l,r)=>`<path d="M${x} ${y}l20-10 20 10-20 10Z" fill="${t}"/><path d="M${x} ${y}l20 10v20l-20-10Z" fill="${l}"/><path d="M${x+40} ${y}l-20 10v20l20-10Z" fill="${r}"/>`;
 const isle=`<svg class="isle" viewBox="0 0 160 130" aria-hidden="true">${[[60,40],[40,50],[80,50],[20,60],[60,60],[100,60],[40,70],[80,70],[60,80]].map(([x,y])=>cube(x,y,'#73d658','#8a5a36','#6a4022')).join('')}${cube(60,20,'#a6aab4','#8f939c','#6f737c')}<path d="M40 100l20 10 20 10 20-10 20-10-40 30Z" fill="#6f737c"/><path d="M34 34l4-4 26 26-4 4Z" fill="#eaf4ff"/><path d="M28 30l12 12-4 4-12-12Z" fill="#ffc933"/><path d="M126 34l-4-4-26 26 4 4Z" fill="#eaf4ff"/><path d="M132 30l-12 12 4 4 12-12Z" fill="#ffc933"/></svg>`;
 el.innerHTML=`<i class="cl" style="top:9%"></i><i class="cl" style="top:30%;animation-delay:-14s;scale:.7"></i><i class="cl" style="top:68%;animation-delay:-27s"></i><button type="button" class="x" aria-label="Гарах">✕</button><h2>Блок Арена</h2>${isle}
 <div class="lv">${LV.map((l,i)=>`<button type="button" data-l="${i}" class="${i===level?'sel':''}"><i>${['☀️','🌇','🌙'][i]}</i>${l.n}</button>`).join('')}</div><button type="button" class="go">▶ БОТТОЙ ТУЛАЛДАХ</button>
 <button type="button" class="mk sv">🌍 Серверт орох (8 хүртэл хүн)</button><button type="button" class="mk fr">🌐 Найзтайгаа: өрөө нээх</button><div class="join"><input inputmode="numeric" maxlength="4" placeholder="4 оронтой код" aria-label="Өрөөний код"><button type="button" class="jn">Орох</button></div><div class="err" role="alert">${err||''}</div>
 <p>${pc?'WASD явах · Space үсрэх · W×2 эсвэл R гүйх<br>Shift: Shift Lock асаах, унтраах · Esc: хулгана гаргах<br>1 сэлэм · 2 нум · 3 блок · 4 алим<br>Зүүн товч (F): цохих, харвах, эвдэх<br>Баруун товч (G): тавих · E: идэх<br>Shift Lock үед хулгана хөдөлгөхөд шууд эргэнэ':'Зүүн талд чирж явна · баруун талд чирж харна<br>🗡️ цохих · 🧱 тавих · ⤴ үсрэх'}<br>3 удаа түрүүлж ялсан нь ялна. Арлаас унавал хожигдоно!</p>`;
 document.body.append(el);
 el.querySelector('.x').onclick=()=>{el.remove();$('back').click()};
 for(const b of el.querySelectorAll('[data-l]'))b.onclick=()=>{level=+b.dataset.l;for(const o of el.querySelectorAll('[data-l]'))o.classList.toggle('sel',o===b)};
 el.querySelector('.go').onclick=()=>{el.remove();go()};
 const inp=el.querySelector('.join input'),jn=()=>{const c=inp.value.trim();if(/^\d{4}$/.test(c))open(c);else el.querySelector('.err').textContent='4 оронтой код бич.'};
 inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')jn()};el.querySelector('.jn').onclick=jn;el.querySelector('.fr').onclick=()=>open('');el.querySelector('.sv').onclick=join;
 if(err)el.querySelector('.err').scrollIntoView({block:'center'})}
function load(){say('Ачаалж байна...');if(window.THREE)return pick();
 const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)pick()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаарай.');document.head.append(sc)}

function go(net){const T=THREE,pub=!!net?.pub,lv=pub?0:level,L=LV[lv],touch=matchMedia('(pointer:coarse)').matches;
 const el=document.createElement('div');el.className='ar';
 el.innerHTML=`<div class="red"></div><div class="cross">+</div><button type="button" class="x" aria-label="Гарах">✕</button><div class="top"><span class="sc"></span><span class="foe"></span></div><div class="msg"></div><div class="board"></div>
 <button type="button" class="lk"></button><button type="button" class="again" hidden>🔁 Дахин тоглох</button><button type="button" class="act hitb" aria-label="Цохих">🗡️</button><button type="button" class="act put" aria-label="Тавих">🧱</button><button type="button" class="act jmp" aria-label="Үсрэх">⤴</button>
 <div class="joy" hidden><i></i></div><div class="bar"><div class="hp"><i></i><b></b></div><div class="slots">${ITEMS.map((t,i)=>`<button type="button" data-i="${i}">${t[0]}<small></small></button>`).join('')}</div></div>`;
 document.body.append(el);const q=s=>el.querySelector(s);
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));el.prepend(ren.domElement);const cv=ren.domElement;
 const scene=new T.Scene();
 const cam=new T.PerspectiveCamera(75,1,.1,220);cam.rotation.order='YXZ';scene.add(cam);
 const fx=arenaGfx(T,scene,ren,lv),plank=fx.plank;
 const blocks=new Map(),key=(x,y,z)=>x+','+y+','+z,at=(x,y,z)=>blocks.get(key(x,y,z));let dirty=true;
 function build(){blocks.clear();seed=11;const N=15;
  for(let x=-N;x<=N;x++)for(let z=-N;z<=N;z++){if(x*x+z*z>N*N+4)continue;const hill=Math.max(Math.abs(x)-9,Math.abs(z)-9,0)>0&&(x*z>0)?1:0;
   for(let y=-2;y<=hill;y++){if(y===-2&&x*x+z*z>(N-3)**2)continue;blocks.set(key(x,y,z),y===hill?0:y===-2?2:1)}}
  for(let y=-3;y>=-9;y--){const r=(N-3)-(-y-2)*1.7;for(let x=-N;x<=N;x++)for(let z=-N;z<=N;z++)if(x*x+z*z<=r*r+(R()*9|0))blocks.set(key(x,y,z),y===-3&&R()<.5?1:2)}
  for(const[tx,tz]of[[-9,8],[9,-8],[-8,-10],[10,9]]){for(let y=1;y<=4;y++)blocks.set(key(tx,y,tz),3);for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)for(let y=4;y<=5;y++)if(Math.abs(x)+Math.abs(z)<(y===4?4:3)&&!at(tx+x,y,tz+z))blocks.set(key(tx+x,y,tz+z),4)}
  for(const[wx,wz,dx,dz]of[[-3,-3,1,0],[3,3,-1,0],[-5,3,0,1],[5,-3,0,-1]])for(let i=0;i<3;i++){blocks.set(key(wx+dx*i,1,wz+dz*i),2);if(i===1)blocks.set(key(wx+dx*i,2,wz+dz*i),2)}
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const d=Math.hypot(x,z);if(d<=4.3)blocks.set(key(x,0,z),d>3.4?2:Math.abs(x)===Math.abs(z)||!x||!z?5:d<1.5?5:2)}
  for(const s of[-12,12]){for(let y=1;y<=4;y++){blocks.set(key(s,y,-3),2);blocks.set(key(s,y,3),y<4?2:4)}for(let z=-3;z<=2;z++)if(z!==1)blocks.set(key(s,5,z),2);blocks.set(key(s,4,-2),2);blocks.set(key(s,1,-4),2);blocks.set(key(s,6,-3),4)}
  fx.decorate(blocks);dirty=true}
 let seed=7;const R=()=>(seed=seed*16807%2147483647)/2147483647;
 function redraw(){dirty=false;fx.mesh(blocks);fx.prune(blocks)}
 // --- биет: хөл (y) нь блокын дээд талд
 const solid=(x,y,z)=>at(Math.round(x),Math.round(y),Math.round(z))!=null;
 const hits=(p,x,y,z)=>{for(const dx of[-.3,.3])for(const dz of[-.3,.3])for(const dy of[.01,.9,1.75])if(solid(x+dx,y+dy,z+dz))return true;return false};
 function physics(u,dt){u.vy=Math.max(-25,u.vy-24*dt);
  const vx=u.vx+u.kx,vz=u.vz+u.kz;u.kx*=Math.pow(.01,dt);u.kz*=Math.pow(.01,dt);u.bump=false;
  if(!hits(u,u.x+vx*dt,u.y,u.z))u.x+=vx*dt;else u.bump=true;if(!hits(u,u.x,u.y,u.z+vz*dt))u.z+=vz*dt;else u.bump=true;
  const ny=u.y+u.vy*dt;u.ground=false;
  if(!hits(u,u.x,ny,u.z))u.y=ny;else{if(u.vy<0){u.ground=true;u.y=Math.round(ny)+.5}u.vy=0}}
 const unit=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,kx:0,kz:0,hp:20,ground:false,cd:0});
 // --- ботын дүр: улаан ороолттой робот дайчин
 const bx=(w,h,d,c,x,y,z,par)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.castShadow=true;par.add(m);return m};
 const sword=par=>{const g=new T.Group();bx(.035,.1,.66,'#dfe8f5',0,0,.5,g);bx(.04,.03,.66,'#7fe8ff',0,0,.5,g).material.emissive.set('#2a9fd0');bx(.035,.06,.1,'#dfe8f5',0,0,.88,g);bx(.09,.1,.05,'#ff3d6e',0,0,.13,g).material.emissive.set('#7a0a28');bx(.26,.07,.07,'#ffc933',0,0,.13,g);bx(.07,.07,.2,'#6e4a28',0,0,0,g);par.add(g);return g};
 const COLORS=['#e8456b','#3d8bff','#ffb52e','#a86bff','#2fd0c0','#ff7a3d','#7ed83c','#ff66c4'];
 function avatar(color){
 const body=new T.Group();scene.add(body);
 const legs=[-.15,.15].map(x=>{const g=new T.Group();g.position.set(x,.65,0);body.add(g);bx(.26,.65,.28,'#2b2f55',0,-.32,0,g);return g});
 bx(.62,.65,.34,'#6b7392',0,.98,0,body);bx(.66,.14,.4,color,0,1.34,0,body);bx(.5,.46,.46,'#c9d2e6',0,1.64,0,body);bx(.36,.1,.04,'#16265c',0,1.68,.24,body);bx(.08,.08,.05,'#5ff2ff',-.08,1.68,.25,body);bx(.08,.08,.05,'#5ff2ff',.08,1.68,.25,body);bx(.05,.18,.05,'#ffc933',0,1.96,0,body);
 const arms=[-.43,.43].map(x=>{const g=new T.Group();g.position.set(x,1.25,0);body.add(g);bx(.2,.62,.22,'#8a92b0',0,-.28,0,g);return g});
 sword(arms[1]).position.set(0,-.55,.05);
 for(const x of[-.43,.43]){bx(.3,.18,.34,color,x,1.3,0,body);bx(.18,.06,.2,'#ffc933',x,1.41,0,body)}
 bx(.64,.09,.38,'#16265c',0,.7,0,body);bx(.16,.12,.05,'#ffc933',0,.7,.2,body);bx(.18,.18,.05,'#5ff2ff',0,1.05,.18,body);
 const cape=new T.Group();cape.position.set(0,1.28,-.2);body.add(cape);bx(.56,.9,.05,color,0,-.45,0,cape);
 for(const g of legs)bx(.3,.18,.36,'#16265c',0,-.57,.03,g);
 const skin=[];body.traverse(o=>o.isMesh&&skin.push(o.material));
 const tag=document.createElement('canvas');tag.width=128;tag.height=40;const tg=tag.getContext('2d'),tt=new T.CanvasTexture(tag);tt.colorSpace=T.SRGBColorSpace;
 const label=new T.Sprite(new T.SpriteMaterial({map:tt,transparent:true,depthWrite:false}));label.scale.set(1.15,.36,1);label.position.y=2.35;body.add(label);
 let old='';
 function paint(name,hp){const v=name+'|'+hp;if(v===old)return;old=v;tg.clearRect(0,0,128,40);tg.font='900 18px Rubik,sans-serif';tg.textAlign='center';tg.lineWidth=4;tg.strokeStyle='#000';tg.strokeText(name,64,17);tg.fillStyle='#fff';tg.fillText(name,64,17);tg.fillStyle='#000a';tg.fillRect(12,24,104,13);tg.fillStyle=hp>8?'#45e07a':'#ff4d5e';tg.fillRect(14,26,100*Math.max(0,hp)/20,9);tt.needsUpdate=true}
 return{g:body,legs,arms,cape,skin,paint}}
 // сэлэмний зурвас
 const slash=new T.Mesh(new T.RingGeometry(.3,.37,24,1,.3,2.2),new T.MeshBasicMaterial({color:'#dff6ff',transparent:true,opacity:0,side:T.DoubleSide,depthTest:false,blending:T.AdditiveBlending}));slash.position.set(0,-.05,-.8);slash.renderOrder=5;cam.add(slash);
 // --- гарт барьсан зүйл
 const hand=new T.Group();hand.position.set(.38,-.32,-.62);cam.add(hand);
 const held=[sword(hand),new T.Group(),new T.Group(),new T.Group()];held[0].rotation.set(.5,Math.PI+.25,0);held[0].scale.setScalar(.62);
 for(const[y,rx]of[[.16,.6],[0,0],[-.16,-.6]])bx(.05,.18,.05,'#8a5a2b',0,y,rx?.06:0,held[1]).rotation.x=rx;bx(.008,.46,.008,'#fff',0,0,.12,held[1]);
 // гар (ханцуйтай)
 const arm=new T.Group();arm.position.set(.07,-.13,.2);arm.rotation.set(.45,.35,0);hand.add(arm);bx(.11,.11,.34,'#3d8bff',0,0,.17,arm);bx(.12,.12,.06,'#ffc933',0,0,0,arm);bx(.1,.1,.1,'#e0ac7e',0,0,-.08,arm);arm.traverse(o=>o.castShadow=false);
 held[2].add(new T.Mesh(new T.BoxGeometry(.2,.2,.2),plank));bx(.14,.14,.14,'#e0303f',0,0,0,held[3]);bx(.03,.07,.03,'#5a3a1e',0,.1,0,held[3]);held.slice(1).forEach(g=>hand.add(g));
 // --- дуу
 let ac;const beep=(f,to,d,type='square')=>{try{ac||=new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}};
 const me=unit(),foes=[];
 const foe=(id,name)=>{const u=Object.assign(unit(),{id,name,av:avatar(COLORS[(id||0)%COLORS.length]),flash:0,far:null,seen:0,age:0,k:0,d:0});foes.push(u);return u};
 const bot=pub?null:foe(0,net?net.name:'Бот · '+L.n);
 const alive=()=>foes.filter(u=>u.av.g.visible);
 let safe=0,lastHit=0,lastAt=0,myK=0,myD=0,extra=new Map();let shake=0,fov=75,fire=0,yaw=0,pitch=0,slot=0,planks,apples,wins=0,lose=0,state,until,arrows=[],swing=0,hitT=0,eat=0,walk=0;
 const msg=t=>q('.msg').textContent=t;
 function round(){build();safe=0;const side=!net||net.host?1:-1;Object.assign(me,unit(),{x:0,y:.5,z:10*side});Object.assign(bot,unit(),{x:0,y:.5,z:-10*side,bowT:L.bow});far=null;num_=wins+lose;yaw=side>0?0:Math.PI;pitch=0;planks=64;apples=4;eat=0;for(const a of arrows)scene.remove(a.m);arrows=[];state='wait';until=2;msg(`Round ${wins+lose+1}`);choose(0);hud()}
 function num(u,n,crit){const v=new T.Vector3(u.x,u.y+2,u.z).project(cam);if(v.z>1)return;const d=document.createElement('b');d.className='num'+(crit?' crit':'');d.textContent=(crit?'💥 ':'-')+n;d.style.left=(v.x+1)*50+(Math.random()*6-3)+'%';d.style.top=(1-v.y)*50+'%';el.append(d);setTimeout(()=>d.remove(),700)}
 function hud(){for(const u of foes)u.av.paint(u.name,u.hp);
  if(pub){q('.sc').textContent=`⚔️ ${myK} · 💀 ${myD}`;q('.foe').textContent=`👥 ${foes.length+1}/8`;
   q('.board').textContent=[{name:'⭐ Чи',k:myK,d:myD},...foes].sort((a,b)=>b.k-a.k).map(u=>`${u.name}  ${u.k}`).join('\n')}
  else{q('.sc').textContent=`Чи ${wins} : ${lose} ${net?net.name:'Бот'}`;q('.foe').textContent=`${net?'👤':'🤖'} ❤️ ${Math.ceil(bot.hp)}`}
  q('.hp i').style.width=me.hp*5+'%';q('.hp b').textContent=`❤️ ${Math.ceil(me.hp)} / 20`;
  [...q('.slots').children].forEach((b,i)=>{b.classList.toggle('on',i===slot);b.querySelector('small').textContent=i===2?planks:i===3?apples:ITEMS[i][1]})}
 function choose(i){slot=i;eat=0;held.forEach((g,k)=>g.visible=k===i);hud()}
 function end(won){won?wins++:lose++;hud();beep(won?500:300,won?900:90,.4,'triangle');if(won)for(let i=0;i<5;i++)fx.burst(bot.x+Math.random()*2-1,Math.max(1,bot.y)+1+Math.random(),bot.z,['#ffc933','#5ff2ff','#ff4d8d','#8dff8a'],18,3.4,.13,7);
  if(wins===3||lose===3){state='done';msg(wins===3?'Чи яллаа! 🏆':(net?net.name:'Бот')+' яллаа');q('.again').hidden=!!net&&!net.host;unlock();if(wins===3)win(net?15:10*(lv+1))}
  else{state='over';until=2;msg(won?'Round авлаа!':'Round алдлаа')}}
 function damage(u,from,n,push){if(state!=='fight'||(u===me&&safe>0))return;if(net&&u!==me){net.send({t:'hit',to:u.id,n,x:+from.x.toFixed(2),z:+from.z.toFixed(2),p:push})}u.hp=Math.max(0,u.hp-n);const dx=u.x-from.x,dz=u.z-from.z,d=Math.hypot(dx,dz)||1;u.kx=dx/d*push;u.kz=dz/d*push;u.vy=Math.max(u.vy,5);
  if(u!==me){fx.burst(u.x,u.y+1.2,u.z,['#ffd43a','#fff','#5ff2ff'],n>4?26:12,2.6,.08);u.flash=.14;num(u,n,n>4);q('.cross').classList.add('hit');hitT=.15;beep(520,200,.1)}
  else{shake=.22;q('.red').style.opacity=1;setTimeout(()=>q('.red').style.opacity=0,180);beep(220,80,.15,'sawtooth')}hud()}
 // --- харах чигийн туяа: хамгийн ойрын блок ба өмнөх хоосон нүд
 const eye=()=>({x:me.x,y:me.y+1.6,z:me.z}),dir=()=>({x:-Math.sin(yaw)*Math.cos(pitch),y:Math.sin(pitch),z:-Math.cos(yaw)*Math.cos(pitch)});
 function ray(max){const e=eye(),d=dir();let prev=null;for(let t=0;t<max;t+=.04){const c=[Math.round(e.x+d.x*t),Math.round(e.y+d.y*t),Math.round(e.z+d.z*t)];if(at(...c)!=null)return{c,prev,t};prev=c}return null}
 function aimBot(max){const e=eye(),d=dir();for(let t=0;t<max;t+=.1){const x=e.x+d.x*t,y=e.y+d.y*t,z=e.z+d.z*t,u=alive().find(u=>Math.abs(x-u.x)<.75&&Math.abs(z-u.z)<.75&&y>u.y-.1&&y<u.y+2);if(u)return u;if(solid(x,y,z))return null}return null}
 const inside=(u,[x,y,z])=>Math.abs(u.x-x)<.8&&Math.abs(u.z-z)<.8&&y+.5>u.y&&y-.5<u.y+1.75;
 function front(){const fy=Math.round(me.y-.5),x=Math.round(me.x-Math.sin(yaw)*1.5),z=Math.round(me.z-Math.cos(yaw)*1.5);for(let y=fy;y<fy+4;y++)if(at(x,y,z)==null)return[x,y,z]}
 function place(){if(state==='done')return;const c=ray(5)?.prev||front();if(!planks)return note('Блок дууслаа');if(!c||inside(me,c)||alive().some(u=>inside(u,c)))return;blocks.set(key(...c),5);planks--;dirty=true;swing=.25;net?.send({t:'buy',c,v:5});fx.burst(...c,['#eabf78','#fff'],8,1.5,.08);beep(200,140,.07);hud()}
 function shoot(from,d,own){const m=new T.Mesh(new T.BoxGeometry(.07,.07,.65),new T.MeshBasicMaterial({color:own===me?'#fff2c0':'#ff8a8a'}));m.position.set(from.x+d.x,from.y+d.y,from.z+d.z);if(net&&own===me)net.send({t:'shot',p:[from.x,from.y,from.z].map(v=>+v.toFixed(2)),d:[d.x,d.y,d.z].map(v=>+v.toFixed(3))});
  const h=fx.glow(own===me?'#ffe27a':'#ff5a6a',.7,.08);m.add(h);scene.add(m);arrows.push({m,v:new T.Vector3(d.x,d.y,d.z).multiplyScalar(28),own,life:3});beep(700,200,.1,'triangle')}
 function attack(){if(state!=='fight')return;if(slot===0)sw++;if(me.cd>0&&slot!==0)return;
  if(slot===0){swing=.25;const u=aimBot(4);if(u)damage(u,me,me.vy<-1?5:3,8);else{const h=ray(4.5);if(h&&h.c[1]>0){fx.burst(...h.c,[['#73d658','#8a5a36','#a6aab4','#80592f','#46ad52','#dcae60'][at(...h.c)],'#6a4022'],16,2.4,.15);blocks.delete(key(...h.c));dirty=true;net?.send({t:'buy',c:h.c,v:null});beep(160,60,.08)}}}
  else if(slot===1){me.cd=.7;swing=.25;shoot(eye(),dir(),me)}
  else if(slot===2){const h=ray(4.5);swing=.25;if(h&&(h.c[1]>0)){fx.burst(...h.c,[['#73d658','#8a5a36','#a6aab4','#80592f','#46ad52','#dcae60'][at(...h.c)],'#6a4022'],16,2.4,.15);blocks.delete(key(...h.c));dirty=true;net?.send({t:'buy',c:h.c,v:null});planks=Math.min(64,planks+1);beep(160,60,.08);hud()}}
  else use()}
 function note(t){msg(t);setTimeout(()=>{if(q('.msg').textContent===T(t))msg('')},900)}
 function use(){if(slot===3){if(!apples)note('Алим дууслаа');else if(me.hp>=20)note('Амь дүүрэн байна 🍎');else if(!eat){eat=1;note('Идэж байна...');beep(300,380,.2)}}else if(slot===1)attack();else place()}
 // --- бот: ойртох, үсрэх, ангал дээгүүр блок тавих, цохих, харвах
 function think(dt){const dx=me.x-bot.x,dz=me.z-bot.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d;bot.av.g.rotation.y=Math.atan2(ux,uz);
  const sp=d>1.9?L.sp:0;bot.vx=ux*sp;bot.vz=uz*sp;bot.cd-=dt;
  if(bot.ground&&sp){if(bot.bump)bot.vy=8.2;const ax=Math.round(bot.x+ux*.9),az=Math.round(bot.z+uz*.9),fy=Math.round(bot.y-.5);
   let floor=false;for(let y=fy;y>fy-4;y--)if(at(ax,y,az)!=null)floor=true;if(!floor&&!inside(me,[ax,fy,az])){blocks.set(key(ax,fy,az),5);dirty=true}}
  const dy=Math.abs(me.y-bot.y);
  if(d<2.8&&dy<1.8&&bot.cd<=0){bot.cd=L.cd;bot.av.arms[1].userData.s=.25;if(Math.random()<L.hit)damage(me,bot,L.dmg,7)}
  if(L.bow&&d>7&&(bot.bowT-=dt)<=0){bot.bowT=L.bow;const s=level===2?.03:.07,v={x:dx+(Math.random()-.5)*d*s*2,y:me.y+1-(bot.y+1.4),z:dz+(Math.random()-.5)*d*s*2},n=Math.hypot(v.x,v.y,v.z);shoot({x:bot.x,y:bot.y+1.4,z:bot.z},{x:v.x/n,y:v.y/n,z:v.z/n},bot)}}
 // --- найз: байрлалыг нь хүлээн авч зөөлөн дагуулна
 let num_=0,sendT=0,sw=0;
 function remote(dt){for(const u of foes){const f=u.far;u.age+=dt;u.av.g.visible=!pub||(!!f&&u.age<5);if(!f){u.vx=u.vz=0;continue}const k=Math.min(1,dt*14),px=u.x,pz=u.z,jump=Math.hypot(f.x-u.x,f.z-u.z)>6;u.x=jump?f.x:u.x+(f.x-u.x)*k;u.y=jump?f.y:u.y+(f.y-u.y)*k;u.z=jump?f.z:u.z+(f.z-u.z)*k;u.vx=!jump&&Math.abs(f.x-px)>.02?(u.x-px)/dt:0;u.vz=!jump&&Math.abs(f.z-pz)>.02?(u.z-pz)/dt:0;u.av.g.rotation.y=f.a+Math.PI}}
 function sync(dt){if((sendT-=dt)>0)return;sendT=pub?.085:.066;const f=v=>+v.toFixed(2);net.send({t:'in',r:pub?0:num_,x:f(me.x),y:f(me.y),z:f(me.z),a:f(yaw),h:me.hp,s:sw})}
 // --- нийтийн сервер: сэргэх, эзэнгүй дэлхий
 const SPOTS=[[0,10],[0,-10],[10,0],[-10,0],[7,7],[-7,-7],[7,-7],[-7,7]];
 function spawn(){const far=p=>Math.min(99,...alive().map(u=>Math.hypot(u.x-p[0],u.z-p[1])));const[x,z]=[...SPOTS].sort(()=>Math.random()-.5).sort((a,b)=>far(b)-far(a))[0];
  let y=8;while(y>-2&&!solid(x,y,z))y--;Object.assign(me,unit(),{x,y:y+.5,z});yaw=Math.atan2(x,z);pitch=0;planks=64;apples=4;eat=0;safe=2;lastHit=0;choose(0)}
 function world(){build();for(const[k,v]of extra)v?blocks.set(k,v):blocks.delete(k)}
 function edit(c,v){const k=key(...c);extra.set(k,v||0);if(v)blocks.set(k,5);else{fx.burst(...c,['#dcae60','#a6aab4'],10,2,.12);blocks.delete(k)}dirty=true}
 function drop(id){const i=foes.findIndex(u=>u.id===id);if(i>=0){scene.remove(foes[i].av.g);foes.splice(i,1)}}
 function score(list){for(const p of list){if(p.id===net.hi.id){if(p.k>myK){win(2);note('Чи нэгийг унагалаа! ⚔️')}myK=p.k;myD=p.d}else{const u=foes.find(u=>u.id===p.id);if(u){u.k=p.k;u.d=p.d}}}hud()}
 if(net)net.on=d=>{
  const who=pub?foes.find(u=>u.id===d.from):bot;
  if(d.t==='in'){if(!who||(!pub&&d.r!==num_))return;who.far=d;who.age=0;if(who.hp!==d.h){who.hp=d.h;hud()}if(d.s!==who.seen){who.seen=d.s;who.av.arms[1].userData.s=.25}}
  else if(d.t==='hit'){if(pub&&safe<=0){lastHit=d.from;lastAt=performance.now()}damage(me,{x:+d.x,z:+d.z},Math.min(6,+d.n||0),Math.min(8,+d.p||0))}
  else if(d.t==='shot'){if(!who)return;const[x,y,z]=d.p,[a,b,c]=d.d;shoot({x,y,z},{x:a,y:b,z:c},who)}
  else if(d.t==='buy')edit(d.c,d.v?5:0);
  else if(pub){if(d.t==='join'){foe(d.id,d.name);note(d.name+' орж ирлээ');hud()}else if(d.t==='left'){drop(d.from);hud()}else if(d.t==='score')score(d.list);else if(d.t==='reset'){extra.clear();world()}}
  else if(d.t==='r'&&!net.host){const won=d.w>wins;wins=d.w-(won?1:0);lose=d.l-(won?0:1);end(won)}
  else if(d.t==='new'&&!net.host)round();
  else if(d.t==='reset'&&!net.host){q('.again').hidden=true;wins=lose=0;round()}};
 // --- удирдлага
 const K={},joy=q('.joy');let jx=0,jy=0,mv=null,lk=null;
 const down=e=>{if(e.repeat)return;K[e.code]=1;if(e.code.startsWith('Shift'))setLock(!lock);if(e.code==='KeyW'){const t=performance.now();if(t-lastW<300)sprint=true;lastW=t}if(e.code==='KeyF')attack();if(e.code==='KeyG')place();if(e.code==='KeyE')use();const n=+e.key;if(n>=1&&n<=4)choose(n-1);if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()},up=e=>{K[e.code]=0;if(e.code==='KeyW')sprint=false};
 // Shift Lock: товч дарахгүйгээр хулганаар шууд эргэнэ
 let lock=!touch,ex=0,ey=0,lastW=0,sprint=false;
 const turn=(x,y,k)=>{yaw-=x*k;pitch=Math.max(-1.5,Math.min(1.5,pitch-y*k))};
 function setLock(on){lock=on;ex=ey=0;drag=null;const b=q('.lk');b.classList.toggle('on',on);b.textContent=(on?'🔒':'🔓')+' Shift Lock';on?grab():unlock()}
 const move=e=>{if(document.pointerLockElement===cv)return turn(e.movementX,e.movementY,.0024);
  ex=ey=0;if(!lock||state==='done'||e.target!==cv)return;turn(e.movementX,e.movementY,.005);
  // түгжих боломжгүй цонхонд: курсор захад очвол үргэлжлүүлэн эргэнэ
  const r=cv.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5;if(Math.abs(u)>.38)ex=Math.sign(u)*(Math.abs(u)-.38)/.12};
 addEventListener('keydown',down);addEventListener('keyup',up);document.addEventListener('mousemove',move);
 const grab=()=>{try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()};
 cv.oncontextmenu=e=>e.preventDefault();
 cv.onpointerdown=e=>{e.preventDefault();if(e.pointerType==='mouse'){if(document.pointerLockElement===cv){e.button===2?use():e.button===0&&attack();return}
   if(lock){grab();e.button===2?use():e.button===0&&attack();return}
   drag={x:e.clientX,y:e.clientY,b:e.button,far:0};try{cv.setPointerCapture(e.pointerId)}catch(x){}return}
  try{cv.setPointerCapture(e.pointerId)}catch(x){}
  if(e.clientX<innerWidth*.45&&!mv){mv={id:e.pointerId,x:e.clientX,y:e.clientY};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px'}else if(!lk)lk={id:e.pointerId,x:e.clientX,y:e.clientY}};
 let drag=null;
 cv.onpointermove=e=>{if(e.pointerType==='mouse'){if(drag&&document.pointerLockElement!==cv){const x=e.clientX-drag.x,y=e.clientY-drag.y;drag.far+=Math.abs(x)+Math.abs(y);drag.x=e.clientX;drag.y=e.clientY;yaw-=x*.005;pitch=Math.max(-1.5,Math.min(1.5,pitch-y*.005))}return}
  if(mv?.id===e.pointerId){let x=(e.clientX-mv.x)/50,y=(e.clientY-mv.y)/50;const n=Math.max(1,Math.hypot(x,y));jx=x/n;jy=y/n;joy.firstChild.style.transform=`translate(${jx*40}px,${jy*40}px)`}
  else if(lk?.id===e.pointerId){yaw-=(e.clientX-lk.x)*.006;pitch=Math.max(-1.5,Math.min(1.5,pitch-(e.clientY-lk.y)*.006));lk.x=e.clientX;lk.y=e.clientY}};
 cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerType==='mouse'){const d=drag;drag=null;if(d&&d.far<8&&e.type==='pointerup')d.b===2?use():d.b===0&&attack();return}if(mv?.id===e.pointerId){mv=null;jx=jy=0;joy.hidden=true;joy.firstChild.style.transform=''}if(lk?.id===e.pointerId)lk=null};
 const tap=(s,f)=>q(s).onpointerdown=e=>{e.preventDefault();f()};
 tap('.hitb',attack);tap('.put',()=>slot===3||slot===1?use():place());
 const jb=q('.jmp');jb.onpointerdown=e=>{e.preventDefault();K.tj=1};jb.onpointerup=jb.onpointercancel=jb.onpointerleave=()=>K.tj=0;
 for(const b of q('.slots').children)b.onpointerdown=e=>{e.preventDefault();choose(+b.dataset.i)};
 q('.lk').onpointerdown=e=>{e.preventDefault();setLock(!lock)};setLock(lock);
 q('.again').onclick=()=>{q('.again').hidden=true;wins=lose=0;round();net?.send({t:'reset'});if(lock)grab()};
 function size(){ren.setSize(el.clientWidth,el.clientHeight,false);cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix()}
 addEventListener('resize',size);size();
 let raf,prev=performance.now();
 function quit(){cancelAnimationFrame(raf);clearInterval(watch);removeEventListener('keydown',down);removeEventListener('keyup',up);document.removeEventListener('mousemove',move);removeEventListener('resize',size);unlock();ren.dispose();ren.forceContextLoss();ac?.close();el.remove()}
 el.quit=quit;q('.x').onclick=()=>{quit();leave();$('back').click()};
 const watch=setInterval(()=>{if($('mini').hidden||$('home').hidden){quit();leave()}},300);
 function step(dt){
  if(state==='wait'){if((until-=dt)<=0){state='fight';msg('Тулалд!');setTimeout(()=>{if(state==='fight')msg('')},700)}}
  else if(state==='over'){if((until-=dt)<=0&&(!net||net.host)){round();net?.send({t:'new'})}}
  safe=Math.max(0,safe-dt);
  if(net)sync(dt);
  if(state==='done')return;
  if(ex)yaw-=ex*dt*2.6;
  const f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-jy,r=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+jx,n=Math.max(1,Math.hypot(f,r)),sp=state==='fight'?(K.KeyR||sprint||jy<-.95?6.2:4.4)*(eat?.45:1):0;
  me.vx=(-Math.sin(yaw)*f+Math.cos(yaw)*r)/n*sp;me.vz=(-Math.cos(yaw)*f-Math.sin(yaw)*r)/n*sp;
  if((K.Space||K.tj)&&me.ground&&state==='fight')me.vy=8.2;
  me.cd-=dt;if(eat&&(eat-=dt)<=0){eat=0;apples--;me.hp=Math.min(20,me.hp+8);beep(500,800,.2,'triangle');fx.burst(me.x-Math.sin(yaw),me.y+1.2,me.z-Math.cos(yaw),['#8dff8a','#fff'],18,1.2,.06,-2);hud()}
  if(net)remote(dt);else if(state==='fight')think(dt);else bot.vx=bot.vz=0;
  physics(me,dt);if(!net)physics(bot,dt);
  if(pub&&(me.y<-12||me.hp<=0)){net.send({t:'die',by:performance.now()-lastAt<6000?lastHit:0});note('Чи уналаа! Дахин сэргэлээ');spawn()}
  for(const a of arrows){a.life-=dt;a.v.y-=9*dt;for(let i=0;i<3&&a.life>0;i++){a.m.position.addScaledVector(a.v,dt/3);const p=a.m.position,near=u=>Math.abs(p.x-u.x)<.5&&Math.abs(p.z-u.z)<.5&&p.y>u.y&&p.y<u.y+1.95,u=a.own===me?alive().find(near):near(me)?me:null;
     if(u){a.life=0;if(!net||a.own===me)damage(u,{x:p.x-a.v.x,z:p.z-a.v.z},a.own===me?5:2+level,6)}else if(solid(p.x,p.y,p.z)){a.life=0;fx.burst(p.x,p.y,p.z,['#fff','#eabf78'],6,1.4,.06)}}
   if(a.life>0&&Math.random()<.5)fx.burst(a.m.position.x,a.m.position.y,a.m.position.z,[a.own===me?'#fff2c0':'#ff8a8a'],1,.2,.05,0);
   a.m.lookAt(a.m.position.clone().add(a.v));if(a.life<=0)scene.remove(a.m)}
  arrows=arrows.filter(a=>a.life>0);
  if(state==='fight'&&!pub&&(!net||net.host)){const won=me.y<-12||me.hp<=0?false:bot.y<-12||bot.hp<=0?true:null;if(won!=null){end(won);net?.send({t:'r',w:lose,l:wins})}}
  if(sp&&(me.vx||me.vz)&&me.ground)walk+=dt*10}
 function draw(dt){if(dirty)redraw();const now=performance.now()/1000,run=Math.hypot(me.vx,me.vz);shake=Math.max(0,shake-dt);
  cam.position.set(me.x+(Math.random()-.5)*shake*.3,me.y+1.6+Math.sin(walk)*.05+(Math.random()-.5)*shake*.3,me.z);cam.rotation.set(pitch,yaw,Math.sin(walk*.5)*.006);
  fov+=((run>5?86:75)-fov)*Math.min(1,dt*8);if(Math.abs(cam.fov-fov)>.05){cam.fov=fov;cam.updateProjectionMatrix()}
  for(const u of foes){const{g,legs,arms,cape,skin}=u.av;g.position.set(u.x,u.y,u.z);const moving=u.vx||u.vz,w=moving?Math.sin(now*9)*.7:0;legs[0].rotation.x=w;legs[1].rotation.x=-w;arms[0].rotation.x=-w;cape.rotation.x=moving?.55+Math.sin(now*11)*.14:.08+Math.sin(now*2)*.04;
  const bs=arms[1].userData;bs.s=Math.max(0,(bs.s||0)-dt);arms[1].rotation.x=bs.s?-1.9+(.25-bs.s)*6:w*.5;
  u.flash=Math.max(0,u.flash-dt);for(const m of skin)m.emissive.setScalar(u.flash?.7:0)}
  swing=Math.max(0,swing-dt);const k=Math.sin(swing/.25*Math.PI);hand.rotation.set(-k*1.1,k*.35,k*.5);hand.position.set(.38-k*.18,-.32+Math.sin(walk)*.018+Math.sin(now*2)*.006+(eat?.12:0),-.62-k*.1);
  slash.material.opacity=slot===0?k*.4:0;slash.rotation.z=-.6+(1-swing/.25)*1.8;
  if(hitT>0&&(hitT-=dt)<=0)q('.cross').classList.remove('hit');fx.update(dt,cam.position);ren.render(scene,cam)}
 function loop(t){const dt=Math.min(.05,(t-prev)/1000);prev=t;step(dt);draw(dt);raf=requestAnimationFrame(loop)}
 if(pub){for(const p of net.hi.players){const u=foe(p.id,p.name);u.k=p.k;u.d=p.d}for(const[k,v]of net.hi.blocks)extra.set(k,v);world();spawn();state='fight';msg('');note('Серверт тавтай морил!')}else round();
 raf=requestAnimationFrame(loop);
 el.sim={me,bot,foes,blocks,choose,attack,place,use,step,draw,look:(y,p)=>{yaw=y;pitch=p},state:()=>({state,wins,lose,slot,planks,apples,arrows:arrows.length})}}
document.body.insertAdjacentHTML('beforeend','<button type="button" id="g14" hidden></button>');
$('g14').onclick=()=>{view('mini');say('');$('mb').innerHTML='';$('mr').onclick=load;load()};
})();
