// 👻 Шөнийн сургууль: 3D аймшгийн тоглоом. Түлхүүр цуглуулж, Сүүдэр хүнээс нуугдаж гарна (өөрсдийн зохиол, цусгүй)
(()=>{
const LV=[{n:'Амархан',keys:3,v:3.5,see:11,pts:10},{n:'Дунд',keys:5,v:4.2,see:14,pts:20},{n:'Хэцүү',keys:7,v:4.9,see:17,pts:35}];
const N=17,C=3.6,H=3.4; // нүдний тоо, нүдний өргөн, таазны өндөр
const key=()=>'night:'+(get('nick')||'').toLowerCase();
const loadSave=()=>{try{return Object.assign({lv:0,best:{}},JSON.parse(localStorage.getItem(key())||'{}'))}catch(e){return{lv:0,best:{}}}};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
document.head.insertAdjacentHTML('beforeend',`<style>
[data-g=g17]{--a:#6a4aa8;--b:#241440;--edge:#12081f}
.nsk{position:fixed;inset:0;z-index:7;overflow:hidden;background:#000;color:#fff;font:800 15px Rubik,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.nsk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.nsk button{border:2px solid #fff5;border-radius:16px;background:#160d24cc;color:#fff;font:900 15px Rubik,system-ui,sans-serif;cursor:pointer;touch-action:none}
.nsk .x,.nsk .snd{position:absolute;z-index:5;width:46px;height:46px;right:8px;top:calc(8px + env(safe-area-inset-top,0px))}.nsk .snd{right:62px}
.nsk .info{position:absolute;z-index:2;left:8px;top:calc(8px + env(safe-area-inset-top,0px));display:grid;gap:6px;justify-items:start;pointer-events:none}
.nsk .info span{background:#000a;border:2px solid #fff3;border-radius:99px;padding:5px 12px}
.nsk .bar{width:150px;height:12px;border-radius:8px;background:#000a;border:2px solid #fff4;overflow:hidden}.nsk .bar i{display:block;height:100%}.nsk .bt i{background:#ffe27a}.nsk .st i{background:#6fe0ff}
.nsk .msg{position:absolute;left:12px;right:12px;top:24%;text-align:center;font-size:clamp(17px,4.4vw,26px);pointer-events:none;text-shadow:0 2px 8px #000,0 0 4px #000}
.nsk .dot{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fffa;pointer-events:none}
.nsk .fear{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 140px 50px #a00018}
.nsk .hid{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#000 0 11vh,#0000 11vh 17vh)}
.nsk .pad{position:absolute;z-index:2;width:72px;height:72px;border-radius:50%;font-size:28px;right:18px}.nsk .run{bottom:calc(26px + env(safe-area-inset-bottom,0px))}.nsk .lamp{bottom:calc(110px + env(safe-area-inset-bottom,0px))}.nsk .pad.on{background:#6a4aa8}
.nsk .use{position:absolute;z-index:2;left:50%;transform:translateX(-50%);bottom:calc(30px + env(safe-area-inset-bottom,0px));padding:14px 22px;font-size:17px;background:#6a4aa8ee;white-space:nowrap}
.nsk .joy{position:absolute;width:110px;height:110px;margin:-55px;border-radius:50%;border:2px solid #fff4;pointer-events:none}.nsk .joy i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:#fff5}
.nsk .panel{position:absolute;z-index:4;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;padding:20px;text-align:center;background:radial-gradient(#1a0c2ecc,#000000f2)}
.nsk .panel h2{margin:0;font-size:clamp(30px,8vw,52px);color:#e8d8ff;text-shadow:0 0 24px #8a4aff}.nsk .panel p{margin:0;max-width:420px;font-weight:700;line-height:1.5}
.nsk .panel button{width:min(280px,80vw);padding:13px;font-size:18px}.nsk .panel button.go{background:linear-gradient(#8a5ad8,#4a2488)}.nsk .panel button small{display:block;font-size:12px;opacity:.85}
.nsk .scare{position:absolute;z-index:3;inset:0;background:#000;display:grid;place-items:center;animation:nsk .12s steps(2) 5}.nsk .scare svg{width:min(130vw,100vh);height:100vh;animation:nskz .42s cubic-bezier(.5,0,.2,1) both,nsks .06s linear .42s infinite alternate}@keyframes nsks{from{transform:scale(1.35) rotate(-3deg)}to{transform:scale(1.5) rotate(3deg)}}
@keyframes nsk{50%{transform:translate(12px,-9px)}}@keyframes nskz{from{transform:scale(.12)}to{transform:scale(1.4)}}
.nsk .grain{position:absolute;inset:-60px;pointer-events:none;opacity:.16;animation:nskg .5s steps(5) infinite;background-size:160px 160px}
@keyframes nskg{0%{transform:translate(0,0)}25%{transform:translate(-40px,22px)}50%{transform:translate(30px,-36px)}75%{transform:translate(-18px,-24px)}100%{transform:translate(0,0)}}
.nsk .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,#0000 38%,#000c 100%)}
.nsk .breath{position:absolute;z-index:2;left:50%;transform:translateX(-50%);bottom:calc(100px + env(safe-area-inset-bottom,0px));padding:16px 24px;font-size:18px;background:#a01030ee;white-space:nowrap;animation:nskp .6s infinite alternate}
.nsk .breath.on{background:#1a6a9aee;animation:none}@keyframes nskp{to{box-shadow:0 0 26px #ff2a4a}}
.nsk .flash{position:absolute;inset:0;pointer-events:none;background:#000}
.nsk [hidden]{display:none!important}
.nsk.hiding .pad,.nsk.hiding .joy{display:none}.nsk.hiding .use{bottom:calc(24px + env(safe-area-inset-bottom,0px))!important}.nsk.hiding .breath{bottom:calc(94px + env(safe-area-inset-bottom,0px))!important}
@media (max-width:699px){.nsk .breath{bottom:calc(270px + env(safe-area-inset-bottom,0px))}.nsk .use{bottom:calc(200px + env(safe-area-inset-bottom,0px))}}
</style>`);
function load(){say('Ачаалж байна...');if(window.THREE)return game();const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)game()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаад «Дахин» дар.');document.head.append(sc)}
// ── дуу: өөрсдөө үүсгэсэн чимээ, зүрхний цохилт ──
function audio(){let ac,out,drone,buf;const on=()=>shSound;
 const init=()=>{if(ac)return ac.resume?.();try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();const cp=ac.createDynamicsCompressor();out.connect(cp);cp.connect(ac.destination);buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const ch=buf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;drone=ac.createGain();drone.gain.value=0;drone.connect(out);for(const f of[55,58.3,82]){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;l.type='lowpass';l.frequency.value=180;g.gain.value=.05;o.connect(l).connect(g).connect(drone);o.start()}}catch(e){ac=null}};
 const tone=(f,to,d,v,type='sine',at=0)=>{if(!ac||!on())return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)};
 // шуугиан: шивнээ, амьсгаа, нүдэх
 const hiss=(f,to,d,v,qq=4,at=0,pan=0)=>{if(!ac||!on())return;const t=ac.currentTime+at,s=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=buf;s.loop=true;bp.type='bandpass';bp.Q.value=qq;bp.frequency.setValueAtTime(f,t);bp.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.25);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bp).connect(g);if(p){p.pan.value=pan;g.connect(p).connect(out)}else g.connect(out);s.start(t);s.stop(t+d+.05)};
 return{init,tone,hiss,
  whisper:()=>{const pan=Math.random()<.5?-.8:.8;for(let i=0;i<7;i++)hiss(900+Math.random()*2200,700+Math.random()*1800,.14+Math.random()*.16,.22,9,i*.17,pan)},
  knock:()=>{const pan=Math.random()*1.6-.8;for(let i=0;i<4;i++){tone(110,40,.14,.4,'sine',i*.28);hiss(380,120,.12,.35,1.5,i*.28,pan)}},
  screech:()=>{for(const f of[620,655,1240])tone(f,f*1.9,.55,.07,'sawtooth');hiss(2400,5200,.6,.16,3)},
  box:()=>[784,740,587,622,494,466].forEach((f,i)=>tone(f*(1+(i%2)*.012),f*.985,.9,.06,'triangle',i*.46)),
  sob:()=>{for(let i=0;i<3;i++)tone(520-i*60,330-i*50,.5,.05,'sine',i*.62)},
  boom:()=>{tone(55,24,1.6,.5);hiss(220,60,1.2,.4,.7)},beat:v=>{tone(70,38,.16,v);tone(62,34,.18,v*.75,'sine',.2)},step:v=>tone(95,45,.09,v,'triangle'),key:()=>[880,1175,1568].forEach((f,i)=>tone(f,f,.35,.12,'triangle',i*.07)),creak:()=>tone(220,90,.5,.09,'sawtooth'),growl:()=>{tone(90,52,.9,.22,'sawtooth');tone(137,70,.8,.12,'square')},scare:()=>{for(const f of[180,233,377,610,911,1330])tone(f,f*.35,1.4,.2,'sawtooth');hiss(3200,600,1.3,.6,.8);tone(60,24,1.4,.5)},win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.5,.14,'triangle',i*.12)),
  tick(){if(drone)drone.gain.value=on()?1:0},close(){ac?.close?.();ac=null}}}
