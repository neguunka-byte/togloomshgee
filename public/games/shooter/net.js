// 🌐 Mongol-D найзуудтай: өрөөний код, лобби. Тоглоомыг өрөө нээсэн хүний төхөөрөмж тооцоолно.
let room=null;
// neguun.976.mn WebSocket дамжуулдаггүй тул Worker рүү шууд холбогдоно
const wsHost=()=>location.hostname==='neguun.976.mn'?'weathered-sun-fac2.neguunka-e2a.workers.dev':location.host;
document.head.insertAdjacentHTML('beforeend',`<style>
.sh.pick .join{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.sh.pick .join button,.sh.pick .join input{position:static;border-radius:14px;padding:12px 16px;font:inherit;font-size:16px}
.sh.pick .join input{width:132px;text-align:center;border:2px solid #ffffff50;background:#10152ecc;color:#fff;box-sizing:border-box}
.sh.pick .code{font-size:46px;font-weight:900;letter-spacing:10px;margin:4px 0}.sh.pick .err{color:#ffe08a;min-height:1.2em;margin:6px 0}
.sh.pick .teams{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(420px,94vw);margin:10px auto}.sh.pick .teams>div{background:#10152ecc;border-radius:14px;padding:10px;min-height:150px}.sh.pick .teams p{margin:5px 0;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sh.pick .teams .bot{opacity:.5}
</style>`);
function roomLeave(){const R=room;room=null;if(!R)return;R.game?.stop();R.ws.onclose=null;R.ws.close()}
function roomFail(t){roomLeave();shooterPick();const e=document.querySelector('.sh.pick .err');if(e){e.textContent=t;e.scrollIntoView({block:'center'})}}
function roomOpen(code,mode=5){roomLeave();const create=!code;if(create)code=String(1000+rnd(9000));
 const name=get('nick')||'Тоглогч';let ws;
 try{ws=new WebSocket(`${location.protocol==='https:'?'wss':'ws'}://${wsHost()}/api/room?code=${code}&name=${encodeURIComponent(name)}${create?'&new=1':''}`)}catch(e){return roomFail('Найзуудтай тоглох нь зөвхөн сайт дээр ажиллана.')}
 const R=room={ws,code,id:0,host:false,players:[],map:pickSet.map,level:pickSet.level,mode,game:null};
 R.send=o=>{if(ws.readyState===1)ws.send(JSON.stringify(o))};
 const share=()=>{R.send(roomState());roomLobby()};
 const side=want=>R.players.filter(p=>p.team===want).length<R.mode?want:1-want;
 ws.onmessage=e=>{if(room!==R)return;const d=JSON.parse(e.data);
  if(d.t==='hi'){R.id=d.id;R.host=d.host;if(R.host){R.players=[{id:d.id,name,team:pickSet.side}];roomLobby()}}
  else if(d.t==='err'){if(d.why==='taken')return roomOpen('',mode);roomFail({none:'Ийм кодтой өрөө алга.',full:'Өрөө дүүрсэн байна.'}[d.why]||'Холбогдож чадсангүй.')}
  else if(d.t==='full'&&!R.host)roomFail('Өрөө дүүрсэн байна.');
  else if(d.t==='closed')roomFail('Өрөө нээсэн хүн гарлаа.');
  else if(R.host){
   if(d.t==='join'){if(!R.game&&R.players.length>=R.mode*2)return R.send({t:'full',to:d.id});const a=R.players.filter(p=>!p.team).length;R.players.push({id:d.id,name:d.name,team:side(a*2<=R.players.length?0:1)});if(R.game)R.game.join(R.players.at(-1));else share()}
   else if(d.t==='left'){R.players=R.players.filter(p=>p.id!==d.from);if(R.game)R.game.left(d.from);else share()}
   else if(d.t==='team'){const p=R.players.find(p=>p.id===d.from);if(p&&!R.game)roomSwap(p,d.team?1:0)}
   else R.game?.msg(d)}
  else{
   if(d.t==='lobby'){R.players=d.players;R.map=d.map;R.level=d.level;R.mode=d.mode;R.game?.stop();R.game=null;roomLobby()}
   else if(d.t==='start'){R.game?.stop();document.querySelector('.sh')?.remove();bombGo(0,d.level,d.map,{R,slots:d.slots})}
   else if(d.t==='s')R.game?.snap(d)}};
 ws.onclose=()=>{if(room===R)roomFail('Холболт тасарлаа.')};
 roomWait()}
