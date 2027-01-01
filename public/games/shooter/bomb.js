// 💣 Mongol-D: 5v5 бөмбөгтэй тулаан, ботуудтай. shooter.js, maps.js-ийн дараа ачаална.
const BW=[
 {n:'Хутга',s:'🔪',price:0,mag:0,cool:.4,rel:0,body:55,head:120,spread:0,pellets:1,range:2.6,len:0},
 {n:'Гар буу',s:'Гар',price:0,mag:12,cool:.22,rel:1.6,body:26,head:105,spread:.008,pellets:1,auto:0,len:.34,snd:[760,130,.09]},
 {n:'Шотган',s:'Шот',price:1100,mag:7,cool:.8,rel:2.2,body:14,head:24,spread:.055,pellets:8,auto:0,len:.62,snd:[260,35,.22]},
 {n:'Авто гар буу',s:'SMG',price:1300,mag:30,cool:.075,rel:2,body:22,head:80,spread:.022,pellets:1,auto:1,len:.5,snd:[640,140,.06]},
 {n:'Автомат',s:'Авто',price:2700,mag:30,cool:.1,rel:2.3,body:34,head:140,spread:.012,pellets:1,auto:1,len:.72,snd:[520,80,.08]},
 {n:'Мэргэн буу',s:'Мэрг',price:4750,mag:5,cool:1.35,rel:3,body:115,head:300,spread:0,pellets:1,auto:0,len:.95,snd:[1100,50,.3]}];
const BNAMES=['Бат','Болд','Сараа','Тэмүүлэн','Хулан','Анар','Ганаа','Номин','Туяа','Эрдэнэ','Марал','Очир'];
document.head.insertAdjacentHTML('beforeend',`<style>
.sh.bomb .top{position:absolute;left:50%;transform:translateX(-50%);top:calc(6px + env(safe-area-inset-top,0px));display:flex;gap:6px;align-items:stretch;pointer-events:none;white-space:nowrap}
.sh.bomb .top>span{background:#10152ecc;border-radius:10px;padding:4px 10px;text-align:center;font-size:12px;line-height:1.25}.sh.bomb .top b{display:block;font-size:22px}.sh.bomb .top .t0{background:linear-gradient(#c8872e,#8a5212)}.sh.bomb .top .t1{background:linear-gradient(#2f7fd8,#1a4a96)}.sh.bomb .top .clock.hot{background:#b3142f}
.sh.bomb .stat{position:absolute;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));display:flex;gap:6px;pointer-events:none}.sh.bomb .stat span{background:#10152ecc;border-radius:10px;padding:5px 10px;font-size:17px}.sh.bomb .stat .cash{color:#8dff8a}
.sh.bomb .ammo{position:absolute;right:12px;bottom:calc(8px + env(safe-area-inset-bottom,0px));background:#10152ecc;border-radius:10px;padding:5px 14px;font-size:20px;pointer-events:none}
.sh.bomb .feed{position:absolute;right:8px;top:calc(8px + env(safe-area-inset-top,0px));display:grid;justify-items:end;gap:3px;pointer-events:none;font-size:12px}.sh.bomb .feed div{background:#000a;border-radius:7px;padding:3px 8px}.sh.bomb .feed b.t0{color:#ffc266}.sh.bomb .feed b.t1{color:#7cc4ff}
.sh.bomb .map{position:absolute;left:58px;top:calc(8px + env(safe-area-inset-top,0px));width:132px;height:124px;border-radius:10px;pointer-events:none;box-shadow:0 0 0 2px #ffffff55}
.sh.bomb .msg{top:20%;font-size:clamp(18px,3.6vw,30px)}
.sh.bomb .prog{position:absolute;left:50%;top:62%;transform:translateX(-50%);width:220px;height:14px;border-radius:9px;background:#0008;overflow:hidden}.sh.bomb .prog i{display:block;height:100%;background:#ffd43a}.sh.bomb .prog[hidden],.sh.bomb .use[hidden],.sh.bomb .buy[hidden],.sh.bomb .shop[hidden],.sh.bomb .zm[hidden]{display:none}
.sh.bomb .use{left:50%;transform:translateX(-50%);bottom:calc(60px + env(safe-area-inset-bottom,0px));padding:10px 20px;border-radius:14px;background:linear-gradient(#ffb02e,#c9560c);white-space:nowrap}
.sh.bomb .pk{left:50%;bottom:calc(112px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);padding:9px 16px;border-radius:12px;white-space:nowrap;background:linear-gradient(#ffc933,#e08008);color:#2a1600}
.sh.bomb .buy{left:8px;bottom:calc(54px + env(safe-area-inset-bottom,0px));padding:8px 14px;border-radius:12px;background:linear-gradient(#45d66a,#1f8f45)}
.sh.bomb .shop{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,94vw);max-height:88%;overflow:auto;background:#10152ef2;border:2px solid #ffffff40;border-radius:18px;padding:14px;display:grid;gap:8px;grid-template-columns:1fr 1fr;box-sizing:border-box;z-index:2}
.sh.bomb .shop h3{grid-column:1/-1;margin:0;text-align:center;font-size:17px}.sh.bomb .shop button{position:static;border-radius:12px;padding:10px 6px;font-size:14px}.sh.bomb .shop button small{display:block;color:#8dff8a}.sh.bomb .shop button:disabled{opacity:.35}.sh.bomb .shop button.on{border-color:#ffd43a}.sh.bomb .shop .go{grid-column:1/-1;background:linear-gradient(#ffc933,#e08008)}
.sh.bomb .jp{bottom:calc(150px + env(safe-area-inset-bottom,0px));right:14px}.sh.bomb .fire{bottom:calc(58px + env(safe-area-inset-bottom,0px));right:14px}.sh.bomb .rl{right:116px;bottom:calc(58px + env(safe-area-inset-bottom,0px))}.sh.bomb .zm{right:116px;bottom:calc(130px + env(safe-area-inset-bottom,0px))}
.sh.bomb .wp{top:auto;left:auto;right:8px;bottom:calc(232px + env(safe-area-inset-bottom,0px))}
.sh.bomb .table{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,94vw);max-height:90%;overflow:auto;background:#10152ef2;border-radius:18px;padding:16px;text-align:center;box-sizing:border-box;z-index:3}.sh.bomb .table table{width:100%;border-collapse:collapse;font-size:14px;margin:10px 0}.sh.bomb .table td{padding:3px;border-bottom:1px solid #ffffff22}.sh.bomb .table button{position:static;border-radius:14px;padding:12px 22px;margin:4px}
@media (max-height:520px){.sh.bomb .wp{right:180px;bottom:calc(52px + env(safe-area-inset-bottom,0px));flex-direction:row}.sh.bomb .map{width:104px;height:98px}}
.sh.bomb:has(.shop:not([hidden])) .msg{display:none}
.sh.bomb .v{filter:saturate(1.14) contrast(1.05)}.sh.bomb::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,#0000 52%,#0a062070 100%)}.sh.bomb button,.sh.bomb .top,.sh.bomb .stat,.sh.bomb .ammo,.sh.bomb .map,.sh.bomb .shop,.sh.bomb .table,.sh.bomb .msg,.sh.bomb .feed,.sh.bomb .cross{z-index:1}.sh.bomb .shop{z-index:2}.sh.bomb .table{z-index:3}
.sh.bomb .streak{position:absolute;left:50%;bottom:24%;transform:translateX(-50%);z-index:2;pointer-events:none;font-weight:900;font-size:22px;color:#ffd43a;text-shadow:0 2px 0 #7a1a1a,0 0 18px #ff8a00;text-align:center;white-space:nowrap;animation:mdpop 1.6s ease-out both}.sh.bomb .streak b{display:block;font-size:26px}
@keyframes mdpop{0%{opacity:0;scale:2}12%{opacity:1;scale:1}80%{opacity:1}100%{opacity:0;translate:0 -18px}}
@media (max-width:560px){.sh.bomb .msg{top:28%}.sh.bomb .top{top:calc(112px + env(safe-area-inset-top,0px))}.sh.bomb .map{width:106px;height:100px}.sh.bomb .feed{top:calc(8px + env(safe-area-inset-top,0px))}}
</style>`);
function bombGo(side=0,level=1,mapId=0,net=null){const R=net?.R,guest=!!R&&!R.host,T=THREE,MP=BMAPS[mapId]||BMAPS[0],touch=matchMedia('(pointer:coarse)').matches;say('');
 document.querySelector('.sh')?.remove();
 const el=document.createElement('div');el.className='sh bomb';
 el.innerHTML=`<canvas class="v"></canvas><div class="scope" hidden></div><div class="red"></div><div class="cross"><i></i><i></i><i></i><i></i></div><canvas class="map" width="264" height="248"></canvas><div class="top"><span class="t0">Довтлогч<b></b></span><span class="clock"><b></b><small></small></span><span class="t1">Хамгаалагч<b></b></span></div><div class="feed"></div><div class="msg" role="status"></div><div class="prog" hidden><i></i></div><div class="stat"><span></span><span></span><span class="cash"></span></div><div class="ammo"></div><div class="joy" hidden><i></i></div><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><button type="button" class="buy">🛒 Буу авах${touch?'':' (B)'}</button><button type="button" class="use" hidden></button><button type="button" class="pk" hidden></button><button type="button" class="rl" aria-label="Цэнэглэх">🔄</button><button type="button" class="zm" aria-label="Дуран" hidden>🔍</button><button type="button" class="jp" aria-label="Үсрэх">⤴</button><button type="button" class="fire" aria-label="Буудах">🔫</button><div class="wp"><button type="button" data-k="1">Үндсэн<small>1</small></button><button type="button" data-k="2">Гар<small>2</small></button><button type="button" data-k="3">🔪<small>3</small></button></div><div class="shop" hidden></div>`;
 document.body.append(el);el.addEventListener('pointerdown',()=>shout(' ',0),{once:true});
 const q=s=>el.querySelector(s),cv=q('.v'),msg=q('.msg'),cross=q('.cross'),red=q('.red'),mm=q('.map').getContext('2d'),shop=q('.shop'),feed=q('.feed');
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;const post=FX3.post(ren,{power:.24,sat:1.04,vig:.22});snd.music('march');snd.vol(.3);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.08,500);cam.rotation.order='YXZ';scene.add(cam);scene.background=new T.Color(MP.sky);scene.fog=new T.Fog(MP.fog,60,200);
 scene.add(new T.HemisphereLight('#eef6ff','#a8834c',1.7));const sun=new T.DirectionalLight('#ffe6b8',2.4);sun.position.set(38,60,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,far:160});scene.add(sun);
 const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 const mats={},mat=c=>mats[c]||=new T.MeshStandardMaterial({color:c,roughness:.85}),lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c});
 const add=(geo,m,x=0,y=0,z=0,to=scene,sh=true)=>{const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to,sh)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,to,sh),cyl=(a,b,h,m,x,y,z,to,n=14)=>add(new T.CylinderGeometry(a,b,h,n),m,x,y,z,to);
 // ── газрын зураг: нүд бүр 3м; бүгд хана, дараа нь өрөө, гудамжийг сийлнэ ──
 const W=32,H=30,C=3,WH=5.2,open=new Uint8Array(W*H),roof=[];
 const carve=(x0,z0,x1,z1)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)open[z*W+x]=1};
 MP.rooms.forEach(r=>carve(...r));
 const GFX=mdGfx(T,scene,ren,MP);
 const X=cx=>(cx+.5-W/2)*C,Z=cz=>(cz+.5-H/2)*C,gx=x=>Math.floor(x/C+W/2),gz=z=>Math.floor(z/C+H/2);
 const isWall=(x,z)=>{const a=gx(x),b=gz(z);return a<0||b<0||a>=W||b>=H||!open[b*W+a]};
 // хайрцаг, торх: [нүдX, нүдZ, өргөн, өндөр]
 const boxes=MP.boxes.map(([cx,cz,s,h])=>({x:X(cx),z:Z(cz),s,h}));
 const SITES=MP.sites.map(([cx,cz],i)=>({n:'AB'[i],x:X(cx),z:Z(cz),r:8}));
 const edge=[];for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(!open[z*W+x]&&[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(([i,j])=>open[(z+j)*W+x+i]&&x+i>=0&&x+i<W))edge.push([x,z]);
 {const walls=new T.InstancedMesh(new T.BoxGeometry(C,1,C),GFX.wallMat,edge.length),caps=new T.InstancedMesh(new T.BoxGeometry(C+.14,.3,C+.14),mat(MP.cap),edge.length),o=new T.Object3D(),col=new T.Color();
  edge.forEach(([x,z],i)=>{const h=WH+((x*7+z*13)%5)*.45;o.position.set(X(x),h/2,Z(z));o.scale.set(1,h,1);o.updateMatrix();walls.setMatrixAt(i,o.matrix);walls.setColorAt(i,col.set(MP.tint[(x+z*3)%4]));o.position.y=h+.15;o.scale.set(1,1,1);o.updateMatrix();caps.setMatrixAt(i,o.matrix)});walls.castShadow=walls.receiveShadow=true;caps.castShadow=true;scene.add(walls,caps);
  // цонх, хаалга, даавуун саравч
  edge.forEach(([x,z],i)=>{for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=z+dz;if(a<0||b<0||a>=W||b>=H||!open[b*W+a])continue;const k=(x*31+z*17+dx*5+dz*3+64)%11,px=X(x)+dx*(C/2+.04),pz=Z(z)+dz*(C/2+.04),w=dx?.1:1,d=dz?.1:1;
    if(k===1){box(w*1.1,1.2,d*1.1,'#5a3a22',px,3.4,pz,scene,false);box(dx?.14:.9,1,dz?.14:.9,'#33566e',px,3.4,pz,scene,false)}else if(k===4)box(dx?.14:1.4,2.5,dz?.14:1.4,'#6e4a28',px,1.25,pz,scene,false);else if(k===7){const aw=box(dx?.9:2.2,.1,dz?.9:2.2,(MP.deco==='plant'?['#d8a31a','#2a2d33','#d8a31a']:MP.deco==='village'?['#a6492f','#5a7a3a','#a6492f']:['#b8432f','#2f7a6a','#c9872e'])[(x+z)%3],px+dx*.45,3,pz+dz*.45);aw.rotation.set(dz*.28,0,-dx*.28)}}})}
