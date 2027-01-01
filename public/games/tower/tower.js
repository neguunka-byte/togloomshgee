// 🏰 Цайз хамгаалах (tower defense): 10 давалгаа, 3 төрлийн цамхаг, 2 boss
const TW=[{n:'🏹 Нум',cost:50,range:95,dmg:11,cd:.55,col:'#c98f4e',shot:'#fff3c4'},
 {n:'💣 Их буу',cost:90,range:90,dmg:26,cd:1.4,splash:48,col:'#6b768a',shot:'#222'},
 {n:'❄️ Мөс',cost:70,range:88,dmg:5,cd:.9,slow:1.8,col:'#5fc8f0',shot:'#bff0ff'}];
const ROAD=[[-1,1],[7,1],[7,4],[1,4],[1,7],[7,7],[7,10],[4,10],[4,11]];
function tower(){const S=40,W=360,H=480,c=board2d(W,H),x=c.getContext('2d'),dpr=Math.min(3,devicePixelRatio||1);c.width=W*dpr;c.height=H*dpr;c.style.maxWidth='min(420px,max(260px,calc((100vh - 210px) * .75)))';x.scale(dpr,dpr);
 const P=ROAD.map(([a,b])=>[a*S+S/2,b*S+S/2]),road=new Set();
 for(let i=1;i<ROAD.length;i++){let[a,b]=ROAD[i-1];const[u,v]=ROAD[i];road.add(a+','+b);while(a!==u||b!==v){a+=Math.sign(u-a);b+=Math.sign(v-b);road.add(a+','+b)}}
 let gold=150,lives=10,wave=0,foes=[],shots=[],fx=[],towers=[],queue=[],wait=0,sel=0,speed=1,over=false,pick=null;
 // ── удирдлага ──
 const bar=document.createElement('div');bar.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:6px';$('mb').append(bar);
 const btn=(t,f,wide)=>{const b=document.createElement('button');b.type='button';b.className='buy';b.style.cssText='min-width:0;padding:10px 4px;font-size:14px;touch-action:manipulation';b.textContent=t;b.onclick=()=>{f();ui()};if(wide)b.style.gridColumn=wide;bar.append(b);return b};
 const kinds=TW.map((k,i)=>btn(`${k.n} ${k.cost}`,()=>{sel=i;pick=null}));
 const up=btn('⬆️ Сайжруулах',()=>{if(!pick||pick.lv>=3)return;const p=TW[pick.k].cost*pick.lv;if(gold>=p){gold-=p;pick.lv++;snd.play('up')}},'span 3');
 const go=btn('▶ Давалгаа эхлүүлэх',()=>start(),'span 2');
 const fast=btn('⏩ x1',()=>{speed=speed===1?2:1});
 function ui(){if(over){go.disabled=true;up.disabled=true;return}
  kinds.forEach((b,i)=>{b.style.outline=i===sel?'3px solid #ffd43a':'';b.style.opacity=gold>=TW[i].cost?1:.55});
  const p=pick&&TW[pick.k].cost*pick.lv;up.textContent=!pick?'⬆️ Цамхгаа дарж сайжруул':pick.lv>=3?'⭐ Дээд түвшин':`⬆️ Түвшин ${pick.lv+1} болгох: ${p}`;up.disabled=!pick||pick.lv>=3||gold<p;
  const busy=queue.length||foes.length;go.disabled=!!busy;go.textContent=busy?`Давалгаа ${wave}/10`:`▶ ${wave+1}-р давалгаа`;fast.textContent='⏩ x'+speed;
  say(`💰 ${gold} · ❤️ ${lives} · 🌊 ${wave}/10`)}
 function start(){if(over||queue.length||foes.length||wave>=10)return;wave++;snd.play('horn');const hp=38*1.30**(wave-1),quick=wave%3===0;
  for(let i=0;i<6+wave;i++)queue.push({hp:hp*(quick?.65:1),v:quick?72:44,r:10,pay:5+(wave>>2),col:quick?'#ff9140':'#b45cf0'});
  if(wave%5===0)queue.push({hp:hp*11,v:30,r:17,pay:60,col:'#d62839',boss:true});wait=0}
 c.onpointermove=c.onpointerup=null;
 c.onpointerdown=e=>{e.preventDefault();if(over)return;const r=c.getBoundingClientRect(),a=Math.floor((e.clientX-r.left)*W/r.width/S),b=Math.floor((e.clientY-r.top)*H/r.height/S);
  if(a<0||b<0||a>8||b>11)return;const t=towers.find(t=>t.a===a&&t.b===b);
  if(t)pick=t;else if(!road.has(a+','+b)&&gold>=TW[sel].cost){gold-=TW[sel].cost;pick=null;snd.play('build');towers.push({a,b,x:a*S+S/2,y:b*S+S/2,k:sel,lv:1,t:0,ang:-1.57})}else pick=null;ui();draw()};
 // ── тоглоомын логик ──
 const hit=(f,d)=>{if(f.hp<=0)return;f.hp-=d;if(f.hp<=0){gold+=f.pay;snd.play(f.boss?'boss':'coin');fx.push({x:f.x,y:f.y,r:f.r,t:.35});ui()}};
 function step(dt){
  if(queue.length&&(wait-=dt)<=0){wait=.7;const q=queue.shift();foes.push({...q,max:q.hp,x:P[0][0],y:P[0][1],i:1,ice:0,dist:0});ui()}
  for(const f of foes){f.ice=Math.max(0,f.ice-dt);let m=f.v*(f.ice?.5:1)*dt;
   while(m>0&&f.i<P.length){const[px,py]=P[f.i],d=Math.hypot(px-f.x,py-f.y),s=Math.min(m,d);if(d){f.x+=(px-f.x)/d*s;f.y+=(py-f.y)/d*s}m-=s;f.dist+=s;if(d<=s+.01)f.i++}
   if(f.i>=P.length&&f.hp>0){f.hp=0;lives=Math.max(0,lives-(f.boss?5:1));snd.play('hurt');ui()}}
  for(const t of towers){const k=TW[t.k];t.t-=dt;let best=null;for(const f of foes)if(f.hp>0&&Math.hypot(f.x-t.x,f.y-t.y)<k.range+t.lv*6&&(!best||f.dist>best.dist))best=f;
   if(best){t.ang=Math.atan2(best.y-t.y,best.x-t.x);if(t.t<=0){t.t=k.cd;snd.play(['bow','cannon','freeze'][t.k],0,.09);shots.push({x:t.x,y:t.y,to:best,k,dmg:k.dmg*1.75**(t.lv-1)})}}}
  for(const s of shots){const f=s.to,d=Math.hypot(f.x-s.x,f.y-s.y),m=330*dt;
   if(d<=m){s.done=true;if(s.k.splash){fx.push({x:f.x,y:f.y,r:s.k.splash*.6,t:.35,boom:true});for(const o of foes)if(Math.hypot(o.x-f.x,o.y-f.y)<s.k.splash)hit(o,s.dmg)}else{if(s.k.slow)f.ice=s.k.slow;hit(f,s.dmg)}}
   else{s.x+=(f.x-s.x)/d*m;s.y+=(f.y-s.y)/d*m}}
  shots=shots.filter(s=>!s.done);fx=fx.filter(e=>(e.t-=dt)>0);
  const had=foes.length;foes=foes.filter(f=>f.hp>0);
  if(!lives)return end(false);
  if(had&&!foes.length&&!queue.length){if(wave===10)return end(true);gold+=18+wave*3;snd.play('quest');ui()}}
 function end(ok){over=true;won=ok;snd.play(won?'level':'down');const p=won?30:(wave-1)*2;if(p>0)win(p);ui();draw();say(won?'🏆 Цайзаа хамгааллаа! +30 оноо':`💥 Цайз унав. ${wave-1} давалгаа давлаа${p>0?`, +${p} оноо`:''}. «Дахин» дар.`)}
 // ── зураг ──
 const dot=(px,py,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
 let won=false;const V=tower3d(c,W,H,S,()=>({P,road,towers,foes,shots,fx,lives,wave,over,won,pick:pick&&{x:pick.x,y:pick.y,range:TW[pick.k].range+pick.lv*6}}));
 function draw(){if(V.on)x.clearRect(0,0,W,H);else{for(let a=0;a<9;a++)for(let b=0;b<12;b++){x.fillStyle=(a+b)%2?'#5cb848':'#54ad41';x.fillRect(a*S,b*S,S,S)}
  // өвс, цэцэг
  for(let i=0;i<70;i++){const q=i*137%W,r=i*211%H;x.fillStyle=i%7?'#7fd060':['#ffd43a','#ff8ab5','#fff'][i%3];if(i%7){x.fillRect(q,r,2,6);x.fillRect(q+4,r+2,2,4)}else{x.beginPath();x.arc(q,r,3,0,7);x.fill()}}
  x.lineJoin=x.lineCap='round';for(const[w,col]of[[34,'#8b6a3f'],[28,'#d9b56a']]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
  x.fillStyle='#b8934f';for(let i=1;i<P.length;i++)for(let k=0;k<6;k++){const[a,b]=P[i-1],[u,v]=P[i];x.beginPath();x.arc(a+(u-a)*(k+.5)/6+(k%3-1)*7,b+(v-b)*(k+.5)/6+((k+i)%3-1)*7,2,0,7);x.fill()}
  if(pick){const r=TW[pick.k].range+pick.lv*6;dot(pick.x,pick.y,r,'#ffffff2e')}
  for(const t of towers){const k=TW[t.k];dot(t.x,t.y+3,17,'#0004');dot(t.x,t.y,17,'#9aa3b2');dot(t.x,t.y,13,k.col);
   x.save();x.translate(t.x,t.y);x.rotate(t.ang);x.fillStyle=t.k===1?'#222':t.k===2?'#fff':'#5b3b1a';x.fillRect(0,t.k===1?-5:-3,19,t.k===1?10:6);x.restore();dot(t.x,t.y,5,'#fff9');
   for(let i=0;i<t.lv;i++)dot(t.x-8+i*8,t.y+15,3,'#ffd43a')}
  // цайз
  const cx=4*S+S/2,cy=11*S+S/2;x.fillStyle='#b9c0cc';x.fillRect(cx-22,cy-12,44,32);for(const d of[-22,-6,10])x.fillRect(cx+d,cy-20,12,10);x.fillStyle='#5b3b1a';x.fillRect(cx-7,cy+2,14,18);x.fillStyle='#e8456b';x.fillRect(cx-1,cy-36,3,17);x.fillRect(cx+2,cy-36,14,9);
  for(const f of foes){dot(f.x,f.y+4,f.r,'#0003');dot(f.x,f.y,f.r,f.ice?'#7fd4ff':f.col);for(const k of[-1,1]){dot(f.x+k*f.r*.4,f.y-f.r*.2,f.r*.28,'#fff');dot(f.x+k*f.r*.4,f.y-f.r*.15,f.r*.14,'#241208')}
   if(f.boss){x.fillStyle='#ffd43a';x.beginPath();x.moveTo(f.x-10,f.y-14);x.lineTo(f.x-10,f.y-26);x.lineTo(f.x-4,f.y-20);x.lineTo(f.x,f.y-28);x.lineTo(f.x+4,f.y-20);x.lineTo(f.x+10,f.y-26);x.lineTo(f.x+10,f.y-14);x.fill()}
   x.fillStyle='#0008';x.fillRect(f.x-f.r,f.y+f.r+3,f.r*2,4);x.fillStyle='#7dff6a';x.fillRect(f.x-f.r,f.y+f.r+3,f.r*2*Math.max(0,f.hp/f.max),4)}
  for(const s of shots)dot(s.x,s.y,s.k.splash?6:3.5,s.k.shot);
  for(const e of fx){x.globalAlpha=e.t/.35;dot(e.x,e.y,e.r*(1.6-e.t*2),e.boom?'#ff9a2f':'#fff');x.globalAlpha=1}}
  // алт, амь, давалгаа талбар дээрээ
  x.fillStyle='#000a';x.fillRect(0,0,W,24);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='800 15px Rubik,sans-serif';x.fillText(`💰 ${gold}     ❤️ ${lives}     🌊 ${wave}/10`,W/2,13);x.textBaseline='alphabetic';
  if(!wave&&!towers.length){x.fillStyle='#000a';x.fillRect(30,190,300,70);x.fillStyle='#fff';x.textAlign='center';x.font='800 17px Rubik,sans-serif';x.fillText('Ногоон нүд дээр дарж',180,218);x.fillText('цамхаг барь',180,242)}}
 ui();draw();setTimeout(()=>c.scrollIntoView({block:'start',behavior:'smooth'}),50);
 // туршилтад: хугацааг гараар урагшлуулах
 c.sim=sec=>{for(let i=0;i<sec*60&&!over;i++)step(1/60);draw();return{gold,lives,wave,busy:foes.length+queue.length,over,towers:towers.length}};
 let last=performance.now(),acc=0;
 const frame=now=>{if(over||!c.isConnected||$('mini').hidden||$('home').hidden)return;
  acc+=Math.min(.1,Math.max(0,now-last)/1000)*speed;last=now;while(acc>=1/60&&!over){step(1/60);acc-=1/60}if(!over){draw();requestAnimationFrame(frame)}};
 requestAnimationFrame(frame)}
$('g11').onclick=()=>mini(tower);