function roomScreen(html){document.querySelector('.sh')?.remove();const el=document.createElement('div');el.className='sh pick';el.innerHTML='<button type="button" class="x" aria-label="Гарах">✕</button>'+html;document.body.append(el);
 el.querySelector('.x').onclick=()=>{el.remove();roomLeave();shooterPick()};
 const watch=setInterval(()=>{if(!el.isConnected)return clearInterval(watch);if($('mini').hidden||$('home').hidden){clearInterval(watch);el.remove();roomLeave()}},300);return el}
function roomState(){const R=room;return{t:'lobby',players:R.players,map:R.map,level:R.level,mode:R.mode}}
// 5v5 ⇄ 1v1 (1v1 бол хоёр тоглогч эсрэг талд)
function roomMode(n){const R=room;if(n===1&&R.players.length>2)return;R.mode=n;if(n===1&&R.players[1])R.players[1].team=1-R.players[0].team;R.send(roomState());roomLobby()}
// баг солих: 1v1-д хоёулаа байраа солино
function roomSwap(p,t){const R=room;if(R.mode===1){for(const q of R.players)q.team=q===p?t:1-t}else if(R.players.filter(q=>q!==p&&q.team===t).length<5)p.team=t;R.send(roomState());roomLobby()}
function roomWait(){roomScreen('<h2>🌐 Холбогдож байна...</h2>')}
function roomLobby(){const R=room,m=BMAPS[R.map];
 const el=roomScreen(`<h2>🌐 Өрөөний код</h2><div class="code">${R.code}</div><p>Найздаа энэ кодыг хэлээрэй.</p>${R.host?`<div class="chips md">${[5,1].map(n=>`<button type="button" data-n="${n}" aria-pressed="${R.mode===n}" ${n===1&&R.players.length>2?'disabled':''}>${n}v${n}</button>`).join('')}</div>`:`<p><b>${R.mode}v${R.mode}</b></p>`}<p>${m.i} ${m.n} · 🤖 ${['Easy','Normal','Hard','Expert'][R.level]}</p><div class="teams"><div><b>Довтлогч</b></div><div><b>Хамгаалагч</b></div></div><div class="join"><button type="button" class="tm">🔁 Баг солих</button></div><div class="maps">${R.host?`<button type="button" class="five">▶ Эхлэх<small>${R.mode===5?'дутуу хүний оронд бот орно':R.players.length<2?'найзгүй бол ботын эсрэг':'хоёулаа бэлэн'}</small></button>`:'<p>Өрөө нээсэн хүн эхлүүлэхийг хүлээж байна...</p>'}</div>`);
 const cols=el.querySelectorAll('.teams>div');
 for(const t of[0,1]){const list=R.players.filter(p=>p.team===t);for(let i=0;i<R.mode;i++){const p=document.createElement('p'),h=list[i];p.textContent=h?(h.id===R.id?'⭐ ':'👤 ')+h.name:'🤖 Бот';if(!h)p.className='bot';cols[t].append(p)}}
 for(const b of el.querySelectorAll('.md button'))b.onclick=()=>roomMode(+b.dataset.n);
 el.querySelector('.tm').onclick=()=>{const p=R.players.find(p=>p.id===R.id);if(!p)return;if(!R.host)return R.send({t:'team',team:1-p.team});roomSwap(p,1-p.team)};
 const go=el.querySelector('.five');if(go)go.onclick=()=>{const names=[...BNAMES].sort(()=>Math.random()-.5),slots=[];for(const t of[0,1]){const list=R.players.filter(p=>p.team===t);for(let i=0;i<R.mode;i++)slots.push(list[i]?{pid:list[i].id,name:list[i].name,team:t}:{pid:0,name:names.pop(),team:t})}
  el.remove();R.send({t:'start',slots,map:R.map,level:R.level});bombGo(0,R.level,R.map,{R,slots})}}