const ground=add(new T.PlaneGeometry(W*C,H*C),GFX.groundMat);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
 GFX.dress({edge,open,W,H,X,Z,C,SITES,WH});
 const crateTex=tex(128,128,g=>{g.fillStyle='#b98a4c';g.fillRect(0,0,128,128);g.strokeStyle='#6e4a24';for(let i=0;i<500;i++){g.fillStyle=['#a87c40','#c79a5c','#96693a'][i%3];g.fillRect(rnd(126),rnd(126),1+rnd(14),1)}g.lineWidth=12;g.strokeRect(6,6,116,116);g.lineWidth=8;g.beginPath();g.moveTo(10,10);g.lineTo(118,118);g.stroke();for(let y=32;y<128;y+=32){g.lineWidth=2;g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke()}}),crateMat=new T.MeshStandardMaterial({map:crateTex,roughness:.8});
 for(const b of boxes){if(b.s>4){cyl(b.s/2,b.s/2,b.h,'#7d868c',b.x,b.h/2,b.z,scene,20);cyl(b.s/2+.08,b.s/2+.08,.4,'#d8a31a',b.x,b.h*.75,b.z,scene,20);add(new T.SphereGeometry(b.s/2,18,10,0,6.3,0,1.57),'#9aa4aa',b.x,b.h,b.z)}
  else if(MP.deco==='plant'&&b.s<=1.8){for(const[i,j]of[[-1,-1],[1,1],[-1,1],[1,-1]])cyl(b.s*.24,b.s*.24,b.h,i*j>0?'#b8862a':'#3f6a8a',b.x+i*b.s*.25,b.h/2,b.z+j*b.s*.25)}
  else{box(b.s,b.h,b.s,b.s===1.8?'#4d6a4a':crateMat,b.x,b.h/2,b.z);const iron=GFX.M('#4a4038',.45,.7);for(const i of[-1,1])for(const j of[-1,1])box(.14,b.h+.04,.14,iron,b.x+i*(b.s/2-.05),b.h/2,b.z+j*(b.s/2-.05));for(const y of[.08,b.h-.05])for(const i of[-1,1]){box(b.s+.05,.12,.1,iron,b.x,y,b.z+i*b.s/2);box(.1,.12,b.s+.05,iron,b.x+i*b.s/2,y,b.z)}}}
 // ── орчны чимэглэл (газрын зураг бүрт өөр) ──
 const palm=(x,z)=>{for(let i=0;i<5;i++)cyl(.2,.26,1.5,'#8a6238',x+i*i*.05,.7+i*1.4,z,scene,7);for(let i=0;i<7;i++){const l=box(3,.1,.75,'#3f9a48',x+.8+Math.cos(i*.9)*1.4,7.2,z+Math.sin(i*.9)*1.4);l.rotation.set(0,-i*.9,-.35)}};
 // хананы дээр ургуулах чимэглэлийн байрлал
 const onWall=n=>edge.filter((_,i)=>i%Math.max(1,edge.length/n|0)===3).map(([x,z])=>[X(x),Z(z)]);
 const ringPts=(n,r)=>Array.from({length:n},(_,i)=>{const a=i/n*6.283,d=r+(i*7%11)*2;return[Math.cos(a)*d,Math.sin(a)*d,i]});
 if(MP.deco==='desert'){for(const[x,z]of onWall(7))palm(x,z);for(const[x,z,i]of ringPts(22,68)){const h=9+i*5%9;box(9,h,9,['#d6b682','#c9a673','#e0c497'][i%3],x,h/2,z);if(i%3===0){add(new T.SphereGeometry(3.6,14,10,0,6.3,0,1.57),i%2?'#2f8a8a':'#b8663a',x,h,z);cyl(.1,.1,1.6,'#ffd43a',x,h+4.2,z)}}}
 else if(MP.deco==='market'){for(const[x,z]of onWall(6))palm(x,z);for(const[x,z,i]of ringPts(20,68)){const h=8+i*5%8;box(9,h,9,['#efe3cc','#f3d6c2','#e7e3d2'][i%3],x,h/2,z);add(new T.SphereGeometry(3.4,14,10,0,6.3,0,1.9),['#1f8f8a','#d8a31a','#2f6fb0'][i%3],x,h+.6,z);if(i%4===1){cyl(1.1,1.4,h+12,'#f7eeda',x+6,(h+12)/2,z);add(new T.ConeGeometry(1.7,3,12),'#1f8f8a',x+6,h+13.5,z);cyl(1.7,1.7,.5,'#a9553a',x+6,h+9,z)}}
  // гудамжийг хөндлөн татсан өнгөт даавуу
  for(const[i,[x0,z0,x1,z1]]of MP.rooms.entries())if(x1-x0<=3&&z1-z0>5)for(let z=z0+1;z<z1;z+=3){const c=box((x1-x0+1)*C,.06,1.3,['#c9402f','#2f7a9a','#e0a21a','#7a3a8a'][(i+z)%4],(X(x0)+X(x1))/2,5.1,Z(z),scene,false);c.rotation.x=.12}}
 else if(MP.deco==='plant'){for(const[x,z,i]of ringPts(18,70)){const h=7+i*5%7;box(11,h,8,['#8d969c','#a7b0b5','#6f787f'][i%3],x,h/2,z);box(11.2,.6,8.2,'#d8a31a',x,h*.8,z,scene,false)}
  const tower=(x,z)=>{const pts=[[9,0],[7,8],[5.6,16],[5.6,21],[6.6,27]].map(([r,y])=>new T.Vector2(r,y));add(new T.LatheGeometry(pts,28),new T.MeshStandardMaterial({color:'#d5d2c8',side:T.DoubleSide}),x,0,z);for(let i=0;i<9;i++){const p=add(new T.SphereGeometry(2.6+i*.5,10,8),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5-i*.045,depthWrite:false,fog:false}),x+i*1.6,29+i*3,z,scene,false)}};tower(-52,-58);tower(-24,-68);tower(58,50);
  for(const[x,z]of onWall(8)){cyl(.35,.35,7,'#b8862a',x,6,z,scene,10);cyl(.45,.45,.5,'#4d555c',x,9.5,z,scene,10)}}
 else{for(const[x,z]of onWall(16)){cyl(.2,.25,1.4,'#6e4a28',x,6.2,z,scene,6);add(new T.ConeGeometry(.9,5.4,10),'#2f6a3a',x,9.4,z)}
  for(const[x,z,i]of ringPts(24,66)){const h=7+i*5%7;box(8,h,8,['#e2c9a4','#d9a98c','#cdbb9a'][i%3],x,h/2,z);const r=add(new T.ConeGeometry(6.4,3.6,4),'#a6492f',x,h+1.8,z);r.rotation.y=Math.PI/4}
  box(6,24,6,'#d8c4a4',-8,12,-66);box(7,.8,7,'#a6492f',-8,20,-66,scene,false);box(2.4,3,.3,lit('#3a2a20'),-8,22,-62.9,scene,false);add(new T.ConeGeometry(5,6,4),'#a6492f',-8,27,-66).rotation.y=Math.PI/4;
  for(const[x,z,i]of ringPts(9,120))add(new T.ConeGeometry(30,22+i*3%14,7),new T.MeshLambertMaterial({color:i%2?'#6f8f6a':'#82a07a'}),x,8,z,scene,false)}
 // бөмбөг тавих цэгүүд
 for(const s of SITES){const t=tex(256,256,g=>{g.strokeStyle='#d6293a';g.lineWidth=14;g.setLineDash([34,18]);g.strokeRect(10,10,236,236);g.fillStyle='#d6293a';g.font='900 150px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s.n,128,138)}),p=add(new T.PlaneGeometry(s.r*1.5,s.r*1.5),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.75}),s.x,.03,s.z,scene,false);p.rotation.x=-Math.PI/2}
 // ── мөргөлдөөн, харагдац, зам ──
 const solid=(x,z,r=.45)=>isWall(x-r,z-r)||isWall(x+r,z-r)||isWall(x-r,z+r)||isWall(x+r,z+r)||boxes.some(b=>Math.abs(x-b.x)<b.s/2+r&&Math.abs(z-b.z)<b.s/2+r);
 // туяа хана, хайрцагт хүрэх зай
 function reach(ox,oy,oz,dx,dy,dz,max){for(let t=.3;t<max;t+=.3){const x=ox+dx*t,y=oy+dy*t,z=oz+dz*t;if(y<0)return t;if(y<WH&&isWall(x,z))return t;for(const b of boxes)if(y<b.h&&Math.abs(x-b.x)<b.s/2&&Math.abs(z-b.z)<b.s/2)return t}return max}
 const sees=(a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1,dy=((b.y||0)+1.5)-((a.y||0)+1.6),l=Math.hypot(d,dy);return reach(a.x,(a.y||0)+1.6,a.z,dx/l,dy/l,dz/l,l)>=l-.31};
 const N=W*2,M=H*2,S=C/2,nav=Uint8Array.from({length:N*M},(_,k)=>solid((k%N+.5)*S-W*C/2,((k/N|0)+.5)*S-H*C/2,.5)?0:1),fields=new Map();
 const node=(x,z)=>Math.max(0,Math.min(M-1,Math.floor((z+H*C/2)/S)))*N+Math.max(0,Math.min(N-1,Math.floor((x+W*C/2)/S))),STEPS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 function field(k){let f=fields.get(k);if(f)return f;f=new Int16Array(N*M).fill(-1);const list=[k];f[k]=0;for(let h=0;h<list.length;h++){const c=list[h],x=c%N,y=c/N|0;for(let s=0;s<4;s++){const u=x+STEPS[s][0],v=y+STEPS[s][1],n=v*N+u;if(u>=0&&v>=0&&u<N&&v<M&&nav[n]&&f[n]<0){f[n]=f[c]+1;list.push(n)}}}if(fields.size>150)fields.clear();fields.set(k,f);return f}
 // зорилго руу дараагийн алхмын цэг
 function toward(u,tx,tz){let k=node(tx,tz);if(!nav[k]){for(const[i,j]of STEPS)if(nav[k+j*N+i]){k+=j*N+i;break}}const f=field(k),c=node(u.x,u.z),x=c%N,y=c/N|0;let best=f[c]<0?1e9:f[c],bx=null,by;
  for(const[i,j]of STEPS){const a=x+i,b=y+j,n=b*N+a;if(a<0||b<0||a>=N||b>=M||f[n]<0)continue;if(i&&j&&(!nav[y*N+a]||!nav[b*N+x]))continue;if(f[n]<best){best=f[n];bx=a;by=b}}
  return bx===null?[tx,tz]:[(bx+.5)*S-W*C/2,(by+.5)*S-H*C/2]}
 // ── дүрүүд ──
 const gunModel=w=>GFX.gun(w);
 const soldier=(team,ally,name)=>{const m=GFX.soldier(team);
  if(ally){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='800 36px Rubik,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#000a';x.beginPath();x.roundRect(48,8,160,48,14);x.fill();x.fillStyle='#8dff8a';x.fillText(name,128,45,150);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthWrite:false,toneMapped:false}));s.scale.set(1.3,.33,1);s.position.y=2.55;m.g.add(s)}
  scene.add(m.g);return m};
 // тоглогчийн гар, буу (1-р хүний харагдац)
 const vm=new T.Group();cam.add(vm);let vmGuns=[];
 const buildVm=()=>{vm.clear();vmGuns=BW.map((_,i)=>{const h=new T.Group(),m=gunModel(i);GFX.arms(m,i,me?me.team:side);m.rotation.y=Math.PI;m.scale.setScalar(.8);h.add(m);h.traverse(o=>{o.castShadow=o.receiveShadow=false});h.visible=false;vm.add(h);return h});vmGuns.forEach((m,i)=>m.visible=i===me?.w)};
 const flash=new T.PointLight('#ffc040',0,9);cam.add(flash);flash.position.set(.25,-.15,-1);
 const muz=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,g=>{g.translate(64,64);const gr=g.createRadialGradient(0,0,0,0,0,62);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'#ffd34a');gr.addColorStop(1,'#ff7a0000');g.fillStyle=gr;g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?16:i%4?40:62;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()}),blending:T.AdditiveBlending,depthTest:false,depthWrite:false,toneMapped:false}));muz.visible=false;cam.add(muz);
 const names=[...BNAMES].sort(()=>Math.random()-.5);
 const slots=net?net.slots:Array.from({length:10},(_,i)=>({pid:0,own:!i,name:i?names[i-1]:get('nick')||'Чи',team:i<5?side:1-side}));
 const units=slots.map(o=>({me:net?o.pid===R.id:!!o.own,pid:net?o.pid:0,name:o.name,team:o.team,k:0,d:0,money:800,prim:0,armor:false,mag:BW.map(g=>g.mag),hp:0,x:0,z:0,y:0,yaw:0}));
 const me=units.find(u=>u.me)||units[0];side=me.team;const duel=units.length===2;
 let ev=[],sendT=0,stopped=false;const emit=(...a)=>{if(R&&!guest)ev.push(a)},R2=v=>Math.round(v*100)/100;
 buildVm();
 // ── тоглолтын төлөв ──
 const score=[0,0],bomb={mesh:null,carrier:null,x:0,z:0,planted:false,t:0,site:0};let round=0,phase='buy',pt=0,over=false,clock=0,attackSite=0,msgT=0,prog=0,recoil=0,flashT=0,redT=0,hitT=0,zoom=false,baseFov=74,yaw=0,pitch=0,spec=0,walk=0,shake=0,streak=0,fx=[],plays=[0,0];
 {const g=new T.Group();box(.55,.22,.36,'#3b3f2c',0,.11,0,g);box(.3,.08,.2,'#1a1c14',0,.25,0,g);const led=box(.08,.05,.08,lit('#ff2a2a'),.12,.3,0,g,false);g.userData.led=led;scene.add(g);bomb.mesh=g}
 const tell=(t,s=2)=>{msg.textContent=t;msgT=s},alive=t=>units.filter(u=>u.team===t&&u.hp>0).length;
 // Easy · Normal · Hard · Expert: урвалын хугацаа, оновч, толгой онох магадлал, буудах хурд
 const skill=[{react:1.1,acc:.42,hs:.03,rate:1.35},{react:.65,acc:.75,hs:.1,rate:1},{react:.4,acc:1,hs:.17,rate:.85},{react:.2,acc:1.3,hs:.3,rate:.65}][level]||{react:.65,acc:.75,hs:.1,rate:1};
 function equip(u,w){u.w=w;u.reload=0;u.cool=Math.max(u.cool||0,.3);if(u.me){zoom=false;vmGuns.forEach((m,i)=>m.visible=i===w)}else if(u.m){u.m.hold.clear();const g=gunModel(w);u.m.hold.add(g)}}
 function botBuy(u){const m=u.money;if(!u.armor&&m>=1900){u.armor=true;u.money-=650}const pick=u.money>=4750&&Math.random()<.25?5:u.money>=2700?4:u.money>=1300&&Math.random()<.7?3:u.money>=1100&&Math.random()<.4?2:0;if(pick&&BW[pick].price>BW[u.prim].price){u.money-=BW[pick].price;u.prim=pick}}
 const spawnPts=MP.tp,spawnDef=MP.cp,HOLD=MP.hold;
 function newRound(){streak=0;round++;drops.forEach(d=>scene.remove(d.m));drops=[];if(round===7){for(const u of units){u.team=1-u.team;u.money=800;u.prim=0;u.armor=false;u.hp=0}[score[0],score[1]]=[score[1],score[0]];tell('🔁 Хагас солигдлоо!',3);buildVm()}
  const idx=[0,0],holds=[[0,0],[1,0],[0,1],[1,1],[2,0]].sort(()=>Math.random()-.5);let di=0;attackSite=Math.random()<.5?0:1;
  for(const u of units){const p=(u.team?spawnDef:spawnPts)[idx[u.team]++];if(!u.hp||u.hp<=0){u.prim=0;u.armor=false}u.x=X(p[0]);u.z=Z(p[1]);u.y=0;u.vy=0;u.hp=100;u.yaw=(u.team?MP.cyaw:MP.tyaw)+Math.PI;u.cool=0;u.reload=0;u.seen=0;u.target=null;u.aim=0;u.spot=0;u.walk=0;u.think=Math.random()*.3;u.prog=0;u.use=false;u.planting=0;u.defusing=false;u.defuse=0;u.mag=BW.map(g=>g.mag);
   if(u.m)scene.remove(u.m.g);if(!u.me){u.m=soldier(u.team,u.team===me.team,u.name);if(!u.pid)botBuy(u)}equip(u,u.prim||1);
   if(u.team){const h=holds[di++%5],c=HOLD[h[0]][h[1]];u.post=[X(c[0]),Z(c[1])]}else u.post=[(Math.random()-.5)*5,(Math.random()-.5)*5]}
  yaw=me.team?MP.cyaw:MP.tyaw;pitch=0;spec=0;const T_=units.filter(u=>!u.team),H_=T_.filter(u=>u.me||u.pid),C_=H_.length?H_:T_;bomb.carrier=duel?null:C_[rnd(C_.length)];if(duel)for(const u of units){u.money=16000;if(!u.me&&!u.pid){botBuy(u);equip(u,u.prim||1)}}bomb.planted=false;bomb.t=0;bomb.mesh.visible=false;phase='buy';pt=round===1?8:7;prog=0;
  tell(goal(),3.5);openShop(true);hud()}
 const goal=()=>`Раунд ${round} · `+(duel?'⚔️ 1v1: өрсөлдөгчөө унага!':`Чи ${me.team?'Хамгаалагч: A, B цэгийг хамгаал':'Довтлогч: 💣 бөмбөгийг A эсвэл B-д тавь'}`),verdict=w=>w<0?'🤝 Тэнцлээ':w===me.team?(duel?'✅ Чи хожлоо':'✅ Танай баг хожлоо'):(duel?'❌ Чи хожигдлоо':'❌ Танай баг хожигдлоо');
 function endRound(w,why){if(phase==='end'||guest)return;emit('end',w,why);phase='end';pt=4;prog=0;if(w>=0)score[w]++;for(const u of units){u.money=Math.min(16000,u.money+(u.team===w?3250:1900))}openShop(false);
  tell(`${verdict(w)} — ${why}`,3.8);beep(w===me.team?500:300,w===me.team?1200:90,.6,'triangle',.1);hud()}
 function finish(){over=true;emit('over');sync();unlock();openShop(false);const won=score[me.team]>score[1-me.team],p=won?30:Math.floor(me.k/2);if(p)win(p);
  const rows=t=>units.filter(u=>u.team===t).sort((a,b)=>b.k-a.k).map(u=>`<tr><td>${u.me?'⭐ ':''}${u.name.replace(/[<>&]/g,'')}</td><td>${u.k}</td><td>${u.d}</td></tr>`).join('');
  const d=document.createElement('div');d.className='table';d.innerHTML=`<h2>${won?'🏆 Танай баг яллаа!':'💥 Танай баг ялагдлаа'}<br>${score[me.team]} : ${score[1-me.team]}</h2><table><tr><td><b>Танай баг</b></td><td>🎯</td><td>💀</td></tr>${rows(me.team)}<tr><td><b>Өрсөлдөгч</b></td><td></td><td></td></tr>${rows(1-me.team)}</table>${p?`<p>+${p} оноо</p>`:''}<button type="button" class="r">${net?'Өрөө рүү':'↻ Дахин'}</button><button type="button" class="m">Цэс рүү</button>`;el.append(d);
  d.querySelector('.r').onclick=()=>{quit(true);if(!net)return bombGo(side,level,mapId);if(room!==R)return shooterPick();R.game=null;if(R.host)R.send(roomState());roomLobby()};d.querySelector('.m').onclick=()=>{quit();shooterPick()}}
 // ── дэлгүүр ──
 function openShop(on){if(on&&(phase!=='buy'||over))on=false;shop.hidden=!on;if(on){unlock();drawShop()}}
 function drawShop(){shop.innerHTML=`<h3>🛒 $${me.money} · ${Math.ceil(pt)}с</h3>`+[2,3,4,5].map(i=>`<button type="button" data-b="${i}" class="${me.prim===i?'on':''}" ${me.prim===i||me.money<BW[i].price?'disabled':''}>${BW[i].n}<small>$${BW[i].price}</small></button>`).join('')+`<button type="button" data-b="armor" ${me.armor||me.money<650?'disabled':''}>🦺 Хуяг<small>${me.armor?'авсан':'$650'}</small></button><button type="button" data-b="no">🔫 Гар буу<small>үнэгүй</small></button><button type="button" class="go">Болсон ▶</button>`;
  for(const b of shop.querySelectorAll('[data-b]'))b.onclick=()=>{const v=b.dataset.b;if(guest&&v!=='no'){R.send({t:'buy',v});return beep(900,1400,.12,'triangle',.06)}if(v==='armor'){me.money-=650;me.armor=true}else if(v==='no')equip(me,1);else{me.money-=BW[+v].price;me.prim=+v;me.mag[+v]=BW[+v].mag;equip(me,+v)}beep(900,1400,.12,'triangle',.06);drawShop();hud()};
  shop.querySelector('.go').onclick=()=>{openShop(false);grab()}}
 // ── унасан буу: үхсэн хүний үндсэн буу газарт унана, хэн ч авч болно ──
 let drops=[],dropN=0,pickT=0;const pkB=q('.pk');
 function beside(b){for(let i=0;i<8;i++){const a=b.yaw+1.57+i*.785,x=b.x+Math.sin(a)*1.1,z=b.z+Math.cos(a)*1.1;if(!solid(x,z,.35))return[x,z]}return[b.x,b.z]}
 function addDrop(id,w,x,z){const m=new T.Group(),g=gunModel(w);g.rotation.z=Math.PI/2;g.rotation.y=id*1.7;g.position.y=.1;g.scale.setScalar(1.15);m.add(g);const ring=add(new T.RingGeometry(.5,.62,24),new T.MeshBasicMaterial({color:'#ffd43a',transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}),0,.04,0,m,false);ring.rotation.x=-Math.PI/2;m.position.set(x,0,z);scene.add(m);drops.push({id,w,x,z,m})}
 const delDrop=d=>{scene.remove(d.m);drops=drops.filter(o=>o!==d)},nearDrop=u=>{const l=drops.filter(d=>Math.hypot(u.x-d.x,u.z-d.z)<2);return l.find(d=>d.w>1)||l[0]};
 // гар буу: хүн бүрд бий тул авахад сум нь дүүрнэ
 function refill(u){u.mag[1]=BW[1].mag;if(u.me){if(u.w===1)u.reload=0;tell('🔫 Гар буу авлаа — сум дүүрлээ',1.4);beep(700,1300,.15,'triangle',.08);hud()}}
 function pickup(u,id){const d=drops.find(d=>d.id===id);if(!d||u.hp<=0||Math.hypot(u.x-d.x,u.z-d.z)>2.4||phase==='buy')return;if(d.w===1){delDrop(d);refill(u);return}const old=u.prim;delDrop(d);if(old)addDrop(++dropN,old,d.x,d.z);u.prim=d.w;u.mag[d.w]=BW[d.w].mag;equip(u,d.w);if(u.me){prog=0;tell(`🔫 ${BW[d.w].n} авлаа`,1.4);beep(700,1300,.15,'triangle',.08);hud()}}
 function takeGun(){if(me.hp<=0||over||phase==='buy')return;const d=nearDrop(me);if(!d)return;if(guest){if(clock>pickT){pickT=clock+.5;R.send({t:'pick',i:d.id});if(d.w===1)refill(me)}}else pickup(me,d.id)}
 function pickStep(){const d=me.hp>0&&phase!=='buy'?nearDrop(me):null;pkB.hidden=!d||d.w===1;if(d){const t=`🔫 ${BW[d.w].n} авах${touch?'':' (E)'}`;if(pkB.textContent!==T(t))pkB.textContent=t;if(!me.prim||d.w===1)takeGun()}
  if(!guest&&phase!=='buy')for(const u of units){if(u.me||u.pid||u.hp<=0)continue;const g=nearDrop(u);if(g&&BW[g.w].price>BW[u.prim].price)pickup(u,g.id)}}
 // ── гэмтээх ──
 const feedAdd=(a,b,head)=>{const d=document.createElement('div');d.innerHTML=`<b class="t${a.team}"></b> ${head?'💥':'🔫'} <b class="t${b.team}"></b>`;const t=d.querySelectorAll('b');t[0].textContent=a.name;t[1].textContent=b.name;feed.prepend(d);while(feed.children.length>4)feed.lastChild.remove();setTimeout(()=>d.remove(),4500)};
 const cheer=()=>{streak++;const d=document.createElement('div');d.className='streak';d.innerHTML=`<b>${'💀'.repeat(Math.min(5,streak))}</b>${['','УНАГАЛАА!','ХОЁР ДАРААЛЛАА!','ГУРАВ ДАРААЛЛАА!','ДӨРӨВ ДАРААЛЛАА!','ACE! 👑'][Math.min(5,streak)]}`;el.querySelector('.streak')?.remove();el.append(d);setTimeout(()=>d.remove(),1600);beep(600+streak*160,1200+streak*220,.22,'triangle',.09)};
 const pop=(t,c='')=>{const d=document.createElement('div');d.className='pop '+c;d.textContent=t;el.append(d);setTimeout(()=>d.remove(),800)};
 function damage(a,b,dmg,head){if(b.hp<=0||phase==='buy')return;if(b.armor&&!head)dmg*=.68;b.hp-=dmg;b.target||=a;
  if(b.me){redT=.3;beep(140,70,.12,'square',.07)}
  if(a.me){hitT=.14;beep(head?1500:900,head?2400:500,.07,'square',.06);if(head){pop('💥 HEADSHOT!','hs');shout('Headshot!')}}
  if(b.hp>0)return;b.hp=0;addDrop(++dropN,b.prim||1,...beside(b));b.prim=0;a.k++;b.d++;a.money=Math.min(16000,a.money+300);feedAdd(a,b,head);emit('kill',units.indexOf(a),units.indexOf(b),head);if(a.me)cheer();
  if(b.m){b.m.g.rotation.set(-1.52,b.yaw,0,'YXZ');b.m.g.position.y=.25}
  if(b.me){zoom=false;tell('💀 Чи унлаа — багаа ажиглаж байна',2.5)}
  if(bomb.carrier===b&&!bomb.planted){bomb.carrier=null;bomb.x=b.x;bomb.z=b.z;tell(me.team?'💣 Бөмбөг унасан':'💣 Бөмбөг унасан! Очиж ав',2.5)}}
 function wallMark(x,y,z,d){let nx=0,ny=0,nz=0;if(y<.35){ny=1;y=0}else{const back=(k)=>isWall(x-d.x*k,z-d.z*k);let k=0;while(k<.6&&back(k))k+=.04;x-=d.x*k;y-=d.y*k;z-=d.z*k;if(!isWall(x+.08,z)&&!isWall(x-.08,z)&&!isWall(x,z+.08)&&!isWall(x,z-.08))return;if(isWall(x+.08,z))nx=-1;else if(isWall(x-.08,z))nx=1;else if(isWall(x,z+.08))nz=-1;else nz=1;if(nx)x=Math.round((x+W*C/2)/C)*C-W*C/2;else z=Math.round((z+H*C/2)/C)*C-H*C/2}GFX.fx.hole(x,y,z,nx,ny,nz)}
 function tracer(ax,ay,az,bx,by,bz){if(Math.hypot(ax-me.x,az-me.z)>2)GFX.fx.muzzle(ax,ay,az,.9);const a=new T.Vector3(ax,ay,az),b=new T.Vector3(bx,by,bz),len=a.distanceTo(b),o=add(new T.CylinderGeometry(.012,.012,len,4),new T.MeshBasicMaterial({color:'#ffe680',transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,0,0,scene,false);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());fx.push({o,t:.07})}
 const puff=(x,y,z,col,n)=>{for(let i=0;i<n;i++){const o=new T.Mesh(bit,GFX.M(col,.9));o.position.set(x,y,z);scene.add(o);fx.push({o,t:.3+Math.random()*.3,v:[(Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4]})}},bit=new T.BoxGeometry(.07,.07,.07);
 function reload(u){if(u.w&&!u.reload&&u.mag[u.w]<BW[u.w].mag){u.reload=BW[u.w].rel;if(u.me){zoom=false;beep(500,180,.2,'sawtooth',.03)}}}
 // тоглогчийн буудлага
 const dir=new T.Vector3();
 function shoot(){const G=BW[me.w];if(over||me.hp<=0||me.cool>0||me.reload||phase==='buy'||phase==='end'&&pt<.5||prog>0)return;
  if(!me.w){me.cool=G.cool;recoil=1;beep(1400,300,.1,'sawtooth',.035);for(const u of units){if(u.team===me.team||u.hp<=0)continue;const dx=u.x-me.x,dz=u.z-me.z,d=Math.hypot(dx,dz)||1;if(d<G.range&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d>.6){if(guest){R.send({t:'hit',i:units.indexOf(u),w:0});hitT=.14}else damage(me,u,G.body,false);break}}return}
  if(!me.mag[me.w])return reload(me);me.mag[me.w]--;me.cool=G.cool;recoil=1;flashT=.05;beep(...G.snd,me.w===2?'sawtooth':'square',.05);
  const ey=1.7+me.y,moving=me.moving?2.2:1,zs=me.w===5&&!zoom?.06:0;
  for(let n=0;n<G.pellets;n++){const s=(G.spread+zs)*moving;dir.set(0,0,-1).applyEuler(new T.Euler(pitch,yaw,0,'YXZ'));dir.x+=(Math.random()-.5)*s*2;dir.y+=(Math.random()-.5)*s*2;dir.z+=(Math.random()-.5)*s*2;dir.normalize();
   let max=reach(me.x,ey,me.z,dir.x,dir.y,dir.z,120),hit=null,head=false;
   for(const u of units){if(u.team===me.team||u.hp<=0)continue;for(const[h,r,hd]of[[1.8,touch?.38:.3,true],[1.25,.46,false],[.55,.36,false]]){const px=u.x-me.x,py=h+u.y-ey,pz=u.z-me.z,t=px*dir.x+py*dir.y+pz*dir.z;if(t>0&&t<max&&px*px+py*py+pz*pz-t*t<r*r){max=t;hit=u;head=hd;break}}}
   const ex=me.x+dir.x*max,eyy=ey+dir.y*max,ez=me.z+dir.z*max;if(!n){const rx=Math.cos(yaw),rz=-Math.sin(yaw),fx_=-Math.sin(yaw),fz=-Math.cos(yaw);GFX.fx.shell(me.x+fx_*.45+rx*.2,ey-.22,me.z+fz*.45+rz*.2,rx*1.6,rz*1.6)}if(!hit&&max<119)wallMark(ex,eyy,ez,dir);if(n<3)tracer(me.x+dir.x*.8+Math.cos(yaw)*.2,ey-.2+dir.y*.8,me.z+dir.z*.8-Math.sin(yaw)*.2,ex,eyy,ez);if(!n){emit('tr',units.indexOf(me),R2(ex),R2(eyy),R2(ez),me.w);if(guest)R.send({t:'shot',x:R2(ex),y:R2(eyy),z:R2(ez)})}
   if(hit){GFX.fx.hit(ex,eyy,ez,true);puff(ex,eyy,ez,'#c0202c',head?5:2);if(guest){R.send({t:'hit',i:units.indexOf(hit),w:me.w,head});hitT=.14;beep(head?1500:900,head?2400:500,.07,'square',.06);if(head){pop('💥 HEADSHOT!','hs');shout('Headshot!')}}else damage(me,hit,head?G.head:G.body,head)}else if(max<119){GFX.fx.hit(ex,eyy,ez,false);puff(ex,eyy,ez,MP.cap,2)}}
  if(!me.mag[me.w])reload(me);hud()}
 // ── ботын тархи ──
 function botShoot(u,v,d){const G=BW[u.w],at=()=>emit('tr',units.indexOf(u),R2(v.x),R2(1.3+v.y),R2(v.z),u.w);at();u.mag[u.w]--;u.cool=(Math.max(G.cool*2.4,.28)+Math.random()*.18)*skill.rate;const p=Math.max(.1,Math.min(.75,.82-d*(u.w===5?.004:u.w===2?.03:.013)))*skill.acc*(v.me&&v.moving?.75:1),hit=Math.random()<p,head=hit&&Math.random()<skill.hs;
  const near=Math.hypot(u.x-me.x,u.z-me.z);if(near<45)beep(...G.snd.slice(0,2),.07,'square',.03*(1-near/50));
  tracer(u.x+Math.sin(u.yaw)*.9,1.4,u.z+Math.cos(u.yaw)*.9,v.x+(hit?0:(Math.random()-.5)*2),hit?(head?1.8:1.2)+v.y:1.2+Math.random(),v.z+(hit?0:(Math.random()-.5)*2));
  if(hit)damage(u,v,(head?G.head:G.body)*(G.pellets>1?3.2:.8),head);if(!u.mag[u.w])reload(u)}
 function move(u,tx,tz,speed,dt){const d=Math.hypot(tx-u.x,tz-u.z);if(d<.7)return false;const[ax,az]=toward(u,tx,tz);let dx=ax-u.x,dz=az-u.z;const l=Math.hypot(dx,dz)||1,m=speed*dt;dx=dx/l*m;dz=dz/l*m;
  if(!solid(u.x+dx,u.z,.4))u.x+=dx;if(!solid(u.x,u.z+dz,.4))u.z+=dz;const want=Math.atan2(dx,dz);u.yaw+=Math.atan2(Math.sin(want-u.yaw),Math.cos(want-u.yaw))*Math.min(1,dt*10);u.walk+=dt*11;return true}
 function think(u,dt){u.moving=false;if(u.hp<=0||phase==='buy')return;
  // дайсан хайх
  if((u.think-=dt)<=0){u.think=.15;let best=null,bd=u.w===5?90:55;for(const v of units){if(v.team===u.team||v.hp<=0)continue;const dx=v.x-u.x,dz=v.z-u.z,d=Math.hypot(dx,dz);if(d>=bd)continue;const front=(Math.sin(u.yaw)*dx+Math.cos(u.yaw)*dz)/(d||1)>.25;if((front||d<10||u.target===v)&&sees(u,v)){best=v;bd=d}}
   if(best!==u.target){u.target=best;u.aim=skill.react*(.7+Math.random()*.6)}}
  const v=u.target;
  if(v&&v.hp>0){const dx=v.x-u.x,dz=v.z-u.z,d=Math.hypot(dx,dz),want=Math.atan2(dx,dz);u.yaw+=Math.atan2(Math.sin(want-u.yaw),Math.cos(want-u.yaw))*Math.min(1,dt*14);v.spot=1.5;u.spot=Math.max(u.spot,.8);u.defusing=false;
   if((u.aim-=dt)<=0&&!u.cool&&!u.reload){if(u.mag[u.w]>0)botShoot(u,v,d);else reload(u)}return}
  const speed=5.4;
  if(duel){const e=units.find(e=>e.team!==u.team&&e.hp>0);if(e)u.moving=move(u,e.x,e.z,speed*.8,dt);return}
  if(!u.team){ // довтлогч
   if(bomb.planted){if(Math.hypot(u.x-bomb.x,u.z-bomb.z)>9)u.moving=move(u,bomb.x+u.post[0],bomb.z+u.post[1],speed,dt);else u.yaw+=dt*.8;return}
   if(!bomb.carrier){const near=units.filter(a=>!a.team&&a.hp>0&&!a.me).sort((a,b)=>Math.hypot(a.x-bomb.x,a.z-bomb.z)-Math.hypot(b.x-bomb.x,b.z-bomb.z))[0];if(near===u){u.moving=move(u,bomb.x,bomb.z,speed,dt);return}}
   const s=SITES[attackSite];if(bomb.carrier===u){if(Math.hypot(u.x-s.x,u.z-s.z)<s.r*.5){u.planting=(u.planting||0)+dt;if(u.planting>3.2)plant(u);return}u.planting=0}
   u.moving=move(u,s.x+u.post[0],s.z+u.post[1],bomb.carrier===u?speed*.92:speed,dt);if(!u.moving)u.yaw+=dt*.7}
  else{ // хамгаалагч
   if(bomb.planted){const d=Math.hypot(u.x-bomb.x,u.z-bomb.z);if(d<1.4){u.defusing=true;u.defuse=(u.defuse||0)+dt;if(u.defuse>5)defused(u)}else{u.defuse=0;u.moving=move(u,bomb.x,bomb.z,speed,dt)}return}
   u.moving=move(u,u.post[0],u.post[1],speed*.85,dt);if(!u.moving)u.yaw=MP.cyaw+Math.PI+Math.sin(clock*.6+u.post[0])*1.1}}
 function plant(u){if(bomb.planted)return;bomb.planted=true;bomb.x=u.x;bomb.z=u.z;bomb.t=40;bomb.carrier=null;bomb.site=Math.hypot(u.x-SITES[0].x,u.z-SITES[0].z)<Math.hypot(u.x-SITES[1].x,u.z-SITES[1].z)?0:1;emit('plant',bomb.site);u.money=Math.min(16000,u.money+300);u.planting=0;phase='planted';tell(`💣 Бөмбөг ${SITES[bomb.site].n} цэгт тавигдлаа! 40 секунд`,3);shout('Bomb has been planted');beep(700,1400,.5,'square',.09)}
 function defused(u){emit('defused');shout('Bomb has been defused');endRound(1,`${u.name} бөмбөгийг саармагжууллаа`)}
 // ── удирдлага ──
 const keys={},joy=q('.joy'),use=q('.use');let stick=null,look=null,firing=false,using=false,edgeT=0,auto=false;
 const grab=()=>{if(!touch)try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock()},hold=id=>{if(document.pointerLockElement!==cv)try{cv.setPointerCapture(id)}catch(e){}};
 const turn=(dx,dy,k)=>{if(zoom)k*=.35;yaw-=dx*k;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy*k))};
 const pickW=k=>{if(me.hp<=0)return;const w=k===1?me.prim:k===2?1:0;if(k===1&&!w)return;if(me.w!==w){equip(me,w);beep(600,900,.08,'triangle',.05);hud()}};
 const scope=()=>{if(me.w===5&&me.hp>0&&!me.reload)zoom=!zoom};
 function jump(){if(me.hp>0&&!me.y&&phase!=='buy'){me.vy=6.4;me.y=.001}}
 cv.oncontextmenu=e=>e.preventDefault();
 cv.onpointerdown=e=>{e.preventDefault();if(over)return;if(me.hp<=0)spec++;
  if(e.pointerType==='mouse'){if(e.button===2)return scope();if(!shop.hidden)openShop(false);grab();hold(e.pointerId);if(e.button)return;look={id:e.pointerId,x:e.clientX,y:e.clientY};firing=true;shoot();return}
  hold(e.pointerId);if(e.clientX<innerWidth*.45&&!stick){stick={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px';joy.firstChild.style.transform=''}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}};
 cv.onpointermove=e=>{if(stick&&e.pointerId===stick.id){let x=e.clientX-stick.x,y=e.clientY-stick.y,d=Math.hypot(x,y),m=Math.min(1,48/(d||1));x*=m;y*=m;stick.dx=x/48;stick.dy=y/48;joy.firstChild.style.transform=`translate(${x}px,${y}px)`}
  else if(look&&e.pointerId===look.id&&e.pointerType!=='mouse'){turn(e.clientX-look.x,e.clientY-look.y,.006);look.x=e.clientX;look.y=e.clientY}};
 cv.onpointerup=cv.onpointercancel=e=>{if(stick&&e.pointerId===stick.id){stick=null;joy.hidden=true}if(look&&e.pointerId===look.id)look=null;firing=false};
 // хулгана: товч дарахгүйгээр хөдөлгөхөд л харна
 const onMouse=e=>{if(over||!shop.hidden)return;if(document.pointerLockElement===cv){edgeT=0;return turn(e.movementX,e.movementY,.0022)}if(touch||e.target!==cv){edgeT=0;return}turn(e.movementX,e.movementY,.004);const x=e.clientX/innerWidth;edgeT=x<.04?-1:x>.96?1:0},onUp=()=>firing=false;
 const onKey=e=>{const k=e.code,down=e.type==='keydown';if(/^Shift/.test(k)){keys[k]=down;return}if(!/^(Key[WASDRFBQE]|Arrow(Up|Down|Left|Right)|Space|Digit[123])$/.test(k))return;e.preventDefault();keys[k]=down;if(!down||e.repeat)return;if(k==='KeyR')reload(me);if(k==='KeyE')takeGun();if(k==='Space')jump();if(k==='KeyB')openShop(shop.hidden);if(k==='KeyQ')pickW(me.w?3:me.prim?1:2);if(/^Digit/.test(k))pickW(+k.at(-1))};
 const onBlur=()=>{for(const k in keys)keys[k]=false;firing=false;using=false;edgeT=0};
 addEventListener('mousemove',onMouse);addEventListener('pointerup',onUp);addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('blur',onBlur);
 const fire=q('.fire');fire.onpointerdown=e=>{e.preventDefault();if(me.hp<=0)spec++;firing=true;shoot()};fire.onpointerup=fire.onpointerleave=fire.onpointercancel=()=>firing=false;fire.oncontextmenu=e=>e.preventDefault();
 use.onpointerdown=e=>{e.preventDefault();using=true};use.onpointerup=use.onpointerleave=use.onpointercancel=()=>using=false;use.oncontextmenu=e=>e.preventDefault();
 q('.jp').onpointerdown=e=>{e.preventDefault();jump()};q('.rl').onpointerdown=e=>{e.preventDefault();reload(me)};pkB.onpointerdown=e=>{e.preventDefault();takeGun()};pkB.oncontextmenu=e=>e.preventDefault();q('.zm').onpointerdown=e=>{e.preventDefault();scope()};q('.buy').onclick=e=>{e.currentTarget.blur();openShop(shop.hidden)};for(const b of el.querySelectorAll('[data-k]'))b.onpointerdown=e=>{e.preventDefault();pickW(+b.dataset.k)};
 q('.snd').onclick=e=>{shSound=!shSound;e.currentTarget.textContent=shSound?'🔊':'🔇'};
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;post.size(w,h);cam.aspect=w/h;baseFov=w<h?86:72;cam.fov=baseFov;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
 function quit(keep){if(stopped)return;stopped=true;over=true;if(R&&!keep&&room===R){R.game=null;roomLeave()}removeEventListener('mousemove',onMouse);removeEventListener('pointerup',onUp);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);unlock();post.dispose();ren.dispose();snd.music();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};
 if(R)R.game={stop:()=>quit(true),msg:hostMsg,snap,join,left};
 // ── дэлгэцийн мэдээлэл ──
 const set=(e,t)=>{if(e.textContent!==T(t))e.textContent=t},top=q('.top'),stat=q('.stat').children,ammo=q('.ammo'),clk=q('.clock'),prg=q('.prog'),buyB=q('.buy'),zm=q('.zm');
 function hud(){if(duel)for(const t of[0,1]){const n=units.find(u=>u.team===t),l=top.children[t*2].firstChild;if(n&&l.nodeValue!==n.name)l.nodeValue=n.name}set(top.children[0].querySelector('b'),String(score[0]));set(top.children[2].querySelector('b'),String(score[1]));const t=Math.max(0,Math.ceil(phase==='planted'?bomb.t:pt));set(clk.firstChild,phase==='planted'?`💣 ${t}`:`${t/60|0}:${String(t%60).padStart(2,'0')}`);set(clk.lastChild,phase==='buy'?'Буу авах':`👤${alive(0)} : ${alive(1)}👤`);clk.classList.toggle('hot',phase==='planted');
  set(stat[0],`❤ ${Math.ceil(me.hp)}`);set(stat[1],me.armor?'🦺':'—');set(stat[2],`$${me.money}`);const G=BW[me.w||0];set(ammo,me.hp<=0?'👁 Ажиглаж байна':!me.w?'🔪 Хутга':me.reload?'🔄 ...':`${G.s} ${me.mag[me.w]}/${G.mag}${bomb.carrier===me?' 💣':''}`);buyB.hidden=phase!=='buy';zm.hidden=me.w!==5||me.hp<=0}
 function radar(){const k=264/W;mm.clearRect(0,0,264,248);mm.fillStyle='#10152ee0';mm.fillRect(0,0,264,248);mm.fillStyle=MP.map;for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(open[z*W+x])mm.fillRect(x*k,z*k,k+.5,k+.5);
  const P=(x,z)=>[(x/C+W/2)*k,(z/C+H/2)*k];mm.font='900 26px Rubik,sans-serif';mm.textAlign='center';mm.textBaseline='middle';for(const s of SITES){mm.fillStyle='#a3132a';mm.fillText(s.n,...P(s.x,s.z))}
  const dot=(x,z,c,r)=>{mm.fillStyle=c;mm.beginPath();mm.arc(...P(x,z),r,0,7);mm.fill()};
  for(const u of units){if(u.hp<=0||u.me)continue;if(u.team===me.team)dot(u.x,u.z,'#2ee06a',5.5);else if(u.spot>0||duel&&phase==='live'&&pt<40)dot(u.x,u.z,'#ff3048',5.5)}
  if(!duel&&(bomb.planted||!bomb.carrier&&!me.team))dot(bomb.x,bomb.z,'#ffd43a',6+Math.sin(clock*8)*2);
  if(me.hp>0){const[a,b]=P(me.x,me.z);mm.save();mm.translate(a,b);mm.rotate(-yaw);mm.fillStyle='#fff';mm.beginPath();mm.moveTo(0,-11);mm.lineTo(7,8);mm.lineTo(-7,8);mm.fill();mm.restore()}}
 function drive(dt){
  // тоглогч
  let acting=false;use.hidden=true;
  if(me.hp>0&&!auto){turn(((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0)+edgeT)*2.2*dt,0,1);
   let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD?1:0)-(keys.KeyA?1:0);if(stick){f-=stick.dy;s+=stick.dx}if(phase==='buy')f=s=0;
   const len=Math.max(1,Math.hypot(f,s)),walkKey=keys.ShiftLeft||keys.ShiftRight,speed=(me.w===0?7.4:me.w===5?5:6.2)*(walkKey?1.35:1)*(zoom?.5:1),sin=Math.sin(yaw),cos=Math.cos(yaw),vx=(-sin*f+cos*s)/len,vz=(-cos*f-sin*s)/len;
   me.moving=Math.hypot(vx,vz)>.1;if(me.moving){if(!solid(me.x+vx*speed*dt,me.z,.4))me.x+=vx*speed*dt;if(!solid(me.x,me.z+vz*speed*dt,.4))me.z+=vz*speed*dt;walk+=dt*11}
   me.yaw=yaw+Math.PI;if(me.y>0){me.vy-=19*dt;me.y=Math.max(0,me.y+me.vy*dt)}
   // бөмбөг тавих / саармагжуулах
   const canPlant=phase==='live'&&bomb.carrier===me&&SITES.some(s=>Math.hypot(me.x-s.x,me.z-s.z)<s.r),canDefuse=phase==='planted'&&me.team===1&&Math.hypot(me.x-bomb.x,me.z-bomb.z)<2;
   if(canPlant||canDefuse){use.hidden=false;set(use,(canPlant?'💣 Барьж бөмбөг тавих':'🛠 Барьж саармагжуулах')+(touch?'':' (F)'));
    if((keys.KeyF||using)&&!me.moving){acting=true;prog+=dt;prg.hidden=false;prg.firstChild.style.width=Math.min(100,prog/(canPlant?3.2:5)*100)+'%';if(guest){}else if(canPlant&&prog>=3.2)plant(me),prog=0;else if(canDefuse&&prog>=5)defused(me),prog=0}}
   if(firing&&BW[me.w].auto&&!me.cool)shoot()}
  else if(auto&&me.hp>0){think(me,dt);yaw=me.yaw-Math.PI}
  if(!acting){prog=0;prg.hidden=true}
  if(!acting){prog=0;prg.hidden=true}}
 // ── сүлжээ: эзэн тооцоолно, зочид хөдөлгөөн, цохилтоо илгээнэ ──
 function sync(){if(!R||guest)return;R.send({t:'s',dr:drops.map(d=>[d.id,d.w,R2(d.x),R2(d.z)]),r:round,ph:phase,pt:R2(pt),sc:score,ov:over?1:0,b:[bomb.planted?1:0,R2(bomb.t),R2(bomb.x),R2(bomb.z),bomb.carrier?units.indexOf(bomb.carrier):-1,bomb.site],
   u:units.map(u=>[R2(u.x),R2(u.z),R2(u.y||0),R2(u.yaw||0),Math.ceil(u.hp),u.w||0,(u.moving?1:0)|(u.planting||u.defusing?2:0)|(u.spot>0?4:0),u.money,u.prim,u.armor?1:0,u.k,u.d,u.team,u.pid]),e:ev});ev=[]}
 const num=v=>Number.isFinite(v)?v:0;
 function hostMsg(d){const u=units.find(u=>u.pid===d.from&&!u.me);if(!u||over)return;const owns=w=>w===0||w===1||w===u.prim;
  if(d.t==='in'){if(d.r!==round||u.hp<=0)return;u.use=!!d.u;u.yaw=num(d.yaw);if(owns(d.w)&&d.w!==u.w)equip(u,d.w);
   if(phase!=='buy'){const x=num(d.x),z=num(d.z);u.moving=!!d.m;if(!isWall(x,z)){u.x=x;u.z=z}u.y=Math.max(0,Math.min(3,num(d.y)));if(u.moving)u.walk+=.75}}
  else if(d.t==='buy'){if(phase!=='buy')return;if(d.v==='armor'){if(!u.armor&&u.money>=650){u.money-=650;u.armor=true}}else{const i=+d.v;if(i>=2&&i<=5&&u.prim!==i&&u.money>=BW[i].price){u.money-=BW[i].price;u.prim=i;equip(u,i)}}}
  else if(d.t==='pick')pickup(u,d.i);
  else if(d.t==='shot'){if(u.hp>0){emit('tr',units.indexOf(u),num(d.x),num(d.y),num(d.z),u.w);remoteShot(u,num(d.x),num(d.y),num(d.z),u.w)}}
  else if(d.t==='hit'){const v=units[d.i];if(u.hp>0&&v&&v.team!==u.team&&v.hp>0&&owns(d.w)){v.spot=Math.max(v.spot,0);damage(u,v,d.head&&d.w?BW[d.w].head:BW[d.w].body,!!d.head&&!!d.w)}}}
 function remoteShot(u,x,y,z,w){if(!w)return;const a=Math.atan2(x-u.x,z-u.z);tracer(u.x+Math.sin(a)*.9,1.4+u.y,u.z+Math.cos(a)*.9,x,y,z);const near=Math.hypot(u.x-me.x,u.z-me.z);if(near<45)beep(...BW[w].snd.slice(0,2),.07,'square',.03*(1-near/50));u.spot=Math.max(u.spot||0,.6)}
 function guestStep(dt){if(!round)return;
  me.cool=Math.max(0,(me.cool||0)-dt);if(me.reload&&(me.reload-=dt)<=0){me.reload=0;me.mag[me.w]=BW[me.w].mag}
  if(phase!=='planted')pt=Math.max(0,pt-dt);else{bomb.t-=dt;if((bomb.beep=(bomb.beep||0)-dt)<=0){bomb.beep=Math.max(.12,bomb.t/40);beep(1900,1900,.05,'square',Math.max(.008,.06-Math.hypot(me.x-bomb.x,me.z-bomb.z)*.001))}}
  if(phase==='buy'&&!shop.hidden&&shop.firstChild)shop.firstChild.textContent=`🛒 $${me.money} · ${Math.ceil(pt)}с`;
  drive(dt);pickStep();
  for(const u of units){u.spot=(u.spot||0)-dt;if(u.me||u.tx===undefined)continue;const k=Math.min(1,dt*14);u.x+=(u.tx-u.x)*k;u.z+=(u.tz-u.z)*k;u.yaw+=Math.atan2(Math.sin(u.tyaw-u.yaw),Math.cos(u.tyaw-u.yaw))*k;if(u.moving)u.walk+=dt*11}
  if((sendT-=dt)<=0){sendT=1/15;R.send({t:'in',r:round,x:R2(me.x),z:R2(me.z),y:R2(me.y),yaw:R2(yaw+Math.PI),w:me.w,m:me.moving?1:0,u:keys.KeyF||using?1:0})}
  tickFx(dt);hud()}
 function snap(d){if(over)return;const fresh=d.r!==round,was={hp:me.hp,money:me.money,armor:me.armor,prim:me.prim,team:me.team};
  round=d.r;phase=d.ph;pt=d.pt;[score[0],score[1]]=d.sc;const[pl,bt,bx,bz,car,site]=d.b;Object.assign(bomb,{planted:!!pl,t:bt,x:bx,z:bz,carrier:units[car]||null,site});
  d.u.forEach((a,i)=>{const u=units[i],[x,z,y,ya,hp,w,f,money,prim,armor,k,dd,team,pid]=a,died=u.hp>0&&hp<=0;u.team=team;u.pid=pid;u.hp=hp;u.money=money;u.prim=prim;u.armor=!!armor;u.k=k;u.d=dd;
   if(u.me){if(fresh){u.x=x;u.z=z;u.y=0;u.vy=0}return}
   u.tx=x;u.tz=z;u.tyaw=ya;u.y=y;u.moving=!!(f&1);u.planting=f&2?1:0;u.spot=f&4?.5:0;u.walk||=0;
   if(fresh||!u.m){if(u.m)scene.remove(u.m.g);u.m=soldier(team,team===me.team,u.name);u.x=x;u.z=z;u.yaw=ya;u.w=-1}
   if(u.w!==w)equip(u,w);if(hp<=0){u.m.g.rotation.set(-1.52,u.yaw,0,'YXZ');u.m.g.position.set(u.x,.25,u.z)}});
  if(me.team!==was.team){side=me.team;buildVm()}
  if(fresh){streak=0;me.mag=BW.map(g=>g.mag);me.cool=0;me.reload=0;me.w=-1;equip(me,me.prim||1);yaw=me.team?MP.cyaw:MP.tyaw;pitch=0;spec=0;prog=0;openShop(phase==='buy');
   tell(goal(),3.5)}
  else{if(me.prim!==was.prim&&me.prim){me.mag[me.prim]=BW[me.prim].mag;equip(me,me.prim)}if(!shop.hidden&&(me.money!==was.money||me.armor!==was.armor||me.prim!==was.prim))drawShop();
   if(me.hp>0&&me.hp<was.hp){redT=.3;beep(140,70,.12,'square',.07)}}
  for(const o of[...drops])if(!d.dr.some(a=>a[0]===o.id))delDrop(o);for(const[id,w,x,z]of d.dr)if(!drops.some(o=>o.id===id))addDrop(id,w,x,z);
  if(phase!=='buy'&&!shop.hidden)openShop(false);
  for(const[t,...a]of d.e){
   if(t==='kill'){const[i,j,head]=a;feedAdd(units[i],units[j],head);if(units[i]===me)cheer();if(units[j]===me){zoom=false;tell('💀 Чи унлаа — багаа ажиглаж байна',2.5)}}
   else if(t==='tr'){const[i,x,y,z,w]=a;if(units[i]!==me)remoteShot(units[i],x,y,z,w)}
   else if(t==='end'){const[w,why]=a;tell(`${verdict(w)} — ${why}`,3.8);beep(w===me.team?500:300,w===me.team?1200:90,.6,'triangle',.1)}
   else if(t==='plant'){tell(`💣 Бөмбөг ${SITES[a[0]].n} цэгт тавигдлаа! 40 секунд`,3);shout('Bomb has been planted')}
   else if(t==='defused')shout('Bomb has been defused');
   else if(t==='boom'){puff(bomb.x,1,bomb.z,'#ffb020',60);GFX.fx.boom(bomb.x,bomb.z);shake=1;beep(120,25,1.4,'sawtooth',.2)}
   else if(t==='live'){tell('▶ Тулалдаан эхэллээ!',1.2);beep(500,900,.25,'triangle',.08)}
   else if(t==='over')finish()}
  hud()}
 // тоглолтын дундуур орох, гарах (эзэн)
 function join(p){if(!units.some(u=>!u.me&&!u.pid))return R.send({t:'full',to:p.id});const team=units.filter(u=>u.pid&&!u.team).length<=units.filter(u=>u.pid&&u.team).length?0:1;const free=units.find(u=>!u.me&&!u.pid&&u.team===team)||units.find(u=>!u.me&&!u.pid);if(!free)return;free.pid=p.id;free.name=p.name;free.use=false;free.prog=0;
  scene.remove(free.m.g);free.m=soldier(free.team,free.team===me.team,free.name);equip(free,free.w);if(free.hp<=0)free.m.g.position.y=-9;
  R.send({t:'start',to:p.id,map:mapId,level,slots:units.map(u=>({pid:u.me?R.id:u.pid,name:u.name,team:u.team}))});tell(`👤 ${p.name} орж ирлээ`,2)}
 function left(id){const u=units.find(u=>u.pid===id&&!u.me);if(!u)return;tell(`👋 ${u.name} гарлаа — оронд нь бот`,2);u.pid=0;u.use=false;u.prog=0;u.target=null;u.planting=0;u.defusing=false}
 // ── давталт ──
 function step(dt){if(over)return;clock+=dt;if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';
  if(guest)return guestStep(dt);
  if(phase!=='planted')pt-=dt;
  if(phase==='buy'){if(!shop.hidden){const h=shop.firstChild;if(h)h.textContent=`🛒 $${me.money} · ${Math.max(0,Math.ceil(pt))}с`}if(pt<=0){phase='live';pt=duel?60:115;emit('live');openShop(false);tell('▶ Тулалдаан эхэллээ!',1.2);beep(500,900,.25,'triangle',.08)}}
  else if(phase==='end'&&pt<=0){if(score[0]>=7||score[1]>=7)return finish();return newRound()}
  for(const u of units){u.cool=Math.max(0,(u.cool||0)-dt);u.spot-=dt;if(u.reload&&(u.reload-=dt)<=0){u.reload=0;u.mag[u.w]=BW[u.w].mag}}
  drive(dt);pickStep();
  // бусад тоглогчийн бөмбөг тавих / саармагжуулах
  for(const u of units){if(!u.pid||u.me)continue;const can=u.hp>0&&u.use&&!u.moving&&(phase==='live'&&bomb.carrier===u&&SITES.some(s=>Math.hypot(u.x-s.x,u.z-s.z)<s.r)?3.2:phase==='planted'&&u.team===1&&Math.hypot(u.x-bomb.x,u.z-bomb.z)<2?5:0);
   u.prog=can?u.prog+dt:0;u.planting=can===3.2?1:0;u.defusing=can===5;if(can&&u.prog>=can){u.prog=0;can===5?defused(u):plant(u)}}
  for(const u of units)if(!u.me&&!u.pid)think(u,dt);
  if(!duel&&!bomb.planted&&!bomb.carrier&&(phase==='live')){const u=units.find(u=>!u.team&&u.hp>0&&Math.hypot(u.x-bomb.x,u.z-bomb.z)<1.6);if(u){bomb.carrier=u;if(u.me)tell('💣 Бөмбөгийг авлаа',1.5)}}

  // раунд дуусах
  if(phase==='planted'){bomb.t-=dt;const beat=Math.max(.12,bomb.t/40);if((bomb.beep=(bomb.beep||0)-dt)<=0){bomb.beep=beat;const d=Math.hypot(me.x-bomb.x,me.z-bomb.z);beep(1900,1900,.05,'square',Math.max(.008,.06-d*.001))}
   if(bomb.t<=0){puff(bomb.x,1,bomb.z,'#ffb020',60);GFX.fx.boom(bomb.x,bomb.z);shake=1;beep(120,25,1.4,'sawtooth',.2);emit('boom');for(const u of units){const d=Math.hypot(u.x-bomb.x,u.z-bomb.z);if(u.hp>0&&d<16){u.hp=0;u.d++;if(u.m)u.m.g.rotation.set(-1.52,u.yaw,0,'YXZ')}}endRound(0,'Бөмбөг дэлбэрлээ')}else if(!alive(1))endRound(0,'Хамгаалагчид бүгд унав')}
  else if(phase==='live'){if(duel){const[a,b]=[0,1].map(t=>units.find(u=>u.team===t));if(!a.hp||!b.hp)endRound(a.hp?0:1,`${(a.hp?a:b).name} унагалаа`);else if(pt<=0)endRound(a.hp===b.hp?-1:a.hp>b.hp?0:1,'Цаг дууслаа')}
   else if(!alive(0))endRound(1,'Довтлогчид бүгд унав');else if(!alive(1))endRound(0,'Хамгаалагчид бүгд унав');else if(pt<=0)endRound(1,'Цаг дууслаа')}
  tickFx(dt);
  if(R&&(sendT-=dt)<=0){sendT=1/15;sync()}
  hud()}
 function tickFx(dt){fx=fx.filter(o=>{o.t-=dt;if(o.v){o.v[1]-=12*dt;o.o.position.x+=o.v[0]*dt;o.o.position.y=Math.max(.05,o.o.position.y+o.v[1]*dt);o.o.position.z+=o.v[2]*dt}if(o.t>0)return true;scene.remove(o.o);if(!o.v){o.o.geometry.dispose();o.o.material.dispose()}return false})}
 function draw(dt){GFX.tick(dt,cam,clock);shake=Math.max(0,shake-dt*.9);recoil=Math.max(0,recoil-dt*7);flashT-=dt;redT-=dt;hitT-=dt;flash.intensity=flashT>0?14:0;muz.visible=flashT>0&&me.hp>0&&!zoom;if(muz.visible){muz.material.rotation=Math.random()*6;muz.scale.setScalar(.14+Math.random()*.08);muz.position.set(vm.position.x,vm.position.y+.03,-.55-BW[me.w].len*.65)}red.style.opacity=redT>0?.75:0;cross.classList.toggle('hit',hitT>0);
  for(const u of units){if(u.me||!u.m||u.hp<=0)continue;u.m.g.position.set(u.x,0,u.z);u.m.g.rotation.set(0,u.yaw,0,'YXZ');const s=u.moving?Math.sin(u.walk):0,c=u.defusing||u.planting?-.35:0;u.m.legs[0].rotation.x=s*.7;u.m.legs[1].rotation.x=-s*.7;u.m.g.position.y=c}
  bomb.mesh.visible=!duel&&(bomb.planted||!bomb.carrier&&phase!=='buy');bomb.mesh.position.set(bomb.x,0,bomb.z);bomb.mesh.userData.led.visible=clock*(bomb.planted?Math.max(2,30-bomb.t):2)%2<1;
  const alive_=me.hp>0;vm.visible=alive_&&!zoom;
  if(alive_){const bob=me.moving?Math.sin(walk)*.012:0;const breathe=Math.sin(clock*1.8)*.004;vm.position.set((cam.aspect<1?.11:.23)+bob+breathe*.5,breathe+(cam.aspect<1?-.23:-.2)+Math.abs(bob)-(me.reload?.14:0)-(prog?.3:0),-.52+recoil*.07);vm.rotation.set(recoil*.09+(me.reload?-.7:0)-(!me.w&&recoil?1:0)*recoil*.6,0,0);
   cam.position.set(me.x,1.7+me.y+(me.moving?Math.abs(Math.sin(walk))*.04:0),me.z);cam.rotation.set(pitch+recoil*.006,yaw,(keys.KeyA?.006:0)-(keys.KeyD?.006:0))}
  else{const mates=units.filter(u=>u.team===me.team&&u.hp>0);const u=mates[spec%(mates.length||1)];if(u){let d=3.4;const bx=-Math.sin(u.yaw),bz=-Math.cos(u.yaw);while(d>.4&&isWall(u.x+bx*d,u.z+bz*d))d-=.3;cam.position.set(u.x+bx*d,3,u.z+bz*d);cam.rotation.set(-.28,u.yaw+Math.PI,0)}else{cam.position.set(bomb.planted?bomb.x:0,bomb.planted?18:70,(bomb.planted?bomb.z:0)+(bomb.planted?12:40));cam.rotation.set(bomb.planted?-1:-1.05,0,0)}}
  if(shake>0){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.4}
  const fov=zoom?22:baseFov;if(Math.abs(cam.fov-fov)>.1){cam.fov+=(fov-cam.fov)*Math.min(1,dt*16);cam.updateProjectionMatrix()}q('.scope').hidden=!zoom;radar();post.render(scene,cam)}
 if(guest)equip(me,1);else newRound();
 el.sim={net,drops:()=>drops,take:takeGun,damage,MP,walls:open,me,units,bomb,boxes,SITES,solid,sees,toward,shoot,buy:i=>shop.querySelector(`[data-b="${i}"]`)?.click(),skip:()=>{pt=0},auto:v=>auto=v,keys,look:(y,p)=>{yaw=y;pitch=p},state:()=>({round,phase,score:[...score],hp:Math.round(me.hp),money:me.money,alive:[alive(0),alive(1)],planted:bomb.planted,over}),run:s=>{for(let i=0;i<s*30&&!over;i++)step(1/30)},draw:()=>draw(.016),force:endRound};
 let last=performance.now();
 function frame(now){if(!el.isConnected||$('mini').hidden||$('home').hidden)return quit();requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,now-last)/1000);last=now;post.pace(dt*1000);step(dt);draw(dt)}
 requestAnimationFrame(frame)}