function game(){say('');document.querySelector('.nsk')?.remove();
 const T=THREE,save=loadSave(),grainURL=(()=>{const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),im=g.createImageData(160,160);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.random()*150}g.putImageData(im,0,0);return c.toDataURL()})(),touch=matchMedia('(pointer:coarse)').matches,au=audio(),el=document.createElement('div');el.className='nsk';
 el.innerHTML=`<canvas></canvas><div class="hid" hidden></div><div class="vig"></div><div class="fear"></div><div class="grain"></div><div class="flash" hidden></div><div class="dot"></div><div class="info"><span class="kc"></span><span class="tm"></span><div class="bar bt" title="Гар чийдэн"><i></i></div><div class="bar st" title="Амьсгаа"><i></i></div></div><div class="msg" role="status"></div><div class="joy" hidden><i></i></div><button type="button" class="pad lamp" aria-label="Гар чийдэн">🔦</button><button type="button" class="pad run" aria-label="Гүйх">🏃</button><button type="button" class="use" hidden></button><button type="button" class="breath" hidden>🤫 Амьсгаа түгж</button><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><div class="scare" hidden></div><div class="panel"></div>`;
 document.body.append(el);el.querySelector('.grain').style.backgroundImage=`url(${grainURL})`;const q=s=>el.querySelector(s),breath=q('.breath'),flash=q('.flash'),cv=q('canvas'),msg=q('.msg'),use=q('.use'),panel=q('.panel'),scare=q('.scare'),joy=q('.joy');
 if(!touch)for(const s of['.lamp','.run'])q(s).hidden=true;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.15;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.08,80);cam.rotation.order='YXZ';scene.background=new T.Color('#05030a');scene.fog=new T.FogExp2('#05030a',.075);scene.add(cam);
 const hemi=new T.HemisphereLight('#6a6ab0','#140c10',.55);scene.add(hemi);
 const spot=new T.SpotLight('#fff1cf',60,24,.52,.55,1.4);spot.position.set(.18,-.12,0);spot.target.position.set(0,0,-6);cam.add(spot,spot.target);
 const near=new T.PointLight('#ffd9a8',1.6,5,1.6);cam.add(near);
 // ── зураасан бүтэц (texture) ──
 const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
 const noise=(g,w,h,n,a)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,240,215'},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}};
 const wallT=tex(256,256,g=>{g.fillStyle='#b9b39a';g.fillRect(0,0,256,256);g.fillStyle='#4f7a6a';g.fillRect(0,150,256,106);g.fillStyle='#6b4a2c';g.fillRect(0,144,256,9);g.fillRect(0,244,256,12);noise(g,256,256,2600,.14);g.strokeStyle='#2a201455';g.lineWidth=1.5;for(let i=0;i<5;i++){let x=Math.random()*256,y=Math.random()*90;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=Math.random()*24-12;y+=Math.random()*20;g.lineTo(x,y)}g.stroke()}});
 const floorT=tex(256,256,g=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(${24+Math.random()*8} 34% ${22+Math.random()*10}%)`;g.fillRect(i*32,0,31,256);g.fillStyle='#0006';g.fillRect(i*32,Math.random()*256,31,2)}noise(g,256,256,1800,.18)},N,N);
 const std=(o)=>new T.MeshStandardMaterial({roughness:.85,...o});
 const W=N*C,floor=new T.Mesh(new T.PlaneGeometry(W,W),std({map:floorT,roughness:.6}));floor.rotation.x=-Math.PI/2;floor.position.set(W/2,0,W/2);
 const ceil=new T.Mesh(new T.PlaneGeometry(W,W),std({color:'#3a3640'}));ceil.rotation.x=Math.PI/2;ceil.position.set(W/2,H,W/2);scene.add(floor,ceil);
 const mats={},mat=c=>mats[c]||=std({color:c}),lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(g,m,x=0,y=0,z=0,to)=>{const o=new T.Mesh(g,typeof m==='string'?mat(m):m);o.position.set(x,y,z);to.add(o);return o},box=(w,h,d,m,x,y,z,to)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,to);
 const dot=tex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'#fff8');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
 const glow=(c,s,x,y,z,to,o=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:dot,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));m.scale.setScalar(s);m.position.set(x,y,z);to.add(m);return m};
 // ── Сүүдэр хүн ──
 const mon=new T.Group(),limbs=[];{const black=std({color:'#0a0710',roughness:1,emissive:'#07040c'});
  const body=add(new T.CylinderGeometry(.18,.4,1.25,10),black,0,1.35,0,mon);const head=add(new T.SphereGeometry(.3,18,14),black,0,2.25,0,mon);head.scale.set(.85,1.15,.9);
  for(const k of[-1,1]){add(new T.SphereGeometry(.052,10,8),lit('#ff2a3a'),k*.11,2.3,.25,mon);glow('#ff2030',.34,k*.11,2.3,.28,mon,.8);
   const a=new T.Group();a.position.set(k*.3,1.85,0);add(new T.CylinderGeometry(.07,.04,1.45,6),black,0,-.7,0,a);for(let i=-1;i<2;i++){const f=add(new T.ConeGeometry(.025,.3,5),black,i*.05,-1.55,0,a);f.rotation.z=Math.PI+i*.25}a.rotation.z=k*.18;mon.add(a);limbs.push(a)
   const l=new T.Group();l.position.set(k*.16,.8,0);add(new T.CylinderGeometry(.09,.06,.8,6),black,0,-.4,0,l);mon.add(l);limbs.push(l)}
  const mouth=add(new T.SphereGeometry(.12,14,12),lit('#1c0004'),0,2.06,.22,mon);mouth.scale.set(1,1.75,.6);
  for(let i=-3;i<4;i++){const u=add(new T.ConeGeometry(.014,.075,5),lit('#cfc6b4'),i*.03,2.22-Math.abs(i)*.012,.3,mon);u.rotation.x=Math.PI;add(new T.ConeGeometry(.012,.06,5),lit('#cfc6b4'),i*.027,1.89+Math.abs(i)*.012,.29,mon)}
  for(let i=0;i<26;i++){const a=Math.PI*(.25+1.5*i/25),h=add(new T.CylinderGeometry(.004,.012,.6+Math.random()*.6,4),black,Math.sin(a)*.27,2.18-Math.random()*.2,Math.cos(a)*.24,mon);h.rotation.z=Math.sin(a)*.12}}
 const mred=new T.PointLight('#ff1020',2.2,4.5,1.8);mred.position.set(0,2.15,.6);mon.add(mred);
 mon.rotation.order='YXZ';const ghost=mon.clone();ghost.visible=false;scene.add(ghost);
 scene.add(mon);
 // ── газрын зураг: лабиринт + тойрох замууд ──
 let grid,level=new T.Group(),keysO=[],bats=[],lockers=[],door,exit,flick=[];
 const wall=(i,j)=>i<0||j<0||i>=N||j>=N||grid[j][i]===1,cx=i=>(i+.5)*C;
 function maze(){grid=Array.from({length:N},()=>Array(N).fill(1));const st=[[1,1]];grid[1][1]=0;while(st.length){const[x,y]=st[st.length-1],n=[[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>[x+a,y+b,x+a/2,y+b/2]).filter(([a,b])=>a>0&&b>0&&a<N-1&&b<N-1&&grid[b][a]);if(!n.length){st.pop();continue}const[a,b,mx,my]=n[Math.random()*n.length|0];grid[my][mx]=0;grid[b][a]=0;st.push([a,b])}
  for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++)if(grid[j][i]&&(i+j)%2&&Math.random()<.24)grid[j][i]=0}
 // BFS: (a)-аас бүх нүд хүртэлх зай, өмнөх нүд
 function flood(a){const d=new Map([[a[0]+a[1]*N,-1]]),list=[a];for(let h=0;h<list.length;h++){const[x,y]=list[h];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(!wall(X,Y)&&!d.has(X+Y*N)){d.set(X+Y*N,x+y*N);list.push([X,Y])}}}return{d,list}}
 const route=(a,b)=>{const{d}=flood(b),path=[];let k=d.get(a[0]+a[1]*N);while(k!==undefined&&k>=0){path.push([k%N,k/N|0]);k=d.get(k)}return path};
 function label(text,w,h,x,y,z,ry,to,bg='#2a1c10',fg='#ffe9b0'){const t=tex(256,96,g=>{g.fillStyle=bg;g.fillRect(0,0,256,96);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(6,6,244,84);g.fillStyle=fg;g.font='800 38px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(T_(text),128,50,230)});const m=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}),x,y,z,to);m.rotation.y=ry;return m}
 const T_=s=>window.T?window.T(s):s;
 function build(L){scene.remove(level);level.traverse(o=>{o.geometry?.dispose()});level=new T.Group();scene.add(level);keysO=[];bats=[];lockers=[];flick=[];maze();
  const cells=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(grid[j][i])cells.push([i,j]);
  const inst=new T.InstancedMesh(new T.BoxGeometry(C,H,C),std({map:wallT}),cells.length),m4=new T.Matrix4();cells.forEach(([i,j],k)=>inst.setMatrixAt(k,m4.makeTranslation(cx(i),H/2,cx(j))));level.add(inst);
  const{list}=flood([1,1]),taken=new Set(['1,1']);const sides=([i,j])=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>wall(i+a,j+b));
  // холын нүднүүдэд жигд тарааж сонгоно
  const picks=(n,from)=>{const out=[];for(let k=0;k<n;k++){let best=null,bs=-1;for(let r=0;r<60;r++){const c=list[from+Math.random()*(list.length-from)|0];if(taken.has(c+'')||!sides(c).length)continue;const s=Math.min(99,...out.map(o=>Math.abs(o[0]-c[0])+Math.abs(o[1]-c[1])))+Math.random();if(s>bs){bs=s;best=c}}if(best){taken.add(best+'');out.push(best)}}return out};
  exit=list[list.length-1];taken.add(exit+'');
  {const[a,b]=sides(exit)[0]||[0,1],g=new T.Group();g.position.set(cx(exit[0])+a*(C/2-.06),0,cx(exit[1])+b*(C/2-.06));g.rotation.y=Math.atan2(-a,-b);box(1.9,2.7,.08,'#3a2414',0,1.35,0,g);box(1.6,2.5,.1,'#6b4424',0,1.28,.02,g);box(.09,.09,.12,'#ffd23a',.55,1.2,.1,g);door={g,lamp:glow('#ff3040',1,0,3,.25,g),light:new T.PointLight('#ff3040',6,8,1.6),cell:exit,sign:label('ГАРЦ',1.1,.4,0,2.96,.1,0,g,'#0a2a14','#8affb0')};door.light.position.set(0,2.8,.7);g.add(door.light);level.add(g)}
  for(const c of picks(L.keys,Math.floor(list.length*.25))){const g=new T.Group(),gold=lit('#ffd23a');add(new T.TorusGeometry(.14,.045,8,18),gold,0,.16,0,g);box(.07,.36,.05,gold,0,-.12,0,g);box(.14,.06,.05,gold,.08,-.25,0,g);box(.1,.05,.05,gold,.06,-.15,0,g);glow('#ffcf40',1.1,0,0,0,g,.55);g.position.set(cx(c[0]),1.15,cx(c[1]));level.add(g);keysO.push({g,c})}
  for(const c of picks(5,6)){const g=new T.Group();add(new T.CylinderGeometry(.09,.09,.3,10),'#d8d4c0',0,0,0,g);add(new T.CylinderGeometry(.092,.092,.1,10),lit('#4aff8a'),0,.03,0,g);add(new T.CylinderGeometry(.035,.035,.05,8),lit('#d8d4c0'),0,.18,0,g);glow('#60ff90',.6,0,0,0,g,.45);g.position.set(cx(c[0])+.6,.4,cx(c[1])-.4);level.add(g);bats.push({g})}
  for(const c of picks(11,3)){const[a,b]=sides(c)[0],g=new T.Group();box(1.1,2.3,.55,'#3f5a72',0,1.15,0,g);box(.5,2.15,.03,'#51718e',-.27,1.15,.29,g);box(.5,2.15,.03,'#51718e',.27,1.15,.29,g);for(let i=0;i<4;i++)for(const k of[-.27,.27])box(.32,.035,.02,'#16222e',k,1.9-i*.1,.31,g);box(.04,.16,.05,lit('#c8d8e8'),.08,1.15,.32,g);const x=cx(c[0])+a*(C/2-.3),z=cx(c[1])+b*(C/2-.3);g.position.set(x,0,z);g.rotation.y=Math.atan2(-a,-b);level.add(g);lockers.push({x,z,nx:-a,nz:-b,c,g})}
  // ангийн хаяг, самбар, ширээ, анивчих гэрэл
  picks(14,4).forEach((c,k)=>{const[a,b]=sides(c)[0],x=cx(c[0])+a*(C/2-.02),z=cx(c[1])+b*(C/2-.02),ry=Math.atan2(-a,-b);if(k%3===0){label(`${1+k%11}-р анги`,.9,.34,x,2.35,z,ry,level)}else if(k%3===1){label(['Чимээгүй!','2+2=5?','Битгий эргэж хар','Тэр сонсож байна'][k%4],1.9,.9,x,1.75,z,ry,level,'#10261c','#dfeee4')}else{const g=new T.Group();box(1,.07,.6,'#7a4a24',0,.75,0,g);for(const[u,v]of[[-.42,-.22],[.42,-.22],[-.42,.22],[.42,.22]])box(.07,.72,.07,'#2a2a30',u,.37,v,g);g.position.set(cx(c[0])+a*1.25,0,cx(c[1])+b*1.25);g.rotation.y=ry+Math.random()*.5;level.add(g)}});
  picks(4,2).forEach((c,k)=>{const x=cx(c[0]),z=cx(c[1]),m=new T.MeshBasicMaterial({color:'#b8d8ff'});box(1.1,.06,.3,m,x,H-.05,z,level);const l=new T.PointLight('#9ab8ff',7,9,1.6);l.position.set(x,H-.35,z);level.add(l);flick.push({l,m,p:k*2.3})})}
 // ── төлөв ──
 let L=LV[save.lv]||LV[0],st='menu',P={x:cx(1),z:cx(1),yaw:Math.PI,pitch:0},M={x:0,z:0,mode:'patrol',path:[],t:0,seen:0,think:0,heard:null},got=0,time=0,battery=100,stamina=100,lamp=true,hidden=null,msgT=0,bob=0,beatT=0,stepT=0,mstep=0,clock=0,endT=0,grace=0,tired=false;
 const tell=(s,d=2.5)=>{msg.textContent=s;msgT=d};
 let evT=7,dark=0,gT=0,boxT=22,holding=false,noBreath=0,visit=null,visitT=0,screechT=0,writing=null,lastEv='';
 const wake=()=>{evT=7;dark=0;gT=0;boxT=22;holding=false;noBreath=0;visit=null;visitT=0;screechT=0;ghost.visible=false;flash.hidden=true;breath.hidden=true;if(writing){level.remove(writing);writing=null}};
 // харагдах зүгийн урд (сөрөг бол ард) чөлөөтэй цэг
 const ahead=(min,max)=>{const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let best=null;for(let d=1;d<=max;d+=.4){const x=P.x+fx*d,z=P.z+fz*d;if(wall(Math.floor(x/C),Math.floor(z/C)))break;if(d>=min)best={x,z,d}}return best};
 function scareEvent(){const d=Math.hypot(P.x-M.x,P.z-M.z),kinds=['blackout','ghost','knock','whisper','steps','sob','writing'];let k=kinds[Math.random()*kinds.length|0];if(k===lastEv)k=kinds[(kinds.indexOf(k)+1)%kinds.length];
  if(k==='ghost'){const a=ahead(5,13);if(a){ghost.position.set(a.x,0,a.z);ghost.rotation.set(0,Math.atan2(P.x-a.x,P.z-a.z),0);ghost.visible=true;gT=1.5;au.boom();au.screech()}else k='knock'}
  if(k==='blackout'){dark=2.4;au.boom();au.whisper();
   // харанхуйд тэр ойртоно, гэхдээ шууд баригдахааргүй зайд
   if(M.mode!=='chase'&&d>14){const{list}=flood(cell(P));const n=list.filter(([a,b])=>{const r=Math.hypot(cx(a)-P.x,cx(b)-P.z);return r>9&&r<15});if(n.length){const c=n[Math.random()*n.length|0];M.x=cx(c[0]);M.z=cx(c[1]);M.path=[];M.heard=cell(P);M.mode='search';M.think=1.6}}}
  if(k==='knock')au.knock();
  if(k==='whisper'){au.whisper();tell(['…ард чинь…','…чи хаачих гээв…','…би чамайг харж байна…','…битгий яв…'][Math.random()*4|0],2.2)}
  if(k==='steps')for(let i=0;i<7;i++){au.hiss(300,110,.11,.18+i*.05,1.2,i*.26)}
  if(k==='sob')au.sob();
  if(k==='writing'){const a=ahead(2,16);if(a){if(writing)level.remove(writing);const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let x=a.x,z=a.z;while(!wall(Math.floor(x/C),Math.floor(z/C))){x+=fx*.1;z+=fz*.1}const alongX=Math.abs(fx)>Math.abs(fz),px=alongX?Math.floor(x/C)*C+(fx<0?C:0)-Math.sign(fx)*.03:x,pz=alongX?z:Math.floor(z/C)*C+(fz<0?C:0)-Math.sign(fz)*.03;writing=label(['ЭРГЭЖ ХАР','БИ ЭНД БАЙНА','ГҮЙ','НУУГДАЖ ЧАДАХГҮЙ'][Math.random()*4|0],2.4,.9,px,1.7,pz,alongX?(fx>0?-Math.PI/2:Math.PI/2):(fz>0?Math.PI:0),level,'#0c0608','#c8142a');au.boom()}}
  lastEv=k}
 const cell=o=>[Math.max(0,Math.min(N-1,Math.floor(o.x/C))),Math.max(0,Math.min(N-1,Math.floor(o.z/C)))];
 const store=()=>{try{localStorage.setItem(key(),JSON.stringify(save))}catch(e){}};
 const blocked=(x,z,r)=>[[r,r],[-r,r],[r,-r],[-r,-r]].some(([a,b])=>wall(Math.floor((x+a)/C),Math.floor((z+b)/C)));
 const sight=(a,b)=>{const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.4);for(let i=1;i<n;i++)if(wall(Math.floor((a.x+(b.x-a.x)*i/n)/C),Math.floor((a.z+(b.z-a.z)*i/n)/C)))return false;return true};
 function start(i){save.lv=i;store();L=LV[i];build(L);au.init();got=0;time=0;battery=100;stamina=100;lamp=true;hidden=null;grace=6;tired=false;Object.assign(P,{x:cx(1),z:cx(1),pitch:0,yaw:wall(2,1)?Math.PI:-Math.PI/2});
  const{list}=flood([1,1]),far=list[list.length*.8|0];Object.assign(M,{x:cx(far[0]),z:cx(far[1]),mode:'patrol',path:[],seen:0,think:0,heard:null,hunt:18,sawHide:null});panel.hidden=true;scare.hidden=true;st='play';q('.hid').hidden=true;wake();hud();tell(`${L.keys} түлхүүр олоод ГАРЦ руу яв. Улаан нүд харвал нуугд!`,5);lock()}
 function menu(){st='menu';unlock();panel.hidden=false;panel.innerHTML=`<h2>👻 Шөнийн сургууль</h2><p>Та сургуульд түгжигджээ. Түлхүүрүүдийг олж гар. <br>Сүүдэр хүнд бүү баригд.</p><p>${touch?'Зүүн талд чирж явна, баруун талд чирж харна':'⌨️ WASD явах · Shift гүйх · F чийдэн · E нуугдах · Space амьсгаа түгжих'}</p><p>🎧 Чихэвчтэй тоглоорой. Гэнэт цочооно!</p>${LV.map((l,i)=>`<button type="button" class="go" data-l="${i}">${l.n}<small>${l.keys} түлхүүр · +${l.pts} оноо${save.best[i]?` · 🏆 ${fmt(save.best[i])}`:''}</small></button>`).join('')}`;for(const b of panel.querySelectorAll('[data-l]'))b.onclick=()=>start(+b.dataset.l)}
 function end(won){st=won?'won':'lost';unlock();use.hidden=true;msg.textContent='';let rec=false;if(won){const b=save.best[save.lv];if(!b||time<b){save.best[save.lv]=Math.round(time);rec=!!b}store();win(L.pts);au.win()}
  panel.hidden=false;panel.innerHTML=`<h2>${won?'🌅 Чи гарч чадлаа!':'👻 Баригдлаа!'}</h2><p>${won?`Хугацаа: ${fmt(time)} · +${L.pts} оноо${rec?' · Шинэ рекорд!':''}`:`${got}/${L.keys} түлхүүр олсон байна.`}</p><button type="button" class="go again">Дахин тоглох</button><button type="button" class="lvl">Түвшин сонгох</button>`;panel.querySelector('.again').onclick=()=>start(save.lv);panel.querySelector('.lvl').onclick=menu}
 function caught(){wake();st='scare';endT=1.9;au.scare();unlock();use.hidden=true;scare.hidden=false;scare.innerHTML=`<svg viewBox="-50 -60 100 120" aria-hidden="true"><defs><radialGradient id="nf" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#d9d2c6"/><stop offset=".6" stop-color="#6a6258"/><stop offset="1" stop-color="#0a0608"/></radialGradient></defs><path d="M0-56C30-56 40-30 37-4 35 22 22 54 0 58-22 54-35 22-37-4-40-30-30-56 0-56Z" fill="url(#nf)"/><path d="M-30-22Q-16-34-5-14-14 6-27-2-34-10-30-22ZM30-22Q16-34 5-14 14 6 27-2 34-10 30-22Z" fill="#050203"/><circle cx="-16" cy="-12" r="3.2" fill="#ff1a2a"/><circle cx="16" cy="-12" r="3.2" fill="#ff1a2a"/><circle cx="-16" cy="-12" r="1" fill="#fff"/><circle cx="16" cy="-12" r="1" fill="#fff"/><path d="M-3 0-5 9M3 0 5 9" stroke="#1a1012" stroke-width="2"/><path d="M-19 16Q0 9 19 16 17 50 0 53-17 50-19 16Z" fill="#160004"/><path d="M-18 16l3 9 3-10 3 11 3-12 3 12 3-12 3 12 3-12 3 11 3-10 3 10 3-9M-13 46l3-8 3 10 3-11 4 12 4-12 3 11 3-10 3 8" fill="none" stroke="#e8dfc8" stroke-width="1.6" stroke-linejoin="bevel"/><path d="M-8-55-12-38-6-32-10-22M20-46 14-36 19-30M-36 4-24 10-27 18M34 10 24 18" fill="none" stroke="#1a1012" stroke-width=".9"/><path d="M-40-20Q-36-62 0-60 36-62 40-20 30-46 12-44 4-30 2-46-6-32-12-46-30-44-40-20ZM-38-24-46 40-33 4ZM38-24 46 40 33 4Z" fill="#050305"/></svg>`}
 function hud(){q('.kc').textContent=`🔑 ${got}/${L.keys}`;q('.tm').textContent=`⏱ ${fmt(time)}`;q('.bt i').style.width=battery+'%';const s=q('.st i');s.style.width=stamina+'%';s.style.background=tired?'#ff5a4a':''}
 function target(){if(hidden)return{t:'Гарах'};let l=lockers.find(l=>Math.hypot(l.x-P.x,l.z-P.z)<1.7);return l?{t:'Шүүгээнд нуугдах',l}:null}
 function interact(){if(st!=='play')return;if(hidden){P.x=hidden.x+hidden.nx*.9;P.z=hidden.z+hidden.nz*.9;hidden=null;visit=null;holding=false;breath.hidden=true;q('.hid').hidden=true;au.creak();return}const a=target();if(a?.l){const l=a.l;// харагдаж байхад нуугдвал олно
   if(M.mode==='chase'&&sight(M,P))M.sawHide=l;hidden=l;q('.hid').hidden=false;noBreath=0;holding=false;if(M.sawHide!==l&&Math.random()<.4+save.lv*.2){visit=l;visitT=0;M.path=[];M.think=0}P.x=l.x+l.nx*.05;P.z=l.z+l.nz*.05;P.yaw=Math.atan2(-l.nx,-l.nz);P.pitch=0;au.creak()}}
 const toggleLamp=()=>{if(st!=='play'||battery<=0)return;lamp=!lamp;au.step(.15)};
 // ── давталт ──
 const keys={};let move=null,look=null,running=false,runBtn=false;
 function step(dt){clock+=dt;au.tick();if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';
  for(const f of flick){const on=Math.sin(clock*7+f.p)+Math.sin(clock*13.7+f.p*3)>-.9;f.l.intensity=on?7:.3;f.m.color.set(on?'#b8d8ff':'#20242c')}
  if(st==='scare'){if((endT-=dt)<=0){scare.hidden=true;end(false)}return}if(st!=='play')return;time+=dt;grace-=dt;
  if((evT-=dt)<=0){evT=Math.max(5,13-got*1.1-save.lv*1.5)+Math.random()*6;if(!hidden&&M.mode!=='chase')scareEvent()}
  if((boxT-=dt)<=0){boxT=30+Math.random()*25;au.box()}
  dark=Math.max(0,dark-dt);if(gT>0){gT-=dt;if(gT<=0||Math.hypot(ghost.position.x-P.x,ghost.position.z-P.z)<4.5){gT=0;ghost.visible=false;dark=Math.max(dark,.35);au.hiss(3000,300,.4,.35,1)}}
  // тоглогч
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);if(move){f-=move.dy;s+=move.dx}
  P.yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2.2*dt;if(hidden)f=s=0;const len=Math.max(1,Math.hypot(f,s)),going=Math.hypot(f,s)>.12;
  running=going&&!tired&&(keys.ShiftLeft||keys.ShiftRight||runBtn);const holds=holding&&hidden&&!tired;stamina=Math.max(0,Math.min(100,stamina+(running?-26:holds?-24:14)*dt));if(stamina<=0)tired=true;else if(stamina>35)tired=false;
  const v=running?5.4:3.2,sin=Math.sin(P.yaw),cos=Math.cos(P.yaw),nx=P.x+(-sin*f+cos*s)/len*v*dt,nz=P.z+(-cos*f-sin*s)/len*v*dt;if(!blocked(nx,P.z,.38))P.x=nx;if(!blocked(P.x,nz,.38))P.z=nz;
  if(going){bob+=dt*(running?13:8);if((stepT-=dt)<=0){stepT=running?.28:.48;au.step(running?.2:.08)}}
  if(lamp){battery=Math.max(0,battery-dt*.65);if(!battery){lamp=false;tell('🔋 Чийдэнгийн цэнэг дууслаа. Цэнэг хай!')}}
  for(let i=keysO.length;i--;){const k=keysO[i];if(Math.hypot(k.g.position.x-P.x,k.g.position.z-P.z)<1.1){level.remove(k.g);keysO.splice(i,1);got++;au.key();tell(got===L.keys?'🚪 Гарц нээгдлээ! Хурдлаарай!':`🔑 Түлхүүр ${got}/${L.keys}`);if(got===L.keys){door.lamp.material.color.set('#40ff90');door.light.color.set('#40ff90')}else{M.heard=cell(P);M.think=0}}}
  for(let i=bats.length;i--;){const b=bats[i];if(Math.hypot(b.g.position.x-P.x,b.g.position.z-P.z)<1.3){level.remove(b.g);bats.splice(i,1);battery=Math.min(100,battery+45);au.key();tell('🔋 Цэнэг авлаа')}}
  const[ex,ez]=door.cell;if(Math.hypot(cx(ex)-P.x,cx(ez)-P.z)<1.9){if(got>=L.keys)return end(true);if(!msgT)tell(`🔒 Түгжээтэй. ${L.keys-got} түлхүүр дутуу.`,1.5)}
  // Сүүдэр хүн
  const d=Math.hypot(P.x-M.x,P.z-M.z),sees=grace<=0&&!hidden&&d<(lamp?L.see:L.see*.55)&&sight(M,P)&&(d<4||M.mode==='chase'||Math.cos(Math.atan2(P.x-M.x,P.z-M.z)-mon.rotation.y)>.25);
  if(sees){if(M.mode!=='chase'){au.growl();tell('👁 Тэр чамайг харлаа! Гүй, нуугд!',2)}M.mode='chase';M.seen=0;M.heard=cell(P)}else{M.seen+=dt;if(running&&d<13&&grace<=0){M.heard=cell(P);if(M.mode==='patrol')M.mode='search'}}
  if(M.mode==='chase'&&M.seen>(hidden&&M.sawHide!==hidden?1.2:3)){M.mode='search';M.think=0}
  // хааяа чиний байгаа зүгийг мэдэрч ирнэ
  if(M.mode==='patrol'&&grace<=0&&!hidden&&(M.hunt-=dt)<=0){M.hunt=34-L.keys*3;M.heard=cell(P);M.mode='search';M.think=0}
  if(visit&&hidden!==visit)visit=null;
  if((M.think-=dt)<=0){M.think=.35;const at=cell(M);if(visit){M.path=route(at,visit.c)}else if(M.mode==='chase'&&!hidden)M.path=route(at,cell(P));else if(M.sawHide&&hidden===M.sawHide)M.path=route(at,M.sawHide.c);else if(M.heard){M.path=route(at,M.heard);if(!M.path.length){M.heard=null;M.mode='patrol'}}else if(!M.path.length){const{list}=flood(at);let c=list[Math.random()*list.length|0];if(Math.random()<.4){const pc=cell(P),n=list.filter(([a,b])=>Math.abs(a-pc[0])+Math.abs(b-pc[1])<6);if(n.length)c=n[Math.random()*n.length|0]}M.path=route(at,c);M.mode='patrol'}}
  const sp=(M.mode==='chase'?L.v:M.mode==='search'?L.v*.66:L.v*.45)*(grace>0?.4:1)*(1+got*.02),direct=M.mode==='chase'&&!hidden&&d<C*1.4&&sight(M,P);let tx,tz;
  let atLocker=false;if(visit&&Math.hypot(cx(visit.c[0])-M.x,cx(visit.c[1])-M.z)<C*.9){const fx=visit.x+visit.nx*1.4,fz=visit.z+visit.nz*1.4;if(Math.hypot(fx-M.x,fz-M.z)<.15)atLocker=true;else{tx=fx;tz=fz}}
  if(atLocker){M.mode='search';mon.rotation.y=Math.atan2(-visit.nx,-visit.nz);if(!visitT){au.hiss(500,180,1.4,.35,2);au.boom();tell('🤫 Тэр энд байна... Амьсгаагаа түгж!',3)}visitT+=dt;
   if(Math.floor(visitT/1.1)!==Math.floor((visitT-dt)/1.1))au.hiss(700,260,.9,.3,2.5);
   if(!holds&&visitT>.9){if((noBreath+=dt)>1.1)return caught()}
   if(visitT>3.4){visit=null;visitT=0;M.sawHide=null;M.heard=null;M.path=[];M.mode='patrol';M.hunt=26;tell('...тэр явлаа.',2)}}
  else if(direct){tx=P.x;tz=P.z}else if(tx===undefined&&M.path.length){tx=cx(M.path[0][0]);tz=cx(M.path[0][1]);if(Math.hypot(tx-M.x,tz-M.z)<.3){M.path.shift();if(!M.path.length&&M.mode==='search'){M.heard=null;M.mode='patrol'}}}
  if(tx!==undefined){const a=tx-M.x,b=tz-M.z,l=Math.hypot(a,b)||1,m=Math.min(l,sp*dt);M.x+=a/l*m;M.z+=b/l*m;mon.rotation.y+=Math.atan2(Math.sin(Math.atan2(a,b)-mon.rotation.y),Math.cos(Math.atan2(a,b)-mon.rotation.y))*Math.min(1,dt*9);mstep+=m*3}
  if(M.sawHide&&hidden===M.sawHide&&Math.hypot(M.x-hidden.x,M.z-hidden.z)<2)return caught();if(!hidden&&M.sawHide)M.sawHide=null;
  if(!hidden&&grace<=0&&Math.hypot(P.x-M.x,P.z-M.z)<1&&sight(M,P))return caught();
  // айдас: зүрхний цохилт, улаан хүрээ
  const fear=Math.max(0,1-d/18)*(M.mode==='chase'?1:.75);if(fear>0&&(beatT-=dt)<=0){beatT=1.1-fear*.75;au.beat(.08+fear*.35)}q('.fear').style.opacity=Math.max(M.mode==='chase'?.35:0,fear*.7-.15)*(.8+Math.sin(clock*8)*.2);
  breath.hidden=!(hidden&&Math.hypot(M.x-hidden.x,M.z-hidden.z)<6);breath.classList.toggle('on',!!holds);
  if(M.mode==='chase'&&!hidden&&(screechT-=dt)<=0){screechT=2.2;au.screech()}
  const a=target();use.hidden=!a;if(a)use.textContent=(touch?'✋ ':'E · ')+a.t;hud()}
 function draw(){const shk=st==='play'&&M.mode==='chase'&&!hidden?.035:0,y=hidden?1.55:1.62+(Math.random()-.5)*shk+Math.sin(bob*2)*(running?.06:.03);if(st==='menu'){cam.position.set(cx(1),1.6,cx(1));cam.rotation.set(0,(wall(2,1)?Math.PI:-Math.PI/2)+Math.sin(clock*.3)*.25,0)}else{cam.position.set(P.x,y,P.z);cam.rotation.set(P.pitch,P.yaw,Math.sin(bob)*.006)}
  // ойрын хана, шүүгээнд гэрэл хэт тусахгүй
  let reach=.4;const fx=-Math.sin(cam.rotation.y),fz=-Math.cos(cam.rotation.y);while(reach<5&&!wall(Math.floor((cam.position.x+fx*reach)/C),Math.floor((cam.position.z+fz*reach)/C)))reach+=.3;if(lockers.some(l=>Math.hypot(l.x-cam.position.x,l.z-cam.position.z)<2.2))reach=Math.min(reach,1.2);
  spot.intensity=lamp&&!hidden?Math.min(48,8+reach*reach*3)*(battery<18?(Math.random()<.85?.6:.08):1):0;near.intensity=hidden?.15:1.6;
  mon.visible=st!=='menu';const jerk=Math.floor(clock*14)/14,peek=visitT>0;mon.position.set(M.x+(Math.random()-.5)*(M.mode==='chase'?.09:.012),Math.sin(jerk*3)*.04,M.z);mon.scale.set(1.12,peek?.74:1.14,1.12);mon.rotation.x=peek?.14:M.mode==='chase'?.2:0;mon.rotation.z=Math.sin(jerk*23)>.93?.16:0;limbs.forEach((o,i)=>o.rotation.x=Math.sin(mstep+(i===0||i===3?0:Math.PI))*(i%2?.5:.35)-(i%2===0&&M.mode==='chase'?1.2:0));
  for(const k of keysO){k.g.rotation.y=clock*2;k.g.position.y=1.15+Math.sin(clock*2.5+k.g.position.x)*.08}for(const b of bats)b.g.rotation.y=clock;
  // харанхуйлах, ойртоход гэрэл анивчих
  const md=Math.hypot(P.x-M.x,P.z-M.z);if(st==='play'){if(md<9&&!hidden&&Math.random()<(9-md)/22)spot.intensity*=.12;if(dark>0){const f=dark<.5&&Math.random()<.5?.5:0;spot.intensity*=f;near.intensity=.04}}
  hemi.intensity=dark>0?.03:.34;for(const f of flick)if(dark>0){f.l.intensity=0;f.m.color.set('#101216')}
  el.classList.toggle('hiding',!!hidden&&st==='play');for(const l of lockers)l.g.visible=l!==hidden;if(visitT>0&&hidden)near.intensity=.5+Math.random()*.25;
  flash.hidden=!(st==='play'&&dark>1.9&&Math.sin(clock*50)>0);ren.render(scene,cam)}
 // ── удирдлага ──
 const lock=()=>{if(!touch)try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock();move=look=null;joy.hidden=true;runBtn=false;q('.run').classList.remove('on')};
 const turn=(dx,dy,k)=>{if(st!=='play')return;P.yaw-=dx*k;P.pitch=Math.max(-1.1,Math.min(1.1,P.pitch-dy*k))};
 const onMouse=e=>{if(document.pointerLockElement===cv)turn(e.movementX,e.movementY,.0023)};
 const onKey=e=>{const k=e.code,down=e.type==='keydown';if(k==='Space'){e.preventDefault();holding=down;return}if(!/^(Key[WASDEF]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(k))return;e.preventDefault();keys[k]=down;if(down&&!e.repeat){if(k==='KeyE')interact();if(k==='KeyF')toggleLamp()}};
 const onBlur=()=>{holding=false;for(const k in keys)keys[k]=false;unlock()};
 cv.onpointerdown=e=>{e.preventDefault();if(st!=='play')return;if(e.pointerType==='mouse'){lock();if(document.pointerLockElement!==cv)look={id:e.pointerId,x:e.clientX,y:e.clientY};return}try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(e.clientX<innerWidth*.45&&!move){move={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px';joy.firstChild.style.transform=''}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}};
 cv.onpointermove=e=>{if(move&&e.pointerId===move.id){let x=e.clientX-move.x,y=e.clientY-move.y;const m=Math.min(1,48/(Math.hypot(x,y)||1));x*=m;y*=m;move.dx=x/48;move.dy=y/48;joy.firstChild.style.transform=`translate(${x}px,${y}px)`}else if(look&&e.pointerId===look.id&&!document.pointerLockElement){turn(e.clientX-look.x,e.clientY-look.y,.0065);look.x=e.clientX;look.y=e.clientY}};
 cv.onpointerup=cv.onpointercancel=e=>{if(move&&e.pointerId===move.id){move=null;joy.hidden=true}if(look&&e.pointerId===look.id)look=null};
 breath.onpointerdown=e=>{e.preventDefault();holding=true;try{breath.setPointerCapture(e.pointerId)}catch(_){}};breath.onpointerup=breath.onpointercancel=()=>holding=false;breath.oncontextmenu=e=>e.preventDefault();
 const rb=q('.run');rb.onpointerdown=e=>{e.preventDefault();runBtn=!runBtn;rb.classList.toggle('on',runBtn)};
 q('.lamp').onpointerdown=e=>{e.preventDefault();toggleLamp()};use.onpointerdown=e=>{e.preventDefault();interact()};
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;ren.setPixelRatio(Math.min(1.5,devicePixelRatio||1));ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?84:70;cam.updateProjectionMatrix()};
 let over=false;
 function quit(){if(over)return;over=true;clearInterval(watch);removeEventListener('mousemove',onMouse);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);unlock();au.close();ren.dispose();ren.forceContextLoss?.();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};q('.snd').onclick=e=>{e.currentTarget.textContent=sndToggle()?'🔊':'🔇'};
 const watch=setInterval(()=>{if($('mini').hidden||$('home').hidden)quit()},300);
 addEventListener('mousemove',onMouse);addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('blur',onBlur);addEventListener('resize',size);size();snd.music();
 build(L);menu();
 el.sim={step,draw,start,interact,P,M,LV,keys:()=>keysO,lockers:()=>lockers,door:()=>door,route,cell,scare:scareEvent,hold:v=>holding=v,forceVisit:()=>{visit=hidden;visitT=0;M.path=[];M.think=0},state:()=>({dark,gT,visitT,st,got,time,mode:M.mode,battery,hidden:!!hidden}),run:s=>{for(let i=0;i<s*60;i++)step(1/60)}};
 let last=performance.now();
 (function frame(now=last){if(over)return;requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,now-last)/1000);last=now;if(window.FX_HOLD)return;step(dt);draw()})()}
document.body.insertAdjacentHTML('beforeend','<button type="button" id="g17" hidden></button>');
$('g17').onclick=()=>{view('mini');say('');$('mb').innerHTML='';$('mr').onclick=load;load()};
})();
