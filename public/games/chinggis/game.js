{
const $=i=>document.getElementById(i),KEY='koc1';
const T={mn:{cred:'Түүх уншсан хоолойг компьютер бүтээв:',credh:'Морины янцгаах дуу',sub:'Түүхээ унш. Асуултад хариул. Нутгаа тэлэ.',play:'Тоглох',chap:'Бүлгүүд',how:'Яаж тоглох вэ',won:'Туг боссон нутаг',pts:'Оноо',ch:n=>`${n}-р бүлэг`,listen:'Түүх сонсох',pause:'Түр зогсоох',toq:'Асуулт руу',again:'Түүхийг дахин харах',q:n=>`Асуулт ${n}/3`,ok:'Зөв хариуллаа!',no:'Дахиад бодоорой. Хариулт нь түүхэн дотор бий.',step:'Нүүх',flag:'Туг босгох',next:'Дараагийн бүлэг',back:'Газрын зураг руу',sh:'«Монголын нууц товчоо»-ны дагуу',oth:'Бусад түүхэн сурвалжаар',src:'Сурвалж: ',raised:'Энэ нутагт туг босов',end:'Онон мөрний эхнээс эхэлсэн аян дууслаа',endp:p=>`Та 15 нутагт туг босгож, ${p} оноо авлаа.`,restart:'Эхнээс нь тоглох',sure:'Бүх ахиц арилна. Итгэлтэй байна уу?',yes:'Тийм, эхнээс нь',nov:'Монгол хоолой энэ төхөөрөмж дээр алга байна.',nofile:'Дууг нээж чадсангүй. Дахин дарж үзээрэй.',snd:'Дуу эффект',mus:'Хөгжим',home:'Нүүр',out:'Нүүр дэлгэц',sQ:'Сугалах',sW:'Үсрэх',sE:'Эргэх',sR:'Цавчих',lang:'English',map:'Газрын зураг дээрх нутгийн хүрээ ойролцоо',
 hows:[['Унш, эсвэл сонс.','Бүлэг бүр түүхээс эхэлнэ. «Түүх сонсох» товч дарж сонсож болно.'],['Хариул.','Асуулт бүр дөнгөж уншсан түүхээс гарна. Эхний удаад зөв хариулбал 10 оноо, дараагийн удаад 5 оноо.'],['Нүү.','Зөв хариулах бүрд баатар урагш нүүнэ. Гурван асуултад хариулбал тэр нутагт туг босно.']]},
en:{cred:'Story voices are computer generated:',credh:'Horse whinny',sub:'Read the story. Answer. Grow the realm.',play:'Play',chap:'Chapters',how:'How to play',won:'Banners raised',pts:'Points',ch:n=>`Chapter ${n}`,listen:'Listen to the story',pause:'Pause',toq:'Go to the questions',again:'See the story again',q:n=>`Question ${n} of 3`,ok:'Correct!',no:'Think again. The answer is in the story.',step:'Ride on',flag:'Raise the banner',next:'Next chapter',back:'Back to the map',sh:'After The Secret History of the Mongols',oth:'From other historical sources',src:'Source: ',raised:'A banner now stands here',end:'The journey from the source of the Onon is complete',endp:p=>`You raised banners in all 15 lands and earned ${p} points.`,restart:'Play from the start',sure:'This erases all progress. Are you sure?',yes:'Yes, start again',nov:'This device has no English voice.',nofile:'The recording did not open. Please press again.',snd:'Sound effects',mus:'Music',home:'Home',out:'All apps',sQ:'Draw',sW:'Leap',sE:'Spin',sR:'Strike',lang:'Монгол',map:'Land borders on the map are approximate',
 hows:[['Read or listen.','Every chapter begins with a story. Press "Listen to the story" to hear it.'],['Answer.','Every question comes from the story you have just read. A right first answer earns 10 points, a later one 5.'],['Ride.','Each right answer moves the hero forward. After three answers a banner rises over that land.']]}};
// when it runs inside neguun.976.mn, points, progress and language are the site's
let HOST=null;try{HOST=window.parent!==window&&window.parent.KOC_HOST||null}catch(e){}
let S={lang:'mn',snd:true,mus:true,ch:0,q:0,pts:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(HOST){const h=HOST.load()||{};S.ch=h.ch||0;S.q=h.q||0;S.pts=h.pts||0;S.lang=HOST.lang}
if(!T[S.lang])S.lang='mn';S.ch=Math.min(15,Math.max(0,S.ch|0));S.q=Math.min(2,Math.max(0,S.q|0));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}try{HOST&&HOST.save({ch:S.ch,q:S.q,pts:S.pts})}catch(e){}};
window.claude?.hot?.snapshot?.(()=>({S,scr}));
const t=()=>T[S.lang],C=i=>CH[i][S.lang],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,FX.still?Math.min(ms,80):ms));
const clickSnd=()=>Snd.play('tap');
let scr='home',missed=false,view=null,busy=false;

