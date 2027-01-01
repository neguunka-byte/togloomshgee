// 🎯 Mongol-D (зомби горим): ард талын камер, Shift Lock, буу/хутга, зомбигийн давалгаа (three.js, MIT)
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
function shooter(){say('Ачаалж байна...');
 if(window.THREE)return shooterPick();
 const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)shooterPick()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаад «Дахин» дар.');document.head.append(sc)}
document.head.insertAdjacentHTML('beforeend',`<style>
.sh{position:fixed;inset:0;z-index:7;background:#1a1440;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;font:800 16px Rubik,system-ui;color:#fff}
.sh canvas.v{position:absolute;inset:0;width:100%;height:100%;display:block}
.sh .hud{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:60px;right:118px;display:flex;flex-wrap:wrap;gap:7px;pointer-events:none}
.sh .hud span{background:linear-gradient(#2b2a63ee,#17163cee);border:2px solid #ffffff2e;border-radius:12px;padding:6px 11px;box-shadow:0 4px 12px #0006}
.sh .hud span.hp{position:relative;padding:0;width:170px;height:32px;overflow:hidden}
.sh .hp i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#8dff8a,#1fb85a);transition:width .2s}.sh .hp.low i{background:linear-gradient(#ff8a8a,#d51f3c)}
.sh .hp b{position:relative;display:block;text-align:center;line-height:32px;text-shadow:0 1px 3px #000}
.sh button{position:absolute;border:3px solid #ffffff59;color:#fff;font:800 16px Rubik,system-ui;touch-action:none;cursor:pointer;background:linear-gradient(#3a3885dd,#1c1a4add);box-shadow:0 6px 16px #0007}
.sh button:active{filter:brightness(1.3)}
.sh .x,.sh .snd{top:calc(8px + env(safe-area-inset-top,0px));left:8px;width:44px;height:44px;border-radius:13px}.sh .snd{top:calc(60px + env(safe-area-inset-top,0px))}
.sh .fire{right:22px;bottom:calc(34px + env(safe-area-inset-bottom,0px));width:98px;height:98px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8aa5,#d51f55);font-size:36px}
.sh .sw{right:206px;bottom:calc(30px + env(safe-area-inset-bottom,0px));width:62px;height:62px;border-radius:50%;font-size:24px}
.sh .jp{right:134px;bottom:calc(106px + env(safe-area-inset-bottom,0px));width:62px;height:62px;border-radius:50%;font-size:26px}
.sh .rl{right:134px;bottom:calc(30px + env(safe-area-inset-bottom,0px));width:62px;height:62px;border-radius:50%;font-size:24px}
.sh .lk{right:22px;bottom:calc(182px + env(safe-area-inset-bottom,0px));height:42px;padding:0 13px;border-radius:21px;font-size:14px}.sh .lk.on{background:linear-gradient(#ffd84a,#f09a10);color:#3a2300}
.sh .cross{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;pointer-events:none;transition:transform .08s}
.sh .cross i{position:absolute;background:#fff;box-shadow:0 0 3px #000;border-radius:2px;width:3px;height:9px;left:13.5px}
.sh .cross i:nth-child(1){top:0}.sh .cross i:nth-child(2){bottom:0}.sh .cross i:nth-child(3),.sh .cross i:nth-child(4){width:9px;height:3px;top:13.5px;left:0}.sh .cross i:nth-child(4){left:auto;right:0}
.sh .cross::after{content:'';position:absolute;left:13px;top:13px;width:4px;height:4px;border-radius:50%;background:#ff3b5c}
.sh .cross.hit{transform:scale(1.4) rotate(45deg)}.sh .cross.hit i{background:#ffd43a}
.sh .joy{position:absolute;width:116px;height:116px;margin:-58px;border-radius:50%;border:3px solid #fff7;background:#ffffff26;pointer-events:none}.sh .joy i{position:absolute;left:34px;top:34px;width:42px;height:42px;border-radius:50%;background:#fffd}
.sh .red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 130px 40px #ff1f3f;opacity:0;transition:opacity .25s}
.sh .rad{position:absolute;right:10px;top:calc(8px + env(safe-area-inset-top,0px));width:102px;height:102px;border-radius:50%;pointer-events:none;box-shadow:0 0 0 3px #ffffff45,0 6px 16px #0007}
.sh .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:clamp(20px,4.5vw,34px);text-shadow:0 3px 0 #2a1250,0 0 18px #000;pointer-events:none;padding:0 18px}
.sh .pop{position:absolute;left:50%;top:40%;pointer-events:none;color:#ffe14d;font-size:26px;white-space:nowrap;text-shadow:0 3px 0 #7a3b00;animation:shpop .8s ease-out forwards}
.sh .pop.hs{top:30%;color:#ff4d5e;font-size:clamp(30px,7vw,46px);font-style:italic;text-shadow:0 3px 0 #fff,0 6px 0 #5a0010,0 0 20px #000}
@keyframes shpop{0%{transform:translate(-50%,0) scale(.4);opacity:0}25%{transform:translate(-50%,-14px) scale(1.2);opacity:1}100%{transform:translate(-50%,-70px) scale(1);opacity:0}}
.sh.pick{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:70px 16px 24px;overflow:auto;background:linear-gradient(#241a6b,#6d4bc4 45%,#f0729a 80%,#ffc27a)}.sh.pick h2{margin:0;font-size:26px;text-align:center}
.sh .maps{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.sh .maps button{position:static;display:flex;flex-direction:column;align-items:center;gap:6px;width:min(240px,80vw);padding:20px 12px;border-radius:20px;font-size:20px}.sh .maps b{font-size:54px}.sh .maps small{font-size:13px;opacity:.85}
.sh .other{left:50%;top:calc(58% + 76px);transform:translateX(-50%);padding:11px 22px;border-radius:14px;white-space:nowrap}
.sh .wp{position:absolute;left:8px;top:calc(112px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;gap:5px}
.sh .wp button{position:static;width:50px;height:44px;border-radius:12px;font-size:12px;line-height:1.15;padding:0}.sh .wp button small{display:block;font-size:10px;opacity:.65}.sh .wp button.on{background:linear-gradient(#ffd84a,#f09a10);color:#3a2300}
.sh .zm{right:206px;bottom:calc(106px + env(safe-area-inset-bottom,0px));width:62px;height:62px;border-radius:50%;font-size:24px}.sh .zm[hidden]{display:none}
.sh .scope{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at center,transparent 0 33vmin,#000d 34vmin)}.sh .scope[hidden]{display:none}
.sh .again{left:50%;top:58%;transform:translateX(-50%);padding:16px 38px;border-radius:18px;background:linear-gradient(#45d66a,#1f8f45);font-size:24px}
.sh.pick{justify-content:flex-start;gap:10px}.sh.pick>h2{margin-top:auto;font-size:23px}.sh.pick>.maps:last-child{margin-bottom:auto}.sh.pick h3{margin:4px 0 0;font-size:14px;opacity:.9}.sh .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.sh .chips button{position:static;padding:9px 15px;border-radius:99px;font-size:14px}.sh .chips button[aria-pressed=true]{background:linear-gradient(#ffd84a,#f09a10);color:#3a2300}.sh .chips.maps4{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));width:min(620px,92vw)}.sh .chips.maps4 button{border-radius:16px;display:grid;justify-items:center;gap:2px;padding:10px 6px}.sh .chips.maps4 b{font-size:34px}.sh .chips.maps4 small{font-size:11px;opacity:.8}.sh .maps .five{width:min(320px,82vw);font-size:24px;background:linear-gradient(#45d66a,#1f8f45)}.sh.pick .maps button{padding:10px}.sh.pick .maps b{font-size:32px}.sh.pick .maps [data-map]{width:min(180px,42vw);font-size:16px}
</style>`);
let shSound=true,shAudio;
function beep(f,to,d,type='square',v=.05){if(!shSound)return;try{shAudio||=new AudioContext();const a=shAudio,o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
// «Headshot!» гэж дуугаар хэлнэ (browser-ийн өөрийн хоолой; 🔇 үед чимээгүй)
function shout(text,vol=1){if(!shSound||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=1.15;u.pitch=.7;u.volume=vol;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
// горим сонгох: 5v5 бөмбөгтэй тулаан эсвэл зомби
const pickSet={map:0,side:0,level:1};
function shooterPick(){say('');snd.music('march');document.querySelector('.sh')?.remove();
 const el=document.createElement('div');el.className='sh pick';
 const chips=(k,list)=>`<div class="chips" data-c="${k}">${list.map((t,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===pickSet[k]}">${t}</button>`).join('')}</div>`;
 el.innerHTML=`<button type="button" class="x" aria-label="Гарах">✕</button><h2>💣 Mongol-D · 5 эсрэг 5</h2><h3>🗺 Map</h3><div class="chips maps4" data-c="map">${BMAPS.map((m,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===pickSet.map}"><b>${m.i}</b>${m.n}<small>${m.d}</small></button>`).join('')}</div><h3>👥 Баг</h3>${chips('side',['Довтлогч','Хамгаалагч'])}<h3>🤖 Бот</h3>${chips('level',['Easy','Normal','Hard','Expert'])}<div class="maps"><button type="button" class="five">▶ Тоглох<small>4 ботын хамт · 7 раунд авсан баг ялна</small></button></div><h3>🌐 Найзуудтай</h3><div class="join"><button type="button" class="mk">➕ 5v5 өрөө</button><button type="button" class="mk1">⚔️ 1v1 өрөө</button><input inputmode="numeric" maxlength="4" placeholder="Код" aria-label="Өрөөний код"><button type="button" class="jn">Орох</button></div><p class="err" role="status"></p><h3>🧟 Зомби горим</h3><div class="maps"><button type="button" data-map="village"><b>🏡</b>Тосгон</button><button type="button" data-map="ub"><b>🏙</b>Улаанбаатар төв</button></div>`;
 document.body.append(el);el.querySelector('.x').onclick=()=>{el.remove();$('back').click()};
 for(const c of el.querySelectorAll('.chips'))for(const b of c.children)b.onclick=()=>{pickSet[c.dataset.c]=+b.dataset.v;for(const o of c.children)o.setAttribute('aria-pressed',o===b)};
 el.querySelector('.five').onclick=()=>{el.remove();bombGo(pickSet.side,pickSet.level,pickSet.map)};
 el.querySelector('.mk').onclick=()=>roomOpen();el.querySelector('.mk1').onclick=()=>roomOpen('',1);const inp=el.querySelector('.join input');inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')el.querySelector('.jn').click()};
 el.querySelector('.jn').onclick=()=>{const c=inp.value.trim();if(/^\d{4}$/.test(c))roomOpen(c);else el.querySelector('.err').textContent='4 оронтой код бич.'};
 for(const b of el.querySelectorAll('[data-map]'))b.onclick=()=>{el.remove();shooterGo(b.dataset.map)};
 const watch=setInterval(()=>{if(!el.isConnected)return clearInterval(watch);if($('mini').hidden||$('home').hidden){clearInterval(watch);el.remove()}},300)}
// бууны сонголт: нэр, сум, буудах завсар (сек), цэнэглэх хугацаа, хор, мөхлөг, тархалт, нэвтлэх тоо, дуу
const GUNS=[
 {n:'Автомат',s:'Авто',mag:30,cool:.11,rel:1.4,dmg:1,pellets:1,spread:.01,pierce:1,snd:[560,90,.08],z:.86},
 {n:'Гар буу',s:'Гар',mag:12,cool:.26,rel:.7,dmg:1,pellets:1,spread:0,pierce:1,snd:[760,130,.1],z:.44},
 {n:'Шотган',s:'Шот',mag:6,cool:.75,rel:1.7,dmg:1,pellets:8,spread:.05,pierce:1,range:30,snd:[260,35,.24],z:.98},
 {n:'Мэргэн буу',s:'Мэрг',mag:5,cool:1,rel:2,dmg:3,pellets:1,spread:0,pierce:3,snd:[1100,60,.28],z:1.32}];
function shooterGo(map='village'){const T=THREE,touch=matchMedia('(pointer:coarse)').matches;say('');
 document.querySelector('.sh')?.remove();
 const el=document.createElement('div');el.className='sh';
 el.innerHTML=`<canvas class="v"></canvas><div class="scope" hidden></div><div class="red"></div><div class="cross"><i></i><i></i><i></i><i></i></div><div class="hud"><span></span><span></span><span></span><span class="hp"><i></i><b></b></span></div><canvas class="rad" width="200" height="200"></canvas><div class="msg" role="status"></div><div class="joy" hidden><i></i></div><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><button type="button" class="lk" aria-pressed="true"></button><button type="button" class="rl" aria-label="Цэнэглэх">🔄</button><div class="wp">${GUNS.map((g,i)=>`<button type="button" data-w="${i}" aria-label="${g.n}">${g.s}<small>${i+1}</small></button>`).join('')}<button type="button" data-w="4" aria-label="Хутга">🔪<small>5</small></button></div><button type="button" class="zm" aria-label="Дуран" hidden>🔍</button><button type="button" class="jp" aria-label="Үсрэх">⤴</button><button type="button" class="sw" aria-label="Буу, хутга солих">🔪</button><button type="button" class="fire" aria-label="Буудах">🔫</button>`;
 document.body.append(el);el.addEventListener('pointerdown',()=>shout(' ',0),{once:true});const q=s=>el.querySelector(s),cv=q('.v'),msg=q('.msg'),cross=q('.cross'),red=q('.red'),rad=q('.rad').getContext('2d'),[hW,hA,hK,hH]=q('.hud').children;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.2;const post=FX3.post(ren,{power:.3,sat:1.18,vig:.26});snd.music('boss');snd.vol(.3);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,700);cam.rotation.order='YXZ';scene.add(cam);scene.fog=new T.Fog('#e7a0ad',55,210);
 // ── орчин: үдшийн тэнгэр, нар, үүл, уул, мод, цэцэг ──
 const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
 const sky=new T.Mesh(new T.SphereGeometry(330,24,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false,map:canvasTex(8,256,g=>{const gr=g.createLinearGradient(0,0,0,256);[[0,'#241a6b'],[.26,'#6d4bc4'],[.4,'#f0729a'],[.48,'#ffc27a'],[1,'#ffd9a0']].forEach(s=>gr.addColorStop(...s));g.fillStyle=gr;g.fillRect(0,0,8,256)})}));scene.add(sky);
 scene.add(new T.HemisphereLight('#ffe6f0','#3d5a45',1.7));const sun=new T.DirectionalLight('#ffd9a0',2.1);sun.position.set(20,26,-16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32});scene.add(sun,sun.target);
 const glowTex=canvasTex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'#fff9');gr.addColorStop(1,'#fff0');g.fillStyle=gr;g.fillRect(0,0,128,128)});
 const glow=(col,s,x,y,z,to=scene,fog=true)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog}));m.scale.setScalar(s);m.position.set(x,y,z);to.add(m);return m};
 glow('#ffb060',90,90,34,-170,scene,false);glow('#fff3c0',32,90,34,-169,scene,false);
 const mats={},mat=(c,o={})=>o.own?new T.MeshStandardMaterial({color:c,roughness:.55,metalness:o.m||0}):(mats[c+(o.m||0)]||=new T.MeshStandardMaterial({color:c,roughness:.7,metalness:o.m||0}));
 const lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(geo,m,x=0,y=0,z=0,to=scene,shadow=true)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=shadow;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to,sh)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,to,sh),cyl=(a,b,h,m,x,y,z,to,n=14)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,to),ball=(r,m,x,y,z,to,sh)=>add(new T.SphereGeometry(r,16,12),m,x,y,z,to,sh);
 const clouds=[];for(let i=0;i<14;i++){const g=new T.Group(),a=i*.47,r=160+rnd(50);for(let j=0;j<5;j++){const b=ball(3+rnd(4),lit(j%2?'#ffd3dd':'#fff0ea'),j*4-8,rnd(2),rnd(3),g,false);b.scale.y=.55}g.position.set(Math.cos(a)*r,28+rnd(26),Math.sin(a)*r);scene.add(g);clouds.push(g)}
 for(let i=0;i<22;i++){const a=i/22*6.283,r=175+rnd(30),h=30+rnd(40),m=add(new T.ConeGeometry(28+rnd(20),h,6),i%2?'#5c4a8c':'#72599a',Math.cos(a)*r,h/2-2,Math.sin(a)*r,scene,false);add(new T.ConeGeometry(5,h*.24,6),'#fbe9f2',0,h*.39,0,m,false)}
 const ground=add(new T.CircleGeometry(260,48),'#3f8f55',0,-.06,0);ground.rotation.x=-Math.PI/2;
 const tex=canvasTex(128,128,g=>{g.fillStyle='#5cbf62';g.fillRect(0,0,128,128);g.fillStyle='#52b05a';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);for(let i=0;i<420;i++){g.fillStyle=['#6fd072','#48a052','#63c768'][i%3];g.fillRect(rnd(126),rnd(126),2,3)}});tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(19,19);tex.anisotropy=8;
 const city=map==='ub';if(city){const g=tex.image.getContext('2d');g.fillStyle='#b9b4ad';g.fillRect(0,0,128,128);g.fillStyle='#aca69f';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='#8e8982';g.lineWidth=2;for(const a of[0,64,128]){g.beginPath();g.moveTo(a,0);g.lineTo(a,128);g.moveTo(0,a);g.lineTo(128,a);g.stroke()}tex.needsUpdate=true}
 const floor=add(new T.PlaneGeometry(120,120),new T.MeshStandardMaterial({map:tex,roughness:.95}));floor.rotation.x=-Math.PI/2;
 const ring=add(new T.RingGeometry(5.4,6,48),lit('#ffe9a8'),0,.012,0,scene,false);ring.rotation.x=-Math.PI/2;ring.visible=!city;
 const L=59,walls=[];for(const[w,d,x,z]of[[120,1,0,-60],[120,1,0,60],[1,120,-60,0],[1,120,60,0]]){walls.push(box(w,2.6,d,'#7d6fa8',x,1.3,z));box(w+.3,.35,d+.3,'#c9bce8',x,2.75,z);box(w===1?1.06:w,.14,d===1?1.06:d,lit('#57f0ff'),x,2.1,z,scene,false)}
 for(const[x,z]of[-59.4,-30,0,30,59.4].flatMap(a=>[[a,-59.4],[a,59.4],[-59.4,a],[59.4,a]])){cyl(.45,.6,4.4,'#5b4b87',x,2.2,z);ball(.42,lit('#ffd46a'),x,4.7,z,scene,false);glow('#ffb347',3.4,x,4.7,z)}
 const crates=city?[[-14,4,2.4],[14,4,2.4],[-20,-26,3],[20,-26,3],[8,22,2],[-10,22,2],[-30,-2,2.4],[30,-2,2.4],[0,-26,2]]:[[-8,-6,3],[7,-9,2.4],[11,6,3],[-12,9,2.4],[0,-14,2],[-3,8,2],[15,-2,2],[-17,-12,3],[28,14,3],[34,-8,2.4],[-30,4,3],[-42,-26,2.4],[20,38,3],[-14,34,2.4],[2,46,2],[46,30,3],[-46,38,3],[42,-42,2.4],[10,-36,3],[-22,-44,2]];
 // байшин: [x,z,өргөн,урт]
 const houses=city?[]:[[-30,-18,9,7],[26,-24,8,8],[30,32,10,7],[-34,22,7,9],[0,-48,11,6],[48,6,6,10]];
 const blocks=crates.map(([x,z,s])=>{const m=box(s,s,s,'#d99a55',x,s/2,z);for(const y of[-1,1])box(s+.1,.22,s+.1,'#8a5230',0,y*(s/2-.12),0,m);for(const[a,b]of[[-1,-1],[-1,1],[1,-1],[1,1]])box(.24,s+.04,.24,'#8a5230',a*(s/2-.08),0,b*(s/2-.08),m);return m});
 for(let i=0;i<90;i++){const a=i*.07+Math.random()*.05,r=88+rnd(40),x=Math.cos(a)*r,z=Math.sin(a)*r,s=.8+Math.random()*.7,g=new T.Group();cyl(.35,.5,2,'#6e4428',0,1,0,g);const leaf=['#2f9e63','#3fb56c','#f08bb4','#2b8a70'][i%4];for(let j=0;j<3;j++)add(new T.ConeGeometry(2.3-j*.5,2.4,8),leaf,0,2.6+j*1.15,0,g);g.scale.setScalar(s);g.position.set(x,0,z);scene.add(g)}
 const scatter=(geo,col,n,y,s)=>{const m=new T.InstancedMesh(geo,mat(col),n),o=new T.Object3D();for(let i=0;i<n;i++){o.position.set(Math.random()*117-58.5,y,Math.random()*117-58.5);o.rotation.y=Math.random()*6;o.scale.setScalar(s*(.7+Math.random()*.6));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.receiveShadow=true;scene.add(m)};
 if(!city){scatter(new T.ConeGeometry(.09,.4,4),'#4fae4f',2200,.16,1);for(const c of['#ffffff','#ff8fbe','#ffd93d','#b79bff'])scatter(new T.IcosahedronGeometry(.085,0),c,160,.18,1)}
 // байшингууд
 const houseMeshes=houses.map(([x,z,w,d],i)=>{const h=4.2,m=box(w,h,d,['#c8b08e','#9fb0c9','#c9a0a0'][i%3],x,h/2,z);box(w+.5,.3,d+.5,'#5a3b52',0,h/2+.1,0,m);const roof=add(new T.ConeGeometry(Math.max(w,d)*.72,2.8,4),'#a1455c',0,h/2+1.6,0,m);roof.rotation.y=Math.PI/4;roof.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));
  for(const k of[-1,1]){for(const u of[-.28,.28]){box(1.1,1,.12,lit('#ffd46a'),u*w,.2,k*(d/2+.02),m,false);box(1.3,.16,.18,'#5a3b52',u*w,-.38,k*(d/2+.02),m,false)}}box(1.3,2.4,.14,'#4a2c22',0,-h/2+1.2,d/2+.03,m,false);return m});
 // оршуулгын газар, хатсан мод
 for(let i=0;!city&&i<46;i++){const x=-52+(i%8)*3.4+(Math.random()-.5),z=40+(i/8|0)*3.1,g=new T.Group();if(i%3){box(.8,1.1,.22,'#8f93a8',0,.55,0,g);cyl(.4,.4,.22,'#8f93a8',0,1.1,0,g).rotation.x=Math.PI/2}else{box(.22,1.4,.2,'#6e4428',0,.7,0,g);box(.8,.2,.2,'#6e4428',0,1.05,0,g)}box(.9,.12,1.6,'#6a5138',0,.06,.9,g);g.position.set(x,0,z);g.rotation.y=(Math.random()-.5)*.4;g.rotation.z=(Math.random()-.5)*.18;scene.add(g)}
 for(let i=0;!city&&i<22;i++){const x=(i%2?1:-1)*(10+rnd(46)),z=rnd(100)-50;if(houses.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d))continue;const g=new T.Group();cyl(.16,.34,3.4,'#4a3340',0,1.7,0,g,7);for(const[a,y,l]of[[.9,2.4,1.6],[-1,2.9,1.4],[.5,3.5,1.1]]){const br=cyl(.06,.11,l,'#4a3340',Math.sin(a)*l*.45,y+Math.cos(a)*l*.3,0,g,5);br.rotation.z=-a}g.position.set(x,0,z);g.rotation.y=rnd(6);scene.add(g)}
 const motes=[];for(let i=0;i<110;i++){const m=glow(i%2?'#ffe9a0':'#ffb3d1',.3,Math.random()*110-55,1+Math.random()*5,Math.random()*110-55);motes.push([m,Math.random()*6])}
 const town=city?ubCity({T,scene,add,box,cyl,ball,mat,lit,canvasTex}):{rects:[],meshes:[]},rects=[...houses,...town.rects];
 const solid=(x,z,r)=>Math.abs(x)>L-r||Math.abs(z)>L-r||crates.some(([a,b,s])=>Math.abs(x-a)<s/2+r&&Math.abs(z-b)<s/2+r)||rects.some(([a,b,w,d])=>Math.abs(x-a)<w/2+r&&Math.abs(z-b)<d/2+r);
 blocks.push(...houseMeshes,...town.meshes);
 // зам олох тор: тоглогчоос эхэлж нүд бүр хүртэлх алхмыг тоолно
 const N=L*2,way=new Int16Array(N*N),cell=v=>Math.max(0,Math.min(N-1,Math.floor(v+L))),STEPS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];let wayT=0,wall;
 const blocked=()=>wall||=Uint8Array.from({length:N*N},(_,k)=>solid(k%N-L+.5,(k/N|0)-L+.5,.95)?1:0);
 function flow(){const no=blocked(),list=[];way.fill(-1);const c=cell(P.x),e=cell(P.z);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const u=c+i,v=e+j,k=v*N+u;if(u>=0&&v>=0&&u<N&&v<N&&!no[k]){way[k]=Math.abs(i)+Math.abs(j);list.push(k)}}
  list.sort((a,b)=>way[a]-way[b]);for(let h=0;h<list.length;h++){const k=list[h],x=k%N,y=k/N|0;for(const[i,j]of STEPS.slice(0,4)){const u=x+i,v=y+j,n=v*N+u;if(u>=0&&v>=0&&u<N&&v<N&&!no[n]&&way[n]<0){way[n]=way[k]+1;list.push(n)}}}}
 const clear=(x,z,a,b,r)=>{const n=Math.ceil(Math.hypot(a-x,b-z)/.4);for(let i=1;i<n;i++)if(solid(x+(a-x)*i/n,z+(b-z)*i/n,r))return false;return true};
 // ── тоглогч ──
 const hero=new T.Group(),up=new T.Group();scene.add(hero);hero.add(up);
 const legs=[-1,1].map(k=>{const g=new T.Group();g.position.set(k*.19,.78,0);box(.3,.72,.34,'#2f3b73',0,-.36,0,g);box(.34,.16,.46,'#1b1d33',0,-.72,.05,g);hero.add(g);return g});
 box(.78,.8,.46,'#2f8cff',0,1.18,0,up);box(.8,.12,.48,'#ffd43a',0,.86,0,up);box(.56,.62,.24,'#f2a93b',0,1.2,-.34,up);
 ball(.3,'#ffcf9e',0,1.86,0,up);const helm=add(new T.SphereGeometry(.35,18,12,0,6.29,0,1.75),mat('#ff5a6e',{m:.3}),0,1.9,0,up);box(.4,.12,.06,lit('#57f0ff'),0,1.9,.31,up,false);
 box(.2,.22,.7,'#2f8cff',.42,1.28,.24,up).rotation.y=-.5;box(.2,.22,.6,'#2f8cff',-.54,1.3,.22,up);
 const gun=new T.Group();gun.position.set(-.58,1.26,.6);up.add(gun);
 const tube=(r,len,col,y,z,to)=>cyl(r,r,len,col,0,y,z,to).rotation.x=Math.PI/2,grip=(col,y,z,to)=>box(.1,.24,.14,col,0,y,z,to);
 const models=GUNS.map(()=>{const m=new T.Group();gun.add(m);return m});
 {const[a,b,c,d]=models;
  box(.16,.2,.72,'#2b2d4a',0,0,0,a);tube(.06,.42,'#9aa3c0',.03,.62,a);box(.18,.06,.4,'#ffd43a',0,.13,-.04,a);grip('#d51f55',-.18,-.18,a);box(.1,.34,.16,'#1b1d33',0,-.24,.12,a).rotation.x=.25;box(.12,.16,.3,'#8a5230',0,-.02,-.5,a);box(.19,.07,.07,lit('#57f0ff'),0,0,.26,a,false);
  box(.13,.15,.4,'#c9cfe0',0,.04,.1,b);box(.12,.07,.34,'#2b2d4a',0,-.06,.08,b);grip('#2b2d4a',-.18,-.04,b);tube(.04,.12,'#3a4066',.04,.36,b);
  box(.18,.18,.5,'#3a2a2a',0,0,0,c);tube(.07,.7,'#5a6078',.06,.6,c);tube(.055,.6,'#5a6078',-.07,.55,c);box(.17,.13,.24,'#c9772f',0,-.07,.55,c);box(.15,.2,.34,'#c9772f',0,-.06,-.4,c);grip('#3a2a2a',-.17,-.14,c);
  box(.15,.18,.7,'#1f4a3a',0,0,-.05,d);tube(.045,.95,'#2b2d4a',.03,.82,d);tube(.085,.42,'#14141c',.2,0,d);tube(.07,.02,lit('#57f0ff'),.2,.22,d);box(.13,.2,.4,'#6e4428',0,-.04,-.55,d);grip('#1f4a3a',-.18,-.2,d)}
 const knife=new T.Group();box(.09,.11,.28,'#4a2c22',0,0,-.06,knife);box(.18,.2,.06,'#ffd43a',0,0,.1,knife);const steel=mat('#dfe8ff',{m:.6});box(.05,.17,.62,steel,0,0,.44,knife);add(new T.ConeGeometry(.085,.24,4),steel,0,0,.87,knife).rotation.x=Math.PI/2;knife.position.set(-.58,1.2,.5);knife.visible=false;up.add(knife);
 const muzzle=new T.Object3D();muzzle.position.set(0,.03,.78);gun.add(muzzle);const flash=glow('#ffd060',1.4,0,0,0,muzzle);flash.visible=false;const flashLight=new T.PointLight('#ffc040',0,8);muzzle.add(flashLight);
 // ── төлөв ──
 const P={x:0,y:0,vy:0,z:12,yaw:0,pitch:-.08,face:Math.PI,hp:100};let lock=true,blade=false,swing=0,wi=0,mags=GUNS.map(g=>g.mag),zoom=false,baseFov=68,reload=0,cool=0,wave=0,kills=0,combo=0,comboT=0,rest=2.5,over=false,bots=[],fx=[],hearts=[],kick=0,flashT=0,hitT=0,redT=0,shake=0,walk=0,clock=0,aiming=0;
 function robot(boss){const g=new T.Group(),inner=new T.Group(),col=boss?'#7a1f3d':['#5b6fae','#8a5a9e','#b4653f','#3f7f86','#6b6b74'][rnd(5)],body=mat(col,{own:1}),s=boss?2.1:1;g.add(inner);
  const skin=mat(boss?'#8aa84a':['#7fb069','#93a86a','#6fa58a'][rnd(3)]),pants='#3b3550',dark='#1c1426';
  box(.72,.78,.42,body,0,1.12,0,inner);box(.3,.26,.04,skin,.14,1.0,.22,inner,false);box(.16,.14,.05,'#8f1d2c',-.18,1.28,.22,inner,false);for(const k of[-.24,.04,.27])box(.14,.2,.4,body,k,.68,0,inner);
  const head=new T.Group();head.position.set(0,1.78,.04);head.rotation.z=(Math.random()-.5)*.5;inner.add(head);box(.58,.56,.54,skin,0,0,0,head);box(.62,.14,.58,'#3a2b22',-.03,.31,-.02,head);
  for(const k of[-1,1]){box(.15,.13,.06,dark,k*.15,.05,.27,head,false);box(.07,.07,.07,lit(boss?'#ffd43a':'#ff3b30'),k*.15,.05,.29,head,false)}box(.3,.1,.06,dark,.02,-.15,.27,head,false);for(const k of[-.08,.08])box(.05,.05,.07,'#e9e4c8',k,-.12,.28,head,false);glow('#ff3020',.5,0,.05,.34,head);
  const limb=(x,y,w,h,c,end)=>{const p=new T.Group();p.position.set(x,y,0);box(w,h,w,c,0,-h/2,0,p);box(w*1.15,w*.9,w*1.4,end,0,-h,.04,p);inner.add(p);return p};
  const arms=[-1,1].map(k=>{const a=limb(k*.49,1.42,.2,.7,skin,skin);box(.25,.26,.25,body,0,-.1,0,a);a.rotation.x=-1.35;return a}),feet=[-1,1].map(k=>limb(k*.2,.72,.26,.64,pants,dark));
  const bar=new T.Sprite(new T.SpriteMaterial({color:'#170f2e',depthTest:false})),fill=new T.Sprite(new T.SpriteMaterial({color:'#ff4d6d',depthTest:false}));bar.scale.set(1,.13,1);fill.center.set(0,.5);fill.position.x=-.48;fill.scale.set(.96,.08,1);bar.position.y=fill.position.y=2.75;bar.renderOrder=8;fill.renderOrder=9;bar.visible=fill.visible=false;g.add(bar,fill);
  let x,z,n=0;do{const a=Math.random()*6.283,d=16+Math.random()*16;x=P.x+Math.cos(a)*d;z=P.z+Math.sin(a)*d}while(solid(x,z,Math.max(1,s*.6))&&++n<200);if(n>=200){x=0;z=0}g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
  spark(tmp.set(x,.2,z),'#5a3f2a',14,4);
  const hp=boss?30:2;return{g,inner,arms,feet,body,bar,fill,s,boss,hp,max:hp,speed:boss?1.9:2.1+wave*.25+Math.random()*.5,hurt:0,born:0}}
 const bitGeo=new T.BoxGeometry(.16,.16,.16);
 const spark=(p,col,n,v=4)=>{for(let i=0;i<n;i++){const o=new T.Mesh(bitGeo,lit(col));o.position.copy(p);scene.add(o);fx.push({o,t:.5+Math.random()*.4,v:new T.Vector3((Math.random()-.5)*v*2,Math.random()*v*1.4,(Math.random()-.5)*v*2)})}};
 const burstAt=(p,col,s)=>{spark(p,col,s>1?46:16,s>1?8:5);spark(p,'#ffd43a',10,6);const a=glow('#ffb050',3*s,p.x,p.y,p.z);fx.push({o:a,t:.35,d:.35,grow:9*s,fade:1,own:1});const r=add(new T.RingGeometry(.35,.5,32),new T.MeshBasicMaterial({color:'#fff2b0',transparent:true,side:T.DoubleSide,depthWrite:false}),p.x,.06,p.z,scene,false);r.rotation.x=-Math.PI/2;fx.push({o:r,t:.45,d:.45,grow:12*s,fade:1,own:1})};
 const pop=(t,c='')=>{const d=document.createElement('div');d.className='pop '+c;d.textContent=t;el.append(d);setTimeout(()=>d.remove(),800)};
 const info=()=>{const G=GUNS[wi];hW.textContent=`🌊 ${wave}/5`;hA.textContent=blade?'🔪 Хутга':reload?'🔄 ...':`${G.s} ${mags[wi]}/${G.mag}`;hK.textContent=`🧟 ${kills}`;hH.children[0].style.width=P.hp+'%';hH.children[1].textContent=`❤ ${Math.ceil(P.hp)}`;hH.classList.toggle('low',P.hp<=30)};
 let msgT=0;const tell=(t,s)=>{msg.textContent=t;msgT=s};
 function nextWave(){wave++;for(let i=0;i<3+wave*3;i++)bots.push(robot(false));if(wave===5)bots.push(robot(true));tell(wave===5?'👑 Сүүлчийн давалгаа: Аварга зомби!':`🌊 ${wave}-р давалгаа`,1.8);beep(300,700,.35,'triangle',.08);info()}
 function jump(){if(over||P.y>0)return;P.vy=7.8;P.y=.001;beep(260,620,.16,'sine',.06)}
 function reloadGun(){if(!blade&&!reload&&mags[wi]<GUNS[wi].mag&&!over){reload=GUNS[wi].rel;zoom=false;beep(500,180,.2,'sawtooth',.03);info()}}
 // ── камер ──
 const dir=new T.Vector3(),tmp=new T.Vector3(),off=new T.Vector3(),pivot=new T.Vector3(),ray=new T.Raycaster();let camDist=5;
 function placeCam(){pivot.set(P.x,2+P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0);off.set(zoom?0:lock?1.05:0,zoom?0:.5,zoom?.1:lock?3.9:5.6).applyEuler(cam.rotation);const len=off.length();off.normalize();ray.set(pivot,off);ray.far=len;const h=ray.intersectObjects([...blocks,...walls],false)[0];camDist=h?Math.max(.6,h.distance-.25):len;cam.position.copy(pivot).addScaledVector(off,camDist);if(cam.position.y<.35)cam.position.y=.35;cam.updateMatrixWorld()}
 const faceCam=()=>P.face=P.yaw+Math.PI;
 function tracer(a,b){const len=a.distanceTo(b),o=add(new T.CylinderGeometry(.025,.025,len,6),new T.MeshBasicMaterial({color:'#ffe680',transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,0,0,scene,false);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tmp.copy(b).sub(a).normalize());fx.push({o,t:.08,d:.08,fade:1,own:1})}
 function select(i){if(over||(i===4?blade:!blade&&i===wi))return;blade=i===4;if(!blade)wi=i;reload=0;swing=0;zoom=false;cool=.25;
  gun.visible=!blade;knife.visible=blade;models.forEach((m,k)=>m.visible=k===wi);muzzle.position.z=GUNS[wi].z;
  q('.sw').textContent=blade?'🔫':'🔪';q('.fire').textContent=blade?'🔪':'🔫';q('.zm').hidden=blade||wi!==3;for(const b of el.querySelectorAll('[data-w]')){const on=+b.dataset.w===(blade?4:wi);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
  beep(blade?900:300,blade?1600:500,.12,'triangle',.05);if(!blade&&!mags[wi])reloadGun();info()}
 const swap=()=>select(blade?wi:4),scope=()=>{if(!over&&!blade&&wi===3&&!reload)zoom=!zoom};
 function hit(b,dmg,at){b.hp-=dmg;b.hurt=.1;hitT=.12;spark(at,'#9be05a',6,3);beep(900,500,.06,'triangle',.06);b.bar.visible=b.fill.visible=true;b.fill.scale.x=.96*Math.max(0,b.hp/b.max);
  if(b.hp>0)return;const p=b.g.position.clone();p.y=1.2*b.s;burstAt(p,'#6fbf3f',b.s);beep(160,40,.35,'sawtooth',.08);shake=b.boss?.6:.18;scene.remove(b.g);bots.splice(bots.indexOf(b),1);kills++;combo=comboT>0?combo+1:1;comboT=2.5;pop(combo>1?`🔥 COMBO x${combo}`:'+1 🧟');
  if(!b.boss&&Math.random()<.22){const h=new T.Group();for(const k of[-1,1])ball(.2,lit('#ff4d7a'),k*.14,.1,0,h,false);add(new T.ConeGeometry(.33,.4,16),lit('#ff4d7a'),0,-.17,0,h,false).rotation.z=Math.PI;glow('#ff5c8a',1.6,0,0,0,h);h.position.set(p.x,.8,p.z);scene.add(h);hearts.push(h)}}
 // хутга: урд талын ойрын бүх зомбиг цохино
 function slash(){cool=.38;swing=.26;aiming=.5;faceCam();beep(1400,300,.12,'sawtooth',.035);const fx0=Math.sin(P.face),fz=Math.cos(P.face);
  for(const b of[...bots]){if(b.born<.5)continue;const dx=b.g.position.x-P.x,dz=b.g.position.z-P.z,d=Math.hypot(dx,dz)||1;if(d<2.3+b.s*.6&&(d<1.2*b.s||(dx*fx0+dz*fz)/d>.35))hit(b,3,tmp.set(b.g.position.x,1.2*b.s,b.g.position.z))}info()}
 function shoot(){if(over||cool>0)return;if(blade)return slash();if(reload)return;const G=GUNS[wi];if(!mags[wi])return reloadGun();mags[wi]--;cool=G.cool;kick=wi===2||wi===3?1.8:1;flashT=.05;aiming=.8;faceCam();beep(G.snd[0],G.snd[1],G.snd[2],wi===2?'sawtooth':'square',.045);
  hero.position.set(P.x,P.y,P.z);hero.rotation.y=P.face;placeCam();const fwd=cam.getWorldDirection(new T.Vector3()),skip=cam.position.distanceTo(pivot)*.8,k=touch?1.35:1.08,got=new Map();
  hero.updateMatrixWorld(true);const from=muzzle.getWorldPosition(new T.Vector3());
  const probe=(b,h,r)=>{tmp.set(b.g.position.x,h*b.s,b.g.position.z).sub(cam.position);const t=tmp.dot(dir);return t>skip&&tmp.lengthSq()-t*t<(r*b.s*k)**2?t:null};
  for(let n=0;n<G.pellets;n++){dir.copy(fwd);if(G.spread&&(n||G.pellets===1))dir.add(tmp.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(G.spread*2)).normalize();
   ray.set(cam.position,dir);ray.far=90;const wall=ray.intersectObjects([...blocks,...walls,floor],false).find(h=>h.distance>skip),max=Math.min(wall?wall.distance:70,(G.range||90)+camDist);
   // толгойг тусад нь шалгана: толгойд онвол headshot
   const hits=[];for(const b of bots){const hd=probe(b,1.8,.34),t=hd??probe(b,1.1,.58)??probe(b,.5,.4);if(t!=null&&t<max)hits.push({b,t,head:hd!=null})}
   hits.sort((a,b)=>a.t-b.t).length=Math.min(hits.length,G.pierce);
   const far=hits.length<G.pierce?max:hits[hits.length-1].t,end=cam.position.clone().addScaledVector(dir,far);tracer(from,end);
   for(const h of hits){const o=got.get(h.b)||{dmg:0,head:false,at:cam.position.clone().addScaledVector(dir,h.t)};o.dmg+=G.dmg;o.head||=h.head;got.set(h.b,o)}
   if(!hits.length&&(wall||G.pellets===1))spark(end,'#d9c7a0',G.pellets>1?1:3,2)}
  let heads=false;for(const[b,o]of got){if(o.head){heads=true;spark(o.at,'#ff3b30',10,5)}hit(b,o.head?(b.boss?3*G.dmg:b.hp):o.dmg,o.at)}
  if(heads){pop('💥 HEADSHOT!','hs');shout('Headshot!');beep(1500,2600,.16,'square',.07)}
  if(!mags[wi])reloadGun();info()}
 function end(won){over=true;lock=false;unlock();showLock();const p=Math.floor(kills/2)+(won?20:0);if(p)win(p);msg.innerHTML=(won?'🏆 Чи яллаа!':'💥 Чи ялагдлаа')+`<br><small>🧟 ${kills} зомби${p?`, +${p} оноо`:''}</small>`;beep(won?400:300,won?1200:60,.8,'triangle',.1);
  const b=document.createElement('button');b.type='button';b.className='again';b.textContent='↻ Дахин';b.onclick=()=>{quit();shooterGo(map)};const o=document.createElement('button');o.type='button';o.className='other';o.textContent='🗺 Газрын зураг солих';o.onclick=()=>{quit();shooterPick()};el.append(b,o);info()}
 // ── удирдлага ──
 const keys={},joy=q('.joy'),lk=q('.lk');let move=null,look=null,firing=false;
 const grab=()=>{if(!touch)try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()};
 function showLock(){lk.textContent=(lock?'🔒':'🔓')+' Shift Lock'+(touch?'':' (E)');lk.classList.toggle('on',lock);lk.setAttribute('aria-pressed',lock);cv.style.cursor=lock&&!touch?'none':''}
 function toggleLock(){if(over)return;lock=!lock;if(lock){faceCam();grab()}else unlock();showLock();beep(lock?500:350,lock?800:220,.1,'triangle',.05)}
 lk.onclick=toggleLock;showLock();grab();
 const turn=(dx,dy,k)=>{if(zoom)k*=.45;P.yaw-=dx*k;P.pitch=Math.max(-.75,Math.min(.6,P.pitch-dy*k))};
 // хулгана түгжигдсэн үед setPointerCapture алдаа шиддэг тул хамгаална
 const hold=id=>{if(document.pointerLockElement!==cv)try{cv.setPointerCapture(id)}catch(_){}};cv.oncontextmenu=e=>e.preventDefault();
 cv.onpointerdown=e=>{e.preventDefault();if(over)return;
  // хулгана: зүүн товч (Mouse 1) буудна, дараад барихад тасралтгүй. Түгжээгүй үед чирж камер эргүүлнэ.
  if(e.pointerType==='mouse'){if(lock){if(e.button){if(e.button===2)scope();return}grab();hold(e.pointerId)}else{look={id:e.pointerId,x:e.clientX,y:e.clientY};hold(e.pointerId);if(e.button)return}firing=true;shoot();return}
  hold(e.pointerId);if(e.clientX<innerWidth*.45&&!move){move={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px';joy.firstChild.style.transform=''}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}};
 cv.onpointermove=e=>{if(move&&e.pointerId===move.id){let x=e.clientX-move.x,y=e.clientY-move.y,d=Math.hypot(x,y),m=Math.min(1,48/(d||1));x*=m;y*=m;move.dx=x/48;move.dy=y/48;joy.firstChild.style.transform=`translate(${x}px,${y}px)`}
  else if(look&&e.pointerId===look.id&&!document.pointerLockElement){const dx=e.clientX-look.x,dy=e.clientY-look.y;look.x=e.clientX;look.y=e.clientY;turn(dx,dy,.0065)}};
 cv.onpointerup=cv.onpointercancel=e=>{if(move&&e.pointerId===move.id){move=null;joy.hidden=true}if(look&&e.pointerId===look.id)look=null;firing=false};
 // Shift Lock: товч дарахгүй, хулгана хөдлөхөд л камер эргэнэ (курсор түгжигдээгүй байсан ч)
 let edge=0;const onMouse=e=>{if(over)return;if(document.pointerLockElement===cv){edge=0;return turn(e.movementX,e.movementY,.0024)}if(!lock||touch||e.target!==cv){edge=0;return}turn(e.movementX,e.movementY,.0042);const x=e.clientX/innerWidth;edge=x<.05?-1:x>.95?1:0},onOut=()=>edge=0,onUp=()=>firing=false;
 el.addEventListener('mouseleave',onOut);
 const onKey=e=>{const k=e.code,down=e.type==='keydown';if(/^Shift(Left|Right)$/.test(k)){keys[k]=down;return}if(k==='KeyE'){if(down&&!e.repeat)toggleLock();return}if(k==='KeyQ'){if(down&&!e.repeat)swap();return}if(/^(Digit|Numpad)[1-5]$/.test(k)){if(down&&!e.repeat)select(k.at(-1)-1);return}if(!/^(Key[WASDR]|Arrow(Up|Down|Left|Right)|Space)$/.test(k))return;e.preventDefault();keys[k]=down;if(keys.KeyR)reloadGun();if(k==='Space'&&down&&!e.repeat)jump()};
 const onBlur=()=>{for(const k in keys)keys[k]=false;firing=false};
 addEventListener('mousemove',onMouse);addEventListener('pointerup',onUp);addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('blur',onBlur);
 const fire=q('.fire');fire.onpointerdown=e=>{e.preventDefault();firing=true;shoot()};fire.onpointerup=fire.onpointerleave=fire.onpointercancel=()=>firing=false;fire.oncontextmenu=e=>e.preventDefault();
 q('.rl').onclick=reloadGun;q('.jp').onpointerdown=e=>{e.preventDefault();jump()};q('.sw').onclick=swap;q('.zm').onclick=scope;for(const b of el.querySelectorAll('[data-w]'))b.onclick=()=>{b.blur();select(+b.dataset.w)};q('.snd').onclick=e=>{shSound=!shSound;e.currentTarget.textContent=shSound?'🔊':'🔇'};
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;post.size(w,h);cam.aspect=w/h;baseFov=w<h?84:68;cam.fov=baseFov;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
 function quit(){over=true;removeEventListener('mousemove',onMouse);removeEventListener('pointerup',onUp);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);unlock();post.dispose();ren.dispose();snd.music();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};
 // ── тоглоомын давталт ──
 function step(dt){clock+=dt;
  cool=Math.max(0,cool-dt);comboT-=dt;aiming-=dt;if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';swing=Math.max(0,swing-dt);if(reload&&(reload-=dt)<=0){reload=0;mags[wi]=GUNS[wi].mag;info()}
  if(firing&&!cool)shoot();
  turn(((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)+(lock?edge:0))*2.2*dt,0,1);
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);if(move){f-=move.dy;s+=move.dx}
  run=keys.ShiftLeft||keys.ShiftRight||move&&Math.hypot(move.dx,move.dy)>.97,speed=(blade?7:6)*(run?1.6:1),len=Math.max(1,Math.hypot(f,s)),sin=Math.sin(P.yaw),cos=Math.cos(P.yaw),vx=(-sin*f+cos*s)/len,vz=(-cos*f-sin*s)/len,nx=P.x+vx*speed*dt,nz=P.z+vz*speed*dt;
  if(!solid(nx,P.z,.45))P.x=nx;if(!solid(P.x,nz,.45))P.z=nz;
  const going=Math.hypot(vx,vz)>.1;if(going)walk+=dt*(run?17:11);
  if(P.y>0){P.vy-=22*dt;P.y=Math.max(0,P.y+P.vy*dt);if(!P.y)P.vy=0}
  // Shift Lock: дүр камерын зүг харна. Түгжээгүй бол явж буй зүг рүүгээ эргэнэ.
  const want=lock||aiming>0?P.yaw+Math.PI:going?Math.atan2(vx,vz):P.face;P.face+=Math.atan2(Math.sin(want-P.face),Math.cos(want-P.face))*Math.min(1,dt*18);
  if((wayT-=dt)<=0){wayT=.3;flow()}
  for(const b of bots){const p=b.g.position,dx=P.x-p.x,dz=P.z-p.z,d=Math.hypot(dx,dz);b.g.rotation.y=Math.atan2(dx,dz);b.born+=dt;if(b.born<=1)b.inner.position.y=-2.1*Math.max(0,1-b.born);b.hurt=Math.max(0,b.hurt-dt);b.body.emissive.setScalar(b.hurt?.7:0);
   const sw=Math.sin(clock*b.speed*4+b.max);if(b.born<1)continue;
   if(d>1.15*b.s){const m=b.speed*dt,r=.45*b.s;let mx,mz;
    // шулуун зам хаалттай бол хайрцгийг тойрсон замаар явна
    let tx=P.x,tz=P.z;if(!clear(p.x,p.z,P.x,P.z,r+.25)){const c=cell(p.x),e=cell(p.z);let best=way[e*N+c]??1e9;if(best<0)best=1e9;for(const[i,j]of STEPS){const u=c+i,v=e+j;if(u<0||v<0||u>=N||v>=N)continue;const w=way[v*N+u];if(w>=0&&w<best){best=w;tx=u-L+.5;tz=v-L+.5}}}
    const ax=tx-p.x,az=tz-p.z,al=Math.hypot(ax,az)||1;mx=p.x+ax/al*m;mz=p.z+az/al*m;if(!solid(mx,p.z,r))p.x=mx;if(!solid(p.x,mz,r))p.z=mz;b.inner.position.y=Math.abs(sw)*.06;b.inner.rotation.z=sw*.09;b.feet[0].rotation.x=sw*.55;b.feet[1].rotation.x=-sw*.55;b.arms[0].rotation.x=-1.4+sw*.22;b.arms[1].rotation.x=-1.4-sw*.22}
   else{for(const a of b.arms)a.rotation.x=-1.6+Math.sin(clock*12)*.6;if(P.y<.8){P.hp=Math.max(0,P.hp-(b.boss?22:9)*dt);redT=.25;info()}}}
  hearts=hearts.filter(h=>{h.rotation.y+=dt*3;h.position.y=.8+Math.sin(clock*4)*.15;if(Math.hypot(h.position.x-P.x,h.position.z-P.z)<1.1){P.hp=Math.min(100,P.hp+25);pop('+25 ❤');beep(500,1100,.25,'sine',.1);scene.remove(h);info();return false}return true});
  fx=fx.filter(o=>{o.t-=dt;if(o.v){o.v.y-=14*dt;o.o.position.addScaledVector(o.v,dt);o.o.rotation.x+=dt*8;if(o.o.position.y<.1){o.o.position.y=.1;o.v.set(0,0,0)}}if(o.grow){const k=1+o.grow*dt/Math.max(.2,o.o.scale.x);o.o.scale.multiplyScalar(k)}if(o.fade)o.o.material.opacity=Math.max(0,o.t/o.d)*o.fade;
   if(o.t>0)return true;scene.remove(o.o);if(o.own){if(!o.o.isSprite)o.o.geometry.dispose();o.o.material.dispose()}return false});
  if(P.hp<=0)return end(false);
  if(!bots.length&&(rest-=dt)<=0){if(wave===5)return end(true);if(wave){P.hp=Math.min(100,P.hp+40);pop('+40 ❤')}nextWave();rest=2.5;info()}}
 function radar(){rad.clearRect(0,0,200,200);rad.fillStyle='#17163cdd';rad.beginPath();rad.arc(100,100,100,0,7);rad.fill();rad.strokeStyle='#ffffff26';rad.lineWidth=3;for(const r of[35,70]){rad.beginPath();rad.arc(100,100,r,0,7);rad.stroke()}const sin=Math.sin(P.yaw),cos=Math.cos(P.yaw);
  const dot=(wx,wz,col,r)=>{const x=wx-P.x,z=wz-P.z;let rx=(x*cos-z*sin)*2.4,ry=(x*sin+z*cos)*2.4;const d=Math.hypot(rx,ry);if(d>90){rx*=90/d;ry*=90/d}rad.fillStyle=col;rad.beginPath();rad.arc(100+rx,100+ry,r,0,7);rad.fill()};
  for(const b of bots)dot(b.g.position.x,b.g.position.z,b.boss?'#ffd43a':'#ff4d5e',b.boss?12:7);for(const h of hearts)dot(h.position.x,h.position.z,'#7dff9a',6);
  rad.fillStyle='#fff';rad.beginPath();rad.moveTo(100,84);rad.lineTo(110,110);rad.lineTo(90,110);rad.fill()}
 function draw(dt){kick=Math.max(0,kick-dt*8);flashT-=dt;hitT-=dt;redT-=dt;shake=Math.max(0,shake-dt*1.4);flash.visible=flashT>0;flashLight.intensity=flashT>0?14:0;cross.classList.toggle('hit',hitT>0);red.style.opacity=redT>0?.75:0;
  const going=move&&(move.dx||move.dy)||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown,sw=going?Math.sin(walk):0;
  hero.position.set(P.x,P.y,P.z);hero.rotation.y=P.face;legs[0].rotation.x=P.y?-.7:sw*.8;legs[1].rotation.x=P.y?.35:-sw*.8;up.position.y=going?Math.abs(sw)*.07:Math.sin(clock*2)*.012;
  gun.position.z=.55-kick*.13;gun.rotation.x=-kick*.16+(reload?.8:aiming>0||lock?-P.pitch*.8:.15);
  {const k=swing?1-swing/.26:0;knife.rotation.set(swing?-1.2+k*2.2:-.25,swing?1.1-k*2.2:0,0);knife.position.set(-.58+(swing?k*.5:0),1.2+(swing?Math.sin(k*3.14)*.35:0),.5+(swing?Math.sin(k*3.14)*.35:0))}
  for(const c of clouds)c.position.x+=dt*.6,c.position.x>230&&(c.position.x=-230);for(const[m,k]of motes)m.position.y+=Math.sin(clock*1.5+k)*dt*.25;
  const fov=zoom?24:baseFov;if(Math.abs(cam.fov-fov)>.1){cam.fov+=(fov-cam.fov)*Math.min(1,dt*14);cam.updateProjectionMatrix()}hero.visible=!zoom;q('.scope').hidden=!zoom;
  placeCam();if(shake){cam.position.x+=(Math.random()-.5)*shake*.4;cam.position.y+=(Math.random()-.5)*shake*.4}sky.position.copy(cam.position);sun.position.set(P.x+20,26,P.z-16);sun.target.position.set(P.x,0,P.z);radar();post.render(scene,cam)}
 models.forEach((m,k)=>m.visible=k===wi);muzzle.position.z=GUNS[wi].z;el.querySelector('[data-w="0"]').classList.add('on');
 info();tell(touch?'Зүүн талд чирж яв · баруун талд чирж хар':'Хулганаа хөдөлгөж хар · WASD явах · Shift гүйх · Space үсрэх · Q хутга · E түгжээ',3);
 el.sim={map,select,scope,swap,jump,keys,placeCam,solid,P,bots:()=>bots,cam,shoot,toggleLock,locked:()=>lock,state:()=>({wave,kills,ammo:mags[wi],gun:blade?4:wi,zoom,hp:Math.round(P.hp),over,n:bots.length}),run:s=>{for(let i=0;i<s*60&&!over;i++)step(1/60)},
  aim:t=>{for(let i=0;i<4;i++){placeCam();const dx=t.g.position.x-cam.position.x,dz=t.g.position.z-cam.position.z;P.yaw=Math.atan2(-dx,-dz);P.pitch=Math.atan2(1.1*t.s-cam.position.y,Math.hypot(dx,dz))}}};
 let last=performance.now();
 function frame(now){if(!el.isConnected||$('mini').hidden||$('home').hidden)return quit();requestAnimationFrame(frame);
  const dt=Math.min(.05,Math.max(0,now-last)/1000);last=now;if(!over)step(dt);draw(dt)}
 requestAnimationFrame(frame)}
$('g12').onclick=()=>mini(shooter);
