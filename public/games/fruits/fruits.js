// 🍈 Жимсний Арал: хүчтэй жимс идээд арлуудаар тулалдах 3D адал явдал (өөрсдийн зохиол, загвар)
const FRUITS={
 fire:{n:'Гал',i:'🔥',c:'#ff6a1a',d:'шатаана',sk:['Галт бөмбөг','Дөлөн тойрог','Солир']},
 ice:{n:'Мөс',i:'❄️',c:'#6fd8ff',d:'хөлдөөнө',sk:['Мөсөн сум','Хөлдөлт','Мөсөн уул']},
 bolt:{n:'Цахилгаан',i:'⚡',c:'#ffe23a',d:'дамжин цохино',sk:['Аянга','Цахилгаан талбар','Тэнгэрийн аянга']},
 wind:{n:'Салхи',i:'🌪',c:'#7dffb0',d:'түлхэнэ',sk:['Салхин ир','Хуй салхи','Хар салхи']}};
function fruits(){say('Ачаалж байна...');
 if(window.THREE)return fruitPick();
 const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)fruitPick()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаад «Дахин» дар.');document.head.append(sc)}
const frKey=()=>'fr:'+(get('nick')||'').toLowerCase();
const frLoad=()=>{try{return Object.assign({lvl:1,xp:0,q:0,n:0},JSON.parse(localStorage.getItem(frKey())||'{}'))}catch(e){return{lvl:1,xp:0,q:0,n:0}}};
document.head.insertAdjacentHTML('beforeend',`<style>
.sh.fr{background:#2a6fb5}
.sh.fr .hud{right:10px;flex-direction:column;align-items:flex-start}
.sh.fr .hud span.bar{position:relative;padding:0;width:min(230px,58vw);height:22px;overflow:hidden;font-size:13px}.sh.fr .bar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(#8dff8a,#1fb85a);transition:width .2s}.sh.fr .bar.en i{background:linear-gradient(#8ad8ff,#1c7bd6)}.sh.fr .bar.xp{height:16px;font-size:11px}.sh.fr .bar.xp i{background:linear-gradient(#ffe27a,#f0a010)}.sh.fr .bar b{position:relative;display:block;text-align:center;line-height:22px;text-shadow:0 1px 3px #000}.sh.fr .bar.xp b{line-height:16px}
.sh.fr .hud .q{font-size:13px;max-width:min(280px,70vw);color:#ffe27a}
.sh.fr .sk{position:static;width:62px;height:62px;border-radius:50%;font-size:13px;line-height:1.1;padding:2px}.sh.fr .sk b{display:block;font-size:20px}.sh.fr .sk.off{filter:grayscale(1) brightness(.6)}
.sh.fr .skills{position:absolute;right:20px;bottom:calc(146px + env(safe-area-inset-bottom,0px));display:flex;gap:8px}
.sh.fr .fire{bottom:calc(34px + env(safe-area-inset-bottom,0px));right:22px}.sh.fr .jp{right:134px;bottom:calc(34px + env(safe-area-inset-bottom,0px))}.sh.fr .lk{bottom:calc(222px + env(safe-area-inset-bottom,0px))}.sh.fr .msg{top:36%}
@media (min-width:561px){.sh.fr .fire{bottom:calc(104px + env(safe-area-inset-bottom,0px))}.sh.fr .jp{right:22px}.sh.fr .skills{right:134px;bottom:calc(22px + env(safe-area-inset-bottom,0px))}.sh.fr .lk{bottom:calc(214px + env(safe-area-inset-bottom,0px))}.sh.fr .msg{top:28%}}
.sh.fr::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 140px #06123a66}
.sh.fr .hud{gap:5px}.sh.fr .hud>span:first-child{background:linear-gradient(135deg,#ffb02e,#e8456b);border-color:#fff8;font-size:17px;text-shadow:0 2px 3px #0008}.sh.fr .hud span.bar{border-radius:99px;border:2px solid #fff6}
.sh.fr .pop{font-size:30px;font-weight:900;color:#fff;text-shadow:0 0 6px #ff5a1a,0 3px 0 #7a1a00}.sh.fr .pop.big{font-size:46px;color:#ffe14d}
.sh.fr .msg{font-style:italic;text-shadow:0 3px 0 #14306a,0 0 22px #000a}
.sh.fr .skills .sk{border-color:#fff;box-shadow:0 0 0 3px var(--c),0 0 18px var(--c),0 6px 14px #0008}.sh.fr .skills .sk.off{box-shadow:0 6px 14px #0008}
.sh.pick [data-f]{background:linear-gradient(160deg,color-mix(in srgb,var(--c) 85%,#fff),color-mix(in srgb,var(--c) 45%,#14103a));border:3px solid #fff9;box-shadow:0 0 24px var(--c),0 10px 22px #0008;transition:transform .15s;text-shadow:0 2px 4px #000c}.sh.pick [data-f]:hover{transform:translateY(-6px) scale(1.04)}.sh.pick [data-f] b{filter:drop-shadow(0 0 10px #fff)}
</style>`);
function fruitPick(){say('');document.querySelector('.sh')?.remove();
 const el=document.createElement('div'),s=frLoad();el.className='sh pick';
 el.innerHTML=`<button type="button" class="x" aria-label="Гарах">✕</button><h2>🍈 Жимсээ сонго<br><small>Чиний түвшин: ${s.lvl}</small></h2><div class="maps">${Object.entries(FRUITS).map(([k,f])=>`<button type="button" data-f="${k}" style="--c:${f.c}"><b>${f.i}</b>${f.n}<small>${f.d}</small></button>`).join('')}</div>`;
 document.body.append(el);el.querySelector('.x').onclick=()=>{el.remove();$('back').click()};
 for(const b of el.querySelectorAll('[data-f]'))b.onclick=()=>{el.remove();fruitGo(b.dataset.f)};
 const watch=setInterval(()=>{if(!el.isConnected)return clearInterval(watch);if($('mini').hidden||$('home').hidden){clearInterval(watch);el.remove()}},300)}