// ---------- map ----------
const mc=$('map'),mx=mc.getContext('2d'),fc=$('mapfx'),ff=fc.getContext('2d');
const P2={land:new Path2D(MAP.land),lakes:new Path2D(MAP.lakes),rivers:new Path2D(MAP.rivers),won:MAP.won.map(p=>new Path2D(p))};
const START=[2700,530];let cam={x:2760,y:590,z:4},VW=1,VH=1,dpr=1,dirty=true,reveal=null,hero=[...START],flagUp=null;
const paper=(()=>{const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#dcc48d';x.fillRect(0,0,N,N);let s=3;const r=()=>(s=s*16807%2147483647)/2147483647;const blot=(X,Y,R,col)=>{for(const a of[-N,0,N])for(const b of[-N,0,N]){if(X+a+R<0||X+a-R>N||Y+b+R<0||Y+b-R>N)continue;const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,R);g.addColorStop(0,col);g.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));x.fillStyle=g;x.fillRect(X+a-R,Y+b-R,R*2,R*2)}};
 for(let i=0;i<46;i++)blot(r()*N,r()*N,40+r()*90,r()>.5?'rgba(255,240,200,.16)':'rgba(128,86,34,.10)');for(let i=0;i<2600;i++){x.strokeStyle=r()>.5?'rgba(255,246,214,.16)':'rgba(96,62,22,.11)';x.lineWidth=.7;const X=r()*N,Y=r()*N,a=r()*6.28,l=3+r()*9;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}return mx.createPattern(c,'repeat')})();
