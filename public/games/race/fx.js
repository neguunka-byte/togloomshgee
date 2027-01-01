// Говийн Уралдааны гоёл: машины загвар, тэнгэр, орчин, гэрлийн туяа (bloom), оч салют, хөгжим
function raceGfx(T){
const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const glow=canvas(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'#ffffffaa');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
const L=(c,o)=>new T.MeshLambertMaterial({color:c,...o});
const lit=(c,k=3)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)});// k>1 бол туяарна
const sprite=(color,s,x,y,z,par,k=1.6)=>{const o=new T.Sprite(new T.SpriteMaterial({map:glow,color:new T.Color(color).multiplyScalar(k),blending:T.AdditiveBlending,depthWrite:false}));o.scale.setScalar(s);o.position.set(x,y,z);par.add(o);return o};
const mesh=(geo,mat,x,y,z,par,shadow=true)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=shadow;par.add(o);return o};

// ---------- машины тусгалд зориулсан орчин
function envMap(ren,sky){const s=new T.Scene();s.add(new T.Mesh(new T.SphereGeometry(40,24,16),new T.MeshBasicMaterial({side:T.BackSide,map:canvas(8,128,g=>{const l=g.createLinearGradient(0,0,0,128);l.addColorStop(0,sky[0]);l.addColorStop(.48,sky[1]);l.addColorStop(.52,'#6a5238');l.addColorStop(1,'#241c14');g.fillStyle=l;g.fillRect(0,0,8,128)})})));
 for(const[x,y,z,w]of[[0,30,0,26],[30,12,10,8],[-28,14,-16,10]]){const p=new T.Mesh(new T.PlaneGeometry(w,w/3),lit('#ffffff',4));p.position.set(x,y,z);p.lookAt(0,0,0);s.add(p)}
 const g=new T.PMREMGenerator(ren),rt=g.fromScene(s,.04);g.dispose();return rt.texture}

