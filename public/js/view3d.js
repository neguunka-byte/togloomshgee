// 🧊 Жижиг тоглоомуудын 3D дүрслэл. Тоглоомын дүрэм 2D хэвээр, энэ зөвхөн зургийг нь 3D болгоно.
// Ачаалагдаагүй эсвэл 3D дэмжихгүй бол хуучин 2D зураг нь ажиллана.
// const V=V3(c,{W,H,...},S=>(dt,t)=>{...});  draw дотор: if(V.on)return x.clearRect(0,0,W,H);
// Координат: тоглоомын пиксел S.at(x,y,өндөр) → 3D. Тоглоомын хавтгай дэлгэцтэй яг давхцана (дарах цэг зөрөхгүй).
let THREE_WAIT;
const loadThree=()=>window.THREE?Promise.resolve():THREE_WAIT||=new Promise((ok,no)=>{const s=document.createElement('script');s.src=THREE_URL;s.onload=ok;s.onerror=()=>{THREE_WAIT=null;no()};document.head.append(s)});
const V3=(()=>{const U=20;let ren,post,env,cur,bad=false;
 function boot(){const T=THREE,cv=document.createElement('canvas');ren=new T.WebGLRenderer({canvas:cv,antialias:true});ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.2;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;env=FX3.env(ren);cv.className='v3';cv.setAttribute('aria-hidden','true')}
 const wipe=sc=>{const g=new Set(),m=new Set();sc.background?.dispose?.();sc.traverse(o=>{if(o.isLight||o.isInstancedMesh)o.dispose?.();if(o.geometry)g.add(o.geometry);if(o.material)[].concat(o.material).forEach(x=>m.add(x))});g.forEach(x=>x.dispose());m.forEach(x=>{x.map?.userData.own&&x.map.dispose();x.dispose()})};
 // o: W,H тоглоомын хэмжээ · pad захын зай · tilt,side хазайлт · top дээрээс харах · sky [дээд,доод] өнгө
 return function(c,o,build){const V={on:false,S:null};window.V3NOW=V;if(bad)return V;cur=V;
  loadThree().then(()=>{if(cur!==V||!c.isConnected)return;try{if(!ren)boot();start()}catch(e){bad=true;V.on=false;console.warn('3D',e)}}).catch(()=>{});
  function start(){const T=THREE,cv=ren.domElement,W=o.W,H=o.H,pad=o.pad||0,sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,200),D=o.dist||46,up=o.top?[-.42,.5,1]:[-.45,.8,.85];
   sc.add(new T.HemisphereLight(o.hemi||'#e6f2ff',o.under||'#8a7350',o.amb??1.3));sc.children[0].position.set(0,o.top?.5:1,o.top?1:.3);
   const sun=new T.DirectionalLight(o.sun||'#ffe2b0',o.sunk??2.7),R=Math.max(W,H)/U*.62+3;sun.position.set(up[0]*40,up[1]*40,up[2]*40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:1,far:110});sc.add(sun,sun.target);
   if(o.sky){const k=document.createElement('canvas');k.width=64;k.height=256;const g=k.getContext('2d'),q=g.createLinearGradient(0,0,0,256);o.sky.forEach((a,i)=>q.addColorStop(i/(o.sky.length-1),a));g.fillStyle=q;g.fillRect(0,0,64,256);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;sc.background=t}
   const mats={};const S={T,sc,cam,env,U,sun,W,H,t:0,
    at:(x,y,z=0)=>[(x-W/2)/U,(H/2-y)/U,z],
    mat:(col,p={})=>mats[col+JSON.stringify(p)]||=new T.MeshStandardMaterial({color:col,roughness:.5,envMap:env,envMapIntensity:.7,...p}),
    skin:new Map(),
    add(geo,m,p=[0,0,0],to=sc,sh=true){const e=new T.Mesh(geo,typeof m==='string'?S.mat(m):m);e.position.set(...p);e.castShadow=e.receiveShadow=sh;to.add(e);return e},
    // олон хэсгийг нэг mesh болгоно (fx3d-ийн merge)
    mold(list,p,to,rim){const m=S.skin.get(rim)||S.skin.set(rim,FX3.skin(env,rim||'#ffe2b0')).get(rim);return S.add(list.isBufferGeometry?list:FX3.merge(list),m,p,to)},
    group(p=[0,0,0],to=sc){const g=new T.Group();g.position.set(...p);to.add(g);return g},
    // дээрээс харсан тоглоомд: y дээшээ загварыг газарт босгоно. turn: эргүүлэх бүлэг
    stand(p,to=sc){const a=S.group(p,to);a.rotation.x=Math.PI/2;const b=S.group([0,0,0],a);b.root=a;return b},
    shake(k){shk=Math.max(shk,k)},
    // оч, хэлтэрхий: [x,y,z] 3D цэгээс
    spark(p,cols,n=14,k=1,e=.6){for(let i=0;i<n;i++){const q=bits[bi=(bi+1)%bits.length],a=Math.random()*6.28,b=Math.random()*2-.4;q.p.set(...p);q.v.set(Math.cos(a)*(2+Math.random()*4)*k,Math.sin(a)*(2+Math.random()*4)*k,0);if(o.top)q.v.z=(2+b*4)*k;else{q.v.y+=3*k;q.v.z=b*3*k}q.t=q.m=.45+Math.random()*.5;q.s=(.1+Math.random()*.16)*Math.min(1.6,k*.6+.5);q.r=Math.random()*6;col.set(cols[i%cols.length]).multiplyScalar(1+e);bm.setColorAt(bi,col)}bm.instanceColor.needsUpdate=true},
    ring(p,c='#fff',r=2,ms=.4){const m=new T.Mesh(new T.RingGeometry(.82,1,40),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(1.6),transparent:true,depthWrite:false,side:T.DoubleSide}));m.position.set(...p);m.userData={t:0,ms,r};rings.push(m);sc.add(m)},
    puffs(p,c='#fff',n=6,k=1){for(let i=0;i<n;i++){const m=S.add(ballG,new T.MeshStandardMaterial({color:c,transparent:true,roughness:1}),p,sc,false),a=Math.random()*6.28;m.userData={t:0,ms:.5+Math.random()*.3,v:[Math.cos(a)*k*2,Math.sin(a)*k*2,Math.random()*k],s:.16*k*(1+Math.random())};m.scale.setScalar(.01);smoke.push(m)}}};
   V.S=S;let shk=0,bi=0;const rings=[],smoke=[],col=new T.Color(),ballG=new T.SphereGeometry(1,12,9),bm=new T.InstancedMesh(FX3.rbox(1,1,1,.3,1),new T.MeshStandardMaterial({roughness:.35,emissive:'#fff',emissiveIntensity:.12}),160),bits=Array.from({length:160},()=>({p:new T.Vector3(),v:new T.Vector3(),t:0})),dm=new T.Object3D();bm.frustumCulled=false;for(let i=0;i<160;i++)bm.setColorAt(i,col);sc.add(bm);
   const tick=build(S);
   const old=document.querySelector('canvas.v3');if(old&&old!==cv)old.remove();cv.style.cssText='position:absolute;pointer-events:none;z-index:0;border-radius:'+getComputedStyle(c).borderRadius;c.before(cv);if(!o.keep){c.style.position=getComputedStyle(c).position==='static'?'relative':'';c.style.zIndex=1}
   post?.dispose();post=FX3.post(ren,{power:o.glow??.3,sat:o.sat||1.16,vig:o.vig??.2});
   let w=0,h=0,last=performance.now();
   const fit=()=>{const l=c.offsetLeft,t=c.offsetTop;if(cv._l!==l||cv._t!==t){cv._l=l;cv._t=t;cv.style.left=l+'px';cv.style.top=t+'px'}if(c.offsetWidth===w&&c.offsetHeight===h)return;w=c.offsetWidth;h=c.offsetHeight;cv.style.width=w+'px';cv.style.height=h+'px';cv._l=null;post.size(w,h);
    // харагдах талбай: тоглоомын W×H бүтнээрээ багтана
    const q=Math.min(w/(W+pad*2),h/(H+pad*2)),vw=w/q/U,vh=h/q/U,sx=(o.side||0)*D,sy=(o.tilt??.25)*(o.top?-1:1)*D;
    cam.fov=2*Math.atan(vh/2/D)*57.29578;cam.aspect=vw/vh;cam.near=D*.3;cam.far=D+90;cam.updateProjectionMatrix();cam.position.set(sx,sy,D);S.view=[vw,vh];
    // линзний шилжилт: z=0 хавтгай байрнаасаа хөдлөхгүй
    const e=cam.projectionMatrix.elements;e[8]=-e[0]*sx/D;e[9]=-e[5]*sy/D;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();S.base=cam.position.clone()};
   const one=(now,hold)=>{fit();if(!w||!h)return;const ms=now-last,dt=Math.min(.05,Math.max(0,ms/1000));last=now;S.t+=dt;tick(dt,S.t);
    for(let i=0;i<bits.length;i++){const q=bits[i];if(q.t>0){q.t-=dt;q.v[o.top?'z':'y']-=15*dt;q.p.addScaledVector(q.v,dt);if(o.top&&q.p.z<.1){q.p.z=.1;q.v.z*=-.4}dm.position.copy(q.p);dm.rotation.set(q.r+S.t*6,q.r,0);dm.scale.setScalar(Math.max(.001,q.s*Math.min(1,q.t/q.m*1.8)))}else dm.scale.setScalar(.0001);dm.updateMatrix();bm.setMatrixAt(i,dm.matrix)}bm.instanceMatrix.needsUpdate=true;
    const age=(list,f)=>{for(let i=list.length;i--;){const m=list[i],u=m.userData;u.t+=dt;if(u.t>=u.ms){sc.remove(m);m.material.dispose();if(m.geometry!==ballG)m.geometry.dispose();list.splice(i,1)}else f(m,u.t/u.ms,u)}};
    age(rings,(m,k,u)=>{m.scale.setScalar(u.r*(1-(1-k)**3)+.01);m.material.opacity=1-k});age(smoke,(m,k,u)=>{m.position.x+=u.v[0]*dt*(1-k);m.position.y+=u.v[1]*dt*(1-k);m.position.z+=u.v[2]*dt;m.scale.setScalar(u.s*(.4+k*1.6));m.material.opacity=.85*(1-k)});
    cam.position.copy(S.base);if(shk>.002){cam.position.x+=(Math.random()-.5)*shk*3;cam.position.y+=(Math.random()-.5)*shk*3;shk*=Math.exp(-9*dt)}
    post.render(sc,cam);if(!hold)post.pace(ms)};
   V.frame=(ms=16)=>one(last+ms,1);
   const loop=now=>{if(cur!==V||!c.isConnected||!c.offsetParent){if(cur===V)cur=null;V.on=false;wipe(sc);return}requestAnimationFrame(loop);if(!window.FX_HOLD)one(now)};
   V.on=true;last=performance.now();one(last);requestAnimationFrame(loop)}
  return V}})();