function fit(){dpr=Math.min(devicePixelRatio||1,2);VW=innerWidth;VH=innerHeight;for(const c of[mc,fc]){c.width=VW*dpr;c.height=VH*dpr}dirty=true}
// the free part of the screen that the panel does not cover
const wide=()=>VW>VH&&VW>760;
const mid=()=>view==='panel'?(wide()?[VW*.71,VH*.56]:[VW*.5,VH*.29]):[VW*.5,VH*.55];
const scr2=p=>{const m=cam.m||mid();return[(p[0]-cam.x)*cam.z+m[0],(p[1]-cam.y)*cam.z+m[1]]};
function draw(){const m=cam.m||mid(),z=cam.z;mx.setTransform(dpr,0,0,dpr,0,0);const g=mx.createRadialGradient(VW/2,VH/2,0,VW/2,VH/2,Math.max(VW,VH)*.8);g.addColorStop(0,'#2b6b78');g.addColorStop(1,'#123947');mx.fillStyle=g;mx.fillRect(0,0,VW,VH);
 const base=()=>mx.setTransform(dpr*z,0,0,dpr*z,dpr*(m[0]-cam.x*z),dpr*(m[1]-cam.y*z));base();const px=1/z;
 mx.lineJoin='round';mx.strokeStyle='rgba(160,214,214,.20)';mx.lineWidth=16*px;mx.stroke(P2.land);mx.strokeStyle='rgba(190,232,226,.28)';mx.lineWidth=7*px;mx.stroke(P2.land);
 paper.setTransform(new DOMMatrix([px,0,0,px,0,0]));mx.fillStyle=paper;mx.fill(P2.land);mx.save();mx.clip(P2.land);
 const n=S.ch;for(let i=0;i<Math.min(n,15);i++){if(reveal&&reveal.i===i){mx.save();const a=MAP.at[i];mx.beginPath();mx.arc(a[0],a[1],reveal.r,0,7);mx.clip()}mx.fillStyle='rgba(166,34,24,.50)';mx.fill(P2.won[i]);if(reveal&&reveal.i===i)mx.restore()}
 for(let i=0;i<Math.min(n,15);i++){if(reveal&&reveal.i===i&&reveal.r<900)continue;mx.strokeStyle='rgba(122,24,14,.45)';mx.lineWidth=1.4*px;mx.stroke(P2.won[i])}
 mx.strokeStyle='rgba(52,110,124,.75)';mx.lineWidth=Math.min(2.4,.9+z*.28)*px;mx.stroke(P2.rivers);mx.restore();
 mx.fillStyle='#3c8290';mx.fill(P2.lakes);mx.strokeStyle='#4a2c12';mx.lineWidth=1.5*px;mx.stroke(P2.land);
 mx.setTransform(dpr,0,0,dpr,0,0);const mk=Math.min(1.5,.55+z*.22);for(const q of MAP.mts){const p=scr2(q);if(p[0]<-60||p[0]>VW+60||p[1]<-60||p[1]>VH+60)continue;const h=q[2]*mk;mx.beginPath();mx.moveTo(p[0]-h*.8,p[1]);mx.lineTo(p[0]-h*.1,p[1]-h);mx.lineTo(p[0]+h*.85,p[1]);mx.closePath();mx.fillStyle='#c5a768';mx.fill();mx.beginPath();mx.moveTo(p[0]-h*.1,p[1]-h);mx.lineTo(p[0]+h*.85,p[1]);mx.lineTo(p[0]+h*.12,p[1]);mx.closePath();mx.fillStyle='rgba(84,54,24,.55)';mx.fill();mx.beginPath();mx.moveTo(p[0]-h*.36,p[1]-h*.62);mx.lineTo(p[0]-h*.1,p[1]-h);mx.lineTo(p[0]+h*.2,p[1]-h*.68);mx.lineTo(p[0],p[1]-h*.56);mx.closePath();mx.fillStyle='#fbf3de';mx.fill();mx.strokeStyle='rgba(74,44,18,.7)';mx.lineWidth=1;mx.beginPath();mx.moveTo(p[0]-h*.8,p[1]);mx.lineTo(p[0]-h*.1,p[1]-h);mx.lineTo(p[0]+h*.85,p[1]);mx.stroke()}
 // board path: three stones to every land
 for(let i=0;i<15;i++){if(i>n+1)break;for(let k=1;k<=3;k++){const p=scr2(on(i,k/3)),done=i<n||(i===n&&k<=S.q);const r=k===3?15:6.5;if(p[0]<-30||p[0]>VW+30||p[1]<-30||p[1]>VH+30)continue;mx.fillStyle='rgba(40,20,6,.4)';ell(p[0],p[1]+r*.35,r*1.1,r*.72);mx.fillStyle=done?'#e9b53f':'#8d7a58';ell(p[0],p[1]+r*.16,r,r*.64);mx.fillStyle=done?'#9a1f18':'#cdbb93';ell(p[0],p[1],r*.84,r*.52);if(k===3){mx.strokeStyle=done?'#f5cf6a':'#8d7a58';mx.lineWidth=1.6;mx.beginPath();mx.ellipse(p[0],p[1],r*.52,r*.32,0,0,7);mx.stroke()}}}
 labels()}
