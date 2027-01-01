// 🎨 Блок Арена: тэнгэр, гэрэл, сүүдэр, зураг, чимэглэл, эффект
function arenaGfx(T,scene,ren,level){
// 0 = өдөр, 1 = нар жаргах, 2 = шөнө
const S=[{top:'#2f7fe8',mid:'#8fd0ff',low:'#e6f7ff',sun:'#fff6c8',light:'#fff1d0',li:2.3,amb:1.5,gnd:'#6f8a5a',cloud:'#ffffff'},
 {top:'#3b2a78',mid:'#ff7e8a',low:'#ffd08a',sun:'#ffe08a',light:'#ffb070',li:2.7,amb:1.8,gnd:'#7a4a5a',cloud:'#ffd2c4'},
 {top:'#050a24',mid:'#1a2a66',low:'#3c4f9a',sun:'#eef3ff',light:'#a8bfff',li:1.5,amb:1.7,gnd:'#2a2f55',cloud:'#6a76b0'}][level];
let seed=31;const R=()=>(seed=seed*16807%2147483647)/2147483647;
const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const pix=t=>{t.magFilter=T.NearestFilter;return t};
// --- тэнгэр
scene.background=null;scene.fog=new T.Fog(S.low,34,90);
const sky=new T.Mesh(new T.SphereGeometry(95,24,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false,depthWrite:false,map:canvas(4,256,g=>{const l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,S.top);l.addColorStop(.38,S.mid);l.addColorStop(.52,S.low);l.addColorStop(.62,S.mid);l.addColorStop(1,S.top);g.fillStyle=l;g.fillRect(0,0,4,256)})}));sky.renderOrder=-2;scene.add(sky);
const glow=(color,size,core)=>{const s=new T.Sprite(new T.SpriteMaterial({fog:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,map:canvas(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,color);r.addColorStop(core,color);r.addColorStop(core+.04,color+'66');r.addColorStop(1,color+'00');g.fillStyle=r;g.fillRect(0,0,128,128)})}));s.scale.setScalar(size);return s};
const sunPos=new T.Vector3(...[[30,55,20],[55,20,-45],[-35,45,-45]][level]);
const orb=glow(S.sun,level===2?16:28,level===2?.22:.18);orb.position.copy(sunPos).setLength(85);scene.add(orb);
if(level){const p=[];for(let i=0;i<(level===2?500:90);i++){const a=R()*6.283,y=.15+R()*.85,r=Math.sqrt(1-y*y);p.push(Math.cos(a)*r*90,y*90,Math.sin(a)*r*90)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));scene.add(new T.Points(g,new T.PointsMaterial({color:'#fff',size:1.6,sizeAttenuation:false,fog:false})))}
// --- блокон үүл: дээр ба арлын доор
const box=new T.BoxGeometry(1,1,1),clouds=[],cm=new T.MeshBasicMaterial({color:S.cloud,transparent:true,opacity:.85});
for(let i=0;i<34;i++){const g=new T.Group(),low=i>=14;for(let k=0;k<4;k++){const m=new T.Mesh(box,cm);m.scale.set(4+R()*6,low?1.6:1.2,3+R()*5);m.position.set(R()*7-3.5,R()*.8,R()*5-2.5);g.add(m)}g.position.set(R()*120-60,low?-18-R()*6:24+R()*10,R()*120-60);scene.add(g);clouds.push(g)}
// --- гэрэл, сүүдэр
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
scene.add(new T.HemisphereLight(S.low,S.gnd,S.amb));
const sun=new T.DirectionalLight(S.light,S.li);sun.position.copy(sunPos).setLength(40);sun.castShadow=true;const sc=sun.shadow.camera;sc.left=sc.bottom=-24;sc.right=sc.top=24;sc.far=90;sun.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?1024:1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun);
// --- блокын зураг 32×32: толбо, ирмэгийн гэрэл сүүдэр
const tex=(base,spots,extra)=>new T.MeshLambertMaterial({map:pix(canvas(32,32,g=>{g.fillStyle=base;g.fillRect(0,0,32,32);for(let i=0;i<190;i++){g.fillStyle=spots[i%spots.length];g.fillRect(R()*32|0,R()*32|0,1+(R()*3|0),1+(R()*2|0))}extra?.(g);
  g.fillStyle='#ffffff30';g.fillRect(0,0,32,1);g.fillRect(0,0,1,32);g.fillStyle='#00000033';g.fillRect(0,31,32,1);g.fillRect(31,0,1,32)}))});