// ── нийтлэг загварууд ──
// шоо хэлбэртэй бөөрөнхий хүн (өндөр ≈3): {g,legs,arms,head,torso}
function blockMan(S,{skin='#ffc999',shirt='#e8456b',trim='#ffd23a',pants='#2f3f78',boots='#3a2a20',hair='#5a3216',eye='#2b6fd6',armor,brow,mouth='#8a3a2a',beard}={}){
 const B=(w,h,d,r)=>FX3.rbox(w,h,d,r),sp=new S.T.SphereGeometry(1,14,10),me={m:.9,g:.28},g=new S.T.Group(),part=(list,p,to=g)=>{const q=S.group(p,to);S.mold(list,[0,0,0],q);return q},ol=armor||shirt,om=armor?me:{};
 const torso=part([[B(.98,1,.56,.14),shirt,[0,.5,0]],[B(1.01,.13,.59,.05),'#5a3418',[0,.1,0]],[B(.2,.17,.08,.03),trim,[0,.1,.29],me],...(armor?[[B(1.06,.62,.64,.16),armor,[0,.66,0],me],[B(.2,.5,.05,.02),trim,[0,.66,.33],me],[B(.6,.14,.05,.02),trim,[0,.74,.33],me]]:[[B(.3,.3,.04,.02),trim,[0,.62,.285]]])],[0,.95,0]);
 const head=part([[B(.92,.86,.88,.2),skin,[0,.43,0]],[B(.98,.34,.94,.16),hair,[0,.78,-.02]],[B(.98,.62,.3,.12),hair,[0,.56,-.34]],[B(.3,.2,.1,.05),hair,[-.26,.66,.42]],[B(.36,.16,.1,.05),hair,[.12,.69,.42]],
  ...[-1,1].flatMap(k=>[[B(.2,.24,.05,.05),'#ffffff',[k*.21,.43,.43],{g:.2,ao:.05}],[B(.12,.17,.05,.04),eye,[k*.19,.42,.45],{g:.2}],[sp,'#15110f',[k*.185,.42,.478],{s:[.035,.06,.012]}],[sp,'#ffffff',[k*.185+.03,.47,.482],{s:[.022,.025,.012],e:.9,ao:0}],[B(.22,.06,.05,.02),brow||hair,[k*.21,.59+(brow?-.01:0),.445],{r:[0,0,brow?k*.35:-k*.08]}],[sp,skin,[k*.47,.4,0],{s:[.06,.1,.09]}],[sp,'#ff8d78',[k*.31,.27,.425],{s:[.07,.04,.02],ao:0}]]),
  [B(.11,.1,.09,.04),skin,[0,.33,.46]],[B(beard?.5:.2,beard?.2:.05,beard?.12:.03,.02),beard||mouth,[0,.18,.44]]],[0,.98,0],torso);
 const limb=(c,end,x,y,to,o2={},e2={})=>part([[B(.33,.62,.36,.11),c,[0,-.27,0],o2],[B(.35,.34,.4,.1),end,[0,-.68,.01],e2]],[x,y,0],to);
 const arms=[-1,1].map(k=>{const a=limb(shirt,skin,k*.66,.88,torso);if(armor)S.mold([[B(.44,.3,.48,.13),armor,[0,.02,0],me],[B(.4,.16,.43,.06),trim,[0,-.52,0],me]],[0,0,0],a);return a}),legs=[-1,1].map(k=>limb(pants,armor?armor:boots,k*.24,.93,g,{},armor?me:{}));
 return{g,torso,head,arms,legs}}