const ell=(x,y,a,b)=>{mx.beginPath();mx.ellipse(x,y,a,b,0,0,7);mx.fill()};
function on(i,k){const a=i?MAP.at[i-1]:START,b=MAP.at[i],dx=b[0]-a[0],dy=b[1]-a[1],cx=(a[0]+b[0])/2-dy*.16,cy=(a[1]+b[1])/2+dx*.10-Math.hypot(dx,dy)*.10;return[(1-k)*(1-k)*a[0]+2*k*(1-k)*cx+k*k*b[0],(1-k)*(1-k)*a[1]+2*k*(1-k)*cy+k*k*b[1]]}
function labels(){const n=S.ch;let h='';const used=[];for(let i=Math.min(n,14);i>=0;i--){const p=scr2(MAP.at[i]);if(p[0]<0||p[0]>VW||p[1]<60||p[1]>VH)continue;const close=used.some(u=>Math.abs(u[0]-p[0])<120&&Math.abs(u[1]-p[1])<30);if(close&&i!==n)continue;used.push(p);h+=`<span class="lb${i<n?' won':''}" style="left:${p[0]|0}px;top:${(p[1]+12)|0}px">${esc(C(i).land)}</span>`}$('labels').innerHTML=h;place()}
function place(){const p=scr2(hero);$('rider').style.transform=`translate(${p[0]}px,${p[1]}px)`}
// living layer: banners, drifting clouds, dust
const puffs=[];const clouds=Array.from({length:7},(_,i)=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*.9,v:.004+Math.random()*.006}));
const cloudPic=(()=>{const c=document.createElement('canvas');c.width=400;c.height=200;const x=c.getContext('2d');for(let i=0;i<46;i++){const a=Math.random()*6.28,d=Math.sqrt(Math.random()),X=200+Math.cos(a)*d*130,Y=105+Math.sin(a)*d*42,r=24+Math.random()*34,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,250,238,.20)');g.addColorStop(1,'rgba(255,250,238,0)');x.fillStyle=g;x.fillRect(0,0,400,200)}return c})();
function flag(p,T0,k){const x=ff,h=46*k;x.strokeStyle='#4a2812';x.lineWidth=3;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0],p[1]-h);x.stroke();x.fillStyle='#f2c14e';x.beginPath();x.arc(p[0],p[1]-h,3.4,0,7);x.fill();if(k<.5)return;const w=30,H2=19;x.beginPath();for(let i=0;i<=8;i++)x.lineTo(p[0]+w*i/8,p[1]-h+4+Math.sin(T0*5-i*.8)*i*.32);x.lineTo(p[0]+w*.72,p[1]-h+4+H2/2+Math.sin(T0*5-6)*2);for(let i=8;i>=0;i--)x.lineTo(p[0]+w*i/8,p[1]-h+4+H2+Math.sin(T0*5-i*.8)*i*.32);x.closePath();x.fillStyle='#b3221a';x.fill();x.strokeStyle='#f2c14e';x.lineWidth=1.6;x.stroke();x.beginPath();x.arc(p[0]+10,p[1]-h+14,4,0,7);x.fillStyle='#f2c14e';x.fill()}
let lt=0;function live(now){requestAnimationFrame(live);if(scr!=='map'||document.hidden)return;if(dirty){draw();dirty=false}if(FX.still&&lt)return lt=0,void 0;const s=now/1000,dt=Math.min(.05,s-lt);lt=s;ff.setTransform(dpr,0,0,dpr,0,0);ff.clearRect(0,0,VW,VH);
 for(let i=0;i<Math.min(S.ch,15);i++){if(i===flagUp?.i){flag(scr2(MAP.at[i]),s,flagUp.k);continue}const p=scr2(MAP.at[i]);if(cam.z<1.4&&i<7&&i!==6)continue;if(Math.hypot(hero[0]-MAP.at[i][0],hero[1]-MAP.at[i][1])*cam.z<8){p[0]+=34}flag(p,s,1)}
 for(const c of clouds){c.x+=c.v*dt;if(c.x>1.3)c.x=-.4;const w=520*c.s;ff.globalAlpha=.22;ff.filter='none';ff.drawImage(cloudPic,c.x*VW-w/2+18,c.y*VH+36,w,w/2);ff.globalAlpha=.55;ff.drawImage(cloudPic,c.x*VW-w/2,c.y*VH,w,w/2)}ff.globalAlpha=1;
 for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.l+=dt/p.d;if(p.l>=1){puffs.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;ff.globalAlpha=(1-p.l)*p.a;ff.fillStyle=p.c;ff.beginPath();ff.arc(p.x,p.y,p.r*(p.g?1:.5+p.l*1.6),0,7);ff.fill()}ff.globalAlpha=1}
