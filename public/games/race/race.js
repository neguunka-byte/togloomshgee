// 🏎️ Говийн Уралдаан: 3D машин уралдаан, 3 бот, дрифт ба нитро (three.js)
(()=>{
const LAPS=3,N=600;
const TRACKS=[
 {n:'Говь',i:'🏜️',sky:['#3f8fe8','#ffd9a0'],ground:'#d9a860',road:'#5a5560',curb:'#e8453c',
  pts:[[0,0],[70,0],[120,30],[110,80],[60,90],[30,60],[-10,75],[-40,120],[-100,110],[-120,60],[-90,20],[-60,0]]},
 {n:'Уулын даваа',i:'🏔️',sky:['#2a66c8','#d6efff'],ground:'#5aa845',road:'#4a4d58',curb:'#ffffff',
  pts:[[0,0],[60,-5],[100,25],[70,55],[105,90],[70,125],[20,100],[-15,130],[-70,125],[-75,80],[-40,60],[-95,40],[-80,0]]},
 {n:'Шөнийн хот',i:'🌃',sky:['#070a24','#4a2a78'],ground:'#1b1d30',road:'#2c2f40',curb:'#28e0ff',
  pts:[[0,0],[90,0],[115,20],[115,75],[90,95],[45,95],[45,55],[10,55],[10,115],[-30,130],[-95,130],[-110,105],[-110,25],[-85,0]]}];
const LV=[{n:'Амархан',v:35,pts:10},{n:'Дунд',v:40.5,pts:20},{n:'Хэцүү',v:44.5,pts:30}];
const PAINT=['#e8453c','#2f7bff','#ffc21e','#37c264','#a85cff','#ff7a1e'];
const pick={track:0,level:1,paint:0};
document.head.insertAdjacentHTML('beforeend',`<style>
[data-g=g15]{--a:#ff8a3c;--b:#d7322a;--edge:#8a1610}
.rc{position:fixed;inset:0;z-index:7;overflow:hidden;background:#3f8fe8;color:#fff;font:800 16px Rubik,system-ui;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.rc canvas.v{position:absolute;inset:0;width:100%;height:100%;display:block}
.rc button{position:absolute;z-index:2;border:3px solid #fff8;border-radius:16px;background:#16265ccc;color:#fff;font:900 16px Rubik,system-ui;cursor:pointer;touch-action:none}
.rc .x{left:8px;top:calc(8px + env(safe-area-inset-top,0px));width:44px;height:44px}
.rc .info{position:absolute;left:60px;top:calc(10px + env(safe-area-inset-top,0px));display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100% - 180px);pointer-events:none}
.rc .info span{background:#000a;border-radius:10px;padding:6px 10px;font-size:14px}.rc .info .pos{background:linear-gradient(#ffc933,#f08008);font-size:20px;color:#3a2300}
.rc .map{position:absolute;right:8px;top:calc(8px + env(safe-area-inset-top,0px));width:112px;height:112px;border-radius:16px;background:#0008;border:2px solid #fff5;pointer-events:none}
.rc .speed{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));text-align:center;pointer-events:none;text-shadow:0 3px 0 #000a}
.rc .speed b{font-size:44px;font-weight:900;font-style:italic}.rc .speed small{font-size:12px}
.rc .nos{width:180px;height:14px;border-radius:8px;background:#000a;border:2px solid #fff6;overflow:hidden}.rc .nos i{display:block;height:100%;width:0;background:linear-gradient(90deg,#28e0ff,#b45cff)}
.rc .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:clamp(40px,11vw,90px);font-weight:900;font-style:italic;pointer-events:none;text-shadow:0 5px 0 #16265c,0 0 20px #000;white-space:pre-line}
.rc .fx{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-conic-gradient(#fff0 0 5deg,#fff6 5.4deg,#fff0 6deg);-webkit-mask:radial-gradient(circle,#0000 35%,#000 75%);mask:radial-gradient(circle,#0000 35%,#000 75%)}
.rc .pad{position:absolute;bottom:calc(20px + env(safe-area-inset-bottom,0px));width:78px;height:78px;border-radius:50%;font-size:30px}
.rc .rcl{left:14px}.rc .rcr{left:104px}.rc .pb{right:104px}.rc .pn{right:14px;background:radial-gradient(circle at 35% 30%,#7ff0ff,#6a2fd0)}
.rc .pad.on{filter:brightness(1.6);transform:scale(.92)}
.rc .end{position:absolute;z-index:3;left:50%;top:50%;transform:translate(-50%,-50%);width:min(340px,92vw);background:#0b143df0;border:3px solid #ffc933;border-radius:22px;padding:16px;display:grid;gap:8px;text-align:center}
.rc .end p{margin:0;display:flex;justify-content:space-between;background:#ffffff14;border-radius:10px;padding:7px 12px;font-size:15px}.rc .end p.me{background:#f08008}
.rc .end button{position:static;padding:13px;background:linear-gradient(#5ee06a,#1f9a45);font-size:19px}
.rc [hidden]{display:none!important}
.rc .snd{left:8px;top:calc(60px + env(safe-area-inset-top,0px));width:44px;height:44px}
.rc .info span{border:2px solid #fff3;backdrop-filter:blur(4px)}
.rc .map{background:radial-gradient(#16265cbb,#000a);border-color:#ffd23a}
.rc .speed canvas{display:block;margin:0 auto -50px;width:200px;height:120px}.rc .speed b{position:relative;font-size:46px}
.rc .lamps{position:absolute;left:50%;top:15%;transform:translateX(-50%);display:flex;gap:12px;padding:12px 16px;border-radius:40px;background:#0b0d18e6;border:3px solid #fff4;pointer-events:none}
.rc .lamps i{width:34px;height:34px;border-radius:50%;background:#33202a}.rc .lamps i.r{background:#ff2a3a;box-shadow:0 0 24px 6px #ff2a3a}.rc .lamps i.g{background:#3dff7a;box-shadow:0 0 28px 8px #3dff7a}
.rc .msg{top:30%}.rc .msg.pop{animation:rcpop .45s cubic-bezier(.2,2,.4,1)}@keyframes rcpop{from{scale:2.4;opacity:0}}
.rc .drf{position:absolute;left:0;right:0;top:56%;text-align:center;font:italic 900 clamp(22px,5vw,36px) Rubik,system-ui;color:#ffe14d;text-shadow:0 3px 0 #a01860,0 0 14px #000;pointer-events:none;transition:opacity .3s}
.rc .show{width:min(420px,92vw);height:clamp(120px,24vh,210px)}.rc .show canvas{width:100%;height:100%;display:block}
.rc.pick .row svg{width:62px;height:44px}
@media(max-height:620px){.rc.pick{gap:8px;padding:8px 14px 14px}.rc.pick h2{font-size:30px}.rc .show{height:96px}.rc.pick .row button{padding:5px 10px}.rc.pick .row svg{width:44px;height:28px}.rc.pick .paint button{width:34px;height:34px;min-width:34px;padding:0}.rc.pick .go{padding:11px}}
@media(max-height:480px){.rc .speed canvas{width:150px;height:90px;margin-bottom:-40px}.rc .speed b{font-size:34px}}
@media(pointer:fine){.rc .pad{display:none}}
@media(pointer:coarse){.rc .speed{bottom:calc(112px + env(safe-area-inset-bottom,0px))}}
@media(pointer:coarse) and (orientation:landscape){.rc .speed{bottom:10px}}
.rc.pick{display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:60px 14px 24px;overflow:auto;text-align:center;touch-action:auto;background:linear-gradient(#241a6b,#d7486a 55%,#ffb04a 68%,#c98a4a 68%,#8a5a30)}
.rc.pick>*{flex:none}.rc.pick h2{margin:0;font-size:clamp(32px,9vw,54px);font-weight:900;font-style:italic;color:#ffe14d;text-shadow:0 5px 0 #7a1c00,0 9px 18px #0007;line-height:1.1}
.rc.pick .car{font-size:54px;line-height:1;filter:drop-shadow(0 8px 6px #0006);animation:rcgo .5s ease-in-out infinite alternate}@keyframes rcgo{to{translate:0 -4px}}
.rc.pick .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.rc.pick .row button{position:static;min-width:104px;padding:10px;border-radius:16px;display:grid;gap:2px;justify-items:center;background:#16265ce0;box-shadow:0 5px 0 #0b0a28}
.rc.pick .row i{font-style:normal;font-size:28px}.rc.pick .row button.sel{background:linear-gradient(#ffc933,#f08008);box-shadow:0 5px 0 #a85a00;border-color:#fff;translate:0 -5px}
.rc.pick .paint button{min-width:46px;width:46px;height:46px;border-radius:50%;padding:0}.rc.pick .paint button.sel{background:var(--c);box-shadow:0 0 0 4px #fff,0 5px 10px #0008}
.rc.pick .go{position:static;width:min(340px,86vw);padding:17px;font-size:24px;border-radius:22px;background:linear-gradient(#5ee06a,#1f9a45);box-shadow:0 7px 0 #0f5c28}
.rc.pick p{margin:0;max-width:360px;background:#0b143dcc;border-radius:12px;padding:9px 13px;font-size:13px;line-height:1.6}
</style>`);
function menu(){say('');document.querySelector('.rc')?.remove();const pc=matchMedia('(pointer:fine)').matches;
 const el=document.createElement('div');el.className='rc pick';let room;
 const outline=t=>{const xs=t.pts.map(p=>p[0]),zs=t.pts.map(p=>p[1]),a=Math.min(...xs),b=Math.min(...zs),w=Math.max(...xs)-a,h=Math.max(...zs)-b;return`<svg viewBox="-12 -12 ${w+24} ${h+24}"><polygon points="${t.pts.map(p=>(p[0]-a)+','+(p[1]-b)).join(' ')}" fill="none" stroke="#fff" stroke-width="11" stroke-linejoin="round"/></svg>`};
 const row=(k,list,cls='')=>`<div class="row ${cls}" data-k="${k}">${list.map((h,i)=>`<button type="button" data-v="${i}" class="${pick[k]===i?'sel':''}"${cls?` style="--c:${h};background:${h}" aria-label="Өнгө ${i+1}"`:''}>${cls?'':h}</button>`).join('')}</div>`;
 el.innerHTML=`<button type="button" class="x" aria-label="Гарах">✕</button><h2>Говийн Уралдаан</h2><div class="show"></div>${row('track',TRACKS.map(t=>`${outline(t)}<span>${t.i} ${t.n}</span>`))}${row('level',LV.map(l=>l.n))}${row('paint',PAINT,'paint')}<button type="button" class="go">▶ УРАЛДАХ</button>
 <p>${pc?'W / ↑ хаазлах · S тоормос · A D эргэх<br>Space дрифт · Shift нитро · R замдаа буцах':'Машин өөрөө хаазална · ◀ ▶ эргэх<br>🛞 дрифт · 🔥 нитро'}<br>Дрифт хийхэд нитро дүүрнэ. ${LAPS} тойрог!</p>`;
 document.body.append(el);try{room=raceShowroom(window.THREE,el.querySelector('.show'),PAINT[pick.paint])}catch(e){el.querySelector('.show').remove()}
 el.querySelector('.x').onclick=()=>{room?.stop();el.remove();$('back').click()};
 for(const r of el.querySelectorAll('.row'))for(const b of r.children)b.onclick=()=>{pick[r.dataset.k]=+b.dataset.v;for(const o of r.children)o.classList.toggle('sel',o===b);if(r.dataset.k==='paint')room?.set(PAINT[pick.paint])};
 el.querySelector('.go').onclick=()=>{room?.stop();el.remove();race()}}
function load(){say('Ачаалж байна...');if(window.THREE)return menu();
 const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)menu()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаарай.');document.head.append(sc)}

function race(){const T=THREE,tr=TRACKS[pick.track],lv=LV[pick.level],night=pick.track===2,touch=matchMedia('(pointer:coarse)').matches;
 const el=document.createElement('div');el.className='rc';
 el.innerHTML=`<div class="fx"></div><button type="button" class="x" aria-label="Гарах">✕</button><div class="info"><span class="pos"></span><span class="lap"></span><span class="time"></span></div><canvas class="map" width="224" height="224"></canvas>
 <button type="button" class="snd" aria-label="Дуу">🔊</button><div class="lamps"><i></i><i></i><i></i></div><div class="msg"></div><div class="drf" style="opacity:0"></div><div class="speed"><canvas width="400" height="240"></canvas><b>0</b> <small>км/ц</small><div class="nos"><i></i></div></div>
 <button type="button" class="pad rcl" data-k="l" aria-label="Зүүн">◀</button><button type="button" class="pad rcr" data-k="r" aria-label="Баруун">▶</button><button type="button" class="pad pb" data-k="d" aria-label="Дрифт">🛞</button><button type="button" class="pad pn" data-k="n" aria-label="Нитро">🔥</button><div class="end" hidden></div>`;
 document.body.append(el);const q=s=>el.querySelector(s);
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.domElement.className='v';el.prepend(ren.domElement);
 ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.5,900),G=raceGfx(T),env=G.envMap(ren,tr.sky),SUN=new T.Vector3(40,night?52:34,25);
 let seed=5+pick.track;const R=()=>(seed=seed*16807%2147483647)/2147483647;
 const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
 // --- тэнгэр, гэрэл
 scene.fog=new T.Fog(tr.sky[1],110,night?330:420);
 const sky=G.sky(scene,tr,night,new T.Vector3(.55,night?.5:.2,.8));
 scene.add(new T.HemisphereLight(tr.sky[1],night?'#222848':tr.ground,night?1.6:1.7));
 const sun=new T.DirectionalLight(night?'#a8bfff':'#fff0d0',night?1.1:2.2);sun.castShadow=true;const sc=sun.shadow.camera;sc.left=sc.bottom=-45;sc.right=sc.top=45;sc.far=200;sun.shadow.mapSize.setScalar(touch?1024:2048);sun.shadow.bias=-.0005;scene.add(sun,sun.target);
 // --- зам
 const curve=new T.CatmullRomCurve3(tr.pts.map(([x,z])=>new T.Vector3(x*2,0,z*2)),true,'catmullrom',.5),P=curve.getSpacedPoints(N).slice(0,N);
 const Tn=P.map((p,i)=>P[(i+1)%N].clone().sub(P[(i+N-1)%N]).normalize()),S=Tn.map(t=>new T.Vector3(-t.z,0,t.x)),W=8;
 const ribbon=(a,b,y,mat,vrep=1)=>{const p=[],uv=[],ix=[];for(let i=0;i<=N;i++){const k=i%N;for(const[j,off]of[[0,a],[1,b]]){p.push(P[k].x+S[k].x*off,y,P[k].z+S[k].z*off);uv.push(j,i/N*vrep)}if(i<N){const o=i*2;ix.push(o,o+1,o+2,o+1,o+3,o+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,mat);m.receiveShadow=true;scene.add(m);return m};
 const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t};
 const speck=(g,w,h,cols,n)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(R()*w|0,R()*h|0,2,2)}};
 const roadT=rep(canvas(128,128,g=>{g.fillStyle=tr.road;g.fillRect(0,0,128,128);speck(g,128,128,['#ffffff14','#0003'],700);g.fillStyle='#fff';g.fillRect(4,0,4,128);g.fillRect(120,0,4,128);g.fillStyle=night?'#28e0ff':'#ffe27a';g.fillRect(62,0,4,64)}));
 ribbon(-W,W,.06,new T.MeshLambertMaterial({map:roadT,side:T.DoubleSide}),90);
 const curbT=rep(canvas(8,64,g=>{g.fillStyle=tr.curb;g.fillRect(0,0,8,32);g.fillStyle=night?'#1a1c30':tr.pick||(tr.curb==='#ffffff'?'#e8453c':'#fff');g.fillRect(0,32,8,32)}));
 const curbM=new T.MeshLambertMaterial({map:curbT,side:T.DoubleSide,emissive:night?'#0a3a50':'#000'});ribbon(-W-1.4,-W,.08,curbM,220);ribbon(W,W+1.4,.08,curbM,220);
 const groundT=rep(canvas(128,128,g=>{g.fillStyle=tr.ground;g.fillRect(0,0,128,128);speck(g,128,128,['#ffffff18','#00000022','#ffffff0c'],900)}));groundT.repeat.set(70,70);
 const ground=new T.Mesh(new T.PlaneGeometry(1400,1400),new T.MeshLambertMaterial({map:groundT}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 // --- орчин: замаас хол газар л тавина
 const away=(x,z,d)=>P.every((p,i)=>i%4||(p.x-x)**2+(p.z-z)**2>d*d);
 const spots=(n,min,max=70)=>{const out=[];for(let k=0;k<n*8&&out.length<n;k++){const i=R()*N|0,o=(R()<.5?-1:1)*(min+R()*(max-min)),x=P[i].x+S[i].x*o,z=P[i].z+S[i].z*o;if(away(x,z,min))out.push([x,z])}return out};
 const M=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),Sc=new T.Vector3(),E=new T.Euler();
 // нэг хэлбэрийн олон ширхэг: at = [x,y,z, sx,sy,sz, эргэлт]
 const many=(geo,mat,at,shadow=true)=>{const m=new T.InstancedMesh(geo,mat,at.length);at.forEach(([x,y,z,sx=1,sy=sx,sz=sx,r=0],i)=>m.setMatrixAt(i,M.compose(V.set(x,y,z),Q.setFromEuler(E.set(0,r,0)),Sc.set(sx,sy,sz))));m.castShadow=shadow;m.receiveShadow=true;scene.add(m);return m};
 const L=c=>new T.MeshLambertMaterial({color:c}),cyl=(a,b,h,s=8)=>new T.CylinderGeometry(a,b,h,s),box=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,7),rock=new T.DodecahedronGeometry(1,0);
 // Монгол гэр
 const gers=spots(pick.track===2?0:9,18,55);
 many(cyl(4,4,2.6,18),L('#f4f1ea'),gers.map(([x,z])=>[x,1.3,z]));many(new T.ConeGeometry(4.4,2.2,18),L('#e9e4d8'),gers.map(([x,z])=>[x,3.7,z]));many(cyl(.9,.9,.4,12),L('#e8702a'),gers.map(([x,z])=>[x,4.9,z]));many(cyl(4.06,4.06,.35,18),L('#c0392b'),gers.map(([x,z])=>[x,2.2,z]),false);many(box,L('#d9662a'),gers.map(([x,z])=>[x,1,z+3.95,1.4,2,.3]));
 if(pick.track===0){const c=spots(90,14);many(cyl(.5,.6,4,7),L('#3f8f4a'),c.map(([x,z])=>[x,2,z]));many(cyl(.3,.3,1.8,6),L('#3f8f4a'),c.flatMap(([x,z])=>[[x+.9,2.8,z],[x-.9,2.2,z]]));many(box,L('#3f8f4a'),c.flatMap(([x,z])=>[[x+.5,2,z,.9,.35,.35],[x-.5,1.4,z,.9,.35,.35]]),false);
  many(rock,L('#a9774a'),spots(160,11).map(([x,z])=>{const s=.4+R()*1.8;return[x,s*.4,z,s,s*.7,s,R()*6]}));many(cone,L('#c28a52'),spots(20,90,190).map(([x,z])=>{const s=14+R()*24;return[x,s*.25,z,s*1.8,s*.6,s*1.8,R()*6]}),false)}
 if(pick.track===1){const t=spots(260,13,80).map(([x,z])=>[x,z,.8+R()*.9]);many(cyl(.35,.45,2,6),L('#6a4524'),t.map(([x,z,s])=>[x,s,z,s]));many(cone,L('#2f7a3a'),t.map(([x,z,s])=>[x,3.4*s,z,2.2*s,3.6*s,2.2*s]));many(cone,L('#3f9a48'),t.map(([x,z,s])=>[x,5*s,z,1.6*s,2.8*s,1.6*s]));
  const m=spots(24,100,220).map(([x,z])=>[x,z,30+R()*45]);many(cone,L('#6f7890'),m.map(([x,z,s])=>[x,s*.6,z,s,s*1.2,s,R()*6]),false);many(cone,L('#ffffff'),m.map(([x,z,s])=>[x,s*1.02,z,s*.3,s*.36,s*.3,R()*6]),false)}
 if(pick.track===2){const win=rep(canvas(64,128,g=>{g.fillStyle='#14162c';g.fillRect(0,0,64,128);for(let y=4;y<124;y+=9)for(let x=4;x<60;x+=9){g.fillStyle=R()<.5?['#ffd76a','#7fe8ff','#ff8ad0'][R()*3|0]:'#262a4a';g.fillRect(x,y,5,5)}}));
  const b=spots(110,20,80).map(([x,z])=>{const h=12+R()*34,w=7+R()*6;return[x,h/2,z,w,h,w]});many(box,new T.MeshBasicMaterial({map:win}),b,false);many(box,new T.MeshBasicMaterial({color:'#ff3da8'}),b.filter((_,i)=>i%3===0).map(([x,y,z,w,h])=>[x,h+.3,z,w+.3,.5,w+.3]),false)}
 // замын хажуугийн гэрэл, туг
 const posts=[];for(let i=0;i<N;i+=15)for(const s of[-1,1])posts.push([P[i].x+S[i].x*s*(W+3),P[i].z+S[i].z*s*(W+3),i]);
 many(cyl(.12,.16,3,6),L('#d9dbe6'),posts.map(([x,z])=>[x,1.5,z]));many(new T.SphereGeometry(.34,8,6),new T.MeshBasicMaterial({color:new T.Color(night?'#7fe8ff':'#ff8a2a').multiplyScalar(2.6)}),posts.map(([x,z])=>[x,3.1,z]),false);
 // барианы хаалга
 {const g=new T.Group(),bx=(w,h,d,m,x,y)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,0);o.castShadow=true;g.add(o)};const chk=canvas(256,32,c=>{for(let x=0;x<256;x+=16)for(let y=0;y<32;y+=16){c.fillStyle=(x+y)/16%2?'#111':'#fff';c.fillRect(x,y,16,16)}c.fillStyle='#e8453c';c.fillRect(64,4,128,24);c.fillStyle='#fff';c.font='900 20px Rubik,sans-serif';c.textAlign='center';c.fillText('БАРИА',128,23)});
  for(const s of[-1,1])bx(.8,8,.8,L('#e8453c'),s*(W+1.8),4);bx(W*2+4.4,2,.6,new T.MeshBasicMaterial({map:chk}),0,8);g.position.copy(P[0]);g.rotation.y=Math.atan2(Tn[0].x,Tn[0].z);scene.add(g);
  const line=new T.Mesh(new T.PlaneGeometry(W*2,2.4),new T.MeshBasicMaterial({map:canvas(256,32,c=>{for(let x=0;x<256;x+=16)for(let y=0;y<32;y+=16){c.fillStyle=(x+y)/16%2?'#111':'#fff';c.fillRect(x,y,16,16)}})}));line.rotation.set(-Math.PI/2,0,Math.atan2(Tn[0].x,Tn[0].z));line.position.set(P[0].x,.09,P[0].z);scene.add(line)}
 // --- орчны гоёл, машин
 const animate=G.scenery({scene,tr,track:pick.track,P,Tn,S,R,spots,many,touch}),fxp=G.sparks(scene),sprite=(col,sz,x,y,z,par)=>G.sprite(col,sz,x,y,z,par,1.4);
 const car=color=>{const c=G.car(color,env,night);scene.add(c.g);return c};
 // эхлэлийн байрлал: барианы ард хоёр эгнээ
 const mk=(i,name,color,slot)=>{const idx=(N-6-slot*5)%N,off=slot%2?3.2:-3.2;return{name,color,...car(color),x:P[idx].x+S[idx].x*off,z:P[idx].z+S[idx].z*off,h:Math.atan2(Tn[idx].x,Tn[idx].z),vx:0,vz:0,v:0,idx,prog:idx-N,off,best:idx-N,finish:0,lean:0,steer:0}};
 const me=mk(0,'Чи',PAINT[pick.paint],3),cars=[me,...['Бат','Сараа','Тэмүүлэн'].map((n,i)=>mk(i+1,n,PAINT.filter((_,k)=>k!==pick.paint)[i],i))];
 for(const c of cars.slice(1))c.g.add(G.nameTag(c.name,c.color));
 // --- утаа, тоос, дугуйн мөр
 const puffs=[...Array(120)].map(()=>{const s=sprite('#fff',1,0,-9,0,scene);s.material.blending=T.NormalBlending;s.material.color.set('#fff');s.visible=false;return{s,life:0}});let pi=0;
 function puff(x,y,z,color,size,life=.6){const p=puffs[pi=(pi+1)%puffs.length];p.s.visible=true;p.s.position.set(x,y,z);p.s.material.color.set(color);p.s.scale.setScalar(size);p.size=size;p.life=p.max=life}
 const marks=new T.InstancedMesh(new T.PlaneGeometry(.35,1.3).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#0a0a10',transparent:true,opacity:.45,depthWrite:false}),400);marks.frustumCulled=false;marks.count=0;scene.add(marks);let mi=0,mc=0;
 // нитро авах бөмбөлөг
 const gems=[60,190,320,450,540].map(i=>{const o=(R()-.5)*W,g=new T.Mesh(new T.OctahedronGeometry(.9),new T.MeshBasicMaterial({color:new T.Color('#37e8ff').multiplyScalar(2.5)}));g.position.set(P[i].x+S[i].x*o,1.4,P[i].z+S[i].z*o);sprite('#37e8ff',4,0,0,0,g);scene.add(g);return{g,wait:0}});
 // --- дуу
 const au=G.audio(),beep=(f,d,type='square',v=.07)=>au.beep?.(f,d,type,v);
 q('.snd').onclick=e=>{e.currentTarget.textContent=au.mute()?'🔊':'🔇';e.currentTarget.blur()};
 const banner=(text,ms=1200)=>{const m=q('.msg');m.textContent=text;m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop');clearTimeout(m.t);m.t=setTimeout(()=>m.textContent='',ms)};
 let lapSeen=1,driftPts=0,driftShow=0,t0=0,boostFx=0,nextFire=0;
 // --- удирдлага
 const K={};const MAP={KeyW:'u',ArrowUp:'u',KeyS:'b',ArrowDown:'b',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',Space:'d',ShiftLeft:'n',ShiftRight:'n'};
 const down=e=>{if(MAP[e.code]){K[MAP[e.code]]=1;e.preventDefault()}if(e.code==='KeyR')rescue()},up=e=>{if(MAP[e.code])K[MAP[e.code]]=0};
 addEventListener('keydown',down);addEventListener('keyup',up);
 for(const b of el.querySelectorAll('.pad')){const set=v=>{K[b.dataset.k]=v;b.classList.toggle('on',!!v)};b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}set(1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>set(0);b.oncontextmenu=e=>e.preventDefault()}
 function rescue(){if(!started)return;const i=me.idx;me.x=P[i].x;me.z=P[i].z;me.h=Math.atan2(Tn[i].x,Tn[i].z);me.vx=me.vz=me.v=0;camInit=false}
 // --- замын аль хэсэгт байна: өмнөх цэгийн ойролцоо хайна
 function locate(c){let best=c.idx,bd=1e9;for(let k=-12;k<=12;k++){const i=(c.idx+k+N)%N,d=(P[i].x-c.x)**2+(P[i].z-c.z)**2;if(d<bd){bd=d;best=i}}let step=best-c.idx;if(step>N/2)step-=N;if(step<-N/2)step+=N;c.prog+=step;c.idx=best;c.side=(c.x-P[best].x)*S[best].x+(c.z-P[best].z)*S[best].z}
 let clock=-3.2,started=false,nos=.35,camInit=false,last=4,over=false,shake=0;const order=[];
 let camH=0;const camPos=new T.Vector3(),look=new T.Vector3();
 function drive(dt){const fwd={x:Math.sin(me.h),z:Math.cos(me.h)},off=Math.abs(me.side)>W+1.4;
  let vf=me.vx*fwd.x+me.vz*fwd.z,vs=me.vx*fwd.z-me.vz*fwd.x;
  const gas=me.finish?0:(K.u||(touch&&!K.b))?1:0,brake=K.b?1:0,drift=!!K.d&&vf>12,turn=(K.l?1:0)-(K.r?1:0),boost=K.n&&nos>.01&&started&&!me.finish;
  const max=(off?20:41)*(boost?1.38:1);
  if(started){if(gas)vf+=(boost?40:22)*dt*Math.max(0,1-vf/max*.6);if(brake)vf-=(vf>0?40:12)*dt;vf=Math.max(-12,vf);if(vf>max)vf+=(max-vf)*Math.min(1,dt*(off?3:1.5));vf*=1-dt*(gas?.04:.45)}
  me.steer+=(turn-me.steer)*Math.min(1,dt*9);
  const grip=Math.min(1,Math.abs(vf)/10)*(vf<0?-1:1);me.h+=me.steer*grip*(drift?2.5:1.75)*(1-Math.min(.35,Math.abs(vf)/130))*dt;
  vs*=Math.exp(-dt*(drift?1.6:8));if(drift&&turn)vs+=turn*vf*.9*dt;
  const f2={x:Math.sin(me.h),z:Math.cos(me.h)};me.vx=f2.x*vf+f2.z*vs;me.vz=f2.z*vf-f2.x*vs;me.v=vf;
  if(boost){nos=Math.max(0,nos-dt*.35);shake=.06}
  if(drift&&Math.abs(vs)>3){nos=Math.min(1,nos+dt*.22);for(const s of[-1,1]){const x=me.x-f2.x*1.4+f2.z*s,z=me.z-f2.z*1.4-f2.x*s;if(Math.random()<.5)puff(x,.5,z,'#dfe2ee',1.4,.7);marks.setMatrixAt(mi,M.compose(V.set(x,.1,z),Q.setFromEuler(E.set(0,Math.atan2(me.vx,me.vz),0)),Sc.set(1,1,1)));mi=(mi+1)%400;marks.count=mc=Math.min(400,mc+1)}marks.instanceMatrix.needsUpdate=true}
  if(off&&Math.abs(vf)>8&&Math.random()<.6)puff(me.x-f2.x*2,.4,me.z-f2.z*2,tr.ground,2,.6);
  me.boost=boost;me.drift=drift}
 function ai(c,k,dt){const ahead=(c.idx+8)%N,far=(c.idx+28)%N,bend=1-Math.max(0,Tn[c.idx].dot(Tn[far]));
  let v=lv.v*(1-Math.min(.38,bend*.36))+[1.4,0,-1.2][k];const gap=me.prog-c.prog;v+=Math.max(-3.5,Math.min(4.5,gap*.035));if(c.finish)v=16;
  if(started)c.v+=(v-c.v)*Math.min(1,dt*(c.v<v?.75:2.2));
  const lane=c.off+Math.sin(c.prog*.025+k*2)*2.2,tx=P[ahead].x+S[ahead].x*lane,tz=P[ahead].z+S[ahead].z*lane;
  let d=Math.atan2(tx-c.x,tz-c.z)-c.h;d=Math.atan2(Math.sin(d),Math.cos(d));const turn=Math.max(-2.6*dt,Math.min(2.6*dt,d));c.h+=turn;c.steer=Math.max(-1,Math.min(1,d*2));c.vx=Math.sin(c.h)*c.v;c.vz=Math.cos(c.h)*c.v}
 const rank=()=>[...cars].sort((a,b)=>a.finish&&b.finish?a.finish-b.finish:a.finish?-1:b.finish?1:b.prog-a.prog);
 const fmt=t=>`${Math.floor(t/60)}:${String((t%60).toFixed(1)).padStart(4,'0')}`;
 function finish(){over=true;const r=rank(),place=r.indexOf(me)+1,pts=[lv.pts,Math.floor(lv.pts/2),Math.floor(lv.pts/4),0][place-1];if(pts)win(pts);
  const box=q('.end');box.hidden=false;box.innerHTML=`<b style="font-size:26px">${place===1?'🏆 Чи түрүүллээ!':place+'-р байрт орлоо'}</b>`;
  r.forEach((c,i)=>{const p=document.createElement('p');if(c===me)p.className='me';for(const t of[`${['🥇','🥈','🥉'][i]||'4.'} ${c.name}`,c.finish?fmt(c.finish):'...']){const s=document.createElement('span');s.textContent=t;p.append(s)}box.append(p)});
  const b=document.createElement('button');b.type='button';b.textContent='🔁 Дахин уралдах';b.onclick=()=>{quit();race()};const m=document.createElement('button');m.type='button';m.textContent='Цэс';m.style.background='#3a3885';m.onclick=()=>{quit();menu()};box.append(b,m)}
 function step(dt){clock+=dt;
  if(!started){const n=Math.ceil(-clock);if(n<last&&n>0&&n<=3){last=n;banner(n,900);beep(440,.2);q('.lamps').children[3-n].className='r'}if(clock>=0){started=true;banner('ЯВ!',800);beep(880,.5);au.music?.();for(const l of q('.lamps').children)l.className='g';setTimeout(()=>q('.lamps').hidden=true,900)}}
  if(started){const lap=Math.floor(me.prog/N)+1;if(lap>lapSeen&&lap<=LAPS){lapSeen=lap;banner(lap===LAPS?'СҮҮЛИЙН\nТОЙРОГ!':lap+'-р тойрог',1500);beep(660,.15);beep(990,.3,'square',.05)}}
  drive(dt);cars.slice(1).forEach((c,k)=>ai(c,k,dt));
  for(const c of cars){c.x+=c.vx*dt;c.z+=c.vz*dt;locate(c);
   const lim=W+9;if(Math.abs(c.side)>lim){const o=Math.abs(c.side)-lim,s=Math.sign(c.side);c.x-=S[c.idx].x*o*s;c.z-=S[c.idx].z*o*s;c.vx*=.9;c.vz*=.9;if(c===me&&Math.abs(c.v)>15){shake=.25;beep(90,.15,'sawtooth');fxp.burst(c.x+S[c.idx].x*s,1,c.z+S[c.idx].z*s,'#ffb040',5,6,3)}}
   if(!c.finish&&c.prog>=LAPS*N){c.finish=Math.max(.1,clock);if(c===me){banner('БАРИА!',1500);beep(990,.6);for(let k=0;k<5;k++)fxp.burst(c.x+Math.random()*8-4,5+Math.random()*3,c.z+Math.random()*8-4,PAINT[k],60,10,4);setTimeout(finish,1500)}}}
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=cars[i],b=cars[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d>0&&d<2.7){const p=(2.7-d)/2,ux=dx/d,uz=dz/d;a.x-=ux*p;a.z-=uz*p;b.x+=ux*p;b.z+=uz*p;const rel=(b.vx-a.vx)*ux+(b.vz-a.vz)*uz;if(rel<0){a.vx+=ux*rel*.5;a.vz+=uz*rel*.5;b.vx-=ux*rel*.5;b.vz-=uz*rel*.5;if(a===me){shake=.18;beep(120,.1);fxp.burst(me.x+ux*1.3,1,me.z+uz*1.3,'#ffd060',18,8,3)}}}}
  for(const g of gems){if(g.wait>0){g.wait-=dt;g.g.visible=g.wait<=0}else if(Math.hypot(g.g.position.x-me.x,g.g.position.z-me.z)<2.4){nos=Math.min(1,nos+.4);g.wait=8;g.g.visible=false;beep(1200,.18,'triangle');fxp.burst(g.g.position.x,1.6,g.g.position.z,'#37e8ff',40,9,3)}g.g.rotation.y+=dt*2.5}
  au.tick?.(me.v,me.drift);
  if(me.drift){driftPts+=Math.abs(me.v)*dt*6;driftShow=.9;q('.drf').textContent=`ДРИФТ ${Math.round(driftPts)}${driftPts>400?' 🔥 ГАЙХАЛТАЙ!':driftPts>180?' ⭐ ГОЁ!':''}`}else if((driftShow-=dt)<=0)driftPts=0;
  q('.drf').style.opacity=driftShow>0?1:0;
  if(me.drift&&Math.random()<.7){const f={x:Math.sin(me.h),z:Math.cos(me.h)},k=Math.random()<.5?-1:1;fxp.burst(me.x-f.x*1.4+f.z*k,.3,me.z-f.z*1.4-f.x*k,driftPts>180?'#ff5ad0':'#ffb040',3,4,2.5)}}
 function draw(dt){for(const c of cars){c.g.position.set(c.x,0,c.z);c.g.rotation.y=c.h;c.lean+=(-c.steer*Math.min(1,Math.abs(c.v)/25)*.07-c.lean)*Math.min(1,dt*8);c.body.rotation.z=-c.lean;
   for(const w of c.wheels){w.spin.rotation.x+=c.v*dt/.5;if(w.front)w.w.rotation.y=c.steer*.42}for(const f of c.flames){f.visible=!!c.boost;f.scale.set(1,1,.7+Math.random()*.8)}}
  for(const p of puffs)if(p.life>0){p.life-=dt;p.s.position.y+=dt*1.2;p.s.scale.setScalar(p.size*(1+(1-p.life/p.max)*2));p.s.material.opacity=Math.max(0,p.life/p.max)*.6;if(p.life<=0)p.s.visible=false}
  // камер: машины ард, зөөлөн дагана; эхлэхээс өмнө тойрно
  const a=started?Math.atan2(me.vx,me.vz):me.h,h=Math.abs(me.v)>6&&me.v>0?me.h+Math.atan2(Math.sin(a-me.h),Math.cos(a-me.h))*.4:me.h,spin=me.finish?(clock-me.finish)*.8:clock<-1?(-1-clock)*1.3:0,back=8.6;
  if(!camInit){camH=h;camInit=true}camH+=Math.atan2(Math.sin(h-camH),Math.cos(h-camH))*Math.min(1,dt*6);camPos.set(me.x-Math.sin(camH+spin)*back,3.9,me.z-Math.cos(camH+spin)*back);
  shake=Math.max(0,shake-dt);cam.position.set(camPos.x+(Math.random()-.5)*shake*2,camPos.y+(Math.random()-.5)*shake*2,camPos.z);look.set(me.x+Math.sin(camH)*5,1.3,me.z+Math.cos(camH)*5);cam.lookAt(look);
  const fov=68+Math.min(16,Math.max(0,me.v-20)*.5)+(me.boost?10:0);cam.fov+=(fov-cam.fov)*Math.min(1,dt*5);cam.updateProjectionMatrix();boostFx+=((me.boost?1:0)-boostFx)*Math.min(1,dt*6);q('.fx').style.opacity=boostFx*.5;
  for(const c of cars)if(c!==me)c.g.visible=Math.hypot(c.x-cam.position.x,c.z-cam.position.z)>5;t0+=dt;sky.mesh.position.copy(cam.position);sky.update(t0);animate(t0,dt);fxp.update(dt);
  if(night&&started&&(nextFire-=dt)<0){nextFire=1.4+Math.random()*2;fxp.burst(me.x+Math.sin(h)*70+Math.random()*60-30,22+Math.random()*14,me.z+Math.cos(h)*70+Math.random()*60-30,PAINT[Math.random()*6|0],70,11,2,4)}
  sun.position.set(me.x+SUN.x,SUN.y,me.z+SUN.z);sun.target.position.set(me.x,0,me.z);
  post.render(scene,cam,boostFx);hud()}
 const dial=q('.speed canvas').getContext('2d'),mapc=q('.map').getContext('2d'),xs=P.map(p=>p.x),zs=P.map(p=>p.z),mx=Math.min(...xs),mz=Math.min(...zs),ms=190/Math.max(Math.max(...xs)-mx,Math.max(...zs)-mz),MX=x=>17+(x-mx)*ms,MZ=z=>17+(z-mz)*ms;
 function hud(){const place=rank().indexOf(me)+1;q('.pos').textContent=place+'/4';q('.lap').textContent=`Тойрог ${Math.max(1,Math.min(LAPS,Math.floor(me.prog/N)+1))}/${LAPS}`;q('.time').textContent=fmt(Math.max(0,me.finish||clock));
  q('.speed b').textContent=Math.round(Math.abs(me.v)*4.2);{const g=dial,f=Math.min(1,Math.abs(me.v)/57),a=Math.PI*.85,z=Math.PI*2.15;g.clearRect(0,0,400,240);g.lineCap='round';g.lineWidth=20;g.strokeStyle='#000a';g.beginPath();g.arc(200,190,165,a,z);g.stroke();const l=g.createLinearGradient(35,0,365,0);l.addColorStop(0,'#3dff7a');l.addColorStop(.55,'#ffd23a');l.addColorStop(1,'#ff2a6a');g.strokeStyle=l;g.lineWidth=14;g.beginPath();g.arc(200,190,165,a,a+(z-a)*f+.01);g.stroke()}q('.nos i').style.width=nos*100+'%';
  mapc.clearRect(0,0,224,224);mapc.lineWidth=9;mapc.lineJoin='round';mapc.strokeStyle='#fff9';mapc.beginPath();P.forEach((p,i)=>mapc[i?'lineTo':'moveTo'](MX(p.x),MZ(p.z)));mapc.closePath();mapc.stroke();
  mapc.fillStyle='#fff';mapc.fillRect(MX(P[0].x)-5,MZ(P[0].z)-5,10,10);for(const c of[...cars].reverse()){mapc.fillStyle=c.color;mapc.beginPath();mapc.arc(MX(c.x),MZ(c.z),c===me?9:7,0,7);mapc.fill();if(c===me){mapc.lineWidth=3;mapc.strokeStyle='#fff';mapc.stroke()}}}
 const post=G.post(ren,touch);
 function size(){ren.setSize(el.clientWidth,el.clientHeight,false);post.size();cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix()}
 addEventListener('resize',size);size();for(const c of cars)locate(c);
 let raf,prev=performance.now(),dead=false;
 function quit(){if(dead)return;dead=true;cancelAnimationFrame(raf);clearInterval(watch);removeEventListener('keydown',down);removeEventListener('keyup',up);removeEventListener('resize',size);post.dispose();ren.dispose();ren.forceContextLoss();au.close();el.remove()}
 q('.x').onclick=()=>{quit();menu()};
 const watch=setInterval(()=>{if($('mini').hidden||$('home').hidden)quit()},300);
 function loop(t){const dt=Math.min(.05,Math.max(0,(t-prev)/1000));prev=t;if(!over)step(dt);draw(dt);raf=requestAnimationFrame(loop)}
 draw(0);raf=requestAnimationFrame(loop);
 el.sim={me,cars,K,step,draw,state:()=>({clock,started,over,nos,place:rank().indexOf(me)+1}),auto:(sec)=>{for(let i=0;i<sec*30&&!me.finish;i++){const a=(me.idx+9)%N;let d=Math.atan2(P[a].x-me.x,P[a].z-me.z)-me.h;d=Math.atan2(Math.sin(d),Math.cos(d));K.l=d>.06?1:0;K.r=d<-.06?1:0;K.u=1;step(1/30)}draw(1/30)}}}
document.body.insertAdjacentHTML('beforeend','<button type="button" id="g15" hidden></button>');
$('g15').onclick=()=>{view('mini');say('');$('mb').innerHTML='';$('mr').onclick=load;load()};
})();
