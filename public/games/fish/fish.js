// 🎣 Загас барих: 3D нуур, гол дээр дэгээ хаяж загасны цуглуулга бүрдүүлнэ (three.js)
(()=>{
// n нэр, r ховор зэрэг, kg жин, s хүч, c нуруу, b гэдэс, p оноо
const FISH=[
 {n:'Алгана',r:0,kg:[.2,1.4],s:.7,c:'#5f8f3a',b:'#f0d878',f:'#e0602a',stripe:1},
 {n:'Хадран',r:0,kg:[.3,1.8],s:.8,c:'#6a7fa0',b:'#e8eef4',f:'#a05ac0',tall:1},
 {n:'Зэвэг',r:1,kg:[.8,4],s:1,c:'#8a6a3a',b:'#f4d8a8',f:'#d8542a',dots:'#3a2412'},
 {n:'Цурхай',r:1,kg:[1.5,9],s:1.2,c:'#3f6a34',b:'#d8e0a0',f:'#b8862a',dots:'#d8e89a',long:1},
 {n:'Цулбуурт',r:1,kg:[2,12],s:1.25,c:'#4a4438',b:'#b8a888',f:'#5a5040',whisk:1},
 {n:'Тул',r:2,kg:[8,45],s:1.6,c:'#7a3a3a',b:'#f0c0a0',f:'#e83a2a',dots:'#2a1010',long:1},
 {n:'Алтан загас',r:3,kg:[.5,1],s:1.4,c:'#ffb21a',b:'#fff0a0',f:'#ff7a1a',gold:1,tall:1},
 {n:'Хуучин гутал',r:-1,kg:[.5,1],s:.3,c:'#5a3a24',b:'#5a3a24',f:'#5a3a24',boot:1}];
const RARE={'-1':{n:'Хог',c:'#9a8a7a',p:0},0:{n:'Энгийн',c:'#8fd0ff',p:2},1:{n:'Ховордуу',c:'#6fe06a',p:4},2:{n:'Ховор',c:'#d08aff',p:12},3:{n:'Домгийн',c:'#ffd23a',p:25}};
// w: FISH дарааллаар гарах магадлал, need: нээхэд барих загасны тоо
const SPOTS=[
 {n:'Орхон гол',i:'🌤',need:0,sky:['#3f8fe0','#bfe6ff','#eaf7ff'],water:'#2a93b8',deep:'#145a86',sun:'#fff2cc',light:2.6,hill:['#6fa04a','#8fb86a'],ground:'#8cc45a',w:[34,30,16,9,3,2,.4,6]},
 {n:'Хөвсгөл нуур',i:'🌅',need:5,sky:['#4a4a9a','#ff9a6a','#ffd8a0'],water:'#3a6a9a',deep:'#2a2f66',sun:'#ffb060',light:2.4,hill:['#4a4a72','#7a6a8a'],ground:'#7a9a52',w:[14,24,24,14,8,8,1,5]},
 {n:'Шөнийн нуур',i:'🌙',need:12,sky:['#050a24','#1c2a60','#3a4a80'],water:'#14325a',deep:'#08142e',sun:'#cfe0ff',light:1.3,hill:['#141c3a','#222c52'],ground:'#2f4a3a',night:1,w:[8,10,18,18,22,13,5,4]}];
// уурга: ten чангарал нэмэгдэх хурд (бага=бөх), spd ороох хурд, far шидэх зай, luck ховор загасны магадлал, win татах хугацаа (сек)
const RODS=[
 {n:'Модон уурга',i:'🪵',price:0,c:'#7a4a24',ten:1,spd:1,far:1,luck:1,win:.95},
 {n:'Хулсан уурга',i:'🎋',price:150,c:'#c8b45a',ten:.86,spd:1.12,far:1.1,luck:1.15,win:1.05},
 {n:'Шилэн уурга',i:'💠',price:500,c:'#2f8fe8',ten:.72,spd:1.28,far:1.2,luck:1.4,win:1.15},
 {n:'Карбон уурга',i:'⚫',price:1500,c:'#23262e',ten:.56,spd:1.5,far:1.32,luck:1.8,win:1.3},
 {n:'Алтан уурга',i:'👑',price:4000,c:'#ffc21a',ten:.42,spd:1.8,far:1.45,luck:2.6,win:1.5,gold:1}];
// загасны үнэ (₮): ховор зэрэг, жин
const worth=(F,kg)=>F.boot?5:Math.round([20,50,150,500][F.r]*(.6+.8*(kg-F.kg[0])/(F.kg[1]-F.kg[0])));
const key=()=>'fish:'+(get('nick')||'').toLowerCase();
const loadSave=()=>{const d={n:0,spot:0,log:{},gold:0,rods:[0],rod:0};try{return Object.assign(d,JSON.parse(localStorage.getItem(key())||'{}'))}catch(e){return d}};
document.head.insertAdjacentHTML('beforeend',`<style>
[data-g=g16]{--a:#35c8d8;--b:#136a9e;--edge:#0a3a5a}
.fs{position:fixed;inset:0;z-index:7;overflow:hidden;background:#2a93b8;color:#fff;font:800 15px Rubik,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.fs canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fs button{border:3px solid #fff8;border-radius:16px;background:#0d2a4acc;color:#fff;font:900 15px Rubik,system-ui,sans-serif;cursor:pointer;touch-action:none}
.fs .x,.fs .snd,.fs .bk{position:absolute;z-index:3;width:46px;height:46px;left:8px}.fs .x{top:calc(8px + env(safe-area-inset-top,0px))}.fs .snd{top:calc(62px + env(safe-area-inset-top,0px))}.fs .bk{top:calc(116px + env(safe-area-inset-top,0px));font-size:20px}
.fs .info{position:absolute;z-index:2;right:8px;top:calc(8px + env(safe-area-inset-top,0px));display:grid;gap:6px;justify-items:end}
.fs .info span{background:#0d2a4acc;border:2px solid #fff4;border-radius:99px;padding:6px 12px}
.fs .spots{position:absolute;z-index:2;left:62px;right:150px;top:calc(8px + env(safe-area-inset-top,0px));display:flex;gap:6px;flex-wrap:wrap}
.fs .spots button{padding:7px 10px;font-size:13px;border-width:2px}.fs .spots button[aria-pressed=true]{background:#ffc933;color:#3a2300}.fs .spots button:disabled{opacity:.55;cursor:default}
.fs .msg{position:absolute;left:10px;right:10px;top:27%;text-align:center;font-size:clamp(20px,5vw,34px);font-weight:900;pointer-events:none;text-shadow:0 3px 0 #0d2a4a,0 0 18px #000a}
.fs .bang{position:absolute;left:0;right:0;top:36%;text-align:center;font-size:96px;font-weight:900;color:#ffe23a;pointer-events:none;text-shadow:0 6px 0 #a8320a,0 0 30px #ffb020;animation:fsbang .35s cubic-bezier(.2,2,.4,1)}@keyframes fsbang{from{transform:scale(2.6);opacity:0}}
.fs .act{position:absolute;z-index:2;right:18px;bottom:calc(24px + env(safe-area-inset-bottom,0px));width:112px;height:112px;border-radius:50%;font-size:18px;background:radial-gradient(circle at 36% 28%,#fff0a0,#ffc21f 45%,#e07a0a);color:#4a2400;border:5px solid #fff3;box-shadow:0 0 0 3px #a8620a,0 10px 20px #0008}
.fs .act.on{transform:scale(.92);filter:brightness(1.15)}
.fs .bars{position:absolute;left:14px;right:150px;bottom:calc(34px + env(safe-area-inset-bottom,0px));max-width:440px;display:grid;gap:8px;pointer-events:none}
.fs .bar{position:relative;height:24px;border-radius:99px;background:#0009;border:2px solid #fff8;overflow:hidden}.fs .bar i{position:absolute;inset:0 auto 0 0;width:0}.fs .bar b{position:relative;display:block;text-align:center;line-height:20px;font-size:13px;text-shadow:0 1px 3px #000}
.fs .pw i{background:linear-gradient(90deg,#6fe06a,#ffe23a,#ff5a2a)}.fs .ds i{background:linear-gradient(90deg,#28c8ff,#7affc8)}
.fs .card{position:absolute;z-index:4;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(340px,92vw);box-sizing:border-box;background:#0d2a4af2;border:3px solid var(--c);box-shadow:0 0 30px var(--c);border-radius:22px;padding:14px;text-align:center;display:grid;gap:6px}
.fs .card h3{margin:0;font-size:26px}.fs .card em{font-style:normal;color:var(--c)}.fs .card button{padding:12px;background:linear-gradient(#5ee06a,#1f9a45);font-size:18px}
.fs .book{position:absolute;z-index:5;inset:0;background:#06182ee8;display:grid;place-content:center;padding:16px;gap:8px;overflow:auto;touch-action:pan-y}
.fs .book h3{margin:0;text-align:center;font-size:24px}.fs .book ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,170px));gap:8px}
.fs .book li{background:#ffffff14;border-radius:14px;padding:9px;border-left:6px solid var(--c);font-size:14px}.fs .book small{display:block;opacity:.85;font-weight:700}.fs .book button{padding:12px}
.fs .sbtn{position:absolute;z-index:3;left:8px;top:calc(170px + env(safe-area-inset-top,0px));width:46px;height:46px;font-size:20px}
.fs .info .gold{background:linear-gradient(#ffd23a,#e08a0a);color:#3a2300}
.fs .shop{position:absolute;z-index:5;inset:0;background:#06182ef2;overflow:auto;touch-action:pan-y;padding:16px 12px calc(20px + env(safe-area-inset-bottom,0px))}
.fs .shop>div{max-width:460px;margin:0 auto;display:grid;gap:10px}
.fs .shop h3{margin:0;text-align:center;font-size:24px}.fs .shop p{margin:0;text-align:center;font-size:18px;color:#ffd23a}
.fs .shop article{display:grid;grid-template-columns:34px 1fr 96px;gap:10px;align-items:center;background:#ffffff14;border:2px solid #fff3;border-radius:16px;padding:10px}
.fs .shop article.on{border-color:#ffd23a;box-shadow:0 0 18px #ffd23a66}
.fs .shop article>i{font-style:normal;font-size:30px;text-align:center}.fs .shop small{display:block;font-size:12px;font-weight:700;opacity:.9;line-height:1.5}.fs .shop u{display:block;text-decoration:none;color:#ffd23a;letter-spacing:2px}.fs .shop em{font-style:normal;color:#9fd8ff}
.fs .shop article button{padding:11px 4px;background:linear-gradient(#5ee06a,#1f9a45)}.fs .shop article button:disabled{background:#3a4458;opacity:.8;cursor:default}.fs .shop article.on button:disabled{background:#c8860a;opacity:1}
.fs .shop>div>button{padding:13px}
.fs [hidden]{display:none!important}
@media (max-width:699px){.fs .spots{right:auto;flex-direction:column;align-items:flex-start;white-space:nowrap}.fs .info{font-size:13px}}
</style>`);
function load(){say('Ачаалж байна...');if(window.THREE)return game();const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)game()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаад «Дахин» дар.');document.head.append(sc)}
function game(){say('');document.querySelector('.fs')?.remove();
 const T=THREE,save=loadSave(),touch=matchMedia('(pointer:coarse)').matches,el=document.createElement('div');el.className='fs';
 el.innerHTML=`<canvas></canvas><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><button type="button" class="bk" aria-label="Загасны дэвтэр">📖</button><button type="button" class="sbtn" aria-label="Дэлгүүр">🛒</button><div class="shop" hidden></div><div class="spots"></div><div class="info"><span class="gold"></span><span class="cnt"></span><span class="best"></span></div><div class="msg" role="status"></div><div class="bang" hidden>!</div><div class="bars"><div class="bar pw" hidden><i></i><b>Хүч</b></div><div class="bar tn" hidden><i></i><b>Утасны чангарал</b></div><div class="bar ds" hidden><i></i><b></b></div></div><button type="button" class="act"></button><div class="card" hidden></div><div class="book" hidden></div>`;
 document.body.append(el);const q=s=>el.querySelector(s),cv=q('canvas'),msg=q('.msg'),bang=q('.bang'),act=q('.act'),card=q('.card'),book=q('.book'),shop=q('.shop');let R0;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const env=FX3.env(ren),post=FX3.post(ren,{power:.34,sat:1.12});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,1,.1,600);
 const mats={},mat=c=>mats[c]||=new T.MeshStandardMaterial({color:c,roughness:.75}),lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(g,m,x=0,y=0,z=0,to=scene)=>{const o=new T.Mesh(g,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to)=>add(FX3.rbox(w,h,d,Math.min(w,h,d)*.2,1),m,x,y,z,to),cyl=(a,b,h,m,x,y,z,to,n=14)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,to),ball=(r,m,x,y,z,to)=>add(new T.SphereGeometry(r,16,12),m,x,y,z,to);
 const rand=(a,b)=>a+Math.random()*(b-a);
 // ── тэнгэр, гэрэл ──
 const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'#fffa');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 const glow=(c,s,x,y,z,o=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:dot,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.scale.setScalar(s);m.position.set(x,y,z);scene.add(m);return m};
 const skyU={a:{value:new T.Color},b:{value:new T.Color},c:{value:new T.Color}};
 scene.add(new T.Mesh(new T.SphereGeometry(420,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:skyU,vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b,c;varying float h;void main(){vec3 k=h<.12?mix(c,b,clamp(h/.12,0.,1.)):mix(b,a,clamp((h-.12)/.35,0.,1.));gl_FragColor=vec4(k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'})));
 const hemi=new T.HemisphereLight('#eaf4ff','#6a6040',1.2),sun=new T.DirectionalLight('#fff',2.5);sun.position.set(-14,18,-6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});scene.add(hemi,sun);
 scene.fog=new T.Fog('#cfe8ff',70,260);
 const orb=ball(9,new T.MeshBasicMaterial({color:'#fff',fog:false}),-55,34,-220),halo=glow('#fff',80,-55,34,-219,.55);
 const stars=(()=>{const p=[];for(let i=0;i<500;i++){const a=rand(0,6.283),h=rand(.08,1),r=390,k=Math.sqrt(1-h*h);p.push(Math.cos(a)*k*r,h*r,Math.sin(a)*k*r)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Points(g,new T.PointsMaterial({color:'#fff',size:1.6,sizeAttenuation:false,fog:false}));scene.add(m);return m})();
 // ── ус: долгионтой, өөрийн өнгөтэй ──
 const seaT={value:0},sea=new T.MeshStandardMaterial({roughness:.12,metalness:.25,envMap:env,envMapIntensity:.6,transparent:true,opacity:.84});
 sea.onBeforeCompile=s=>{s.uniforms.uT=seaT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;varying vec2 vS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=position.xy;transformed.z+=sin(position.x*.6+uT*1.5)*.05+cos(position.y*.8+uT*1.1)*.05;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT;varying vec2 vS;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec2 d=vec2(0.);d+=vec2(.8,.6)*cos(dot(vS,vec2(.8,.6))*1.3+uT*1.3)*.09;d+=vec2(-.5,.86)*cos(dot(vS,vec2(-.5,.86))*2.2+uT*1.7)*.07;d+=vec2(.2,.98)*cos(dot(vS,vec2(.2,.98))*4.1-uT*2.4)*.05;normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);}')};
 const water=add(new T.PlaneGeometry(500,500,160,160),sea,0,0,-150);water.rotation.x=-Math.PI/2;water.castShadow=false;
 const bed=add(new T.PlaneGeometry(500,500),new T.MeshBasicMaterial({color:'#145a86'}),0,-2.2,-150);bed.rotation.x=-Math.PI/2;
 // ── эрэг, уул, нарс, гэр ──
 const ground=new T.MeshStandardMaterial({color:'#8cc45a',map:FX3.grain('turf'),roughness:.9}),hills=[new T.MeshStandardMaterial({roughness:1}),new T.MeshStandardMaterial({roughness:1})];
 const land=(x,z,rx,rz,h)=>{const m=cyl(1,1.08,h,ground,x,-h/2+.25,z,scene,48);m.scale.set(rx,1,rz)};
 land(0,15,18,9,1.4);land(-52,-30,24,46,1.2);land(52,-34,23,50,1.2);land(0,-128,90,30,1.6);
 for(let i=0;i<22;i++){const x=-190+i*18+rand(-6,6),far=i%2,h=rand(16,40)*(far?1.3:1),m=add(new T.ConeGeometry(h*rand(1,1.5),h,7),hills[far],x,h/2-1,far?-205:-165);m.castShadow=false;m.rotation.y=rand(0,3)}
 const pine=(x,z,s)=>{const g=new T.Group();cyl(.16,.22,1,'#6e4a24',0,.6,0,g,8);for(let i=0;i<3;i++)add(new T.ConeGeometry(1.25-i*.3,1.6,8),i%2?'#2f7a44':'#276a3a',0,1.6+i*.8,0,g);g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g)};
 for(let i=0;i<34;i++){const k=i%2?1:-1;pine(k*rand(31,52),rand(-70,5),rand(.9,1.8))}for(let i=0;i<40;i++)pine(rand(-75,75),rand(-122,-103),rand(1.2,2.4));
 const ger=(x,z,s)=>{const g=new T.Group();cyl(2.2,2.2,1.5,'#f6f2e6',0,.9,0,g,24);add(new T.ConeGeometry(2.45,1.2,24),'#e9e2cf',0,2.25,0,g);cyl(.45,.45,.18,'#c8452f',0,2.85,0,g,16);cyl(2.24,2.24,.14,'#c8452f',0,1.25,0,g,24);box(.8,1.2,.15,'#d8642a',0,.75,2.18,g);g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g)};
 ger(-35,-22,1.3);ger(-40,-36,1);ger(20,-106,1.8);
 for(let i=0;i<26;i++){const x=(i%2?1:-1)*rand(2.6,9),z=rand(6.4,8.6);const r=add(FX3.puff(rand(.2,.6),'#8f949c',i,'#fff',.22),new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),x,.25,z);r.scale.y=.6}
 const reeds=[];for(let i=0;i<60;i++){const k=i%2?1:-1,m=cyl(.015,.045,rand(.7,1.6),'#6f9a3a',k*rand(4,9),.5,rand(3,6.6),scene,5);reeds.push(m)}
 // ── гүүр, загасчин, уурга ──
 for(let i=0;i<15;i++)box(3.4,.16,.52,i%2?'#a8743f':'#96632f',0,.48,2.4+i*.56);
 for(const x of[-1.6,1.6])for(const z of[2.6,5,7.4])cyl(.14,.14,2,'#6e4a24',x,0,z);
 {const g=new T.Group();cyl(.34,.28,.5,'#3f7a9a',0,.25,0,g,16);add(new T.TorusGeometry(.32,.025,6,20),'#d8e4ec',0,.5,0,g).rotation.x=Math.PI/2;g.position.set(1.15,.56,3.6);scene.add(g)}
 const man=fruitRig({top:'#2f5fa8',trim:'#ffc64a',metal:'#ffbf45',pants:'#3a3a4a',boots:'#6b3a1e',skin:'#eab48c',eye:'#4a3320',brow:'#3a2414',hair:['short','#241610'],hat:['fur','#f3e6cc','#7a4a28'],gem:'#ff6a1a'},env);
 man.g.position.set(0,.56,3.3);man.g.rotation.y=Math.PI;man.g.scale.setScalar(1.05);scene.add(man.g);
 const rod=new T.Group(),poleM=new T.MeshStandardMaterial({color:'#7a4a24',roughness:.4,envMap:env});{cyl(.022,.055,3,poleM,0,1.4,0,rod,8);cyl(.06,.06,.5,'#2a1c14',0,.1,0,rod,10);add(new T.TorusGeometry(.12,.035,8,18),'#c8ced8',.08,.3,0,rod)}rod.position.set(.42,1.55,2.75);scene.add(rod);
 const gem=glow('#ffd23a',.7,0,2.9,0,0);rod.add(gem);
 function useRod(i){save.rod=i;R0=RODS[i];poleM.color.set(R0.c);poleM.metalness=R0.gold?.9:i===3?.6:.1;poleM.emissive.set(R0.gold?'#6a4200':'#000000');gem.material.opacity=R0.gold?.9:0}
 useRod(RODS[save.rod]&&save.rods.includes(save.rod)?save.rod:0);
 const tip=new T.Vector3(),lineG=new T.BufferGeometry(),line=new T.Line(lineG,new T.LineBasicMaterial({color:'#fff',transparent:true,opacity:.75}));line.frustumCulled=false;scene.add(line);lineG.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(16*3),3));
 const bob=new T.Group();ball(.19,'#e8352f',0,.06,0,bob);ball(.185,'#f6f2ea',0,-.03,0,bob);cyl(.025,.025,.34,'#ffd23a',0,.34,0,bob,6);scene.add(bob);
 const aim=new T.Mesh(new T.RingGeometry(.5,.66,32),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide}));aim.rotation.x=-Math.PI/2;scene.add(aim);
 // ── загасны загвар ──
 function model(F){const g=new T.Group(),m=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:F.gold?.25:.42,metalness:F.gold?.85:.25,envMap:env,envMapIntensity:.8,side:T.DoubleSide,...o});
  if(F.boot){box(.5,.9,.45,m(F.c,{metalness:0,roughness:.9}),0,.2,0,g);box(.95,.42,.48,m(F.c,{metalness:0,roughness:.9}),.24,-.34,0,g);box(1,.14,.52,'#241810',.24,-.6,0,g);box(.56,.12,.5,'#8a6a3a',0,.68,0,g);return g}
  const L=F.long?1.25:1,H=F.tall?.46:F.long?.3:.38,geo=new T.SphereGeometry(1,32,20),p=geo.attributes.position,col=new Float32Array(p.count*3),a=new T.Color(F.c),b=new T.Color(F.b),c=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);c.copy(b).lerp(a,Math.max(0,Math.min(1,y*1.6+.45)));if(F.stripe&&y>-.25&&Math.sin(x*13)>.45)c.multiplyScalar(.5);c.toArray(col,i*3);const t=x<0?.28+.72*Math.pow(1+x,.6):1;p.setXYZ(i,x*L,y*H*Math.min(1,t),p.getZ(i)*.2*t)}
  geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();add(geo,m('#ffffff',{vertexColors:true}),0,0,0,g);
  const fin=(pts,x,y,mm)=>{const s=new T.Shape();pts.forEach(([u,v],i)=>s[i?'lineTo':'moveTo'](u,v));return add(new T.ShapeGeometry(s),mm,x,y,0,g)},fm=m(F.f);
  const tail=new T.Group();tail.position.x=-L+.08;g.add(tail);const t=fin([[0,0],[-.48,.34],[-.36,0],[-.48,-.34]],0,0,fm);tail.add(t);
  fin([[0,0],[-.32,.3],[-.5,0]],.18,H*.88,fm);fin([[0,0],[-.22,-.22],[-.34,0]],-.1,-H*.82,fm);
  for(const k of[-1,1]){const f=fin([[0,0],[-.34,-.24],[-.26,.04]],L*.35,-H*.25,fm);f.position.z=k*.2;f.rotation.y=k*.45;
   ball(.085,'#ffffff',L*.68,H*.18,k*.115,g);ball(.048,'#14100e',L*.69,H*.18,k*.185,g);
   if(F.dots)for(let i=0;i<16;i++){const x=rand(-.65,.4),y=rand(-.05,.75),w=Math.sqrt(Math.max(0,1-x*x-y*y)),tt=x<0?.28+.72*Math.pow(1+x,.6):1;ball(.028,lit(F.dots),x*L,y*H*Math.min(1,tt),k*(w*.2*tt+.004),g)}
   if(F.whisk){const w=cyl(.008,.016,.55,'#3a342a',L*.9,-H*.3,k*.14,g,5);w.rotation.set(k*.7,0,-1)}}
  const mouth=add(new T.TorusGeometry(.08,.018,6,14,3.14),'#5a2a20',L*.93,-H*.12,0,g);mouth.rotation.set(0,Math.PI/2,Math.PI);g.userData.tail=tail;return g}
 // ── усан доорх сүүдрүүд ──
 const shMat=new T.MeshBasicMaterial({color:'#06283a',transparent:true,opacity:.55,depthWrite:false});
 const shade=()=>{const g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(1,14,8),shMat);b.scale.set(.2,.03,.6);g.add(b);const t=new T.Mesh(new T.ConeGeometry(.22,.4,3),shMat);t.scale.z=.15;t.rotation.x=Math.PI/2;t.position.z=-.7;g.add(t);scene.add(g);return g};
 const shadows=Array.from({length:7},()=>({g:shade(),x:rand(-9,9),z:rand(-22,-3),a:rand(0,6.28),v:rand(.5,1.2),s:rand(.7,1.5)}));
 // ── эффект ──
 let fx=[];
 const ring=(x,z,r=1,t=.9,o=.7)=>{const m=new T.Mesh(new T.RingGeometry(.86,1,40),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,.14,z);scene.add(m);fx.push({o:m,t,d:t,f:k=>{m.scale.setScalar(.15+(1-k)*r);m.material.opacity=k*o},die:()=>{m.geometry.dispose();m.material.dispose()}})};
 const splash=(x,z,n,v=3)=>{ring(x,z,1.6);for(let i=0;i<n;i++){const m=glow('#dff6ff',rand(.1,.26),x,.15,z,.9),V=new T.Vector3(rand(-1,1)*v*.6,rand(1,v*1.5),rand(-1,1)*v*.6);fx.push({o:m,t:.8,d:.8,f:(k,dt)=>{V.y-=11*dt;m.position.addScaledVector(V,dt);m.material.opacity=m.position.y>0?k:0},die:()=>m.material.dispose()})}};
 const motes=Array.from({length:26},(_,i)=>({m:glow('#fff7b0',.14,0,0,0,0),x:rand(-10,10),y:rand(.6,3),z:rand(-10,6),p:rand(0,6)}));
 // ── газар солих ──
 let S=SPOTS[0];
 function place(i){S=SPOTS[i];save.spot=i;store();skyU.a.value.set(S.sky[0]);skyU.b.value.set(S.sky[1]);skyU.c.value.set(S.sky[2]);scene.fog.color.set(S.sky[2]);sea.color.set(S.water);sea.envMapIntensity=S.night?.12:.6;sea.metalness=S.night?.05:.25;sea.roughness=S.night?.35:.12;bed.material.color.set(S.deep);sun.color.set(S.sun);sun.intensity=S.light;hemi.intensity=S.night?.7:1.2;orb.material.color.set(S.sun).multiplyScalar(S.night?1.6:2.4);orb.scale.setScalar(S.night?.6:1);halo.material.color.set(S.sun);halo.material.opacity=S.night?.22:.5;stars.visible=!!S.night;ground.color.set(S.ground);hills.forEach((h,k)=>h.color.set(S.hill[k]));motes.forEach(o=>o.m.visible=!!S.night);ren.toneMappingExposure=S.night?1.25:1.08;paintSpots()}
 const store=()=>{try{localStorage.setItem(key(),JSON.stringify(save))}catch(e){}};
 function paintSpots(){q('.spots').replaceChildren(...SPOTS.map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=save.n<s.need?`🔒 ${s.n} · ${s.need}`:`${s.i} ${s.n}`;b.disabled=save.n<s.need;b.setAttribute('aria-pressed',s===S);b.onclick=()=>{if(st==='idle'&&s!==S){snd.play('pick');place(i)}};return b}));
  q('.gold').textContent=`💰 ${save.gold}₮`;q('.cnt').textContent=`🎣 ${save.n} загас`;const best=Math.max(0,...Object.values(save.log).map(l=>l.kg));q('.best').hidden=!best;q('.best').textContent=`🏆 ${best.toFixed(1)} кг`}
 // ── тоглоомын төлөв: idle → charge → fly → wait → bite → reel → show ──
 let st='idle',t=0,clock=0,power=0,side=0,held=false,from=new T.Vector3(),to=new T.Vector3(),fish=null,kg=0,sh=null,wait=0,nibbles=0,dip=0,tension=0,dist=0,start=0,slack=0,surge=false,surgeT=0,trophy=null,msgT=0,kick=0;
 const tell=(s,d=2.4)=>{msg.textContent=s;msgT=d};
 const label=()=>{act.textContent={idle:'🎣 Хаях',charge:'Тавь!',fly:'...',wait:'Татах',bite:'ТАТ!',reel:'Ороох',show:'🎣'}[st]};
 const bars=()=>{q('.pw').hidden=st!=='charge';q('.tn').hidden=q('.ds').hidden=st!=='reel'};
 const go=s=>{st=s;t=0;label();bars();bang.hidden=s!=='bite';q('.spots').style.opacity=s==='idle'?1:.35};
 const pickFish=()=>{const w=S.w.map((v,i)=>FISH[i].r>=2?v*R0.luck:FISH[i].boot?v/R0.luck:v);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<FISH.length;i++)if((r-=w[i])<=0)return FISH[i];return FISH[0]};
 function reset(msgText){if(trophy){scene.remove(trophy);trophy=null}card.hidden=true;if(sh){sh.x=rand(-9,9);sh.z=rand(-24,-12);sh=null}fish=null;held=false;act.hidden=false;act.classList.remove('on');go('idle');if(msgText)tell(msgText)}
 function cast(){const d=4+power*16*R0.far;from.copy(tip);to.set(side*(2+d*.35),0,2-d);go('fly');snd.play('flap');kick=1}
 function down(){if(st==='idle'){go('charge');power=0;held=true;msg.textContent=''}else if(st==='wait'){snd.play('no');reset('Эрт татлаа! Загас үргэлээ.')}else if(st==='bite'){const w=fish.kg;kg=w[0]+(w[1]-w[0])*Math.pow(Math.random(),1.7);tension=35;dist=start=Math.hypot(to.x,to.z-2);slack=0;surge=false;surgeT=rand(.8,1.6);held=true;go('reel');splash(bob.position.x,bob.position.z,20);snd.play('up');tell('Дэгээнд орлоо! Дарж ороо, чангарвал тавь.',2.6)}else if(st==='reel')held=true;if(held)act.classList.add('on')}
 function up(){act.classList.remove('on');const was=held;held=false;if(st==='charge'&&was)cast()}
 function caught(){const F=fish,R=RARE[F.r],l=save.log[F.n],fresh=!l;save.log[F.n]={c:(l?.c||0)+1,kg:Math.max(l?.kg||0,+kg.toFixed(1))};const record=l&&kg>l.kg;
  const opened=F.boot?null:SPOTS.find(s=>s.need===save.n+1);if(!F.boot)save.n++;const cash=worth(F,kg);save.gold+=cash;store();if(R.p)win(R.p);paintSpots();go('show');act.hidden=true;msg.textContent='';
  trophy=model(F);trophy.position.set(bob.position.x,0,bob.position.z);trophy.userData.from=trophy.position.clone();scene.add(trophy);splash(bob.position.x,bob.position.z,26,4);snd.play(F.r>=2?'quest':F.boot?'down':'level');
  card.style.setProperty('--c',R.c);card.innerHTML=`<em>${R.n}${fresh?' · ШИНЭ!':record?' · Шинэ рекорд!':''}</em><h3>${F.n}</h3><div>${F.boot?'Энэ ч загас биш байна...':`Жин: ${kg.toFixed(1)} кг · +${R.p} оноо`}</div><div>💰 +${cash}₮</div>${opened?`<div>🔓 ${opened.n} нээгдлээ!</div>`:''}<button type="button">Дахин хаях</button>`;card.hidden=false;card.querySelector('button').onclick=()=>{snd.play('click');reset()}}
 function step(dt){t+=dt;clock+=dt;kick=Math.max(0,kick-dt*3);if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';
  side=Math.max(-1,Math.min(1,side+((keys.d?1:0)-(keys.a?1:0))*dt*1.4));
  if(st==='charge'){power=(1-Math.cos(t*2.6))/2;q('.pw i').style.width=power*100+'%'}
  if(st==='fly'){const k=Math.min(1,t/.75);bob.position.lerpVectors(from,to,k);bob.position.y+=Math.sin(k*Math.PI)*3;if(k>=1){splash(to.x,to.z,10,2);snd.play('put');go('wait');
     // ойрын сүүдэр рүү хаявал загас хурдан очно
     sh=shadows.reduce((a,b)=>Math.hypot(b.x-to.x,b.z-to.z)<Math.hypot(a.x-to.x,a.z-to.z)?b:a);const near=Math.hypot(sh.x-to.x,sh.z-to.z);fish=pickFish();wait=near<3.5?rand(1.2,2.6):rand(3,6);nibbles=Math.random()*3|0;tell(near<3.5?'Загас ойртож байна...':'Хүлээ...',2)}}
  if(st==='wait'){dip=Math.max(0,dip-dt*1.8);if(t>wait){if(nibbles>0){nibbles--;wait=t+rand(.7,1.5);dip=.45;ring(to.x,to.z,.9,.6);snd.play('tick')}else{go('bite');dip=1;splash(to.x,to.z,8,2);snd.play('ding')}}}
  if(st==='bite'){if(t>R0.win){snd.play('no');reset('Оройтлоо! Загас мултарлаа.')}else if(Math.random()<dt*9)ring(to.x,to.z,1.4,.5)}
  if(st==='reel'){const pow=fish.s*(1+Math.min(1,kg/30)*.35);if((surgeT-=dt)<=0){surge=!surge;surgeT=surge?rand(.6,1.4):rand(.9,2);if(surge){splash(bob.position.x,bob.position.z,12);snd.play('bounce')}}
   tension+=dt*(held?(surge?52:16)*pow*R0.ten:-(surge?26:46));tension=Math.max(0,Math.min(100,tension));
   dist+=dt*(held?-(surge?.9:3.4/Math.sqrt(pow))*R0.spd:surge?1.6*pow:.25);dist=Math.min(dist,start+5);slack=tension<6?slack+dt:0;
   const k=dist/start,wig=surge?1.4:.5;bob.position.set(to.x*k+Math.sin(clock*(surge?7:3))*wig*.6,0,2+(to.z-2)*k+Math.cos(clock*5)*wig*.25);if(Math.random()<dt*(surge?14:4))ring(bob.position.x,bob.position.z,1,.5,.5);
   const tn=q('.tn i');tn.style.width=tension+'%';tn.style.background=tension>80?'#ff2a3a':tension>55?'#ffc21f':'#5ee06a';q('.ds i').style.width=Math.max(0,Math.min(100,(1-dist/start)*100))+'%';q('.ds b').textContent=`Эрэг хүртэл ${Math.max(0,dist-1).toFixed(1)} метр`;
   msg.textContent=tension>80?'⚠️ Тавь! Утас тасрах нь!':surge?'Загас зүтгэж байна!':msgT>0?msg.textContent:'';
   if(tension>=100){snd.play('crash');reset('💥 Утас тасарлаа!')}else if(slack>2.2){snd.play('no');reset('Утас сул байсан тул загас мултарлаа.')}else if(dist<=1)caught()}
  // сүүдрүүд
  for(const o of shadows){if(o===sh&&(st==='wait'||st==='bite'||st==='reel')){const tx=bob.position.x,tz=bob.position.z,d=Math.hypot(tx-o.x,tz-o.z);if(st==='reel'){o.x=tx;o.z=tz-.5;o.a=surge?Math.PI+Math.sin(clock*8)*.6:0}else if(d>.8){o.a=Math.atan2(tx-o.x,tz-o.z);const v=Math.min(d,dt*(d/Math.max(.4,wait-t)));o.x+=Math.sin(o.a)*v;o.z+=Math.cos(o.a)*v}else o.a+=dt*.8}
    else{o.a+=Math.sin(clock*.5+o.s*9)*dt*.8;o.x+=Math.sin(o.a)*o.v*dt;o.z+=Math.cos(o.a)*o.v*dt;if(Math.abs(o.x)>11||o.z>-2||o.z<-25)o.a=Math.atan2(-o.x,-12-o.z)}
    o.g.position.set(o.x,.09,o.z);o.g.rotation.y=o.a+Math.sin(clock*6+o.s*5)*.12;o.g.scale.setScalar(o.s)}
  if(trophy){const k=Math.min(1,t/.8),e=k*k*(3-2*k);trophy.position.lerpVectors(trophy.userData.from,new T.Vector3(0,3.05,-.6),e);trophy.position.y+=Math.sin(k*Math.PI)*1.6;trophy.rotation.set(0,k<1?t*9:Math.sin((t-.8)*1.4)*.55,k<1?.5-k*.5:Math.sin(t*5)*.05);trophy.scale.setScalar(.35+.75*e);const tl=trophy.userData.tail;if(tl)tl.rotation.y=Math.sin(clock*11)*.4}}
 function draw(dt){seaT.value=clock;const br=Math.sin(clock*2.2),bending=st==='reel'?tension/100:0,wind=st==='charge'?power:0;
  rod.rotation.set(-.55+wind*1.3-kick*.7+(st==='reel'?.28+Math.sin(clock*(surge?16:5))*.03:0),0,-side*.35+(st==='reel'?-bob.position.x*.04:0));rod.updateMatrixWorld();tip.set(0,2.9,0).applyMatrix4(rod.matrixWorld);
  man.torso.position.y=.78+br*.012;man.torso.rotation.set(-wind*.25+kick*.2-bending*.2,-side*.3,0);man.arms[1].rotation.set(-1.25-wind*.8+kick*.5,0,.1);man.arms[0].rotation.set(st==='reel'&&held?-1.1+Math.sin(clock*14)*.25:-.9,0,.25);man.head.rotation.set(0,-side*.2,0);
  if(st==='idle'||st==='charge')bob.position.set(tip.x,tip.y-.7,tip.z);else if(st==='wait'||st==='bite')bob.position.set(to.x,.17+Math.sin(clock*2.6)*.035-(st==='bite'?.3:dip*.22),to.z);else if(st==='reel')bob.position.y=.05+Math.sin(clock*11)*.07-(surge?.12:0);
  bob.visible=st!=='show';line.visible=st!=='show';
  const a=lineG.attributes.position,sag=st==='reel'?Math.max(0,1-tension/60):st==='fly'?.3:st==='wait'?.8:.05;for(let i=0;i<16;i++){const k=i/15;a.setXYZ(i,tip.x+(bob.position.x-tip.x)*k,Math.max(.05,tip.y+(bob.position.y+.4-tip.y)*k-Math.sin(k*Math.PI)*sag),tip.z+(bob.position.z-tip.z)*k)}a.needsUpdate=true;
  aim.visible=st==='charge';if(aim.visible){const d=4+power*16*R0.far;aim.position.set(side*(2+d*.35),.16,2-d);aim.scale.setScalar(1+Math.sin(clock*9)*.08)}
  fx=fx.filter(o=>{o.t-=dt;if(o.t<=0){scene.remove(o.o);o.die();return false}o.f(o.t/o.d,dt);return true});
  reeds.forEach((m,i)=>m.rotation.z=Math.sin(clock*1.4+i)*.09);for(const o of motes)if(S.night){o.m.position.set(o.x+Math.sin(clock*.6+o.p)*1.2,o.y+Math.sin(clock*1.1+o.p*2)*.4,o.z+Math.cos(clock*.5+o.p)*1.2);o.m.material.opacity=.4+Math.sin(clock*3+o.p*3)*.4}
  const tall=cam.aspect<1,look=st==='wait'||st==='bite'||st==='reel'?bob.position.x*.25:0;camX+=(look-camX)*Math.min(1,dt*2);cam.position.set(camX+(tall?.9:2.1),tall?5:4,tall?11:9);cam.lookAt(camX,st==='show'?2.2:tall?.6:1,st==='show'?-1:-5);post.render(scene,cam)}
 let camX=0;
 // ── удирдлага ──
 const keys={},busy=()=>!card.hidden||!book.hidden||!shop.hidden;
 const onKey=e=>{const d=e.type==='keydown',k=e.code;if(k==='KeyA'||k==='ArrowLeft'){keys.a=d;e.preventDefault()}else if(k==='KeyD'||k==='ArrowRight'){keys.d=d;e.preventDefault()}else if(k==='Space'||k==='Enter'){e.preventDefault();if(e.repeat)return;if(st==='show'){if(d&&t>1)reset();return}if(busy())return;d?down():up()}};
 let drag=null;
 const press=e=>{e.preventDefault();if(busy()||e.button)return;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}drag={x:e.clientX,s:side};down()},moveP=e=>{if(drag&&st==='charge')side=Math.max(-1,Math.min(1,drag.s+(e.clientX-drag.x)/140))},release=()=>{drag=null;up()};
 for(const n of[cv,act]){n.onpointerdown=press;n.onpointermove=moveP;n.onpointerup=n.onpointercancel=release;n.oncontextmenu=e=>e.preventDefault()}
 function openBook(){if(st!=='idle'&&st!=='show')return;snd.play('flip');book.innerHTML=`<h3>📖 Загасны дэвтэр</h3><ul>${FISH.map(F=>{const l=save.log[F.n],R=RARE[F.r];return`<li style="--c:${R.c}">${l?F.n:'❓'}<small>${R.n}</small><small>${l?`${l.c} удаа · ${l.kg} кг`:'Бариагүй'}</small></li>`}).join('')}</ul><button type="button">Хаах</button>`;book.hidden=false;book.querySelector('button').onclick=()=>book.hidden=true}
 q('.bk').onclick=openBook;
 // ── дэлгүүр ──
 function paintShop(){shop.innerHTML=`<div><h3>🛒 Уургын дэлгүүр</h3><p>💰 ${save.gold}₮</p>${RODS.map((r,i)=>{const own=save.rods.includes(i),on=save.rod===i;return`<article class="${on?'on':''}"><i>${r.i}</i><div>${r.n}<u>${'★'.repeat(i+1)}${'☆'.repeat(4-i)}</u>${i?`<small><em>Бөх</em> +${Math.round((1/r.ten-1)*100)}% · <em>Хурд</em> +${Math.round((r.spd-1)*100)}%</small><small><em>Зай</em> +${Math.round((r.far-1)*100)}% · <em>Аз</em> +${Math.round((r.luck-1)*100)}%</small>`:'<small>Анхны уурга</small>'}</div><button type="button" data-i="${i}" ${on||!own&&save.gold<r.price?'disabled':''}>${on?'Гарт байна':own?'Барих':`${r.price}₮`}</button></article>`}).join('')}<button type="button" class="shut">Хаах</button></div>`;
  shop.querySelector('.shut').onclick=()=>shop.hidden=true;
  for(const b of shop.querySelectorAll('[data-i]'))b.onclick=()=>{const i=+b.dataset.i;if(!save.rods.includes(i)){if(save.gold<RODS[i].price)return;save.gold-=RODS[i].price;save.rods.push(i);snd.play('coin')}else snd.play('pick');useRod(i);store();paintSpots();const y=shop.scrollTop;paintShop();shop.scrollTop=y}}
 q('.sbtn').onclick=()=>{if(st!=='idle')return;snd.play('flip');paintShop();shop.hidden=false}
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;post.size(w,h);cam.aspect=w/h;cam.fov=w<h?68:52;cam.updateProjectionMatrix()};
 let over=false;
 function quit(){if(over)return;over=true;clearInterval(watch);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('resize',size);snd.music();post.dispose();ren.dispose();ren.forceContextLoss?.();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};q('.snd').onclick=e=>{e.currentTarget.textContent=sndToggle()?'🔊':'🔇'};
 const watch=setInterval(()=>{if($('mini').hidden||$('home').hidden)quit()},300);
 addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('resize',size);size();
 place(save.n>=SPOTS[save.spot]?.need?save.spot:0);label();bars();snd.music('hall');
 tell(touch?'Товчийг дараад тавь. Чирж чиглүүл.':'Дараад тавь (Space). A D чиглүүлнэ.',5);
 el.sim={step,draw,down,up,save,FISH,RODS,state:()=>({st,tension,dist,surge,fish:fish?.n,n:save.n}),force:i=>{fish=FISH[i]},spot:place,run:s=>{for(let i=0;i<s*60;i++)step(1/60)}};
 let last=performance.now();
 (function frame(now=last){if(over)return;requestAnimationFrame(frame);const ms=now-last,dt=Math.min(.05,Math.max(0,ms)/1000);last=now;if(window.FX_HOLD)return;post.pace(ms);step(dt);draw(dt)})()}
document.body.insertAdjacentHTML('beforeend','<button type="button" id="g16" hidden></button>');
$('g16').onclick=()=>{view('mini');say('');$('mb').innerHTML='';$('mr').onclick=load;load()};
})();