const dust=(p,n=3)=>{for(let i=0;i<n;i++)puffs.push({x:p[0]+(Math.random()-.5)*34,y:p[1]-2,vx:(Math.random()-.5)*50,vy:-14-Math.random()*20,r:6+Math.random()*9,l:0,d:.7+Math.random()*.5,a:.5,c:'#c9ab72'})};
const sparks=(p,n=70)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=80+Math.random()*260;puffs.push({x:p[0],y:p[1]-40,vx:Math.cos(a)*v,vy:Math.sin(a)*v-130,g:330,r:1.5+Math.random()*2.6,l:0,d:.9+Math.random()*.9,a:1,c:['#ffe08a','#f2b233','#d8402c','#fff6d6'][i%4]})}};
function aim(i){const a=on(i,0),b=MAP.at[i],mw=wide()?VW*.42:VW*.78,mh=view==='panel'&&!wide()?VH*.07:VH*.42;const z=Math.min(6.5,Math.max(.28,Math.min(mw/(Math.abs(a[0]-b[0])+26),mh/(Math.abs(a[1]-b[1])+26))));return{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,z,m:mid()}}
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function anim(ms,f){if(FX.still)ms=1;return new Promise(r=>{const a=performance.now();let over=false;const end=()=>{if(!over){over=true;f(1);r()}};(function go(now){if(over)return;const k=Math.min(1,Math.max(0,(now-a)/ms));if(k>=1)return end();f(k);requestAnimationFrame(go)})(a);setTimeout(end,ms+700)})}
function fly(to,ms=1500){const a={...cam,m:cam.m||mid()};return anim(ms,k=>{k=ease(k);cam={x:a.x+(to.x-a.x)*k,y:a.y+(to.y-a.y)*k,z:a.z*Math.pow(to.z/a.z,k),m:[a.m[0]+(to.m[0]-a.m[0])*k,a.m[1]+(to.m[1]-a.m[1])*k]};dirty=true})}
async function ride(i,from,to){const r=$('rider');token.gallop(1);Snd.song('ride');Snd.play('gallop',1.7);let d=0;r.classList.toggle('flip',on(i,to)[0]>on(i,from)[0]+2);await anim(1750,k=>{hero=on(i,from+(to-from)*ease(k));place();if(++d%5===0)dust(scr2(hero),2)});token.gallop(0);dirty=true}
async function rear(){FX.glow();token.play('rear');setTimeout(()=>{dust(scr2(hero),10);$('stage').classList.add('shake');setTimeout(()=>$('stage').classList.remove('shake'),350)},1620);await wait(2150)}