// ---------- машин
function car(color,env,night){const g=new T.Group(),body=new T.Group();g.add(body);
 const paint=new T.MeshPhysicalMaterial({color,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.08,envMap:env,envMapIntensity:1.2});
 const dark=new T.MeshStandardMaterial({color:'#121219',metalness:.4,roughness:.55,envMap:env}),glass=new T.MeshPhysicalMaterial({color:'#0b1630',metalness:.9,roughness:.05,envMap:env,envMapIntensity:1.6}),chrome=new T.MeshStandardMaterial({color:'#dfe5f2',metalness:1,roughness:.18,envMap:env}),white=new T.MeshStandardMaterial({color:'#fff',roughness:.35,envMap:env});
 // хажуугийн дүрсийг шахаж гаргана: [z,y] цэгүүд
 const side=(pts,w,mat,bev=.1)=>{const s=new T.Shape();pts.forEach(([z,y],i)=>s[i?'lineTo':'moveTo'](z,y));const geo=new T.ExtrudeGeometry(s,{depth:w-bev*2,bevelThickness:bev,bevelSize:bev,bevelSegments:3,curveSegments:6});geo.rotateY(-Math.PI/2);geo.translate((w-bev*2)/2,0,0);return mesh(geo,mat,0,0,0,body)};
 side([[-2.05,.5],[2.0,.5],[2.18,.66],[2.1,.84],[1.1,1.04],[.55,1.08],[-1.3,1.12],[-2.1,1.04],[-2.14,.7]],1.95,paint,.14);
 side([[-1.35,1.1],[-.85,1.55],[-.1,1.6],[.75,1.08]],1.52,glass,.1);
 side([[-.86,1.57],[-.74,1.66],[-.16,1.69],[.06,1.59]],1.3,paint,.05);
 const bx=(w,h,d,m,x,y,z,ry=0)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,x,y,z,body);o.rotation.y=ry;return o};
 for(const s of[-.22,.22]){bx(.2,.03,1.15,white,s,1.2,1.35).rotation.x=.17;bx(.2,.03,.62,white,s,1.75,-.46)}
 for(const s of[-1,1]){bx(.12,.2,2.5,dark,s*.99,.52,0);bx(.34,.14,.22,paint,s*1.08,1.2,.55);bx(.08,.42,.22,dark,s*.72,1.28,-1.9);bx(.06,.3,.5,dark,s*1.18,1.56,-1.95);
  for(const z of[1.35,-1.35])bx(.5,.16,1.14,paint,s*1.04,1.06,z)}
 bx(2.35,.09,.52,paint,0,1.52,-1.98).rotation.x=-.12;bx(1.9,.14,.34,dark,0,.47,2.2);bx(1.8,.2,.3,dark,0,.52,-2.2);bx(.9,.16,.05,dark,0,.72,2.2);
 for(const s of[-.68,.68]){bx(.48,.13,.08,lit('#fff3c0',night?2.4:1.1),s,.82,2.17,s*.12);bx(.56,.11,.06,lit('#ff1830',night?2.2:1),s,.88,-2.22);
  mesh(new T.CylinderGeometry(.11,.13,.3,10).rotateX(Math.PI/2),chrome,s*.7,.6,-2.3,body);if(night){sprite('#fff3c0',1.3,s,.82,2.4,body,.9);sprite('#ff1830',.8,s,.88,-2.4,body,.8)}}
 bx(1.1,.07,.04,lit('#ff1830',1),0,.88,-2.23);
 // дугуй: дугуйн резин, мөнгөлөг 5 хигээстэй обуд
 const tire=new T.CylinderGeometry(.52,.52,.46,24).rotateZ(Math.PI/2),lip=new T.TorusGeometry(.33,.045,8,20).rotateY(Math.PI/2),hub=new T.CylinderGeometry(.11,.11,.52,10).rotateZ(Math.PI/2),spoke=new T.BoxGeometry(.49,.62,.09),disc=new T.CylinderGeometry(.31,.31,.47,18).rotateZ(Math.PI/2),wheels=[];
 for(const[x,z]of[[-1.1,1.35],[1.1,1.35],[-1.1,-1.35],[1.1,-1.35]]){const w=new T.Group(),spin=new T.Group();w.position.set(x,.52,z);mesh(tire,dark,0,0,0,spin);mesh(disc,dark,Math.sign(x)*.005,0,0,spin,false);
  for(let i=0;i<5;i++){const sp=mesh(spoke,chrome,Math.sign(x)*.01,0,0,spin,false);sp.scale.y=.5;sp.geometry=spoke;const a=i*Math.PI*2/5;sp.rotation.x=a;sp.position.y=Math.cos(a)*.16;sp.position.z=Math.sin(a)*.16}
  for(const s of[-.24,.24])mesh(lip,chrome,s,0,0,spin,false);mesh(hub,chrome,0,0,0,spin,false);w.add(spin);g.add(w);wheels.push({w,spin,front:z>0})}
 // машины доорх неон гэрэл
 const under=new T.Mesh(new T.PlaneGeometry(4,6).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:glow,color:new T.Color(color).multiplyScalar(night?2.4:.7),transparent:true,opacity:night?.75:.35,blending:T.AdditiveBlending,depthWrite:false}));under.position.y=.13;g.add(under);
 const flames=[-.48,.48].map(x=>{const f=new T.Group();f.position.set(x,.6,-2.45);const m=(r,len,c,k)=>{const o=new T.Mesh(new T.ConeGeometry(r,len,10,1,true).rotateX(-Math.PI/2).translate(0,0,-len/2),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));f.add(o)};m(.22,1.7,'#2a7bff',3);m(.12,.9,'#bff6ff',4);sprite('#37d8ff',1.3,0,0,-.2,f,2);f.visible=false;body.add(f);return f});
 return{g,body,wheels,flames}}

function nameTag(text,color){const o=new T.Sprite(new T.SpriteMaterial({map:canvas(256,64,g=>{g.fillStyle='#000a';g.beginPath();g.roundRect(28,8,200,48,24);g.fill();g.fillStyle=color;g.beginPath();g.arc(56,32,11,0,7);g.fill();g.fillStyle='#fff';g.font='900 28px Rubik,sans-serif';g.textAlign='center';g.fillText(text,142,42)}),depthWrite:false}));o.scale.set(3.4,.85,1);o.position.y=3;return o}