const soil=['#754a2a','#9c6a42','#6a4022','#a97a50'];
const dirt=tex('#8a5a36',soil),grass=tex('#5cc247',['#4cae3a','#73d658','#48a436','#8ae06a']),
 side=tex('#8a5a36',soil,g=>{for(let x=0;x<32;x++){const h=7+(R()*6|0);g.fillStyle='#5cc247';g.fillRect(x,0,1,h);g.fillStyle='#3f962f';g.fillRect(x,h,1,2)}}),
 stone=tex('#8f939c',['#7b7f88','#a6aab4','#6f737c'],g=>{g.strokeStyle='#5f636c';g.lineWidth=1;for(const[x,y,w,h]of[[2,3,13,9],[17,2,12,12],[3,16,10,13],[16,18,13,10]])g.strokeRect(x+.5,y+.5,w,h)}),
 wood=tex('#6e4a28',['#5a3a1e','#80592f'],g=>{g.fillStyle='#4a2f16';for(let x=3;x<32;x+=7)g.fillRect(x,0,2,32)}),
 leaf=tex(level===1?'#d8663a':'#2f8f3f',level===1?['#b84a28','#f08a48','#ffb060']:['#247032','#46ad52','#62c766','#1d5c2a']),
 plank=tex('#dcae60',['#c6974b','#eabf78'],g=>{g.fillStyle='#8a6532';for(const y of[7,15,23,31])g.fillRect(0,y,32,1);for(const[x,y]of[[8,0],[22,8],[12,16],[26,24]])g.fillRect(x,y,1,8)});
const mats=[[side,side,grass,dirt,side,side],dirt,stone,wood,leaf,plank];
// --- дэлхийн тор: харагдах нүүр бүрийг зурж, булангийн сүүдэр (AO) шингээнэ
const W=[grass,side,dirt,stone,wood,leaf,plank].map(m=>{const c=m.clone();c.vertexColors=true;return c});
const FACES=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
const chunks=W.map(m=>{const o=new T.Mesh(new T.BufferGeometry(),m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o);return o});
const CORN=[[-1,-1],[1,-1],[1,1],[-1,1]],AO=[.5,.68,.85,1];
function mesh(blocks){const out=W.map(()=>({p:[],n:[],u:[],c:[],i:[]})),has=(x,y,z)=>blocks.has(x+','+y+','+z);
 for(const[k,t]of blocks){const[x,y,z]=k.split(',').map(Number),h=Math.abs(Math.sin(x*12.9+y*4.1+z*78.2)*43758)%1,v=(.9+h*.14)*(y<0?Math.max(.55,1+y*.06):1);
  for(let f=0;f<6;f++){const[N,U,V]=FACES[f],ax=x+N[0],ay=y+N[1],az=z+N[2];if(has(ax,ay,az))continue;
   const m=out[t===0?(f===2?0:f===3?2:1):t+1],base=m.p.length/3,ao=[];
   for(const[su,sv]of CORN){const s1=has(ax+U[0]*su,ay+U[1]*su,az+U[2]*su),s2=has(ax+V[0]*sv,ay+V[1]*sv,az+V[2]*sv),c=has(ax+U[0]*su+V[0]*sv,ay+U[1]*su+V[1]*sv,az+U[2]*su+V[2]*sv),l=s1&&s2?0:3-s1-s2-c;ao.push(l);
    m.p.push(x+(N[0]+U[0]*su+V[0]*sv)/2,y+(N[1]+U[1]*su+V[1]*sv)/2,z+(N[2]+U[2]*su+V[2]*sv)/2);m.n.push(...N);m.u.push((su+1)/2,(sv+1)/2);const b=v*AO[l];m.c.push(b,b,b)}
   m.i.push(...(ao[0]+ao[2]<ao[1]+ao[3]?[1,2,3,1,3,0]:[0,1,2,0,2,3]).map(i=>base+i))}}
 out.forEach((m,i)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(m.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(m.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(m.u,2));g.setAttribute('color',new T.Float32BufferAttribute(m.c,3));g.setIndex(m.i);chunks[i].geometry.dispose();chunks[i].geometry=g})}