// ---------- screens ----------
function show(s){scr=s;document.body.dataset.scr=s;FX.active(s==='home');if(s==='home')Snd.song('ride');if(s==='map'){fit();dirty=true}else Snd.weather(.3,.3)}
function panel(h){$('pin').innerHTML=h;$('panel').hidden=false;$('panel').scrollTop=0;$('panel').classList.remove('show');void $('panel').offsetWidth;$('panel').classList.add('show')}
function shut(){Voice.stop();$('panel').hidden=true}
const head=i=>`<div class="ph"><span class="yr">${esc(C(i).y)}</span><h2>${i+1}. ${esc(C(i).t)}</h2><p class="src">${esc(CH[i].sh?t().sh:t().oth)}</p></div>`;
function voiceUI(i,ok){const b=$('hear');if(!b)return;b.onclick=()=>{if(!Voice.can(S.lang)){$('vmsg').textContent=t().nov;return}$('vmsg').textContent='';Voice.toggle(S.lang,i,C(i).p,(k,pl)=>{if(k===-2&&$('vmsg'))$('vmsg').textContent=t().nofile;const B=$('hear');if(!B)return;B.classList.toggle('on',pl);B.querySelector('span').textContent=pl?t().pause:t().listen;document.querySelectorAll('.st p').forEach((p,j)=>p.classList.toggle('now',j===k));if(pl){const e=document.querySelectorAll('.st p')[k];e&&e.scrollIntoView({block:'nearest',behavior:FX.still?'auto':'smooth'})}})}}
function read(i,replay){redo=()=>read(i,replay);view='panel';Snd.song('story');Snd.play('open');
 panel(head(i)+`<button class="hear" id="hear"><i></i><span>${t().listen}</span></button><p id="vmsg" role="status"></p><div class="st">${C(i).p.map(p=>`<p>${esc(p)}</p>`).join('')}</div>${CH[i].sh&&S.lang==='mn'?'':''}<button class="go" id="nx">${replay?t().back:t().toq}</button>`);
 voiceUI(i);$('nx').onclick=()=>{Voice.stop();if(replay){shut();view=null;fly(aim(Math.min(S.ch,14)))}else ask(i)}}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function ask(i,ord){view='panel';Snd.song('story');const q=C(i).qs[S.q],right=CH[i].a[S.q];ord=ord||mix([0,1,2]);redo=()=>ask(i,ord);if(!ask.key||ask.key!==i+'-'+S.q){ask.key=i+'-'+S.q;missed=false}
 panel(head(i)+`<p class="qn">${t().q(S.q+1)}</p><h3>${esc(q.q)}</h3>${ord.map(k=>`<button class="ans" data-k="${k}">${esc(q.o[k])}</button>`).join('')}<p id="r" role="status"></p><button class="lnk" id="re">${t().again}</button>`);
 $('re').onclick=()=>{clickSnd();read(i)};
 document.querySelectorAll('.ans').forEach(b=>b.onclick=async()=>{if(busy)return;if(+b.dataset.k!==right){missed=true;b.classList.add('no');b.disabled=true;Snd.play('wrong');$('r').textContent=t().no;return}
  busy=true;try{b.classList.add('ok');document.querySelectorAll('.ans').forEach(x=>x.disabled=true);$('re').hidden=true;const got=missed?5:10;S.pts+=got;hud(true);Snd.play('right');$('r').innerHTML=`<b>${t().ok}</b>`;redo=()=>{};await wait(950);$('panel').hidden=true;
  const s=S.q;const full=s===2;if(full){S.ch=i+1;S.q=0}else S.q=s+1;save();try{HOST&&HOST.win(got)}catch(e){}view=null;if(full){reveal={i,r:0};flagUp={i,k:0}}await fly({...aim(i),z:aim(i).z*1.12},700);await ride(i,s/3,(s+1)/3);await rear();
  if(full)await conquer(i);else{view='panel';fly(aim(i),800);ask(i)}}finally{busy=false}})}
async function conquer(i){Snd.play('conquer');const p=aim(i);fly({...p,x:MAP.at[i][0],y:MAP.at[i][1],z:p.z*(i>6?.9:.75)},2200);anim(2600,k=>{reveal={i,r:ease(k)*1100};dirty=true}).then(()=>{reveal=null;dirty=true});await wait(750);Snd.play('flag');await anim(700,k=>{flagUp={i,k}});flagUp=null;sparks(scr2(MAP.at[i]));hud(true);
 const b=$('ban');b.innerHTML=`<small>${esc(C(i).y)}</small><strong>${esc(C(i).land)}</strong><span>${t().raised}</span>`;b.hidden=false;await wait(3000);b.hidden=true;const n=i+1;if(n>=15)return finish();redo=()=>{};go(n)}