function fruitGo(kind){const T=THREE,touch=matchMedia('(pointer:coarse)').matches,F=FRUITS[kind],save=frLoad();say('');
 document.querySelector('.sh')?.remove();
 const el=document.createElement('div');el.className='sh fr';
 el.innerHTML=`<canvas class="v"></canvas><div class="red"></div><div class="hud"><span></span><span class="bar"><i></i><b></b></span><span class="bar en"><i></i><b></b></span><span class="bar xp"><i></i><b></b></span><span class="q"></span></div><div class="msg" role="status"></div><div class="joy" hidden><i></i></div><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><button type="button" class="lk"></button><div class="skills" style="--c:${F.c}">${['Z','X','C'].map((k,i)=>`<button type="button" class="sk" data-s="${i}" aria-label="${F.sk[i]}"><b>${F.i}</b><span>${k}</span></button>`).join('')}</div><button type="button" class="jp" aria-label="Үсрэх">⤴</button><button type="button" class="fire" aria-label="Цохих">👊</button>`;
 document.body.append(el);const q=s=>el.querySelector(s),cv=q('.v'),msg=q('.msg'),red=q('.red'),[hL,hH,hE,hX,hQ]=q('.hud').children;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,900);cam.rotation.order='YXZ';scene.background=new T.Color('#8fd6ff');scene.fog=new T.Fog('#c4e4f2',90,330);ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
 scene.add(new T.HemisphereLight('#dff2ff','#5a7a4a',1.75));const sun=new T.DirectionalLight('#ffe0a8',2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35});scene.add(sun,sun.target);
 const mats={},mat=c=>mats[c]||=new T.MeshStandardMaterial({color:c,roughness:.75}),lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(geo,m,x=0,y=0,z=0,to=scene,sh=true)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to,sh)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,to,sh),cyl=(a,b,h,m,x,y,z,to,n=16)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,to),ball=(r,m,x,y,z,to,sh)=>add(new T.SphereGeometry(r,14,10),m,x,y,z,to,sh);
 const label=(text,x,y,z,w=14,to=scene)=>{const c=document.createElement('canvas');c.width=640;c.height=96;const g=c.getContext('2d');g.fillStyle='#14123acc';g.fillRect(4,4,632,88);g.fillStyle='#fff';g.font='800 44px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,320,50,610);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false,depthWrite:false}));s.scale.set(w,w*.15,1);s.position.set(x,y,z);to.add(s);return s};
 // ── далай, арал, гүүр ──
 const seaGeo=new T.PlaneGeometry(800,800,130,130),sea=add(seaGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.15,flatShading:true}),35,-1.3,-35,scene,false);sea.rotation.x=-Math.PI/2;sea.receiveShadow=true;const seaBase=seaGeo.attributes.position.array.slice();
 const ISL=[{x:0,z:0,r:26,top:'#6cc45a',name:'🏝 Анхны эрэг'},{x:0,z:-70,r:28,top:'#3f9a48',name:'🌴 Ширэнгэн арал'},{x:70,z:-70,r:30,top:'#6b5a66',name:'🌋 Галт уулын арал'},
  {x:70,z:-145,r:28,top:'#e8f2fb',name:'❄️ Цаст арал',beach:'#cfe2f5'},{x:0,z:-145,r:30,top:'#e3bd6f',name:'🏜 Элсэн цөл'},{x:-75,z:-145,r:28,top:'#3d2f6b',name:'💎 Болор арал',beach:'#8a78c8'},{x:-75,z:-70,r:32,top:'#2b2733',name:'🏰 Харанхуй цайз',beach:'#5a5266'}],
  HOME=[[0,6],[0,-48],[46,-70],[70,-123],[24,-145],[-53,-145],[-75,-108]],
  BRIDGE=[[-3,3,-45,-24],[25,43,-73,-67],[67,73,-118,-99],[29,43,-148,-142],[-48,-29,-148,-142],[-78,-72,-118,-101]],solids=[];
 for(const s of ISL){cyl(s.r+3,s.r+5,1,s.beach||'#ecd394',s.x,-.9,s.z,scene,40);cyl(s.r,s.r+.6,1,s.top,s.x,-.5,s.z,scene,40);label(s.name,s.x,13,s.z,16)}
 for(const[a,b,c,d]of BRIDGE){const w=b-a,h=d-c,alongX=w>h,n=Math.floor((alongX?w:h)/1.2);for(let i=0;i<n;i++)box(alongX?1.05:w,.25,alongX?h:1.05,i%2?'#a8743f':'#97662f',alongX?a+.6+i*1.2:(a+b)/2,-.12,alongX?(c+d)/2:c+.6+i*1.2);
  for(let i=0;i<=n;i+=3)for(const k of[0,1])box(.25,1.2,.25,'#6e4a24',alongX?a+i*1.2:(k?b:a),.4,alongX?(k?d:c):c+i*1.2)}
 const palm=(x,z)=>{const g=new T.Group();for(let i=0;i<5;i++)cyl(.22,.28,1,'#8a6238',i*i*.04,.5+i*.95,0,g,8);for(let i=0;i<6;i++){const l=box(2.6,.12,.7,i%2?'#2f9e4a':'#3fb85a',0,0,0,g);l.position.set(.65+Math.cos(i*1.05)*1.2,4.9,Math.sin(i*1.05)*1.2);l.rotation.y=-i*1.05;l.rotation.z=-.3}for(const k of[-1,1])ball(.24,'#6b4a1e',.65+k*.25,4.65,.2,g);g.position.set(x,0,z);g.rotation.y=Math.random()*6;scene.add(g);solids.push([x,z,.4])};
 const rock=(x,z,r,c)=>{add(new T.DodecahedronGeometry(r,0),c,x,r*.5,z).rotation.set(1,x,z);solids.push([x,z,r*.85])};
 for(const[x,z]of[[-16,10],[17,8],[-18,-9],[14,-15],[6,18],[-7,19]])palm(x,z);
 for(const[x,z]of[[-18,-60],[-12,-84],[15,-86],[20,-62],[-20,-76],[9,-52],[-10,-52],[5,-92],[-4,-78],[16,-74]])palm(x,z);
 for(const[x,z,r]of[[58,-86,2.4],[84,-58,2],[56,-56,1.6],[90,-80,2.6],[74,-92,1.8]])rock(x,z,r,'#4a3d4a');rock(20,-2,1.3,'#9aa0ad');rock(-20,2,1.6,'#9aa0ad');
 cyl(3,11,13,'#4a3a42',86,6.5,-88,scene,12);cyl(2.6,3,.6,lit('#ff7a1a'),86,13.1,-88,scene,12);solids.push([86,-88,9]);
 // хөлөг, тосгоны байшин
 {const g=new T.Group();box(5,2,11,'#7a4a24',0,0,0,g);box(4.4,.4,10.4,'#a8743f',0,1.1,0,g);cyl(.22,.22,10,'#5a3a1e',0,6,0,g,8);box(6,4,.15,'#fbf3e0',0,7,.2,g);box(1.6,1,.1,'#d6293a',.9,11,0,g);const bow=add(new T.ConeGeometry(2.5,3.5,4),'#7a4a24',0,0,7.2,g);bow.rotation.x=Math.PI/2;g.position.set(-38,-.5,8);scene.add(g)}
 for(const[x,z,c]of[[-11,-12,'#d9a066'],[12,14,'#c77a6a']]){box(5,3,4,c,x,1.5,z);const r=add(new T.ConeGeometry(4,2,4),'#8a3b3b',x,4,z);r.rotation.y=Math.PI/4;box(1,1.8,.1,'#4a2c22',x,.9,z+2.05);solids.push([x-1.3,z,2.3],[x+1.3,z,2.3])}
 const clouds=[];for(let i=0;i<14;i++){const g=new T.Group();for(let j=0;j<4;j++){const b=ball(4+rnd(4),lit('#ffffff'),j*5-8,rnd(2),rnd(3),g,false);b.scale.y=.5}g.position.set(rnd(360)-140,40+rnd(20),rnd(360)-220);scene.add(g);clouds.push(g)}
 // далайн өнгө: эргийн ойролцоо номин, холдох тусам гүн цэнхэр
 {const a=seaGeo.attributes.position,col=new Float32Array(a.count*3),near=new T.Color('#3fe0cf'),mid=new T.Color('#1799d6'),deep=new T.Color('#0c4f9e'),c=new T.Color();for(let i=0;i<a.count;i++){const x=35+a.getX(i),z=-35-a.getY(i),d=Math.min(...ISL.map(s=>Math.hypot(x-s.x,z-s.z)-s.r));c.copy(near).lerp(mid,Math.max(0,Math.min(1,(d-6)/14)));c.lerp(deep,Math.max(0,Math.min(1,(d-22)/60)));c.toArray(col,i*3)}seaGeo.setAttribute('color',new T.BufferAttribute(col,3))}
 const onLand=(x,z,m=.6)=>ISL.some(s=>Math.hypot(x-s.x,z-s.z)<s.r-m)||BRIDGE.some(([a,b,c,d])=>x>a+m&&x<b-m&&z>c-1&&z<d+1||(b-a>d-c&&x>a-1&&x<b+1&&z>c+m&&z<d-m));
 const free=(x,z,r=.5)=>onLand(x,z,r)&&!solids.some(([a,b,s])=>Math.hypot(x-a,z-b)<s+r);
 const art=fruitScenery({T,scene,add,box,cyl,ball,mat,lit,ISL,free});
 const more=fruitIslands({T,scene,add,box,cyl,ball,mat,lit,ISL,solids,free,art});
 // ── дүрүүд ──
 const person=(shirt,pants,hat,boss,sword)=>{const g=new T.Group(),body=new T.MeshStandardMaterial({color:shirt,roughness:.7});g.userData.body=body;
  const legs=[-1,1].map(k=>{const l=new T.Group();l.position.set(k*.2,.78,0);box(.3,.76,.34,pants,0,-.38,0,l);g.add(l);return l});box(.8,.8,.44,body,0,1.18,0,g);box(.82,.12,.46,'#6e4a24',0,.84,0,g);
  const head=box(.56,.54,.52,'#ffcf9e',0,1.85,0,g);for(const k of[-1,1])box(.09,.1,.04,'#222',k*.14,.05,.27,head,false);box(.2,.05,.04,'#7a2b2b',0,-.14,.27,head,false);
  box(.6,.18,.56,hat,0,2.17,0,g);if(boss){box(.95,.08,.7,hat,0,2.13,0,g);box(.16,.16,.06,'#ffd43a',0,2.22,.3,g);box(.4,.3,.1,'#222',0,1.68,.25,g)}
  const arms=[-1,1].map(k=>{const a=new T.Group();a.position.set(k*.54,1.5,0);box(.24,.4,.26,body,0,-.14,0,a);box(.22,.4,.24,'#ffcf9e',0,-.52,0,a);g.add(a);return a});
  if(sword){box(.08,.16,.9,'#dfe8ff',0,-.75,.45,arms[0]);box(.1,.3,.12,'#ffd43a',0,-.75,.02,arms[0])}
  return{g,legs,arms,body}};
 const hero=person('#e23b4e','#2b4a9a','#ffd43a',false,false);scene.add(hero.g);box(.6,.2,.58,'#3a2418',0,2.08,-.03,hero.g);box(.6,.34,.14,'#3a2418',0,1.93,-.27,hero.g);box(.86,.14,.5,F.c,0,1.55,0,hero.g);
 const cape=new T.Group();cape.position.set(0,1.52,-.27);box(.76,1.05,.07,new T.MeshStandardMaterial({color:F.c,emissive:F.c,emissiveIntensity:.25}),0,-.52,0,cape);box(.3,.3,.08,lit('#ffffff'),0,-.35,-.02,cape,false);hero.g.add(cape);
 const aura=art.glow(F.c,3.4,0,1.2,0,hero.g,.32),motes=Array.from({length:10},()=>art.glow(F.c,.3,0,0,0,hero.g,.9));
 {const cap=person('#f4f4f4','#33415c','#1c2540',true,false);cap.g.position.set(5,0,-6);cap.g.rotation.y=-.6;scene.add(cap.g);label('Ахмад Боргил',5,3.3,-6,4.5);solids.push([5,-6,.6])}
 // ── төлөв ──
 const maxHp=()=>100+20*(save.lvl-1),need=()=>60*save.lvl,P={x:0,y:0,vy:0,z:6,yaw:0,pitch:-.16,face:Math.PI,hp:maxHp(),en:100};
 let lock=true,over=false,cool=0,cds=[0,0,0],combo=0,swing=0,hurtT=9,redT=0,shake=0,walk=0,clock=0,msgT=0,jumps=0,aim=0,fx=[],shots=[],foes=[],dead=0;
 const KINDS=[{n:'Далайн дээрэмчин',isl:0,hp:40,dmg:5,xp:20,sp:3,shirt:'#7a8a9a',hat:'#d6293a',s:1,num:6},
  {n:'Ширэнгийн дээрэмчин',isl:1,hp:120,dmg:10,xp:45,sp:3.6,shirt:'#5a7a3a',hat:'#2b2b2b',s:1.1,num:7},
  {n:'Ахмад Хар Сахал',isl:1,hp:650,dmg:18,xp:180,sp:3.4,shirt:'#3a2a4a',hat:'#14141c',s:1.9,num:1,boss:true,at:[0,-84]},
  {n:'Галт дээрэмчин',isl:2,hp:260,dmg:17,xp:90,sp:4,shirt:'#a8432a',hat:'#14141c',s:1.15,num:7},
  {n:'Галт уулын хаан',isl:2,hp:1600,dmg:30,xp:600,sp:3.8,shirt:'#7a1020',hat:'#ffb020',s:2.5,num:1,boss:true,at:[78,-74]},
  {n:'Цасан дээрэмчин',isl:3,hp:380,dmg:21,xp:140,sp:4,shirt:'#4a7ab8',hat:'#ffffff',s:1.15,num:6},
  {n:'Мөсөн аварга',isl:3,hp:2400,dmg:34,xp:900,sp:3.6,shirt:'#9ad8f0',hat:'#ffffff',s:2.6,num:1,boss:true,at:[70,-162]},
  {n:'Элсний дээрэмчин',isl:4,hp:500,dmg:25,xp:190,sp:4.2,shirt:'#c9903e',hat:'#f4efe4',s:1.15,num:6},
  {n:'Цөлийн хаан',isl:4,hp:3200,dmg:39,xp:1300,sp:3.8,shirt:'#b8860b',hat:'#1c5a8a',s:2.6,num:1,boss:true,at:[0,-160]},
  {n:'Болор харуул',isl:5,hp:660,dmg:30,xp:260,sp:4.3,shirt:'#7a5ad0',hat:'#6ae8ff',s:1.2,num:6},
  {n:'Болор эзэн',isl:5,hp:4300,dmg:44,xp:1800,sp:3.9,shirt:'#c03aa8',hat:'#6ae8ff',s:2.7,num:1,boss:true,at:[-77,-157]},
  {n:'Сүүдрийн дайчин',isl:6,hp:850,dmg:35,xp:340,sp:4.5,shirt:'#2a1c3a',hat:'#a04bff',s:1.25,num:6},
  {n:'Харанхуйн эзэн',isl:6,hp:6000,dmg:50,xp:3000,sp:4,shirt:'#14081f',hat:'#c87bff',s:3,num:1,boss:true,at:[-75,-57]}];
 const QUESTS=[[0,5],[1,6],[2,1],[3,6],[4,1],[5,5],[6,1],[7,5],[8,1],[9,5],[10,1],[11,5],[12,1]];
 {const Q=QUESTS[Math.min(save.q,QUESTS.length-1)],h=HOME[KINDS[Q[0]].isl];P.x=h[0];P.z=h[1];P.home=KINDS[Q[0]].isl}
 function spawn(kind){const K=KINDS[kind],s=ISL[K.isl],m=person(K.shirt,'#3b3550',K.hat,K.boss,true);let x,z,n=0;if(K.at)[x,z]=K.at;else do{const a=Math.random()*6.283,r=5+Math.random()*(s.r-8);x=s.x+Math.cos(a)*r;z=s.z+Math.sin(a)*r}while((!free(x,z,.8)||Math.hypot(x-P.x,z-P.z)<11)&&++n<80);
  m.g.position.set(x,0,z);m.g.scale.setScalar(K.s);scene.add(m.g);const bar=new T.Sprite(new T.SpriteMaterial({color:'#170f2e'})),fill=new T.Sprite(new T.SpriteMaterial({color:'#ff4d6d'}));bar.scale.set(1.1,.13,1);fill.center.set(0,.5);fill.position.set(-.52,2.6,.01);bar.position.y=2.6;fill.scale.set(1.04,.08,1);fill.renderOrder=2;fill.material.depthTest=false;bar.material.depthTest=false;m.g.add(bar,fill);
  if(K.boss)label('👑 '+K.n,0,3.1,0,2.6,m.g);
  foes.push({...m,K,kind,hp:K.hp,max:K.hp,fill,home:[x,z],cd:1,hurt:0,stun:0,burn:0,kx:0,kz:0,ph:Math.random()*6})}
 KINDS.forEach((K,k)=>{for(let i=0;i<K.num;i++)spawn(k)});const respawn=[];
 const pop=(t,c='')=>{const d=document.createElement('div');d.className='pop '+c;d.textContent=t;el.append(d);setTimeout(()=>d.remove(),800)};
 const tell=(t,s)=>{msg.textContent=t;msgT=s};
 const store=()=>{try{localStorage.setItem(frKey(),JSON.stringify(save))}catch(e){}};
 const bar=(h,v,max,text)=>{h.children[0].style.width=Math.max(0,Math.min(100,v/max*100))+'%';h.children[1].textContent=text};
 let shown='';
 function info(){const Q=QUESTS[save.q],key=[save.lvl,save.xp,save.q,save.n,Math.ceil(P.hp),Math.floor(P.en),cds.map(c=>Math.ceil(c)).join()].join();if(key===shown)return;shown=key;
  hL.textContent=`${F.i} Түвшин ${save.lvl}`;bar(hH,P.hp,maxHp(),`❤ ${Math.ceil(P.hp)}/${maxHp()}`);bar(hE,P.en,100,`⚡ ${Math.floor(P.en)}`);bar(hX,save.xp,need(),`XP ${save.xp}/${need()}`);
  hQ.textContent=Q?`📜 ${KINDS[Q[0]].n}: ${save.n}/${Q[1]} · ${ISL[KINDS[Q[0]].isl].name}`:'🏆 Бүх даалгавар биелсэн!';
  el.querySelectorAll('.sk').forEach((b,i)=>{const lv=[1,3,5][i],off=save.lvl<lv;b.classList.toggle('off',off||cds[i]>0||P.en<[15,30,50][i]);b.children[1].textContent=off?`Lv ${lv}`:cds[i]>0?Math.ceil(cds[i]):['Z','X','C'][i]})}
 function gain(xp){save.xp+=xp;while(save.xp>=need()){save.xp-=need();save.lvl++;P.hp=maxHp();P.en=100;tell(`⬆️ Түвшин ${save.lvl}!`+(save.lvl===3?' X чадвар нээгдлээ':save.lvl===5?' C чадвар нээгдлээ':''),2.5);beep(500,1500,.5,'triangle',.1);boom(P.x,1,P.z,'#ffd43a',3);flare(new T.CylinderGeometry(1.4,1.4,16,24,1,true),'#ffe27a',P.x,8,P.z,.9,.6,.3)}}
 // ── эффект ──
 const bit=new T.BoxGeometry(.18,.18,.18);
 const spark=(x,y,z,col,n,v=5)=>{for(let i=0;i<n;i++){const o=new T.Mesh(bit,lit(col));o.position.set(x,y,z);scene.add(o);fx.push({o,t:.4+Math.random()*.4,v:new T.Vector3((Math.random()-.5)*v*2,Math.random()*v*1.3,(Math.random()-.5)*v*2)})}};
 const glowMat=(col,op=.75)=>new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 const blink=(col,size,x,y,z,t=.3)=>{const o=art.glow(col,size*.6,x,y,z,scene,.55);fx.push({o,t,d:t,grow:1.5,fade:.55,own:'s'})};
 const flare=(geo,col,x,y,z,t,grow=0,op=.75)=>{const o=add(geo,glowMat(col,op),x,y,z,scene,false);fx.push({o,t,d:t,grow,fade:op,own:1});return o};
 function boom(x,y,z,col,r){blink(col,r*2.6,x,y,z);blink('#ffffff',r*.5,x,y,z,.16);flare(new T.SphereGeometry(r*.35,16,12),col,x,y,z,.35,5);flare(new T.RingGeometry(r*.55,r*.75,36),'#ffffff',x,.1,z,.45,2.2).rotation.x=-Math.PI/2;spark(x,y,z,col,14,r*1.6)}
 // ── гэмтээх ──
 function hurt(f,d,o={}){if(f.hp<=0)return;f.hp-=d;f.hurt=.12;f.cd=Math.max(f.cd,.35);const p=f.g.position;spark(p.x,1.3*f.K.s,p.z,o.col||'#fff2a0',4,3);
  const tag=document.createElement('div');tag.className='pop'+(d>=60?' big':'');tag.textContent=Math.round(d);tag.style.marginLeft=(rnd(90)-45)+'px';el.append(tag);setTimeout(()=>tag.remove(),700);
  if(o.stun)f.stun=Math.max(f.stun,o.stun*(f.K.boss?.35:1));if(o.burn){f.burn=3;f.burnD=o.burn}if(o.push&&!f.K.boss){const dx=p.x-P.x,dz=p.z-P.z,l=Math.hypot(dx,dz)||1;f.kx=dx/l*o.push;f.kz=dz/l*o.push}
  f.fill.scale.x=1.04*Math.max(0,f.hp/f.max);if(f.hp<=0)die(f)}
 function die(f){const p=f.g.position;boom(p.x,1.2*f.K.s,p.z,'#ffffff',1.5*f.K.s);beep(220,50,.3,'sawtooth',.07);scene.remove(f.g);foes.splice(foes.indexOf(f),1);respawn.push({k:f.kind,t:f.K.boss?45:7});gain(f.K.xp);
  const Q=QUESTS[save.q];if(Q&&Q[0]===f.kind&&++save.n>=Q[1]){save.q++;save.n=0;const last=save.q===QUESTS.length,pts=last?30:5;win(pts);tell(last?`🏆 Чи арлуудыг аварлаа! +${pts} оноо`:`✅ Даалгавар биеллээ! +${pts} оноо`,3);beep(600,1400,.6,'triangle',.1)}store()}
 const elem=d=>({col:F.c,burn:kind==='fire'?d*.12:0,stun:kind==='ice'?2:0,push:kind==='wind'?14:0});
 const chain=(from,d)=>{if(kind!=='bolt')return;let n=0;for(const o of[...foes]){if(o===from||n>=2)continue;const a=o.g.position,b=from.g.position;if(a.distanceTo(b)<9){n++;const len=a.distanceTo(b),m=flare(new T.BoxGeometry(.12,.12,len),F.c,(a.x+b.x)/2,1.4,(a.z+b.z)/2,.18,0,1);m.lookAt(a.x,1.4,a.z);hurt(o,d*.5,{col:F.c})}}};
 // камерын зүгт байгаа ойрын дайсныг онилно
 function target(range){const a=P.yaw+Math.PI;let best=null,score=1e9;for(const f of foes){const dx=f.g.position.x-P.x,dz=f.g.position.z-P.z,d=Math.hypot(dx,dz),off=Math.abs(Math.atan2(Math.sin(Math.atan2(dx,dz)-a),Math.cos(Math.atan2(dx,dz)-a)));if(d<range&&off<(d<5?1.2:.45)&&d+off*18<score){score=d+off*18;best=f}}return best}
 const faceTo=f=>{P.face=f?Math.atan2(f.g.position.x-P.x,f.g.position.z-P.z):P.yaw+Math.PI;aim=.5};
 function punch(){if(over||dead||cool>0)return;const f=target(3.6);faceTo(f);combo=(combo+1)%4;cool=combo?.28:.55;swing=.22;beep(combo?200:140,60,.1,'square',.05);
  const dx=Math.sin(P.face),dz=Math.cos(P.face);for(const o of[...foes]){const x=o.g.position.x-P.x,z=o.g.position.z-P.z,d=Math.hypot(x,z)||1;if(d<2.2+o.K.s*.6&&(d<1.2||(x*dx+z*dz)/d>.3)){hurt(o,(12+3*(save.lvl-1))*(combo?1:1.8),{push:combo?0:9});shake=.12}}
  flare(new T.TorusGeometry(1.1,.1,6,20,2.4),'#ffffff',P.x+dx*.8,P.y+1.3,P.z+dz*.8,.14,2,.6).rotation.set(Math.PI/2,0,-P.face+Math.PI*.12);info()}
 function skill(i){if(over||dead||cool>0||cds[i]>0||save.lvl<[1,3,5][i]||P.en<[15,30,50][i])return false;P.en-=[15,30,50][i];cds[i]=[1.4,5,10][i];cool=.35;swing=.3;
  const L=save.lvl,dmg=[28+7*L,40+10*L,85+16*L][i],t=target(i===2?30:28);faceTo(t);tell(`${F.i} ${F.sk[i]}!`,.9);beep([700,300,150][i],[120,900,40][i],[.25,.4,.7][i],i===2?'sawtooth':'triangle',.09);
  const dx=Math.sin(P.face),dz=Math.cos(P.face);
  if(i===0){const g=new T.Group();if(kind==='fire'){ball(.45,lit('#ffd43a'),0,0,0,g,false);add(new T.SphereGeometry(.75,12,10),glowMat(F.c,.6),0,0,0,g,false)}else if(kind==='ice'){const c=add(new T.ConeGeometry(.4,1.8,6),glowMat(F.c,.95),0,0,0,g,false);c.rotation.x=Math.PI/2}else if(kind==='bolt'){for(let k=0;k<4;k++)box(.2,.2,.8,lit(F.c),(k%2?.25:-.25),0,k*.6-1,g,false).rotation.y=k%2?.6:-.6}else add(new T.TorusGeometry(.9,.14,6,20,3.1),glowMat(F.c,.9),0,0,0,g,false).rotation.x=Math.PI/2;
    art.glow(F.c,3.2,0,0,0,g,.85);art.glow('#ffffff',1,0,0,0,g,.9);g.position.set(P.x+dx,P.y+1.3,P.z+dz);g.rotation.y=P.face;scene.add(g);shots.push({g,vx:dx*32,vz:dz*32,t:1.1,dmg})}
  else if(i===1){for(const o of[...foes])if(Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z)<8+o.K.s*.5){const e=elem(dmg);hurt(o,dmg,kind==='ice'?{...e,stun:3}:e);if(kind==='bolt')o.stun=1}
    flare(new T.CylinderGeometry(8,8,kind==='wind'?6:1.4,32,1,true),F.c,P.x,kind==='wind'?3:.8,P.z,.6,.5);boom(P.x,1,P.z,F.c,5);shake=.3}
  else{const x=t?t.g.position.x:P.x+dx*11,z=t?t.g.position.z:P.z+dz*11;
    const drop={fire:()=>new T.DodecahedronGeometry(3,0),ice:()=>new T.ConeGeometry(3.4,9,6),bolt:()=>new T.CylinderGeometry(.5,1.4,30,8),wind:()=>new T.ConeGeometry(4,11,16,1,true)}[kind](),o=add(drop,glowMat(F.c,.9),x,kind==='fire'||kind==='bolt'?24:-3,z,scene,false);if(kind==='wind')o.rotation.x=Math.PI;
    fx.push({o,t:.45,d:.45,own:1,to:kind==='fire'?2:kind==='bolt'?14:4,spin:kind==='wind'?20:3,end:()=>{for(const f of[...foes])if(Math.hypot(f.g.position.x-x,f.g.position.z-z)<9+f.K.s*.5)hurt(f,dmg,elem(dmg));boom(x,1.5,z,F.c,8);shake=.7;beep(90,30,.6,'sawtooth',.12)}})}
  info();return true}
 function jump(){if(over||dead||jumps>=2)return;jumps++;P.vy=jumps===1?8.5:8;if(P.y<=0)P.y=.001;else boom(P.x,P.y,P.z,'#ffffff',.9);beep(260,620,.16,'sine',.06)}
 // ── камер, удирдлага (буудлагатай адил) ──
 const dir=new T.Vector3(),off=new T.Vector3(),pivot=new T.Vector3();
 function placeCam(){pivot.set(P.x,2.2+P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0);off.set(lock?.7:0,.9,7).applyEuler(cam.rotation);cam.position.copy(pivot).add(off);if(cam.position.y<.6)cam.position.y=.6;cam.updateMatrixWorld()}
 const keys={},joy=q('.joy'),lk=q('.lk');let move=null,look=null,firing=false,edge=0;
 const grab=()=>{if(!touch)try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()},hold=id=>{if(document.pointerLockElement!==cv)try{cv.setPointerCapture(id)}catch(e){}};
 const showLock=()=>{lk.textContent=(lock?'🔒':'🔓')+' Shift Lock'+(touch?'':' (E)');lk.classList.toggle('on',lock);cv.style.cursor=lock&&!touch?'none':''};
 const toggleLock=()=>{lock=!lock;lock?grab():unlock();showLock()};lk.onclick=toggleLock;showLock();grab();
 const turn=(dx,dy,k)=>{P.yaw-=dx*k;P.pitch=Math.max(-.9,Math.min(.35,P.pitch-dy*k))};
 cv.oncontextmenu=e=>e.preventDefault();
 cv.onpointerdown=e=>{e.preventDefault();if(e.pointerType==='mouse'){if(lock){if(e.button)return;grab();hold(e.pointerId)}else{look={id:e.pointerId,x:e.clientX,y:e.clientY};hold(e.pointerId);if(e.button)return}firing=true;punch();return}
  hold(e.pointerId);if(e.clientX<innerWidth*.45&&!move){move={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px';joy.firstChild.style.transform=''}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}};
 cv.onpointermove=e=>{if(move&&e.pointerId===move.id){let x=e.clientX-move.x,y=e.clientY-move.y,d=Math.hypot(x,y),m=Math.min(1,48/(d||1));x*=m;y*=m;move.dx=x/48;move.dy=y/48;joy.firstChild.style.transform=`translate(${x}px,${y}px)`}
  else if(look&&e.pointerId===look.id&&!document.pointerLockElement){turn(e.clientX-look.x,e.clientY-look.y,.0065);look.x=e.clientX;look.y=e.clientY}};
 cv.onpointerup=cv.onpointercancel=e=>{if(move&&e.pointerId===move.id){move=null;joy.hidden=true}if(look&&e.pointerId===look.id)look=null;firing=false};
 const onMouse=e=>{if(document.pointerLockElement===cv){edge=0;return turn(e.movementX,e.movementY,.0024)}if(!lock||touch||e.target!==cv){edge=0;return}turn(e.movementX,e.movementY,.0042);const x=e.clientX/innerWidth;edge=x<.05?-1:x>.95?1:0},onUp=()=>firing=false;
 const onKey=e=>{const k=e.code,down=e.type==='keydown';if(/^Shift/.test(k)){keys[k]=down;return}if(!/^(Key[WASDEZXC]|Arrow(Up|Down|Left|Right)|Space)$/.test(k))return;e.preventDefault();keys[k]=down;if(!down||e.repeat)return;if(k==='KeyE')toggleLock();if(k==='Space')jump();const s=['KeyZ','KeyX','KeyC'].indexOf(k);if(s>=0)skill(s)};
 const onBlur=()=>{for(const k in keys)keys[k]=false;firing=false;edge=0};
 addEventListener('mousemove',onMouse);addEventListener('pointerup',onUp);addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('blur',onBlur);el.addEventListener('mouseleave',()=>edge=0);
 const fire=q('.fire');fire.onpointerdown=e=>{e.preventDefault();firing=true;punch()};fire.onpointerup=fire.onpointerleave=fire.onpointercancel=()=>firing=false;fire.oncontextmenu=e=>e.preventDefault();
 q('.jp').onpointerdown=e=>{e.preventDefault();jump()};for(const b of el.querySelectorAll('.sk'))b.onpointerdown=e=>{e.preventDefault();skill(+b.dataset.s)};
 q('.snd').onclick=e=>{shSound=!shSound;e.currentTarget.textContent=shSound?'🔊':'🔇'};
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?82:66;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
 function quit(){if(over)return;over=true;store();removeEventListener('mousemove',onMouse);removeEventListener('pointerup',onUp);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);unlock();ren.dispose();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};
 // ── давталт ──
 function step(dt){clock+=dt;cool=Math.max(0,cool-dt);swing=Math.max(0,swing-dt);aim-=dt;hurtT+=dt;redT-=dt;shake=Math.max(0,shake-dt*1.6);cds=cds.map(c=>Math.max(0,c-dt));P.en=Math.min(100,P.en+11*dt);if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';
  if(hurtT>4&&!dead)P.hp=Math.min(maxHp(),P.hp+maxHp()*.06*dt);
  if(dead&&(dead-=dt)<=0){dead=0;const h=HOME[P.home];Object.assign(P,{x:h[0],y:0,z:h[1],vy:0,hp:maxHp(),en:100})}
  if(firing&&!cool)punch();
  turn(((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)+(lock?edge:0))*2.2*dt,0,1);
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);if(move){f-=move.dy;s+=move.dx}if(dead)f=s=0;
  const run=keys.ShiftLeft||keys.ShiftRight||move&&Math.hypot(move.dx,move.dy)>.97,speed=run?11:6.5,len=Math.max(1,Math.hypot(f,s)),sin=Math.sin(P.yaw),cos=Math.cos(P.yaw),vx=(-sin*f+cos*s)/len,vz=(-cos*f-sin*s)/len,nx=P.x+vx*speed*dt,nz=P.z+vz*speed*dt,going=Math.hypot(vx,vz)>.1;
  if(free(nx,P.z,.4))P.x=nx;if(free(P.x,nz,.4))P.z=nz;if(going)walk+=dt*(run?16:11);
  if(P.y>0){P.vy-=21*dt;P.y=Math.max(0,P.y+P.vy*dt);if(!P.y){P.vy=0;jumps=0}}
  const want=aim>0?P.face:lock?P.yaw+Math.PI:going?Math.atan2(vx,vz):P.face;P.face+=Math.atan2(Math.sin(want-P.face),Math.cos(want-P.face))*Math.min(1,dt*18);
  const sw=going?Math.sin(walk):0;hero.g.position.set(P.x,P.y,P.z);hero.g.rotation.set(dead?-1.5:0,P.face,0,'YXZ');hero.legs[0].rotation.x=P.y?-.7:sw*.8;hero.legs[1].rotation.x=P.y?.35:-sw*.8;
  hero.arms[0].rotation.x=swing&&combo%2?-1.6:-sw*.6;hero.arms[1].rotation.x=swing&&!(combo%2)?-1.6:sw*.6;
  {const i=ISL.findIndex(s=>Math.hypot(P.x-s.x,P.z-s.z)<s.r);if(i>=0&&!dead)P.home=i}
  for(const o of[...foes]){const p=o.g.position,dx=P.x-p.x,dz=P.z-p.z,d=Math.hypot(dx,dz);o.g.visible=d<75;if(d>75&&!o.burn&&o.hp===o.max)continue;o.hurt-=dt;o.stun-=dt;o.cd-=dt;o.body.emissive.set(o.hurt>0?'#ffffff':o.stun>0&&kind==='ice'?'#2a8ad0':'#000000');
   if(o.burn>0){o.burn-=dt;o.hp-=o.burnD*dt;o.fill.scale.x=1.04*Math.max(0,o.hp/o.max);if(Math.random()<dt*6)spark(p.x,1.5,p.z,'#ff8a1a',1,2);if(o.hp<=0){die(o);continue}}
   if(o.kx||o.kz){const x=p.x+o.kx*dt,z=p.z+o.kz*dt;if(free(x,z,.5))p.set(x,0,z);o.kx*=1-dt*6;o.kz*=1-dt*6;if(Math.abs(o.kx)+Math.abs(o.kz)<.4)o.kx=o.kz=0}
   if(o.stun>0)continue;
   const isl=ISL[o.K.isl],chase=!dead&&d<(o.K.boss?20:15)&&Math.hypot(P.x-isl.x,P.z-isl.z)<isl.r+1,reach=1.1+o.K.s*.55;
   let tx=P.x,tz=P.z;if(!chase){o.ph+=dt*.3;tx=o.home[0]+Math.cos(o.ph)*3;tz=o.home[1]+Math.sin(o.ph)*3}
   const ax=tx-p.x,az=tz-p.z,al=Math.hypot(ax,az);
   if(al>(chase?reach:.4)){const m=o.K.sp*(chase?1:.35)*dt;let x=p.x+ax/al*m,z=p.z+az/al*m;if(!free(x,z,.5)){x=p.x-az/al*m;z=p.z+ax/al*m}if(free(x,z,.5))p.set(x,0,z);const w=Math.sin(clock*o.K.sp*3+o.ph);o.legs[0].rotation.x=w*.7;o.legs[1].rotation.x=-w*.7;o.arms[1].rotation.x=w*.5;o.g.rotation.y=Math.atan2(ax,az)}
   else if(chase){o.g.rotation.y=Math.atan2(dx,dz);if(o.cd<=0){o.cd=1.2;o.swing=.25;if(P.y<1.2){P.hp=Math.max(0,P.hp-o.K.dmg);hurtT=0;redT=.25;beep(120,60,.15,'square',.06)}}}
   o.swing=Math.max(0,(o.swing||0)-dt);o.arms[0].rotation.x=o.swing?-2.2+(.25-o.swing)*8:chase?-.5:0}
  if(P.hp<=0&&!dead){dead=2.5;P.hp=0;tell('💥 Чи унлаа! Энэ арал дээрээ сэргэнэ...',2.4)}
  shots=shots.filter(b=>{b.t-=dt;b.g.position.x+=b.vx*dt;b.g.position.z+=b.vz*dt;if(Math.random()<dt*45)blink(F.c,1.2,b.g.position.x,b.g.position.y,b.g.position.z,.25);if(Math.random()<dt*30)spark(b.g.position.x,b.g.position.y,b.g.position.z,F.c,1,1);
   const hit=foes.find(o=>Math.hypot(o.g.position.x-b.g.position.x,o.g.position.z-b.g.position.z)<.7*o.K.s+.5);
   if(hit){chain(hit,b.dmg);hurt(hit,b.dmg,elem(b.dmg));boom(b.g.position.x,b.g.position.y,b.g.position.z,F.c,2)}if(hit||b.t<=0){scene.remove(b.g);return false}return true});
  const ended=[];fx=fx.filter(o=>{o.t-=dt;if(o.v){o.v.y-=14*dt;o.o.position.addScaledVector(o.v,dt);if(o.o.position.y<.1){o.o.position.y=.1;o.v.set(0,0,0)}}if(o.grow)o.o.scale.multiplyScalar(1+o.grow*dt);if(o.fade)o.o.material.opacity=Math.max(0,o.t/o.d)*o.fade;if(o.to!=null){o.o.position.y+=(o.to-o.o.position.y)*Math.min(1,dt*9);o.o.rotation.y+=o.spin*dt}
   if(o.t>0)return true;if(o.end)ended.push(o.end);scene.remove(o.o);if(o.own){if(o.own!=='s')o.o.geometry.dispose();o.o.material.dispose()}return false});for(const e of ended)e();
  for(let i=respawn.length;i--;)if((respawn[i].t-=dt)<=0){spawn(respawn[i].k);respawn.splice(i,1)}
  info()}
 function draw(dt){const a=seaGeo.attributes.position;for(let i=0;i<a.count;i++)a.array[i*3+2]=Math.sin(seaBase[i*3]*.11+clock*1.4)*.25+Math.cos(seaBase[i*3+1]*.13+clock)*.25;a.needsUpdate=true;
  for(const c of clouds){c.position.x+=dt*.8;if(c.position.x>240)c.position.x=-170}red.style.opacity=redT>0?.75:0;
  cape.rotation.x=.18+Math.abs(Math.sin(walk*.5))*(P.y?0:.22)+(P.y?.9:0)+Math.sin(clock*3)*.05;aura.material.opacity=.25+Math.sin(clock*4)*.08;motes.forEach((m,i)=>{const a=clock*1.8+i*.63,h=(clock*.5+i*.1)%1;m.position.set(Math.cos(a)*.85,.2+h*2.2,Math.sin(a)*.85);m.material.opacity=1-h});
  placeCam();if(shake){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5}sun.position.set(P.x+14,28,P.z+10);sun.target.position.set(P.x,0,P.z);art.update(clock,cam);more.update(clock);ren.render(scene,cam)}
 info();tell(touch?'👊 цохих · Z X C чадвар · ⤴ хоёр үсэрнэ':'Дарж цохи · Z X C чадвар · Space×2 үсрэх · Shift гүйх',3.5);
 el.sim={P,save,foes:()=>foes,skill,punch,jump,keys,run:s=>{for(let i=0;i<s*60;i++)step(1/60)},state:()=>({lvl:save.lvl,q:save.q,n:save.n,hp:Math.round(P.hp),foes:foes.length,dead:!!dead})};
 let last=performance.now();
 function frame(now){if(over)return;if(!el.isConnected||$('mini').hidden||$('home').hidden)return quit();requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,now-last)/1000);last=now;step(dt);draw(dt)}
 requestAnimationFrame(frame)}
$('g13').onclick=()=>mini(fruits);
