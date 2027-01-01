// 🍈 Жимсний Арал: хүчтэй жимс идээд арлуудаар тулалдах 3D адал явдал (өөрсдийн зохиол, загвар)
const FRUITS={
 fire:{n:'Гал',i:'🔥',c:'#ff6a1a',d:'шатаана',sk:['Галт бөмбөг','Дөлөн тойрог','Солир']},
 ice:{n:'Мөс',i:'❄️',c:'#6fd8ff',d:'хөлдөөнө',sk:['Мөсөн сум','Хөлдөлт','Мөсөн уул']},
 bolt:{n:'Цахилгаан',i:'⚡',c:'#ffe23a',d:'дамжин цохино',sk:['Аянга','Цахилгаан талбар','Тэнгэрийн аянга']},
 wind:{n:'Салхи',i:'🌪',c:'#7dffb0',d:'түлхэнэ',sk:['Салхин ир','Хуй салхи','Хар салхи']},
 grav:{n:'Таталцал',i:'🌌',c:'#b56cff',d:'татна',sk:['Татах бөмбөг','Таталцлын орон','Хар нүх']}};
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

.sh.fr .hud{gap:4px;left:62px;top:calc(8px + env(safe-area-inset-top,0px))}.sh.fr .hud span{border:3px solid #6b3a18;box-shadow:inset 0 2px 0 #ffffff2e,0 4px 8px #0006}
.sh.fr .hud>span.me{display:flex;align-items:center;gap:8px;padding:2px 16px 2px 2px;border-radius:99px;background:linear-gradient(#d9975a,#96572a);border-color:#6b3a18;font-size:18px;text-shadow:0 2px 0 #4a2410}.sh.fr .me img{width:44px;height:44px;border-radius:50%;border:3px solid #ffe6b8;box-sizing:border-box}.sh.fr .me img[hidden]{display:none}.sh.fr .me:has(img[hidden]){padding-left:16px}
.sh.fr .hud span.bar{background:#3d1f0c;border:3px solid #6b3a18;height:25px;box-shadow:0 0 0 1.5px #d9975a,0 4px 8px #0006;box-sizing:border-box}.sh.fr .bar i{border-radius:99px;background:linear-gradient(#b6ff8a,#4fcf3a 50%,#2a9a2c);box-shadow:inset 0 2px 0 #fff9}.sh.fr .bar.en i{background:linear-gradient(#9fe6ff,#2a9bf0 50%,#1671cc)}.sh.fr .bar b{line-height:19px}.sh.fr .hud span.bar.xp{height:19px}.sh.fr .bar.xp b{line-height:13px}.sh.fr .bar.xp i{background:linear-gradient(#fff0a0,#ffc21f 50%,#f09a10)}
.sh.fr .hud .q{margin-top:3px;border-radius:14px;background:#5e3317ee;border-color:#b06d35;color:#ffe9b0;text-shadow:0 1px 0 #2a1206}
.sh.fr .fire{background:radial-gradient(circle at 36% 26%,#fff0a0,#ffc21f 42%,#f08a0a);border:4px solid #a8620a;box-shadow:inset 0 4px 0 #fff8c8,inset 0 -7px 0 #d97a06,0 0 0 3px #ffe58a,0 0 22px #ffc93a88,0 8px 14px #0007;display:grid;place-items:center}.sh.fr .fire svg{width:58px;height:58px}.sh.fr .jp{background:radial-gradient(circle at 36% 26%,#c6f2ff,#45b4f0 50%,#1a77c4);border:3px solid #14508a;box-shadow:inset 0 3px 0 #fff9,inset 0 -5px 0 #14508a88,0 0 0 2px #bfe8ff,0 6px 12px #0007;display:grid;place-items:center}.sh.fr .jp svg{width:36px;height:36px}
.sh.fr .skills .sk{display:grid;place-items:center;align-content:center;gap:0;background:radial-gradient(circle at 38% 28%,color-mix(in srgb,var(--c) 45%,#fff),color-mix(in srgb,var(--c) 75%,#2a1440) 75%);border:3px solid #6b3a18;box-shadow:inset 0 3px 0 #fff8,0 0 0 2.5px #ffe6b8,0 0 16px var(--c),0 6px 12px #0007;text-shadow:0 2px 2px #000c}.sh.fr .sk b{height:27px}.sh.fr .sk svg{width:28px;height:28px}.sh.fr .skills .sk.off{box-shadow:inset 0 3px 0 #fff4,0 0 0 2.5px #b89a70,0 5px 10px #0007}
.sh.fr .fire,.sh.fr .jp,.sh.fr .sk{transition:transform .09s}.sh.fr .fire:active,.sh.fr .jp:active,.sh.fr .sk:active{transform:scale(.88)}
.sh.fr .lk{border-radius:99px;border:3px solid #6b3a18;background:linear-gradient(#d9975a,#96572a);color:#fff;text-shadow:0 2px 0 #4a2410}.sh.fr .lk.on{background:linear-gradient(#ffe873,#f79d0c);color:#4a2410;text-shadow:none}
.sh.fr .msg{font-style:normal;font-weight:900;text-shadow:0 3px 0 #6b3a18,0 -1px 0 #6b3a18,2px 0 0 #6b3a18,-2px 0 0 #6b3a18,0 0 22px #000a}
.sh.fr .red{box-shadow:inset 0 0 70px 6px #ff1f3f}
.frcoin{position:absolute;z-index:2;width:26px;height:26px;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 50% 50%,#ffc21f 0 48%,#ffe98a 50% 60%,#f09a10 64%);border:2px solid #a8620a;box-sizing:border-box;animation:frcoin 1.15s cubic-bezier(.5,-.3,.7,1) both}
@keyframes frcoin{0%{transform:scale(0)}30%{transform:scale(1.25) rotateY(360deg)}100%{left:84px;top:30px;transform:scale(.5) rotateY(1080deg);opacity:.6}}
</style>`);
// баатар сонгох дэлгэц: stage.js, дүрүүдийн загвар: hero.js, нийтлэг график: js/fx3d.js, дуу: js/sound.js
function fruitGo(kind){const T=THREE,touch=matchMedia('(pointer:coarse)').matches,F=FRUITS[kind],save=frLoad();say('');
 document.querySelector('.sh')?.remove();
 const el=document.createElement('div');el.className='sh fr';
 el.innerHTML=`<canvas class="v"></canvas><div class="red"></div><div class="hud"><span class="me"><img alt="" hidden><b></b></span><span class="bar"><i></i><b></b></span><span class="bar en"><i></i><b></b></span><span class="bar xp"><i></i><b></b></span><span class="q"></span></div><div class="msg" role="status"></div><div class="joy" hidden><i></i></div><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><button type="button" class="lk"></button><div class="skills" style="--c:${F.c}">${['Z','X','C'].map((k,i)=>`<button type="button" class="sk" data-s="${i}" aria-label="${F.sk[i]}"><b>${FRI[kind]}</b><span>${k}</span></button>`).join('')}</div><button type="button" class="jp" aria-label="Үсрэх">${FRI.jump}</button><button type="button" class="fire" aria-label="Цохих">${FRI.fist}</button>`;
 document.body.append(el);if(FRPIC[kind]){const i=el.querySelector('.me img');i.src=FRPIC[kind];i.hidden=false}snd.music('isle');const q=s=>el.querySelector(s),cv=q('.v'),msg=q('.msg'),red=q('.red'),[hL,hH,hE,hX,hQ]=q('.hud').children;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 const env=FX3.env(ren),post=FX3.post(ren,{power:.32,sat:1.1});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,900);cam.rotation.order='YXZ';scene.background=new T.Color('#8fd6ff');scene.fog=new T.Fog('#c4e4f2',90,330);ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.16;
 scene.add(new T.HemisphereLight('#dff0ff','#7a7048',1.35));const sun=new T.DirectionalLight('#ffdfa6',2.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35});scene.add(sun,sun.target);
 const mats={},mat=c=>mats[c]||=new T.MeshStandardMaterial({color:c,roughness:.75}),lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(geo,m,x=0,y=0,z=0,to=scene,sh=true)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to,sh)=>add(FX3.rbox(w,h,d,Math.min(w,h,d,1.2)*.2,1),m,x,y,z,to,sh),cyl=(a,b,h,m,x,y,z,to,n=16)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,to),ball=(r,m,x,y,z,to,sh)=>add(new T.SphereGeometry(r,20,14),m,x,y,z,to,sh);
 const label=(text,x,y,z,w=14,to=scene)=>{const c=document.createElement('canvas');c.width=640;c.height=96;const g=c.getContext('2d');g.fillStyle='#6b3a18';g.beginPath();g.roundRect(4,4,632,88,30);g.fill();const wd=g.createLinearGradient(0,8,0,88);wd.addColorStop(0,'#d9975a');wd.addColorStop(1,'#96572a');g.fillStyle=wd;g.beginPath();g.roundRect(10,9,620,77,25);g.fill();g.fillStyle='#fff';g.shadowColor='#4a2410';g.shadowOffsetY=4;g.font='800 44px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,320,50,610);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false,depthWrite:false,color:new T.Color(1.5,1.5,1.5)}));s.scale.set(w,w*.15,1);s.position.set(x,y,z);to.add(s);return s};
 // ── далай, арал, гүүр ──
 const seaT={value:0},seaMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.16,metalness:.1,envMap:env,envMapIntensity:.55});seaMat.onBeforeCompile=s=>{s.uniforms.uT=seaT;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;varying vec2 vS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=position.xy;transformed.z+=sin(position.x*.11+uT*1.4)*.25+cos(position.y*.13+uT)*.25;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nuniform float uT;varying vec2 vS;vec2 wav(vec2 p){vec2 d=vec2(0.);d+=vec2(.8,.6)*cos(dot(p,vec2(.8,.6))*.55+uT*1.1)*.10;d+=vec2(-.5,.86)*cos(dot(p,vec2(-.5,.86))*.9+uT*1.5)*.09;d+=vec2(.96,-.28)*cos(dot(p,vec2(.96,-.28))*1.7+uT*2.1)*.07;d+=vec2(.2,.98)*cos(dot(p,vec2(.2,.98))*2.9-uT*2.6)*.05;return d;}`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec2 wd=wav(vS+wav(vS*.5)*3.)/(1.+length(vViewPosition)*.012);normal=normalize((viewMatrix*vec4(normalize(vec3(-wd.x,1.,wd.y)),0.)).xyz);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{vec2 q=vS*.55+wav(vS*.7)*2.5;float c=pow(1.-abs(sin(q.x+sin(q.y*1.3+uT*.6))*cos(q.y-sin(q.x*.9-uT*.5))),9.);totalEmissiveRadiance+=vec3(.55,.9,.95)*c*.30/(1.+length(vViewPosition)*.02);}')};
 const seaGeo=new T.PlaneGeometry(800,800,130,130),sea=add(seaGeo,seaMat,35,-1.3,-35,scene,false);sea.rotation.x=-Math.PI/2;sea.receiveShadow=true;
 const ISL=[{x:0,z:0,r:26,top:'#8fd055',name:'🏝 Анхны эрэг'},{x:0,z:-70,r:28,top:'#62b048',name:'🌴 Ширэнгэн арал'},{x:70,z:-70,r:30,top:'#6b5a66',name:'🌋 Галт уулын арал'},
  {x:70,z:-145,r:28,top:'#f6fbff',name:'❄️ Цаст арал',beach:'#cfe2f5'},{x:0,z:-145,r:30,top:'#e3bd6f',name:'🏜 Элсэн цөл'},{x:-75,z:-145,r:28,top:'#3d2f6b',name:'💎 Болор арал',beach:'#8a78c8'},{x:-75,z:-70,r:32,top:'#2b2733',name:'🏰 Харанхуй цайз',beach:'#5a5266'}],
  HOME=[[0,6],[0,-48],[46,-70],[70,-123],[24,-145],[-53,-145],[-75,-108]],
  BRIDGE=[[-3,3,-45,-24],[25,43,-73,-67],[67,73,-118,-99],[29,43,-148,-142],[-48,-29,-148,-142],[-78,-72,-118,-101]],solids=[];
 const ground=(c,k)=>new T.MeshStandardMaterial({color:c,map:FX3.grain(k),roughness:.9});
 for(const s of ISL){cyl(s.r+3,s.r+5,1,ground(s.beach||'#f0d796','sand'),s.x,-.9,s.z,scene,64);cyl(s.r+1.1,s.r+1.9,1,ground(s.beach||'#e2c17c','sand'),s.x,-.62,s.z,scene,64);cyl(s.r,s.r+.6,1,ground(s.top,/^#(8fd|62b)/.test(s.top)?'turf':'sand'),s.x,-.5,s.z,scene,64);label(s.name,s.x,13,s.z,16)}
 for(const[a,b,c,d]of BRIDGE){const w=b-a,h=d-c,alongX=w>h,n=Math.floor((alongX?w:h)/1.2);for(let i=0;i<n;i++)box(alongX?1.05:w,.25,alongX?h:1.05,i%2?'#a8743f':'#97662f',alongX?a+.6+i*1.2:(a+b)/2,-.12,alongX?(c+d)/2:c+.6+i*1.2);
  for(let i=0;i<=n;i+=3)for(const k of[0,1])box(.25,1.2,.25,'#6e4a24',alongX?a+i*1.2:(k?b:a),.4,alongX?(k?d:c):c+i*1.2)}
 // дал мод: муруй иш, унжсан навч. Бүх мод нэг хэлбэр хуваалцана
 const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.DoubleSide}),palmGeo=(()=>{const L=[];for(let i=0;i<9;i++)L.push([new T.CylinderGeometry(.2-i*.006,.27-i*.008,.62,10),i%2?'#a5743f':'#8c5f32',[i*i*.0125,.3+i*.55,0],{g:.9,r:[0,0,-i*.022]}]);for(let i=0;i<4;i++)L.push([new T.SphereGeometry(.23,10,8),'#6b4422',[1+Math.cos(i*1.6)*.27,4.75,Math.sin(i*1.6)*.27],{g:.4}]);return FX3.merge(L)})(),
  frond=(()=>{const g=new T.PlaneGeometry(2.9,.95,12,4),p=g.attributes.position,c=new Float32Array(p.count*3),a=new T.Color('#1f7f3a'),b=new T.Color('#9fdc4a'),x=new T.Color();for(let i=0;i<p.count;i++){const u=(p.getX(i)+1.45)/2.9,v=p.getY(i)/.475,w=Math.sin(Math.PI*Math.min(1,u*.93+.07))*(.75+.25*Math.cos(u*40));p.setXYZ(i,u*2.75,.55*Math.sin(u*2.1)-u*u*1.75-Math.abs(v)*.2*w,v*.5*w);x.copy(a).lerp(b,u*.6+(1-Math.abs(v))*.4);x.toArray(c,i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();return g})(),trunkMat=FX3.skin(null,'#ffe2b0',.3),sway=[];
 const palm=(x,z)=>{const g=new T.Group(),top=new T.Group(),t=add(palmGeo,trunkMat,0,0,0,g);top.position.set(1,4.95,0);g.add(top);for(let i=0;i<9;i++){const l=add(frond,leafMat,0,i%3*.06,0,top);l.rotation.set(0,i*.698,i%3*.16-.05,'YXZ')}g.position.set(x,0,z);g.rotation.y=Math.random()*6;g.scale.setScalar(.9+Math.random()*.3);scene.add(g);sway.push([top,Math.random()*6]);solids.push([x,z,.4])};
 const rock=(x,z,r,c)=>{const m=add(FX3.puff(r,c,x+z,'#fff',.22),leafMat,x,r*.42,z);m.scale.y=.8;m.rotation.y=x;solids.push([x,z,r*.85])};
 for(const[x,z]of[[-16,10],[17,8],[-18,-9],[14,-15],[6,18],[-7,19]])palm(x,z);
 for(const[x,z]of[[-18,-60],[-12,-84],[15,-86],[20,-62],[-20,-76],[9,-52],[-10,-52],[5,-92],[-4,-78],[16,-74]])palm(x,z);
 for(const[x,z,r]of[[58,-86,2.4],[84,-58,2],[56,-56,1.6],[90,-80,2.6],[74,-92,1.8]])rock(x,z,r,'#4a3d4a');rock(20,-2,1.3,'#9aa0ad');rock(-20,2,1.6,'#9aa0ad');
 cyl(3,11,13,'#4a3a42',86,6.5,-88,scene,12);cyl(2.6,3,.6,lit('#ff7a1a'),86,13.1,-88,scene,12);solids.push([86,-88,9]);
 // хөлөг, тосгоны байшин
 {const g=new T.Group();box(5,2,11,'#7a4a24',0,0,0,g);box(4.4,.4,10.4,'#a8743f',0,1.1,0,g);cyl(.22,.22,10,'#5a3a1e',0,6,0,g,8);box(6,4,.15,'#fbf3e0',0,7,.2,g);box(1.6,1,.1,'#d6293a',.9,11,0,g);const bow=add(new T.ConeGeometry(2.5,3.5,4),'#7a4a24',0,0,7.2,g);bow.rotation.x=Math.PI/2;g.position.set(-38,-.5,8);scene.add(g)}
 for(const[x,z,c]of[[-11,-12,'#d9a066'],[12,14,'#c77a6a']]){box(5,3,4,c,x,1.5,z);const r=add(new T.ConeGeometry(4,2,4),'#8a3b3b',x,4,z);r.rotation.y=Math.PI/4;box(1,1.8,.1,'#4a2c22',x,.9,z+2.05);solids.push([x-1.3,z,2.3],[x+1.3,z,2.3])}
 const clouds=[],cloudMat=new T.MeshBasicMaterial({vertexColors:true,fog:false,color:new T.Color(1.55,1.5,1.45)});for(let i=0;i<14;i++){const g=new T.Group();for(let j=0;j<5;j++){const r=[3.4,5.2,6.4,5,3.2][j],b=add(FX3.puff(r,'#cfe0f2',i+j,'#ffffff',1),cloudMat,j*5-10,r*.35,(j%2)*2,g,false);b.scale.y=.62}g.position.set(rnd(360)-140,40+rnd(20),rnd(360)-220);scene.add(g);clouds.push(g)}
 // далайн өнгө: эргийн ойролцоо номин, холдох тусам гүн цэнхэр
 {const a=seaGeo.attributes.position,col=new Float32Array(a.count*3),near=new T.Color('#3fe0cf'),mid=new T.Color('#1799d6'),deep=new T.Color('#0c4f9e'),c=new T.Color();for(let i=0;i<a.count;i++){const x=35+a.getX(i),z=-35-a.getY(i),d=Math.min(...ISL.map(s=>Math.hypot(x-s.x,z-s.z)-s.r));c.copy(near).lerp(mid,Math.max(0,Math.min(1,(d-6)/14)));c.lerp(deep,Math.max(0,Math.min(1,(d-22)/60)));c.toArray(col,i*3)}seaGeo.setAttribute('color',new T.BufferAttribute(col,3))}
 const onLand=(x,z,m=.6)=>ISL.some(s=>Math.hypot(x-s.x,z-s.z)<s.r-m)||BRIDGE.some(([a,b,c,d])=>x>a+m&&x<b-m&&z>c-1&&z<d+1||(b-a>d-c&&x>a-1&&x<b+1&&z>c+m&&z<d-m));
 const free=(x,z,r=.5)=>onLand(x,z,r)&&!solids.some(([a,b,s])=>Math.hypot(x-a,z-b)<s+r);
 const art=fruitScenery({T,scene,add,box,cyl,ball,mat,lit,ISL,free,leafMat});
 const more=fruitIslands({T,scene,add,box,cyl,ball,mat,lit,ISL,solids,free,art});
 // ── дүрүүд ──
 const hero=fruitRig(FR_HERO[kind],env);scene.add(hero.g);
 const aura=art.glow(F.c,3.4,0,1.2,0,hero.g,.32),motes=Array.from({length:10},()=>art.glow(F.c,.3,0,0,0,hero.g,.9));
 const cap=fruitRig(FR_CAP,env);{cap.g.position.set(5,0,-6);cap.g.rotation.y=-.6;cap.g.scale.setScalar(1.15);scene.add(cap.g);label('Ахмад Боргил',5,3.75,-6,4.5);solids.push([5,-6,.6])}
 // ── төлөв ──
 const maxHp=()=>100+20*(save.lvl-1),need=()=>60*save.lvl,P={x:0,y:0,vy:0,z:6,yaw:0,pitch:-.16,face:Math.PI,hp:maxHp(),en:100};
 let lock=true,over=false,cool=0,cds=[0,0,0],combo=0,swing=0,hurtT=9,redT=0,shake=0,walk=0,clock=0,msgT=0,jumps=0,aim=0,fx=[],shots=[],foes=[],dead=0,freeze=0,cast=0,squash=0,flip=0,flinch=0,running=false,stepN=0,thr=0,inAir=false,pin=0;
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
 function spawn(kind){const K=KINDS[kind],s=ISL[K.isl],m=fruitRig(FR_FOE[kind],env,{sword:true});let x,z,n=0;if(K.at)[x,z]=K.at;else do{const a=Math.random()*6.283,r=5+Math.random()*(s.r-8);x=s.x+Math.cos(a)*r;z=s.z+Math.sin(a)*r}while((!free(x,z,.8)||Math.hypot(x-P.x,z-P.z)<11)&&++n<80);
  m.g.position.set(x,0,z);m.g.scale.setScalar(K.s);scene.add(m.g);const bar=new T.Sprite(new T.SpriteMaterial({color:'#170f2e'})),fill=new T.Sprite(new T.SpriteMaterial({color:'#ff4d6d'}));bar.scale.set(1.1,.13,1);fill.center.set(0,.5);fill.position.set(-.52,2.95,.01);bar.position.y=2.95;fill.scale.set(1.04,.08,1);fill.renderOrder=2;fill.material.depthTest=false;bar.material.depthTest=false;m.g.add(bar,fill);bar.visible=fill.visible=!!K.boss;
  if(K.boss)label('👑 '+K.n,0,3.3,0,2.6,m.g);
  foes.push({...m,pop:0,bar,K,kind,hp:K.hp,max:K.hp,fill,home:[x,z],cd:1,hurt:0,stun:0,burn:0,kx:0,kz:0,ph:Math.random()*6})}
 KINDS.forEach((K,k)=>{for(let i=0;i<K.num;i++)spawn(k)});const respawn=[];
 const pop=(t,c='')=>{const d=document.createElement('div');d.className='pop '+c;d.textContent=t;el.append(d);setTimeout(()=>d.remove(),800)};
 const tell=(t,s)=>{msg.textContent=t;msgT=s};
 const store=()=>{try{localStorage.setItem(frKey(),JSON.stringify(save))}catch(e){}};
 const bar=(h,v,max,text)=>{h.children[0].style.width=Math.max(0,Math.min(100,v/max*100))+'%';h.children[1].textContent=text};
 let shown='';
 function info(){const Q=QUESTS[save.q],key=[save.lvl,save.xp,save.q,save.n,Math.ceil(P.hp),Math.floor(P.en),cds.map(c=>Math.ceil(c)).join()].join();if(key===shown)return;shown=key;
  hL.children[1].textContent=`Түвшин ${save.lvl}`;bar(hH,P.hp,maxHp(),`❤ ${Math.ceil(P.hp)}/${maxHp()}`);bar(hE,P.en,100,`⚡ ${Math.floor(P.en)}`);bar(hX,save.xp,need(),`XP ${save.xp}/${need()}`);
  hQ.textContent=Q?`📜 ${KINDS[Q[0]].n}: ${save.n}/${Q[1]} · ${ISL[KINDS[Q[0]].isl].name}`:'🏆 Бүх даалгавар биелсэн!';
  el.querySelectorAll('.sk').forEach((b,i)=>{const lv=[1,3,5][i],off=save.lvl<lv;b.classList.toggle('off',off||cds[i]>0||P.en<[15,30,50][i]);b.children[1].textContent=off?`Lv ${lv}`:cds[i]>0?Math.ceil(cds[i]):['Z','X','C'][i]})}
 function gain(xp){save.xp+=xp;while(save.xp>=need()){save.xp-=need();save.lvl++;P.hp=maxHp();P.en=100;tell(`⬆️ Түвшин ${save.lvl}!`+(save.lvl===3?' X чадвар нээгдлээ':save.lvl===5?' C чадвар нээгдлээ':''),2.5);snd.play('level');boom(P.x,1,P.z,'#ffd43a',3);flare(new T.CylinderGeometry(1.4,1.4,16,24,1,true),'#ffe27a',P.x,8,P.z,.9,.6,.3)}}
 // ── эффект ──
 const bit=new T.BoxGeometry(.18,.18,.18);
 const spark=(x,y,z,col,n,v=5)=>{for(let i=0;i<n;i++){const o=new T.Mesh(bit,lit(col));o.position.set(x,y,z);scene.add(o);fx.push({o,t:.4+Math.random()*.4,v:new T.Vector3((Math.random()-.5)*v*2,Math.random()*v*1.3,(Math.random()-.5)*v*2)})}};
 const glowMat=(col,op=.75)=>new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
 const blink=(col,size,x,y,z,t=.3)=>{const o=art.glow(col,size*.6,x,y,z,scene,.55);fx.push({o,t,d:t,grow:1.5,fade:.55,own:'s'})};
 const flare=(geo,col,x,y,z,t,grow=0,op=.75)=>{const o=add(geo,glowMat(col,op),x,y,z,scene,false);fx.push({o,t,d:t,grow,fade:op,own:1});return o};
 function boom(x,y,z,col,r){blink(col,r*2.6,x,y,z);blink('#ffffff',r*.5,x,y,z,.16);flare(new T.SphereGeometry(r*.3,16,12),col,x,y,z,.3,4,.3);flare(new T.RingGeometry(r*.55,r*.75,36),'#ffffff',x,.1,z,.45,2.2).rotation.x=-Math.PI/2;spark(x,y,z,col,14,r*1.6)}
 // нүдний өмнө мэдрэгдэх эффектүүд: од цохилт, тоос, оч, зоос, унасан дайсан
 const star=(x,y,z)=>{const g=art.glow('#fff3b0',.5,x+(Math.random()-.5)*.5,y,z,scene,1);fx.push({o:g,t:.14,d:.14,grow:13,fade:1,own:'s'});for(let i=0;i<3;i++){const a=Math.random()*6.28,o=add(streak,glowMat('#ffe9a0',.95),x,y,z,scene,false);o.quaternion.copy(cam.quaternion);o.rotateZ(a);fx.push({o,t:.16,d:.16,fade:1,own:'m',fn:(dt,q)=>{q.o.translateX(dt*9)}})}},streak=new T.PlaneGeometry(.9,.09);
 const dust=(x,z,n,c='#e9dcc0')=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,o=art.glow(c,.35+Math.random()*.3,x+Math.cos(a)*.2,P.y+.15,z+Math.sin(a)*.2,scene,.5,false),v=.6+Math.random()*1.3;fx.push({o,t:.5,d:.5,grow:2.2,fade:.5,own:'s',fn:dt=>{o.position.x+=Math.cos(a)*v*dt;o.position.z+=Math.sin(a)*v*dt;o.position.y+=dt*.6}})}};
 const ground2=(x,z)=>{for(const[k,c]of[[1,F.c],[.55,'#ffffff']])flare(new T.RingGeometry(1.6*k,2.3*k,48),c,x,.12,z,.6,3.4,c===F.c?.6:.35).rotation.x=-Math.PI/2;dust(x,z,14);spark(x,1,z,F.c,20,9)};
 const orbs=(x,y,z,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,o=art.glow(i%2?'#ffe27a':'#8dff8a',.42,x,y,z,scene,1),v=new T.Vector3(Math.cos(a)*4,3+Math.random()*4,Math.sin(a)*4);let t=0;fx.push({o,t:3,own:'s',fn:(dt,q)=>{t+=dt;if(t<.4){v.y-=12*dt;o.position.addScaledVector(v,dt);o.position.y=Math.max(.3,o.position.y)}else{const dx=P.x-o.position.x,dy=P.y+1.2-o.position.y,dz=P.z-o.position.z,l=Math.hypot(dx,dy,dz)||1,s=Math.min(l,(8+t*26)*dt);o.position.x+=dx/l*s;o.position.y+=dy/l*s;o.position.z+=dz/l*s;if(l<.5){q.t=0;snd.play('orb')}}}})}};
 const fly=f=>{const p=f.g.position,dx=p.x-P.x,dz=p.z-P.z,l=Math.hypot(dx,dz)||1,v=f.K.boss?2:7;let vy=f.K.boss?4:8;const s=f.K.s;f.body.emissive.set('#ffffff');fx.push({o:f.g,t:.75,fn:(dt,q)=>{vy-=22*dt;p.x+=dx/l*v*dt;p.z+=dz/l*v*dt;p.y=Math.max(0,p.y+vy*dt);f.g.rotation.x-=dt*(f.K.boss?2:9);f.body.emissive.multiplyScalar(1-Math.min(1,dt*7));if(q.t<.25)f.g.scale.setScalar(Math.max(.01,s*q.t/.25))},end:()=>{f.body.dispose();for(let i=0;i<5;i++)blink('#ffffff',1.4*s,p.x+(Math.random()-.5)*s,.6*s+Math.random()*s,p.z+(Math.random()-.5)*s,.3)}})};
 const coins=()=>{for(let i=0;i<14;i++){const c=document.createElement('i');c.className='frcoin';c.style.cssText=`left:${50+(Math.random()-.5)*30}%;top:${46+(Math.random()-.5)*14}%;animation-delay:${i*.05}s`;el.append(c);setTimeout(()=>c.remove(),1500+i*50)}for(let i=0;i<4;i++)setTimeout(()=>over||snd.play('coin'),350+i*130)};
 // ── гэмтээх ──
 function hurt(f,d,o={}){if(f.hp<=0)return;f.hp-=d;f.hurt=.14;f.sq=.22;{const big=d>=60||o.crit;snd.play(big?'crit':'hit',0,.07);if(big)freeze=Math.max(freeze,.05)}star(f.g.position.x,1.4*f.K.s,f.g.position.z);f.cd=Math.max(f.cd,.35);const p=f.g.position;spark(p.x,1.3*f.K.s,p.z,o.col||'#fff2a0',4,3);
  const tag=document.createElement('div');tag.className='pop'+(d>=60?' big':'');tag.textContent=Math.round(d);tag.style.marginLeft=(rnd(90)-45)+'px';el.append(tag);setTimeout(()=>tag.remove(),700);
  if(o.stun)f.stun=Math.max(f.stun,o.stun*(f.K.boss?.35:1));if(o.burn){f.burn=3;f.burnD=o.burn}if(o.push&&!f.K.boss){const dx=p.x-P.x,dz=p.z-P.z,l=Math.hypot(dx,dz)||1;f.kx=dx/l*o.push;f.kz=dz/l*o.push}
  f.fill.visible=f.bar.visible=true;f.fill.scale.x=1.04*Math.max(0,f.hp/f.max);if(f.hp<=0)die(f)}
 function die(f){const p=f.g.position;boom(p.x,1.2*f.K.s,p.z,'#ffffff',1.5*f.K.s);snd.play(f.K.boss?'boss':'die');f.fill.visible=f.bar.visible=false;fly(f);orbs(p.x,1.1*f.K.s,p.z,f.K.boss?16:5);foes.splice(foes.indexOf(f),1);respawn.push({k:f.kind,t:f.K.boss?45:7});gain(f.K.xp);
  const Q=QUESTS[save.q];if(Q&&Q[0]===f.kind&&++save.n>=Q[1]){save.q++;save.n=0;const last=save.q===QUESTS.length,pts=last?30:5;win(pts);tell(last?`🏆 Чи арлуудыг аварлаа! +${pts} оноо`:`✅ Даалгавар биеллээ! +${pts} оноо`,3);snd.play('quest');coins()}store()}
 const elem=d=>({col:F.c,burn:kind==='fire'?d*.12:0,stun:kind==='ice'?2:0,push:kind==='wind'?14:0});
 // таталцал: дайсныг (x,z) цэг рүү stop зайтай болтол татна (хаадад сул)
 const pull=(f,x,z,stop=1.2)=>{const p=f.g.position,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<=stop)return;const v=(d-stop)*6*(f.K.boss?.2:1);f.kx=dx/d*v;f.kz=dz/d*v};
 const chain=(from,d)=>{if(kind!=='bolt')return;let n=0;for(const o of[...foes]){if(o===from||n>=2)continue;const a=o.g.position,b=from.g.position;if(a.distanceTo(b)<9){n++;const len=a.distanceTo(b),m=flare(new T.BoxGeometry(.12,.12,len),F.c,(a.x+b.x)/2,1.4,(a.z+b.z)/2,.18,0,1);m.lookAt(a.x,1.4,a.z);hurt(o,d*.5,{col:F.c})}}};
 // камерын зүгт байгаа ойрын дайсныг онилно
 function target(range){const a=P.yaw+Math.PI;let best=null,score=1e9;for(const f of foes){const dx=f.g.position.x-P.x,dz=f.g.position.z-P.z,d=Math.hypot(dx,dz),off=Math.abs(Math.atan2(Math.sin(Math.atan2(dx,dz)-a),Math.cos(Math.atan2(dx,dz)-a)));if(d<range&&off<(d<5?1.2:.45)&&d+off*18<score){score=d+off*18;best=f}}return best}
 const faceTo=f=>{P.face=f?Math.atan2(f.g.position.x-P.x,f.g.position.z-P.z):P.yaw+Math.PI;aim=.5};
 function punch(){if(over||dead||cool>0)return;const f=target(3.6);faceTo(f);combo=(combo+1)%4;cool=combo?.28:.55;swing=.22;snd.play('punch');
  const dx=Math.sin(P.face),dz=Math.cos(P.face);for(const o of[...foes]){const x=o.g.position.x-P.x,z=o.g.position.z-P.z,d=Math.hypot(x,z)||1;if(d<2.2+o.K.s*.6&&(d<1.2||(x*dx+z*dz)/d>.3)){hurt(o,(12+3*(save.lvl-1))*(combo?1:1.8),{push:combo?0:9,crit:!combo});shake=.12}}
  flare(new T.TorusGeometry(1.1,.1,6,20,2.4),'#ffffff',P.x+dx*.8,P.y+1.3,P.z+dz*.8,.14,2,.6).rotation.set(Math.PI/2,0,-P.face+Math.PI*.12);info()}
 function skill(i){if(over||dead||cool>0||cds[i]>0||save.lvl<[1,3,5][i]||P.en<[15,30,50][i])return false;P.en-=[15,30,50][i];cds[i]=[1.4,5,10][i];cool=.35;swing=.3;
  const L=save.lvl,dmg=[28+7*L,40+10*L,85+16*L][i],t=target(i===2?30:28);faceTo(t);tell(`${F.i} ${F.sk[i]}!`,.9);snd.play(kind,i);cast=.45;kick=1;
  const dx=Math.sin(P.face),dz=Math.cos(P.face);
  if(i===0){const g=new T.Group();if(kind==='fire'){ball(.45,lit('#ffd43a'),0,0,0,g,false);add(new T.SphereGeometry(.75,12,10),glowMat(F.c,.6),0,0,0,g,false)}else if(kind==='ice'){const c=add(new T.ConeGeometry(.4,1.8,6),glowMat(F.c,.95),0,0,0,g,false);c.rotation.x=Math.PI/2}else if(kind==='bolt'){for(let k=0;k<4;k++)box(.2,.2,.8,lit(F.c),(k%2?.25:-.25),0,k*.6-1,g,false).rotation.y=k%2?.6:-.6}else if(kind==='grav'){ball(.5,lit('#12001f'),0,0,0,g,false);for(const r of[.4,-.8])add(new T.TorusGeometry(.85,.07,8,28),glowMat(F.c,.9),0,0,0,g,false).rotation.set(1.3,r,0)}else add(new T.TorusGeometry(.9,.14,6,20,3.1),glowMat(F.c,.9),0,0,0,g,false).rotation.x=Math.PI/2;
    art.glow(F.c,3.2,0,0,0,g,.85);art.glow('#ffffff',1,0,0,0,g,.9);g.position.set(P.x+dx,P.y+1.3,P.z+dz);g.rotation.y=P.face;scene.add(g);shots.push({g,vx:dx*32,vz:dz*32,t:1.1,dmg})}
  else if(i===1&&kind==='grav'){for(const o of[...foes])if(Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z)<14+o.K.s*.5){pull(o,P.x,P.z,1.6+o.K.s*.6);hurt(o,dmg,{col:F.c,stun:1.4})}
    for(let k=0;k<3;k++){const o=flare(new T.TorusGeometry(1,.012+k*.004,6,64),k===1?'#ffffff':F.c,P.x,.3+k*.5,P.z,.5+k*.12,0,.8);o.rotation.x=Math.PI/2;const r=13-k*3,T0=.5+k*.12;o.scale.setScalar(r);fx[fx.length-1].fn=(dt,q)=>{q.o.scale.setScalar(1+(r-1)*Math.max(0,q.t/T0))}}
    boom(P.x,1,P.z,F.c,3);shake=.3}
  else if(i===1){for(const o of[...foes])if(Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z)<8+o.K.s*.5){const e=elem(dmg);hurt(o,dmg,kind==='ice'?{...e,stun:3}:e);if(kind==='bolt')o.stun=1}
    flare(new T.CylinderGeometry(8,8,kind==='wind'?6:1.4,32,1,true),F.c,P.x,kind==='wind'?3:.8,P.z,.6,.5);boom(P.x,1,P.z,F.c,5);shake=.3}
  else if(kind==='grav')hole(t?t.g.position.x:P.x+dx*11,t?t.g.position.z:P.z+dz*11,dmg);
  else{const x=t?t.g.position.x:P.x+dx*11,z=t?t.g.position.z:P.z+dz*11;
    const drop={fire:()=>new T.DodecahedronGeometry(3,0),ice:()=>new T.ConeGeometry(3.4,9,6),bolt:()=>new T.CylinderGeometry(.5,1.4,30,8),wind:()=>new T.ConeGeometry(4,11,16,1,true)}[kind](),o=add(drop,glowMat(F.c,.9),x,kind==='fire'||kind==='bolt'?24:-3,z,scene,false);if(kind==='wind')o.rotation.x=Math.PI;
    fx.push({o,t:.45,d:.45,own:1,to:kind==='fire'?2:kind==='bolt'?14:4,spin:kind==='wind'?20:3,end:()=>{for(const f of[...foes])if(Math.hypot(f.g.position.x-x,f.g.position.z-z)<9+f.K.s*.5)hurt(f,dmg,elem(dmg));boom(x,1.5,z,F.c,8);shake=.7;snd.play('boom',2);freeze=.07;ground2(x,z)}})}
  info();return true}
 // хар нүх: 2.4 сек сорж цохиод дэлбэрнэ
 function hole(x,z,dmg){const g=new T.Group();g.position.set(x,2,z);scene.add(g);const core=ball(1.5,lit('#0a0014'),0,0,0,g,false);
  const rings=[[2.1,.16,F.c],[2.7,.08,'#ffffff'],[3.5,.05,F.c]].map(([r,w,c],k)=>{const o=add(new T.TorusGeometry(r,w,8,56),glowMat(c,.85),0,0,0,g,false);o.rotation.x=1.25+k*.18;return o});art.glow(F.c,7,0,0,0,g,.45);
  const bits=Array.from({length:28},(_,k)=>({o:art.glow(k%3?F.c:'#ffffff',.35,0,0,0,g,.95),a:k*2.4,p:k/28,y:(Math.random()-.5)*3}));let age=0,tick=0;
  const near=()=>[...foes].filter(f=>Math.hypot(f.g.position.x-x,f.g.position.z-z)<12+f.K.s*.5);
  fx.push({o:g,t:2.4,fn:dt=>{age+=dt;g.scale.setScalar(Math.min(1,age*4));core.scale.setScalar(1+Math.sin(age*18)*.07);rings.forEach((o,k)=>o.rotation.z+=dt*(k%2?-5:7));
    for(const b of bits){const u=(b.p+age*.9)%1,r=7*(1-u)+.6,a=b.a+u*7;b.o.position.set(Math.cos(a)*r,b.y*(1-u),Math.sin(a)*r)}
    if((tick-=dt)<=0){tick=.4;for(const f of near()){pull(f,x,z,.5+f.K.s*.4);hurt(f,dmg*.1,{col:F.c,stun:.6})}shake=Math.max(shake,.15)}},
   end:()=>{for(const f of near())hurt(f,dmg*.7,{col:F.c,stun:1});boom(x,2,z,F.c,8);ground2(x,z);shake=.7;snd.play('boom',2);freeze=.07;g.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.material.transparent)o.material.dispose()}})}})}
 function jump(){if(over||dead||jumps>=2)return;jumps++;P.vy=jumps===1?8.5:8;if(P.y<=0)P.y=.001;else boom(P.x,P.y,P.z,'#ffffff',.9);snd.play(jumps===1?'jump':'jump2');squash=-.16;if(jumps===2)flip=.5;else dust(P.x,P.z,5)}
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
 q('.snd').onclick=e=>{e.currentTarget.textContent=sndToggle()?'🔊':'🔇'};
 let baseFov=66,kick=0;const size=()=>{const w=el.clientWidth,h=el.clientHeight;post.size(w,h);cam.aspect=w/h;cam.fov=baseFov=w<h?82:66;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
 function quit(){if(over)return;over=true;store();removeEventListener('mousemove',onMouse);removeEventListener('pointerup',onUp);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);unlock();snd.music();post.dispose();ren.dispose();ren.forceContextLoss?.();el.remove()}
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
  if(P.y>0){P.vy-=21*dt;P.y=Math.max(0,P.y+P.vy*dt);if(!P.y){P.vy=0;jumps=0;squash=.24;snd.play('land');dust(P.x,P.z,8)}}
  const want=aim>0?P.face:lock?P.yaw+Math.PI:going?Math.atan2(vx,vz):P.face;P.face+=Math.atan2(Math.sin(want-P.face),Math.cos(want-P.face))*Math.min(1,dt*18);
  // ── баатрын хөдөлгөөн: алхах, гүйх, цохих, чадвар, үсрэх, унах ──
  const sw=going?Math.sin(walk):0,air=P.y>0,br=Math.sin(clock*2.4),hr=hero;running=run&&going;cast=Math.max(0,cast-dt);flinch=Math.max(0,flinch-dt);flip=Math.max(0,flip-dt);kick=Math.max(0,kick-dt*3.4);squash+=(0-squash)*Math.min(1,dt*11);
  if(going&&!air&&Math.floor(walk/Math.PI)!==stepN){stepN=Math.floor(walk/Math.PI);snd.play('step');if(run)dust(P.x,P.z,2)}
  hr.g.position.set(P.x,P.y+(dead?.3:0),P.z);hr.g.rotation.set(dead?-1.5:0,P.face,0,'YXZ');hr.g.scale.set(1+squash*.6,1-squash,1+squash*.6);
  const lean=going?(run?.34:.16):0,bob=going&&!air?Math.abs(Math.cos(walk))*(run?.1:.06):br*.014;thr+=((swing>0?1:0)-thr)*Math.min(1,dt*30);const side=combo%2?1:-1,up=cast>0?Math.min(1,cast*6):0;
  hr.torso.position.y=.78+bob;hr.torso.rotation.set(lean+thr*.2-up*.14-flinch*1.6+(flip?flip*-12.57:0),sw*.16+side*thr*.62,going?Math.cos(walk)*.05:0);hr.head.rotation.set(-lean*.7+br*.015+up*.1,-sw*.12-side*thr*.5,0);
  hr.legs[0].rotation.x=flip?-1.4:air?-.75:sw*(run?1.05:.75);hr.legs[1].rotation.x=flip?-1.4:air?.4:-sw*(run?1.05:.75);
  hr.arms.forEach((a,i)=>{const k=i?1:-1,mine=(combo%2?0:1)===i;a.rotation.x=up?-1.5-up*.25:mine&&thr>.05?-1.62*thr-sw*k*.2:air?-.5-(i?.3:0):k*sw*(run?1.1:.7)-thr*.5-.08;a.rotation.z=k*(up?.12:air?.75:.2+(run&&going?.1:0)+br*.02);a.position.z=mine?thr*.24:0;a.scale.setScalar(mine?1+thr*.22:1)});
  hr.cape?.(clock,Math.min(1,(going?(run?.72:.4):.1)+(air?.45:0)+(cast>0?.4:0)));
  cap.torso.position.y=.78+br*.016;cap.head.rotation.y=Math.max(-.7,Math.min(.7,Math.atan2(Math.sin(Math.atan2(P.x-5,P.z+6)+.6),Math.cos(Math.atan2(P.x-5,P.z+6)+.6))));cap.arms[1].rotation.x=Math.hypot(P.x-5,P.z+6)<9?-2.7+Math.sin(clock*9)*.2:0;cap.cape?.(clock,.12);
  {const near=foes.some(o=>o.K.boss&&!dead&&Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z)<20);if(near)pin=4;else pin-=dt;snd.music(pin>0?'boss':'isle');snd.heat(foes.some(o=>Math.hypot(o.g.position.x-P.x,o.g.position.z-P.z)<12)?1:0)}
  {const i=ISL.findIndex(s=>Math.hypot(P.x-s.x,P.z-s.z)<s.r);if(i>=0&&!dead)P.home=i}
  const chaseLean=o=>o.swing?.25:0;
  for(const o of[...foes]){const p=o.g.position,dx=P.x-p.x,dz=P.z-p.z,d=Math.hypot(dx,dz);o.g.visible=d<75;if(d>75&&!o.burn&&o.hp===o.max)continue;o.hurt-=dt;o.stun-=dt;o.cd-=dt;o.pop=Math.min(1,o.pop+dt*3);o.sq=(o.sq||0)*(1-Math.min(1,dt*12));{const k=o.K.s*(o.pop<1?1+Math.sin(o.pop*4.2)*.25-(1-o.pop):1);o.g.scale.set(k*(1+o.sq*.7),k*(1-o.sq),k*(1+o.sq*.7));o.torso.position.y=.78+Math.sin(clock*3+o.ph)*.02;o.torso.rotation.x=o.hurt>0?-.3:chaseLean(o);o.cape?.(clock+o.ph,.2)}o.body.emissive.set(o.hurt>0?'#ffffff':o.stun>0&&kind==='ice'?'#2a8ad0':'#000000');
   if(o.burn>0){o.burn-=dt;o.hp-=o.burnD*dt;o.fill.scale.x=1.04*Math.max(0,o.hp/o.max);if(Math.random()<dt*6)spark(p.x,1.5,p.z,'#ff8a1a',1,2);if(o.hp<=0){die(o);continue}}
   if(o.kx||o.kz){const x=p.x+o.kx*dt,z=p.z+o.kz*dt;if(free(x,z,.5))p.set(x,0,z);o.kx*=1-dt*6;o.kz*=1-dt*6;if(Math.abs(o.kx)+Math.abs(o.kz)<.4)o.kx=o.kz=0}
   if(o.stun>0)continue;
   const isl=ISL[o.K.isl],chase=!dead&&d<(o.K.boss?20:15)&&Math.hypot(P.x-isl.x,P.z-isl.z)<isl.r+1,reach=1.1+o.K.s*.55;
   let tx=P.x,tz=P.z;if(!chase){o.ph+=dt*.3;tx=o.home[0]+Math.cos(o.ph)*3;tz=o.home[1]+Math.sin(o.ph)*3}
   const ax=tx-p.x,az=tz-p.z,al=Math.hypot(ax,az);
   if(al>(chase?reach:.4)){const m=o.K.sp*(chase?1:.35)*dt;let x=p.x+ax/al*m,z=p.z+az/al*m;if(!free(x,z,.5)){x=p.x-az/al*m;z=p.z+ax/al*m}if(free(x,z,.5))p.set(x,0,z);const w=Math.sin(clock*o.K.sp*3+o.ph);o.legs[0].rotation.x=w*.7;o.legs[1].rotation.x=-w*.7;o.arms[1].rotation.x=w*.5;o.g.rotation.y=Math.atan2(ax,az)}
   else if(chase){o.g.rotation.y=Math.atan2(dx,dz);if(o.cd<=0){o.cd=1.2;o.swing=.25;if(P.y<1.2){P.hp=Math.max(0,P.hp-o.K.dmg);hurtT=0;redT=.25;snd.play('hurt');flinch=.25}}}
   o.swing=Math.max(0,(o.swing||0)-dt);o.arms[0].rotation.x=o.swing?-2.2+(.25-o.swing)*8:chase?-.5:0}
  if(P.hp<=0&&!dead){dead=2.5;P.hp=0;snd.play('down');tell('💥 Чи унлаа! Энэ арал дээрээ сэргэнэ...',2.4)}
  shots=shots.filter(b=>{b.t-=dt;b.g.position.x+=b.vx*dt;b.g.position.z+=b.vz*dt;if(Math.random()<dt*45)blink(F.c,1.2,b.g.position.x,b.g.position.y,b.g.position.z,.25);if(Math.random()<dt*30)spark(b.g.position.x,b.g.position.y,b.g.position.z,F.c,1,1);
   const hit=foes.find(o=>Math.hypot(o.g.position.x-b.g.position.x,o.g.position.z-b.g.position.z)<.7*o.K.s+.5);
   if(hit){chain(hit,b.dmg);if(kind==='grav'){const{x,z}=hit.g.position;for(const o of[...foes])if(o!==hit&&Math.hypot(o.g.position.x-x,o.g.position.z-z)<8){pull(o,x,z);hurt(o,b.dmg*.4,{col:F.c})}}hurt(hit,b.dmg,elem(b.dmg));boom(b.g.position.x,b.g.position.y,b.g.position.z,F.c,2)}if(hit||b.t<=0){scene.remove(b.g);return false}return true});
  const ended=[];fx=fx.filter(o=>{o.t-=dt;if(o.fn)o.fn(dt,o);if(o.v){o.v.y-=14*dt;o.o.position.addScaledVector(o.v,dt);if(o.o.position.y<.1){o.o.position.y=.1;o.v.set(0,0,0)}}if(o.grow)o.o.scale.multiplyScalar(1+o.grow*dt);if(o.fade)o.o.material.opacity=Math.max(0,o.t/o.d)*o.fade;if(o.to!=null){o.o.position.y+=(o.to-o.o.position.y)*Math.min(1,dt*9);o.o.rotation.y+=o.spin*dt}
   if(o.t>0)return true;if(o.end)ended.push(o.end);scene.remove(o.o);if(o.own){if(o.own===1)o.o.geometry.dispose();o.o.material.dispose()}return false});for(const e of ended)e();
  for(let i=respawn.length;i--;)if((respawn[i].t-=dt)<=0){spawn(respawn[i].k);respawn.splice(i,1)}
  info()}
 function draw(dt){seaT.value=clock;
  for(const c of clouds){c.position.x+=dt*.8;if(c.position.x>240)c.position.x=-170}red.style.opacity=redT>0?.75:0;
  aura.material.opacity=.13+Math.sin(clock*4)*.04+cast*.9;motes.forEach((m,i)=>{const a=clock*1.8+i*.63,h=(clock*.5+i*.1)%1;m.position.set(Math.cos(a)*.85,.2+h*2.2,Math.sin(a)*.85);m.material.opacity=1-h});
  placeCam();if(shake){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5}sun.position.set(P.x+14,28,P.z+10);sun.target.position.set(P.x,0,P.z);art.update(clock,cam);more.update(clock);cam.fov+=(baseFov+kick*9+(running?5:0)-cam.fov)*Math.min(1,dt*8);cam.updateProjectionMatrix();for(const[o,p]of sway)o.rotation.set(Math.sin(clock*1.3+p)*.05,0,Math.cos(clock*1.1+p)*.05);post.render(scene,cam)}
 info();tell(touch?'👊 цохих · Z X C чадвар · ⤴ хоёр үсэрнэ':'Дарж цохи · Z X C чадвар · Space×2 үсрэх · Shift гүйх',3.5);
 el.sim={step,draw,P,save,foes:()=>foes,skill,punch,jump,keys,run:s=>{for(let i=0;i<s*60;i++)step(1/60)},state:()=>({lvl:save.lvl,q:save.q,n:save.n,hp:Math.round(P.hp),foes:foes.length,dead:!!dead})};
 let last=performance.now();
 function frame(now){if(over)return;if(!el.isConnected||$('mini').hidden||$('home').hidden)return quit();requestAnimationFrame(frame);const ms=now-last;let dt=Math.min(.05,Math.max(0,ms)/1000);last=now;if(window.FX_HOLD)return;post.pace(ms);if(freeze>0){freeze-=dt;dt*=.12}step(dt);draw(dt)}
 requestAnimationFrame(frame)}
$('g13').onclick=()=>mini(fruits);