function finish(){view='panel';redo=finish;FX.glow();panel(`<div class="ph"><h2>${t().end}</h2></div><p class="big2">${t().endp(S.pts)}</p><button class="go" id="nx">${t().chap}</button><button class="lnk" id="rs">${t().restart}</button>`);fly({x:2150,y:850,z:Math.min(VW/3400,VH/1500),m:mid()},2600);$('nx').onclick=chapters;$('rs').onclick=reset}
function go(i){view='panel';if(S.q===0)hero=i?[...MAP.at[i-1]]:[...START];else hero=on(i,S.q/3);hud();fly(aim(i),1600);S.q?ask(i):read(i)}
function play(){if(busy)return;$('dlg').close();if(scr!=='map'){$('fade').classList.add('on');Snd.play('gallop',1);setTimeout(()=>{show('map');cam={...aim(Math.min(S.ch,14)),z:.34,m:[VW/2,VH/2]};S.ch>=15?(hero=[...MAP.at[14]],finish()):go(S.ch);$('fade').classList.remove('on')},FX.still?0:520)}else S.ch>=15?finish():go(S.ch)}
let redo=()=>{};
function dlg(ttl,h){$('dt').textContent=ttl;$('db').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;Snd.play('open')}
let reD=null;
function chapters(){reD=chapters;const li=(c,i)=>`<li><button ${i>S.ch?'disabled':''} data-i="${i}" class="${i<S.ch?'won':i===S.ch?'cur':''}"><b>${i+1}</b><span>${esc(c[S.lang].t)}</span><em>${esc(c[S.lang].y)}</em></button></li>`;
 dlg(t().chap,`<h3>${t().sh}</h3><ol>${CH.slice(0,12).map(li).join('')}</ol><h3>${t().oth}</h3><ol>${CH.slice(12).map((c,i)=>li(c,i+12)).join('')}</ol>${S.ch||S.q?`<button class="lnk" id="rs">${t().restart}</button>`:''}`);
 $('db').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(busy)return;if(i===S.ch)return play();$('dlg').close();if(scr!=='map')show('map');hero=S.ch>=15?[...MAP.at[14]]:S.q?on(S.ch,S.q/3):[...MAP.at[S.ch-1]];view='panel';fly(aim(i));read(i,true)});if($('rs'))$('rs').onclick=reset}
function reset(){reD=null;dlg(t().restart,`<p>${t().sure}</p><button class="go" id="yes">${t().yes}</button>`);$('yes').onclick=()=>{S.ch=0;S.q=0;S.pts=0;ask.key='';save();$('dlg').close();hud();if(scr==='map')go(0)}}
function how(){reD=how;dlg(t().how,t().hows.map(h=>`<p><b>${h[0]}</b> ${h[1]}</p>`).join('')+`<p class="src">${t().map}.</p><p class="src">${t().cred} <a href="https://huggingface.co/btsee/oron-tts" target="_blank" rel="noopener">OronTTS</a> (CC BY 4.0), Kokoro (Apache 2.0). ${t().credh}: Kubuzz, freesound.org (CC0).</p>`)}
function hud(pop){for(const e of document.querySelectorAll('.wn'))e.textContent=Math.min(15,S.ch);$('pts').textContent=S.pts;if(pop){const h=$('hud');h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop')}}
function text(){document.documentElement.lang=S.lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t()[e.dataset.t]);const i=Math.min(14,S.ch);$('cur').textContent=S.ch>=15?t().end:`${t().ch(i+1)}. ${C(i).t}`;$('lang').textContent=S.lang==='mn'?'EN':'МН';$('lang').setAttribute('aria-label',t().lang);
 for(const[k,i]of[['snd','snd'],['mus','mus']]){$(i).classList.toggle('off',!S[k]);$(i).setAttribute('aria-label',t()[k]);$(i).title=t()[k];$(i).setAttribute('aria-pressed',S[k])}$('homeb').setAttribute('aria-label',t().home);$('exitt').textContent=t().out;hud()}
$('lang').onclick=()=>{if(busy)return;Voice.stop();S.lang=S.lang==='mn'?'en':'mn';save();text();clickSnd();if(scr==='map'){dirty=true;if(!$('panel').hidden)redo()}if($('dlg').open&&reD)reD()};
$('snd').onclick=()=>{S.snd=!S.snd;save();Snd.set(S.snd,S.mus);text();clickSnd()};$('mus').onclick=()=>{S.mus=!S.mus;save();Snd.set(S.snd,S.mus);text();clickSnd()};
$('play').onclick=play;$('chap').onclick=chapters;$('how').onclick=how;$('close').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('homeb').onclick=()=>{if(busy)return;if(scr==='home')return HOST&&HOST.exit();shut();view=null;text();clickSnd();show('home')};
for(const e of['pointerdown','keydown'])addEventListener(e,()=>{Snd.unlock();Snd.set(S.snd,S.mus)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Voice.on())$('hear')?.click();Snd.sleep(document.hidden)});
addEventListener('resize',()=>{if(scr!=='map')return;fit();cam={...aim(Math.min(S.ch,14))};dirty=true});
let px=0,py=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!FX.still){document.documentElement.style.setProperty('--px',(.5-e.clientX/innerWidth).toFixed(3));document.documentElement.style.setProperty('--py',(.5-e.clientY/innerHeight).toFixed(3))}});
if(HOST)document.body.classList.add('hosted');text();show('home');FX.start($('sky'),$('mist'),$('rain'),{thunder(){if(scr==='home')setTimeout(()=>Snd.play('thunder'),420)},weather(r,w){if(scr==='home')Snd.weather(r,w)}});