// --- хүрхрээ: арлын захаас урсах ус, цацрал
const water=canvas(32,64,g=>{g.fillStyle='#4fb6ff';g.fillRect(0,0,32,64);for(let i=0;i<70;i++){g.fillStyle=['#8fd6ff','#d8f4ff','#2f98ee'][i%3];g.fillRect(R()*32|0,R()*64|0,1+(R()*2|0),4+(R()*10|0))}});water.wrapS=water.wrapT=T.RepeatWrapping;water.repeat.set(1,3);pix(water);
const wm=new T.MeshBasicMaterial({map:water,transparent:true,opacity:level===2?.6:.85,side:T.DoubleSide,color:['#ffffff','#ffd0c0','#8fa6ff'][level]});
const falls=[[15.6,3,1,0],[-15.6,-3,-1,0],[4,-15.6,0,-1],[-4,15.6,0,1]];
for(const[x,z,dx,dz]of falls){const w=new T.Mesh(new T.PlaneGeometry(2,16),wm);w.position.set(x,-7.6,z);if(dx)w.rotation.y=Math.PI/2;scene.add(w);const top=new T.Mesh(new T.PlaneGeometry(2,1.6),wm);top.rotation.x=-Math.PI/2;top.position.set(x-dx*.8,.52,z-dz*.8);if(dx)top.rotation.z=Math.PI/2;scene.add(top)}
let mist=0;
// --- эрвээхэй, шувуу
const wing=(color,s)=>{const g=new T.Group();for(const k of[-1,1]){const p=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(s,s*.75),new T.MeshBasicMaterial({color,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.x=k*s/2;p.add(m);g.add(p)}scene.add(g);return g};
const flyers=[...Array(level===2?0:9)].map((_,i)=>({g:wing(['#ffd43a','#ff7ac6','#7fe0ff','#ffffff'][i%4],.13),cx:R()*20-10,cz:R()*20-10,r:1+R()*3,h:1.2+R()*1.6,s:.5+R()*.6,o:R()*6,flap:16}));
for(let i=0;i<7;i++)flyers.push({g:wing('#2a2440',.6),cx:i*3-9,cz:-6+i,r:26+i*2,h:13+i%3,s:.12+R()*.04,o:i*.25,flap:6});
// --- өвс, цэцэг: хөндлөн хоёр хавтгай
const cross=(()=>{const g=new T.BufferGeometry(),p=[],uv=[],ix=[];[[1,0],[0,1]].forEach(([x,z],k)=>{p.push(-.5*x,0,-.5*z,.5*x,0,.5*z,.5*x,1,.5*z,-.5*x,1,-.5*z);uv.push(0,0,1,0,1,1,0,1);const o=k*4;ix.push(o,o+1,o+2,o,o+2,o+3)});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();for(let i=0;i<8;i++)g.attributes.normal.setXYZ(i,0,1,0);return g})();
const plant=petal=>new T.MeshBasicMaterial({alphaTest:.5,side:T.DoubleSide,color:['#f4f4f4','#d9b09a','#5d6aa8'][level],map:pix(canvas(16,16,g=>{if(!petal)for(let x=1;x<15;x+=2){const h=5+(R()*9|0);g.fillStyle=R()<.5?'#7ee05c':'#54bb3c';g.fillRect(x,16-h,1,h)}else{g.fillStyle='#3f9a30';g.fillRect(7,7,2,9);g.fillRect(5,11,2,1);g.fillStyle=petal;g.fillRect(5,3,6,4);g.fillRect(6,2,4,6);g.fillStyle='#ffe14d';g.fillRect(7,4,2,2)}}))});
const DEC=[[null,200],['#ff4d6d',30],['#ffffff',30],['#a86bff',24]].map(([c,n])=>{const m=new T.InstancedMesh(cross,plant(c),n);m.count=0;m.frustumCulled=false;scene.add(m);return m});
let spots=[];
function decorate(blocks){seed=57;spots=[];const cells=[...blocks].filter(([k,t])=>t===0).map(([k])=>k.split(',').map(Number)).filter(([x,y,z])=>!blocks.has(x+','+(y+1)+','+z));
 const M=new T.Matrix4(),n=[0,0,0,0];for(const[x,y,z]of cells){const roll=R();let i=roll<.2?0:roll<.225?1:roll<.25?2:roll<.27?3:-1;if(i<0||n[i]>=DEC[i].instanceMatrix.count)continue;const s=i?.5:.22+R()*.18;spots.push({i,at:n[i],x,y,z});M.makeScale(.7,s,.7).setPosition(x+R()*.3-.15,y+.5,z+R()*.3-.15);DEC[i].setMatrixAt(n[i]++,M)}
 DEC.forEach((m,i)=>{m.count=n[i];m.instanceMatrix.needsUpdate=true})}
const zero=new T.Matrix4().makeScale(0,0,0);
// доорх блок алга болсон, дээр нь блок тавьсан бол өвсийг нуух
function prune(blocks){spots=spots.filter(p=>{if(blocks.has(p.x+','+p.y+','+p.z)&&!blocks.has(p.x+','+(p.y+1)+','+p.z))return true;DEC[p.i].setMatrixAt(p.at,zero);DEC[p.i].instanceMatrix.needsUpdate=true;return false})}
// --- бамбар, туг, хөвдөг жижиг арлууд
const flames=[],flags=[];
const solidBox=(w,h,d,c,x,y,z,par=scene)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.castShadow=true;par.add(m);return m};
for(const[x,z,c]of[[-6,11,'#3d8bff'],[6,11,'#3d8bff'],[-6,-11,'#ff3d5e'],[6,-11,'#ff3d5e']]){
 solidBox(.14,1.7,.14,'#5a3a1e',x,1.35,z);const f=new T.Mesh(new T.BoxGeometry(.24,.28,.24),new T.MeshBasicMaterial({color:'#ffb52e'}));f.position.set(x,2.35,z);scene.add(f);const h=glow('#ffa030',level?3.2:1.4,.06);h.position.copy(f.position);scene.add(h);flames.push({f,h,x,z,base:h.scale.x});
 if(level){const l=new T.PointLight('#ff9a3c',level===2?14:7,11,1.6);l.position.set(x,2.5,z);scene.add(l)}
 const px=x+(x<0?-2:2);solidBox(.12,3.4,.12,'#d9d9e6',px,2.2,z);const fl=new T.Mesh(new T.PlaneGeometry(1.5,.9,8,1),new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));fl.position.set(px+.8,3.4,z);fl.castShadow=true;scene.add(fl);flags.push({fl,base:Float32Array.from(fl.geometry.attributes.position.array)})}