const swordMesh=(S,to,c='#dfe8f4',k=1)=>S.mold([[FX3.rbox(.1,.5,.1,.04),'#5a3418',[0,-.1,0]],[FX3.rbox(.5,.12,.16,.05),'#ffc43a',[0,.18,0],{m:.9,g:.25}],[FX3.rbox(.2,1.25,.07,.03),c,[0,.84,0],{m:.85,g:.16,e:.12}],[new S.T.ConeGeometry(.14,.3,4),c,[0,1.6,0],{m:.85,g:.16,s:[1,1,.35],r:[0,0,0]}],[new S.T.SphereGeometry(.09,10,8),'#ff4d5e',[0,-.38,0],{e:.5}]],[0,0,0],to);
// бөөн мод, зүлэг, цэцэг
const treeMesh=(S,p,to,k=1,c='#4caf3f',seed=1)=>{const g=S.group(p,to);S.mold([[new S.T.CylinderGeometry(.16,.26,1.2,9),'#8a5a30',[0,.55,0],{g:.9}]],[0,0,0],g);const m=S.leaf||=new S.T.MeshStandardMaterial({vertexColors:true,roughness:.7});S.add(FX3.puff(.85,c,seed),m,[0,1.65,0],g);S.add(FX3.puff(.55,c,seed+3),m,[.5,1.25,.15],g);S.add(FX3.puff(.5,c,seed+5),m,[-.5,1.3,.1],g);g.scale.setScalar(k);return g};
const cloudMesh=(S,p,k=1,to)=>{const g=S.group(p,to),m=S.fluff||=new S.T.MeshStandardMaterial({color:'#ffffff',roughness:1,emissive:'#e6f3ff',emissiveIntensity:.75});for(const[x,y,r]of[[-1.1,0,.6],[-.3,.35,.85],[.65,.15,.7],[1.35,-.05,.45]]){const e=S.add(new S.T.SphereGeometry(r,18,12),m,[x,y,0],g,false);e.scale.z=.7}g.scale.setScalar(k);return g};
const coinMesh=(S,p,to)=>S.mold([[new S.T.CylinderGeometry(.42,.42,.13,26),'#ffb81f',[0,0,0],{r:[1.57,0,0],m:.85,g:.25,e:.15,ao:0}],[new S.T.TorusGeometry(.4,.06,8,26),'#ffe27a',[0,0,0],{m:.9,g:.2,e:.2,ao:0}],[FX3.rbox(.13,.36,.18,.04),'#fff0a0',[0,0,0],{m:.8,g:.3,e:.2,ao:0}]],p,to);
// мөчний хөдөлгөөн: w=алхам, k=далайц
const stride=(r,w,k,air)=>{r.legs[0].rotation.x=air?-.7:Math.sin(w)*k;r.legs[1].rotation.x=air?.5:-Math.sin(w)*k;r.arms[0].rotation.x=air?-2.4:-Math.sin(w)*k*.9;r.arms[1].rotation.x=air?-2.1:Math.sin(w)*k*.9;r.torso.position.y=.95+(air?0:Math.abs(Math.cos(w))*k*.09)};