// ---------- the hero ----------
const home=Stage.make($('hc'),{back:$('hb'),front:$('hf'),shake:$('homev').querySelector('.cam'),ready:()=>document.body.classList.add('ready'),fail:()=>document.body.classList.add('ready'),onMove(n){cool(n);$('homev').classList.add('fight')},onEnd(){$('homev').classList.remove('fight')}}),token=Stage.make($('rc'),{ride:true});
function place0(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,w<760?2:1.5);if(w>h){const k=Math.min(w*.57/1060,(h-(h<560?96:176))/772);home.layout(w,h,k,w-1122*k-w*.006,h-(h<560?84:120)-808*k,d)}else{const k=Math.min(w/790,(h-Math.min(w*.165,h*.09)*1.9-70-250)/800);home.layout(w,h,k,w*.5-(w<h*.62?415:590)*k,h-Math.max(228,h*.25)-800*k,d)}
 const th=Math.round(Math.min(330,Math.max(w>h?200:150,h*(w>h?.34:.235)))),tw=Math.round(th*.86),tk=th/1080;$('rc').style.cssText=`width:${tw}px;height:${th}px;left:${-tw/2}px;top:${-800*tk-225*tk}px`;token.layout(tw,th,tk,tw/2-800*tk,225*tk,Math.min(2,devicePixelRatio||1))}
place0();addEventListener('resize',place0);
const CD={Q:1.6,W:2.6,E:2.4,R:4.5};let cdT={};
function cool(n){const b=document.querySelector(`[data-k=${n}]`);if(!b)return;const a=performance.now();cdT[n]=a+CD[n]*1000;b.classList.add('cd','hit');setTimeout(()=>b.classList.remove('hit'),220);(function go(){const k=(performance.now()-a)/(CD[n]*1000);b.style.setProperty('--c',Math.min(1,k));if(k<1)requestAnimationFrame(go);else{b.classList.remove('cd')}})()}
function skill(n){if(scr!=='home'||$('dlg').open)return;if(performance.now()<(cdT[n]||0))return;home.play(n)}
document.querySelectorAll('.sk').forEach(b=>{b.addEventListener('pointerdown',e=>{if(e.button)return;Snd.unlock();Snd.set(S.snd,S.mus);skill(b.dataset.k)});b.onclick=e=>{if(!e.detail)skill(b.dataset.k)}});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const n={KeyQ:'Q',KeyW:'W',KeyE:'E',KeyR:'R'}[e.code];if(n&&scr==='home'){e.preventDefault();skill(n)}});
$('hc').style.pointerEvents='auto';$('hc').addEventListener('click',e=>{if(e.clientX>innerWidth*(innerWidth>innerHeight?.66:.5)&&!home.busy)home.play('rear')});
(function heroLoop(now){requestAnimationFrame(heroLoop);if(document.hidden||now===undefined)return;(scr==='home'?home:token).tick(now,FX.state())})();
requestAnimationFrame(live);setTimeout(()=>document.body.classList.add('ready'),3500);
window.KOC={home,token,S,save,go,play,show,text};
}