const isles=[];
for(const[x,y,z,r]of[[-34,3,-18,4],[30,-4,-30,5],[38,6,14,3],[-28,-6,30,4],[4,9,-46,3]]){const g=new T.Group(),add=(w,h,yy,mat)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,w),mat);m.position.y=yy;g.add(m)};add(r*2,1,0,mats[0]);add(r*1.5,1.4,-1.1,dirt);add(r*.9,1.6,-2.5,stone);add(r*.4,1.6,-4,stone);add(.7,2.2,1.5,wood);add(2.4,1.6,3,leaf);g.position.set(x,y,z);scene.add(g);isles.push({g,y})}
// --- тоосонцор
const parts=[];for(let i=0;i<220;i++){const m=new T.Mesh(box,new T.MeshBasicMaterial({color:'#fff'}));m.visible=false;scene.add(m);parts.push({m,v:new T.Vector3(),life:0})}
let next=0;
function burst(x,y,z,colors,n=12,power=3,size=.11,grav=12){for(let i=0;i<n;i++){const p=parts[next=(next+1)%parts.length];p.m.visible=true;p.m.position.set(x,y,z);p.m.material.color.set(colors[i%colors.length]);p.m.scale.setScalar(size*(.6+Math.random()*.8));p.v.set(Math.random()-.5,Math.random()*.9,Math.random()-.5).multiplyScalar(power*2);p.life=.4+Math.random()*.5;p.g=grav}}
// агаарт хөвөх гэрэлт тоос / гал цох
const mote=new T.BufferGeometry(),mp=new Float32Array(360);for(let i=0;i<120;i++)mp.set([Math.random()*28-14,.8+Math.random()*5,Math.random()*28-14],i*3);mote.setAttribute('position',new T.BufferAttribute(mp,3));
const motes=new T.Points(mote,new T.PointsMaterial({color:level===2?'#d8ff6a':level?'#ffd9a0':'#ffffff',size:level===2?.11:.05,transparent:true,opacity:level?.9:.6}));scene.add(motes);
let t=0;
function update(dt,eye){t+=dt;sky.position.copy(eye);
 for(const c of clouds){c.position.x+=dt*(c.position.y<0?.5:.9);if(c.position.x>65)c.position.x=-65}
 for(const{f,h,base}of flames){const k=1+Math.sin(t*13+f.position.x)*.12+Math.sin(t*29+f.position.z)*.08;f.scale.setScalar(k);h.scale.setScalar(base*k)}
 for(const{fl,base}of flags){const a=fl.geometry.attributes.position;for(let i=0;i<a.count;i++){const u=(base[i*3]+.75)/1.5;a.setZ(i,Math.sin(t*5-u*5)*.18*u)}a.needsUpdate=true;fl.geometry.computeVertexNormals()}
 isles.forEach((s,i)=>s.g.position.y=s.y+Math.sin(t*.5+i*2)*.6);
 water.offset.y+=dt*1.3;if((mist-=dt)<=0){mist=.09;const[x,z,dx,dz]=falls[Math.random()*4|0];burst(x+(dz?Math.random()*2-1:dx*.2),.3-Math.random()*.8,z+(dx?Math.random()*2-1:dz*.2),['#d8f4ff','#8fd6ff'],1,.5,.12,5)}
 for(const f of flyers){const a=t*f.s+f.o,x=f.cx+Math.cos(a)*f.r,z=f.cz+Math.sin(a)*f.r;f.g.position.set(x,f.h+Math.sin(t*2+f.o*3)*.25,z);f.g.rotation.y=-a;const k=Math.sin(t*f.flap+f.o*5)*.9;f.g.children[0].rotation.z=-k;f.g.children[1].rotation.z=k}
motes.rotation.y=t*.03;motes.position.y=Math.sin(t*.7)*.25;
 for(const p of parts)if(p.life>0){p.life-=dt;p.v.y-=p.g*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=dt*6;p.m.rotation.y+=dt*4;if(p.life<=0)p.m.visible=false}}
return{plank,box,mesh,update,burst,decorate,prune,glow,canvas}}