// ---------- тэнгэр: өнгийн шилжилт, нар/сар, үүл, од, туйлын туяа
function sky(scene,tr,night,sunDir){const u={time:{value:0},top:{value:new T.Color(tr.sky[0])},low:{value:new T.Color(tr.sky[1])},sunDir:{value:sunDir.clone().normalize()},sunC:{value:new T.Color(night?'#cfe0ff':'#ffd27a')},night:{value:night?1:0}};
 const m=new T.Mesh(new T.SphereGeometry(600,32,20),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float time,night;uniform vec3 top,low,sunDir,sunC;varying vec3 d;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(low,top,pow(y,.55));
  float s=max(dot(v,sunDir),0.);c+=sunC*(pow(s,600.)*(night>.5?1.8:2.2)+pow(s,60.)*(night>.5?.1:.28)+pow(s,4.)*.05);
  if(night>.5){vec2 g=v.xz/(v.y+.25)*90.;float st=step(.993,h(floor(g)))*smoothstep(.5,0.,length(fract(g)-.5));c+=vec3(st*(1.5+sin(time*3.+h(floor(g))*60.)))*smoothstep(0.,.2,v.y);
   float a=atan(v.x,v.z);float band=fbm(vec2(a*3.+time*.05,time*.03));float au=smoothstep(.12,.28,v.y-band*.25)*smoothstep(.62,.3,v.y-band*.25)*(.5+.5*sin(a*26.+band*18.+time*.6));
   c+=mix(vec3(.05,.9,.5),vec3(.6,.15,.9),smoothstep(.2,.55,v.y))*au*.35;}
  else{vec2 p=v.xz/(v.y+.12)*1.3+vec2(time*.012,0.);float cl=smoothstep(.5,.85,fbm(p))*smoothstep(.02,.18,v.y);c=mix(c,mix(vec3(.85),sunC,pow(s,4.)*.6)+.12,cl*.85);}
  gl_FragColor=vec4(c,1.);}`}));m.renderOrder=-1;scene.add(m);
 return{mesh:m,update:t=>u.time.value=t}}

// ---------- орчны гоёл
function scenery(c){const{scene,tr,track,P,Tn,S,R,spots,many,touch}=c,N=P.length,anim=[],cols=['#e8453c','#2f7bff','#ffc21e','#37c264','#a85cff','#ff7a1e','#fff'];
 const at=(i,off,y=0)=>new T.Vector3(P[i].x+S[i].x*off,y,P[i].z+S[i].z*off),face=i=>Math.atan2(Tn[i].x,Tn[i].z);
 // үзэгчдийн суудал, үсэрч хөөрцөглөх хүмүүс
 for(const[i,s]of[[8,1],[N-22,-1]]){const g=new T.Group();g.position.copy(at(i,s*17));g.rotation.y=face(i)+(s>0?Math.PI/2:-Math.PI/2);scene.add(g);
  for(let r=0;r<4;r++)mesh(new T.BoxGeometry(22,.9+r*1.1,2),L(r%2?'#b9bfd6':'#9aa0bd'),0,(.9+r*1.1)/2,r*2-2,g);
  mesh(new T.BoxGeometry(23,.3,9),L('#e8453c'),0,8,2,g);for(const x of[-11,11])mesh(new T.BoxGeometry(.3,8,.3),L('#dfe3ee'),x,4,5.6,g);
  const n=88,ppl=new T.InstancedMesh(new T.CapsuleGeometry(.3,.5,3,8),L('#ffffff'),n),heads=new T.InstancedMesh(new T.SphereGeometry(.26,8,6),L('#e8b088'),n),M=new T.Matrix4(),list=[];
  for(let k=0;k<n;k++){const r=k/22|0;list.push([-10+(k%22)*.95,1.45+r*1.1,r*2-2,R()*7]);ppl.setColorAt(k,new T.Color(cols[R()*cols.length|0]))}g.add(ppl,heads);ppl.frustumCulled=heads.frustumCulled=false;
  anim.push(t=>{list.forEach(([x,y,z,ph],k)=>{const j=Math.max(0,Math.sin(t*6+ph))*.3;ppl.setMatrixAt(k,M.makeTranslation(x,y+j,z));heads.setMatrixAt(k,M.makeTranslation(x,y+j+.7,z))});ppl.instanceMatrix.needsUpdate=heads.instanceMatrix.needsUpdate=true})}
 // зам дээгүүр өлгөсөн тугнууд
 {const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,0,-1.1,0],3));tri.computeVertexNormals();const flags=[];
  for(const i of[25,N*.27|0,N*.52|0,N*.76|0]){for(const s of[-1,1])mesh(new T.CylinderGeometry(.18,.22,9,8),L('#dfe3ee'),...at(i,s*10.5,4.5).toArray(),scene);
   for(let k=0;k<=18;k++){const off=-10.5+k*1.17,o=mesh(tri,new T.MeshBasicMaterial({color:cols[k%6],side:T.DoubleSide}),...at(i,off,8.9-Math.sin(k/18*Math.PI)*1.1).toArray(),scene,false);o.rotation.y=face(i);flags.push(o)}}
  anim.push(t=>flags.forEach((o,k)=>o.rotation.x=Math.sin(t*4+k*.7)*.35))}
 // самбар
 const ads=['ТОГЛООМШГЭЭ','ДРИФТ!','НИТРО','ГОВИЙН ЦОМ','neguun.976.mn'].map((s,i)=>canvas(512,128,g=>{const l=g.createLinearGradient(0,0,512,128);l.addColorStop(0,['#e8453c','#6a2fd0','#1470d0','#f08008','#16803a'][i]);l.addColorStop(1,'#16265c');g.fillStyle=l;g.fillRect(0,0,512,128);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(8,8,496,112);g.fillStyle='#fff';g.font='italic 900 54px Rubik,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,68,470)}));
 for(let k=0;k<10;k++){const i=(45+k*N/10|0)%N,s=k%2?1:-1,g=new T.Group();g.position.copy(at(i,s*13.5));g.rotation.y=face(i)+Math.PI-s*.5;scene.add(g);
  for(const x of[-3,3])mesh(new T.CylinderGeometry(.14,.14,3,6),L('#555a70'),x,1.5,0,g);mesh(new T.BoxGeometry(8.4,2.2,.25),L('#222639'),0,3.8,0,g);mesh(new T.PlaneGeometry(8,2),new T.MeshBasicMaterial({map:ads[k%5],color:track===2?new T.Color(1.5,1.5,1.5):'#fff'}),0,3.8,.15,g,false)}
 // агаарын бөмбөлөг
 for(let k=0;k<5;k++){const g=new T.Group(),a=k*1.26+R(),r=70+R()*90,h=30+R()*22;g.position.set(P[k*N/5|0].x+Math.cos(a)*r,h,P[k*N/5|0].z+Math.sin(a)*r);scene.add(g);
  const tex=canvas(256,8,x=>{for(let i=0;i<12;i++){x.fillStyle=i%2?cols[k%6]:'#fff';x.fillRect(i*256/12,0,256/12+1,8)}});mesh(new T.SphereGeometry(6,20,16),L('#fff',{map:tex,emissive:track===2?'#444':'#000',emissiveMap:tex}),0,0,0,g,false).scale.y=1.2;
  mesh(new T.CylinderGeometry(3,1.2,3,12,1,true),L(cols[k%6],{side:T.DoubleSide}),0,-7.6,0,g,false);mesh(new T.BoxGeometry(2,1.4,2),L('#7a4a24'),0,-10,0,g,false);if(track===2)sprite('#ffb040',4,0,-7.5,0,g,2);
  anim.push(t=>{g.position.y=h+Math.sin(t*.5+k)*2;g.rotation.y=t*.08})}
 if(track===0){
  // тэмээ
  const skin=L('#b98a54'),dk=L('#6b4a2a');for(const[x,z]of spots(9,16,40)){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=R()*7;scene.add(g);
   const ball=(r,sx,sy,sz,px,py,pz,m=skin)=>mesh(new T.SphereGeometry(r,10,8),m,px,py,pz,g).scale.set(sx,sy,sz);
   ball(1.2,1,.9,1.6,0,2.6,0);ball(.6,1,1.2,1,0,3.7,.6,dk);ball(.6,1,1.2,1,0,3.7,-.7,dk);
   for(const[a,b]of[[-.7,1.1],[.7,1.1],[-.7,-1.1],[.7,-1.1]])mesh(new T.CylinderGeometry(.18,.14,2.3,6),skin,a,1.15,b,g);
   const neck=new T.Group();neck.position.set(0,2.8,1.6);g.add(neck);mesh(new T.CylinderGeometry(.28,.45,2,8),skin,0,.8,.4,neck).rotation.x=.5;mesh(new T.SphereGeometry(.45,10,8),skin,0,1.75,1.05,neck).scale.set(.85,.85,1.4);anim.push(t=>neck.rotation.x=Math.sin(t*.9+x)*.18)}
  // овоо, хөх хадаг
  for(const[x,z]of spots(4,14,24)){const g=new T.Group();g.position.set(x,0,z);scene.add(g);for(let k=0;k<5;k++)mesh(new T.DodecahedronGeometry(2.2-k*.35,0),L(k%2?'#8a8478':'#a19a8c'),0,.8+k*.95,0,g);
   mesh(new T.CylinderGeometry(.1,.1,4,6),L('#6a4524'),0,6.4,0,g);const rib=[];for(let k=0;k<6;k++){const o=mesh(new T.PlaneGeometry(2.6,.4).translate(1.3,0,0),new T.MeshBasicMaterial({color:k===3?'#ffd23a':'#2f8cff',side:T.DoubleSide}),0,8.1-k*.4,0,g,false);o.rotation.y=k;rib.push(o)}
   anim.push(t=>rib.forEach((o,k)=>o.rotation.y=.6+Math.sin(t*3+k)*.3+k*.12))}
  // элсэн манхан
  many(new T.SphereGeometry(1,16,8),L('#e6bd75'),spots(40,45,130).map(([x,z])=>{const s=8+R()*14;return[x,-s*.05,z,s*1.5,s*.28,s,R()*6]}),false);
  // өнхрөх хамхуул
  const tw=[...Array(8)].map(()=>{const i=R()*N|0;return{i,o:R()*40-20,m:mesh(new T.IcosahedronGeometry(.9,1),new T.MeshBasicMaterial({color:'#8a6a3a',wireframe:true}),0,.9,0,scene)}});
  anim.push((t,dt)=>tw.forEach(w=>{w.o+=dt*4;if(w.o>32)w.o=-32;w.m.position.copy(at(w.i,Math.abs(w.o)<11?11*Math.sign(w.o||1):w.o,.9+Math.abs(Math.sin(t*3+w.i))*.6));w.m.rotation.x+=dt*4}))}
 if(track===1){
  // цэцэг
  const fl=spots(touch?500:1200,10.5,34);const fm=new T.InstancedMesh(new T.OctahedronGeometry(.24),new T.MeshBasicMaterial(),fl.length),M=new T.Matrix4(),fc=['#ff5a8a','#ffe14d','#fff','#a87bff','#ff8a2a'];fl.forEach(([x,z],i)=>{fm.setMatrixAt(i,M.makeTranslation(x,.3,z));fm.setColorAt(i,new T.Color(fc[i%5]))});scene.add(fm);
  // нуур
  const wt=canvas(128,128,g=>{g.fillStyle='#2a8fd0';g.fillRect(0,0,128,128);g.strokeStyle='#bfefff88';g.lineWidth=2;for(let i=0;i<60;i++){g.beginPath();const x=R()*128,y=R()*128;g.moveTo(x,y);g.quadraticCurveTo(x+8,y-4,x+16,y);g.stroke()}});wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(6,6);
  for(const[x,z]of spots(3,40,80)){const o=mesh(new T.CircleGeometry(22,40).rotateX(-Math.PI/2),new T.MeshPhongMaterial({map:wt,shininess:120,specular:'#fff'}),x,.03+R()*.01,z,scene,false);o.scale.z=.7}anim.push(t=>{wt.offset.x=t*.02;wt.offset.y=Math.sin(t*.4)*.04});
  // давхих адуу
  const herd=[...Array(7)].map((_,k)=>{const g=new T.Group(),m=L(['#7a4a24','#3a2a1e','#c9a06a','#8a5a3a'][k%4]),dk=L('#1e150e');scene.add(g);const b=(w,h,d,mt,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mt,x,y,z,g);
   b(.9,1,2.3,m,0,1.9,0);b(.4,1.3,.55,m,0,2.7,1.15).rotation.x=.5;b(.45,.5,.95,m,0,3.3,1.65);b(.12,.7,.7,dk,0,3.1,1.1);b(.18,.9,.25,dk,0,1.8,-1.3).rotation.x=.5;
   const legs=[[-.3,.85],[.3,.85],[-.3,-.85],[.3,-.85]].map(([x,z])=>{const h=new T.Group();h.position.set(x,1.5,z);g.add(h);mesh(new T.BoxGeometry(.24,1.5,.24),m,0,-.72,0,h);return h});return{g,legs,off:19+k%3*3.5,p:k*3+60}});
  anim.push((t,dt)=>herd.forEach((h,k)=>{h.p=(h.p+dt*6)%N;const i=h.p|0,f=h.p-i,j=(i+1)%N;h.g.position.set(P[i].x+(P[j].x-P[i].x)*f+S[i].x*h.off,Math.abs(Math.sin(t*9+k))*.35,P[i].z+(P[j].z-P[i].z)*f+S[i].z*h.off);h.g.rotation.y=face(i);h.legs.forEach((l,n)=>l.rotation.x=Math.sin(t*9+k+(n<2?0:2.4))*.7)}))}
 if(track===2){
  // неон хаалга, замын гэрэл
  for(let k=1;k<9;k++){const i=k*N/9|0,col=['#28e0ff','#ff3da8','#a85cff'][k%3],g=new T.Group();g.position.copy(at(i,0));g.rotation.y=face(i);scene.add(g);
   const a=mesh(new T.TorusGeometry(10.6,.22,8,48,Math.PI),lit(col,3),0,0,0,g,false);anim.push(t=>a.material.color.set(col).multiplyScalar(2.2+Math.sin(t*5-k)*1.2))}
  const pool=new T.MeshBasicMaterial({map:glow,color:'#5a78ff',transparent:true,opacity:.4,blending:T.AdditiveBlending,depthWrite:false});
  for(let i=0;i<N;i+=30){const o=mesh(new T.PlaneGeometry(22,22).rotateX(-Math.PI/2),pool,...at(i,0,.11).toArray(),scene,false)}
  // эрлийн гэрэл
  const beams=spots(6,40,90).map(([x,z],k)=>{const o=new T.Mesh(new T.ConeGeometry(7,110,20,1,true).rotateX(Math.PI).translate(0,55,0),new T.MeshBasicMaterial({color:['#3aa0ff','#ff4ab0','#8affc0'][k%3],transparent:true,opacity:.09,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));o.position.set(x,0,z);scene.add(o);return o});
  anim.push(t=>beams.forEach((o,k)=>{o.rotation.z=Math.sin(t*.7+k*2)*.5;o.rotation.x=Math.cos(t*.5+k)*.35}))}
 // шувууд
 {const wing=new T.BufferGeometry();wing.setAttribute('position',new T.Float32BufferAttribute([0,0,.4,0,0,-.4,2,0,-.2],3));const wm=new T.MeshBasicMaterial({color:'#2a2a38',side:T.DoubleSide});
  if(track!==2){const birds=[...Array(12)].map((_,k)=>{const g=new T.Group(),a=new T.Mesh(wing,wm),b=new T.Mesh(wing,wm);b.scale.x=-1;g.add(a,b);scene.add(g);return{g,a,b,k}});
   anim.push(t=>birds.forEach(({g,a,b,k})=>{const u=t*.12+k*.07+(k%3)*2;g.position.set(P[0].x+Math.cos(u)*(60+k*3),24+k%4*3,P[0].z+Math.sin(u)*(60+k*3));g.rotation.y=-u;a.rotation.z=Math.sin(t*6+k)*.6;b.rotation.z=-a.rotation.z}))}}
 return(t,dt)=>{for(const f of anim)f(t,dt)}}

// ---------- оч, цаасан хайрс, салют
function sparks(scene){const n=900,pos=new Float32Array(n*3),col=new Float32Array(n*3),vel=new Float32Array(n*3),life=new Float32Array(n),g=new T.BufferGeometry();pos.fill(-99);
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));
 const pts=new T.Points(g,new T.PointsMaterial({size:.38,map:glow,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;scene.add(pts);let next=0;const C=new T.Color();
 return{burst(x,y,z,color,count,power,up=1,k=2){C.set(color).multiplyScalar(k);for(let i=0;i<count;i++){const j=next=(next+1)%n,a=Math.random()*6.28,e=Math.random()*2-1,s=power*(.4+Math.random()*.6),r=Math.sqrt(1-e*e);pos.set([x,y,z],j*3);vel.set([Math.cos(a)*r*s,e*s+up,Math.sin(a)*r*s],j*3);col.set([C.r,C.g,C.b],j*3);life[j]=.6+Math.random()*.9}},
  update(dt){for(let i=0;i<n;i++){if(life[i]<=0)continue;life[i]-=dt;const j=i*3;vel[j+1]-=12*dt;for(let a=0;a<3;a++){pos[j+a]+=vel[j+a]*dt;col[j+a]*=1-dt*.9}if(life[i]<=0)pos[j+1]=-99}g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}}

// ---------- эцсийн боловсруулалт: туяа, өнгө, захын сүүдэр, нитрогийн бүдгэрэлт
function post(ren,touch){const opt={type:T.HalfFloatType},main=new T.WebGLRenderTarget(1,1,{...opt,samples:touch?2:4}),a=new T.WebGLRenderTarget(1,1,opt),b=a.clone(),c=a.clone(),d=a.clone();
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));scene.add(quad);
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const sh=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
 const bright=sh({t:{value:null}},'uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*max(0.,l-1.05)/max(l,.001),1.);}');
 const blur=sh({t:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,v).rgb*.227;for(int i=1;i<5;i++){float w=i==1?.195:i==2?.122:i==3?.054:.016;s+=(texture2D(t,v+d*float(i)).rgb+texture2D(t,v-d*float(i)).rgb)*w;}gl_FragColor=vec4(s,1.);}');
 const mix=sh({t:{value:null},g1:{value:null},g2:{value:null},boost:{value:0}},`uniform sampler2D t,g1,g2;uniform float boost;
  void main(){vec2 q=v-.5;float r=dot(q,q);vec3 c=texture2D(t,v).rgb;
   if(boost>.01){vec3 s=c;for(int i=1;i<7;i++)s+=texture2D(t,v-q*float(i)*.014*boost*smoothstep(.03,.3,r)).rgb;c=s/7.;c.r=mix(c.r,texture2D(t,v-q*.012*boost).r,.5);}
   c+=texture2D(g1,v).rgb*.45+texture2D(g2,v).rgb*.5;
   c=mix(c,.8+.2*(1.-exp(-(c-.8)*3.)),step(.8,c));
   float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.14),0.);c*=1.-r*.55;
   gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`);
 const pass=(m,to)=>{quad.material=m;ren.setRenderTarget(to);ren.render(scene,cam)};
 const blurTo=(src,tmp,dst)=>{blur.uniforms.t.value=src.texture;blur.uniforms.d.value.set(1.3/tmp.width,0);pass(blur,tmp);blur.uniforms.t.value=tmp.texture;blur.uniforms.d.value.set(0,1.3/tmp.height);pass(blur,dst)};
 const buf=new T.Vector2();
 return{size(){ren.getDrawingBufferSize(buf);main.setSize(buf.x,buf.y);for(const[x,k]of[[a,4],[b,4],[c,8],[d,8]])x.setSize(Math.max(2,buf.x/k|0),Math.max(2,buf.y/k|0))},
  render(s,camera,boost){ren.setRenderTarget(main);ren.render(s,camera);bright.uniforms.t.value=main.texture;pass(bright,a);blurTo(a,b,a);blurTo(a,d,c);blurTo(c,d,c);
   mix.uniforms.t.value=main.texture;mix.uniforms.g1.value=a.texture;mix.uniforms.g2.value=c.texture;mix.uniforms.boost.value=boost;pass(mix,null)},
  dispose(){for(const x of[main,a,b,c,d])x.dispose()}}}

// ---------- хөгжим ба дуу
function audio(){let ac,master,eng,eng2,skid,timer,step=0,on=true;try{ac=new AudioContext();master=ac.createGain();master.connect(ac.destination)}catch(e){return{tick(){},beep(){},mute(){return false},close(){}}}
 const osc=(f,d,type,v,when=0,to)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d)};
 const noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 const hat=()=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=noise;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(.025,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(f).connect(g).connect(master);s.start(t,Math.random()*.5,.06)};
 const filt=ac.createBiquadFilter(),eg=ac.createGain();filt.type='lowpass';filt.frequency.value=700;eg.gain.value=.022;filt.connect(eg).connect(master);
 eng=ac.createOscillator();eng.type='sawtooth';eng2=ac.createOscillator();eng2.type='square';eng.connect(filt);eng2.connect(filt);eng.start();eng2.start();
 {const s=ac.createBufferSource(),f=ac.createBiquadFilter();skid=ac.createGain();s.buffer=noise;s.loop=true;f.type='bandpass';f.frequency.value=1900;f.Q.value=5;skid.gain.value=0;s.connect(f).connect(skid).connect(master);s.start()}
 // өөрсдийн зохиосон жижиг ая
 const bass=[55,55,82.4,55,65.4,65.4,98,65.4,73.4,73.4,110,73.4,49,49,73.4,98],mel=[440,523,659,587,523,0,392,440,0,523,587,659,784,659,587,0,440,0,659,523,587,0,523,440,392,440,523,0,587,523,440,0];
 return{beep:osc,
  music(){if(timer)return;timer=setInterval(()=>{if(ac.state!=='running')return;const s=step++;if(s%4===0)osc(150,.16,'sine',.12,0,40);if(s%2)hat();osc(bass[(s>>1)%16],.13,'triangle',.07);const m=mel[s%32];if(m&&(s>>5)%2===1)osc(m,.14,'square',.018);},136)},
  tick(speed,drift){const s=Math.abs(speed);const f=52+(s%13)*6.5+s*2.1;eng.frequency.setTargetAtTime(f,ac.currentTime,.04);eng2.frequency.setTargetAtTime(f*.505,ac.currentTime,.04);skid.gain.setTargetAtTime(drift?.05:0,ac.currentTime,.05)},
  mute(){on=!on;master.gain.value=on?1:0;return on},
  close(){clearInterval(timer);ac.close()}}}

return{canvas,glow,sprite,envMap,car,nameTag,sky,scenery,sparks,post,audio}}

// ---------- цэсэнд эргэлдэх машин
function raceShowroom(T,holder,color){const G=raceGfx(T),ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.toneMapping=T.ACESFilmicToneMapping;holder.append(ren.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,2,.5,60),env=G.envMap(ren,['#241a6b','#ffb04a']);cam.position.set(0,3.9,11.6);cam.lookAt(0,.45,0);
 scene.add(new T.HemisphereLight('#fff','#503040',1.4));const d=new T.DirectionalLight('#fff',2);d.position.set(4,8,6);scene.add(d);
 const disc=new T.Mesh(new T.CylinderGeometry(3.4,3.6,.24,48),new T.MeshStandardMaterial({color:'#1a1640',metalness:.8,roughness:.25,envMap:env}));disc.position.y=-.14;scene.add(disc);
 const ring=new T.Mesh(new T.TorusGeometry(3.45,.07,8,64).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#ffd23a'}));scene.add(ring);
 let c,raf,dead=false;const set=col=>{const a=c?c.g.rotation.y:.7;if(c)scene.remove(c.g);c=G.car(col,env,false);c.g.rotation.y=a;scene.add(c.g)};set(color);
 const size=()=>{const w=holder.clientWidth,h=holder.clientHeight;if(w&&h){ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}};size();
 const stop=()=>{if(dead)return;dead=true;cancelAnimationFrame(raf);ren.dispose();ren.forceContextLoss();ren.domElement.remove()};
 let prev=0;const loop=t=>{if(!holder.isConnected)return stop();if($('mini').hidden||$('home').hidden){holder.closest('.rc').remove();return stop()}c.g.rotation.y+=Math.min(.05,(t-prev)/1000)*.8;prev=t;size();ren.render(scene,cam);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 return{set,stop}}
