// 🌅 Жимсний Арлын орчин: тэнгэр, далайн хөөс, гэрэлт цамхаг, ширэнгэ, галт уул (зөвхөн гоёл)
function fruitScenery({T,scene,add,box,cyl,ball,mat,lit,ISL,free}){
 const ups=[],up=f=>ups.push(f),R=(a,b)=>a+Math.random()*(b-a);
 const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
 const dot=tex(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'#fffc');gr.addColorStop(1,'#fff0');g.fillStyle=gr;g.fillRect(0,0,128,128)});
 const glow=(col,s,x,y,z,to=scene,op=1,add_=true)=>{const m=new T.Sprite(new T.SpriteMaterial({map:dot,color:col,transparent:true,opacity:op,depthWrite:false,blending:add_?T.AdditiveBlending:T.NormalBlending}));m.scale.setScalar(s);m.position.set(x,y,z);to.add(m);return m};
 const group=(x,y,z,to=scene)=>{const g=new T.Group();g.position.set(x,y,z);to.add(g);return g};
 // ── тэнгэр, нар ──
 const sky=new T.Mesh(new T.SphereGeometry(420,24,20),new T.MeshBasicMaterial({side:T.BackSide,fog:false,map:tex(8,512,g=>{const gr=g.createLinearGradient(0,0,0,512);[[0,'#1b56c9'],[.28,'#3f9bf0'],[.42,'#8fdcff'],[.47,'#ffe9b8'],[.5,'#ffc9a0'],[1,'#ffc9a0']].forEach(a=>gr.addColorStop(...a));g.fillStyle=gr;g.fillRect(0,0,8,512)})}));scene.add(sky);
 const sun=group(0,0,0,sky);for(const[c,s]of[['#ffb45c',110],['#ffe08a',55],['#fffdf0',30]])glow(c,s,150,95,-340,sun,c==='#fffdf0'?1:.45).material.fog=false;
 // алс дахь арлууд
 for(let i=0;i<9;i++){const a=i*.72+.3,r=250+R(0,60),x=35+Math.cos(a)*r,z=-35+Math.sin(a)*r,h=R(18,44);add(new T.ConeGeometry(h*1.1,h,7),new T.MeshLambertMaterial({color:i%2?'#5d86b8':'#6f9ac4'}),x,h/2-4,z,scene,false)}
 // ── эргийн хөөс, хадан суурь ──
 const rocks=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),mat('#8d8a94'),ISL.length*50),o=new T.Object3D();let n=0;
 ISL.forEach((s,k)=>{cyl(s.r+4.6,s.r*.7,7,'#6b5a48',s.x,-5,s.z,scene,40);
  for(let i=0;i<50;i++){const a=R(0,6.283),r=s.r+R(3,5.4);o.position.set(s.x+Math.cos(a)*r,-1,s.z+Math.sin(a)*r);o.rotation.set(R(0,3),R(0,3),0);o.scale.setScalar(R(.35,1.1));o.updateMatrix();rocks.setMatrixAt(n++,o.matrix)}
  for(let j=0;j<2;j++){const f=add(new T.RingGeometry(s.r+5,s.r+6.1,72),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false}),s.x,-.82+j*.02,s.z,scene,false);f.rotation.x=-Math.PI/2;up(t=>{const p=(t*.28+j*.5+k*.2)%1;f.scale.setScalar(1+p*.09);f.material.opacity=.75*(1-p)})}});scene.add(rocks);
 // усны гялбаа
 {const a=new Float32Array(900*3);for(let i=0;i<900;i++)a.set([R(-110,180),-.75,R(-180,90)],i*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({map:dot,size:1.1,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#dff8ff'}));scene.add(p);up(t=>{p.material.opacity=.55+Math.sin(t*3)*.25;p.position.x=Math.sin(t*.4)*1.5})}
 // ── өвс, цэцэг ──
 const scatter=(geo,col,count,s,y,size,ring=1.5)=>{const m=new T.InstancedMesh(geo,mat(col),count);let k=0,tries=0;while(k<count&&tries++<count*6){const a=R(0,6.283),r=Math.sqrt(Math.random())*(s.r-ring),x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;if(!free(x,z,.2))continue;o.position.set(x,y,z);o.rotation.set(0,R(0,6),0);o.scale.setScalar(size*R(.6,1.4));o.updateMatrix();m.setMatrixAt(k++,o.matrix)}m.count=k;m.receiveShadow=true;scene.add(m)};
 const blade=new T.ConeGeometry(.07,.32,4),bud=new T.IcosahedronGeometry(.11,0);
 scatter(blade,'#4fae3f',900,ISL[0],.2,1);for(const c of['#ffffff','#ff7fb0','#ffd93d','#c89bff'])scatter(bud,c,55,ISL[0],.2,1);
 scatter(blade,'#2a7a34',1300,ISL[1],.25,1.3);for(const c of['#ff4d5e','#ffae2b'])scatter(bud,c,60,ISL[1],.25,1.2);
 scatter(new T.DodecahedronGeometry(.16,0),'#3a2c36',500,ISL[2],.06,1.2);
 // замууд
 for(const[x,z,w,d,c]of[[0,-12,3.2,26,'#d9b877'],[0,-55,3.2,24,'#a8814e'],[15,-70,30,3,'#a8814e'],[56,-70,24,3,'#4a3a44']]){const m=add(new T.PlaneGeometry(w,d),mat(c),x,.012,z,scene,false);m.rotation.x=-Math.PI/2;m.receiveShadow=true}
 // ── гүүрний дэнлүү ──
 for(const[x,z]of[[-3.4,-24],[3.4,-24],[-3.4,-45],[3.4,-45],[25,-66.4],[25,-73.6],[43,-66.4],[43,-73.6]]){cyl(.14,.18,2.4,'#5a3a1e',x,1.2,z,scene,8);box(.5,.55,.5,lit('#ffd46a'),x,2.55,z,scene,false);add(new T.ConeGeometry(.48,.4,4),'#8a3b3b',x,3.05,z);glow('#ffae3a',1.5,x,2.55,z,scene,.45)}
 // ── анхны эрэг: гэрэлт цамхаг, усан онгоцны зогсоол, эрдэнийн авдар, түүдэг ──
 {const g=group(20,0,10);cyl(1.5,2,2.4,'#f4efe4',0,1.2,0,g);cyl(1.3,1.5,2.4,'#d6293a',0,3.6,0,g);cyl(1.1,1.3,2.4,'#f4efe4',0,6,0,g);cyl(1.5,1.5,.3,'#33415c',0,7.35,0,g);cyl(.8,.8,1.2,lit('#fff3b0'),0,8.1,0,g);add(new T.ConeGeometry(1.2,1.2,12),'#d6293a',0,9.3,0,g);glow('#ffe58a',6,0,8.1,0,g);
  const beam=group(0,8.1,0,g);for(const k of[-1,1]){const c=add(new T.ConeGeometry(2.2,18,16,1,true),new T.MeshBasicMaterial({color:'#fff1a8',transparent:true,opacity:.05,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),k*9,0,0,beam,false);c.rotation.z=k*Math.PI/2}up(t=>beam.rotation.y=t*.7)}
 for(let i=0;i<9;i++)box(1.1,.22,3.2,i%2?'#a8743f':'#97662f',-26.5-i*1.2,-.18,8);for(const[x,z]of[[-28,6.3],[-28,9.7],[-35,6.3],[-35,9.7]])cyl(.2,.2,2.4,'#6e4a24',x,-.4,z,scene,8);
 for(const[x,z,y]of[[-22,11,.6],[-21,12.1,.6],[-21.6,11.5,1.75],[10,17.5,.6]]){cyl(.55,.55,1.2,'#9a6230',x,y,z,scene,12);for(const h of[-.35,.35])cyl(.58,.58,.12,'#4a4a55',x,y+h,z,scene,12)}
 {const g=group(-9,0,13);g.rotation.y=.7;box(1.4,.7,.9,'#8a4f24',0,.35,0,g);const lid=cyl(.45,.45,1.4,'#a8642c',0,.75,-.35,g);lid.rotation.z=Math.PI/2;for(const x of[-.5,.5])box(.14,.75,.94,'#ffcf3a',x,.36,0,g);for(let i=0;i<14;i++)ball(.12,lit('#ffd43a'),R(-.5,.5),.75+R(0,.18),R(-.2,.4),g,false);const s=glow('#ffd43a',2.6,0,1,0,g,.7);up(t=>s.material.opacity=.45+Math.sin(t*4)*.3)}
 const fire=(x,y,z,s=1)=>{const f=[['#ff3d12',1.3],['#ff9a1f',.9],['#ffe66a',.5]].map(([c,k],i)=>glow(c,k*s,x,y+i*.18*s,z,scene,.95));const e=Array.from({length:5},()=>glow('#ffb14a',.16*s,x,y,z));up(t=>{f.forEach((m,i)=>m.scale.setScalar([1.3,.9,.5][i]*s*(1+Math.sin(t*13+i*2+x)*.16)));e.forEach((m,i)=>{const p=(t*.7+i*.2)%1;m.position.set(x+Math.sin(i*2+t)*.35*s,y+p*2.4*s,z+Math.cos(i*3+t)*.35*s);m.material.opacity=1-p})})};
 for(let i=0;i<6;i++){const a=i*1.05;box(.9,.22,.22,'#6e4a24',9+Math.cos(a)*.3,.15,7+Math.sin(a)*.3).rotation.y=-a}fire(9,.6,7,.9);
 const flag=(x,z,col,h=6)=>{cyl(.1,.12,h,'#6e4a24',x,h/2,z,scene,8);const f=add(new T.PlaneGeometry(2.2,1.3,10,1),new T.MeshStandardMaterial({color:col,side:T.DoubleSide}),x+1.15,h-.8,z);const a=f.geometry.attributes.position,b=a.array.slice();up(t=>{for(let i=0;i<a.count;i++)a.array[i*3+2]=Math.sin(b[i*3]*3-t*6)*.18*(b[i*3]+1.1);a.needsUpdate=true})};
 flag(-6,-20,'#d6293a');flag(6,-20,'#ffd43a');
 // ── ширэнгэ: том мод, эртний сүм, хүрхрээ, гэрэлт цох ──
 const tree=(x,z,s)=>{const g=group(x,0,z);cyl(.55,.9,5,'#6e4a2c',0,2.5,0,g,9);for(const[a,b,c,r,col]of[[0,6,0,2.6,'#2f8f3c'],[1.8,5.2,.6,1.8,'#3aa647'],[-1.7,5.4,-.4,1.9,'#277a34'],[.3,7.6,-.3,1.7,'#46b552'],[-.6,5,1.6,1.5,'#3aa647']])add(new T.IcosahedronGeometry(r,0),col,a,b,c,g);for(let i=0;i<4;i++)box(.07,R(1.5,3),.07,'#4fae3f',R(-2,2),4.2,R(-1.5,1.5),g,false);g.scale.setScalar(s)};
 for(const[x,z,s]of[[-25,-70,1.2],[-22,-83,1],[23,-82,1.3],[-23,-57,.9],[13,-95,.9],[-13,-96,1.1],[24,-57,.8]])tree(x,z,s);
 for(let i=0;i<6;i++){const a=i*1.047,x=-14+Math.cos(a)*4,z=-75+Math.sin(a)*4,h=[4,2.4,3.6,1.6,4,3][i];cyl(.5,.6,h,'#b9b39c',x,h/2,z,scene,8);box(1.4,.35,1.4,'#a39d86',x,h+.15,z)}{const gem=add(new T.OctahedronGeometry(.7),lit('#5fffd0'),-14,2.2,-75,scene,false),s=glow('#5fffd0',4,-14,2.2,-75,scene,.7);up(t=>{gem.rotation.y=t;gem.position.y=s.position.y=2.2+Math.sin(t*2)*.3})}
 {const g=group(20,0,-90);add(new T.DodecahedronGeometry(4,0),'#6f7a6a',0,2,-1.5,g);add(new T.DodecahedronGeometry(2.6,0),'#7d8876',2.5,1,0,g);const w=tex(64,256,c=>{c.fillStyle='#4fc4ff';c.fillRect(0,0,64,256);for(let i=0;i<90;i++){c.fillStyle=i%2?'#d8f6ff':'#8fdcff';c.fillRect(rnd(62),rnd(256),2+rnd(3),14+rnd(30))}});w.wrapS=w.wrapT=T.RepeatWrapping;const f=add(new T.PlaneGeometry(2.4,5.4),new T.MeshBasicMaterial({map:w,transparent:true,opacity:.9}),-.4,2.7,2.35,g,false);const p=cyl(2.4,2.4,.1,'#43b6f0',-.4,.04,3.6,g,24);for(let i=0;i<5;i++)glow('#ffffff',1.3,-1.4+i*.5,.4,2.6,g,.7,false);up(t=>w.offset.y=t*.9)}
 {const flies=Array.from({length:45},()=>{const m=glow('#d8ff6a',.4,R(-22,22),R(.8,5),R(-92,-50));return[m,R(0,6),m.position.x,m.position.y]});up(t=>flies.forEach(([m,p,x,y])=>{m.position.x=x+Math.sin(t*.6+p)*1.4;m.position.y=y+Math.sin(t*1.3+p*2)*.5;m.material.opacity=.5+Math.sin(t*3+p*5)*.5}))}
 // ── галт уулын арал: лаав, утаа, оч, бамбар ──
 {const lava=tex(128,128,c=>{c.fillStyle='#ff5a0a';c.fillRect(0,0,128,128);for(let i=0;i<70;i++){c.fillStyle=['#ffb01f','#ffe15a','#b8260a'][i%3];c.beginPath();c.arc(rnd(128),rnd(128),3+rnd(12),0,7);c.fill()}});lava.wrapS=lava.wrapT=T.RepeatWrapping;const m=new T.MeshBasicMaterial({map:lava});up(t=>{lava.offset.x=t*.04;lava.offset.y=Math.sin(t*.5)*.1});
  for(const[x,z,r]of[[61,-55,2.6],[84,-78,3.4],[57,-83,2],[92,-64,2.2],[75,-49,1.6]]){const p=add(new T.CircleGeometry(r,20),m,x,.03,z,scene,false);p.rotation.x=-Math.PI/2;const e=add(new T.RingGeometry(r,r+.5,20),'#2a1c24',x,.035,z,scene,false);e.rotation.x=-Math.PI/2;glow('#ff6a1a',r*3,x,.7,z,scene,.5)}
  for(const a of[1.9,2.7,3.6]){const s=box(.9,.25,15,m,86+Math.sin(a)*6.6,6.4,-88+Math.cos(a)*6.6,scene,false);s.rotation.order='YXZ';s.rotation.y=a;s.rotation.x=1.02}}
 {const smoke=Array.from({length:16},(_,i)=>glow('#5a4a58',6,86,14,-88,scene,.6,false));up(t=>smoke.forEach((m,i)=>{const p=(t*.07+i/16)%1;m.position.set(86+Math.sin(i*1.7)*p*6-p*8,14+p*30,-88+Math.cos(i*2.3)*p*6);m.scale.setScalar(5+p*14);m.material.opacity=.65*(1-p)}));glow('#ff7a1a',11,86,14,-88,scene,.6)}
 {const em=Array.from({length:60},()=>{const m=glow('#ff9a3a',.28,0,0,0);return[m,R(44,96),R(-96,-46),R(0,1),R(.08,.2)]});up(t=>em.forEach(([m,x,z,p,v])=>{const q=(p+t*v)%1;m.position.set(x+Math.sin(t+p*9)*1.2,q*11,z);m.material.opacity=1-q}))}
 for(const[x,z]of[[46,-63],[46,-77],[64,-62],[64,-78]]){cyl(.16,.22,2,'#3a2a30',x,1,z,scene,8);cyl(.45,.25,.4,'#55454e',x,2.1,z,scene,10);fire(x,2.5,z,.8)}
 for(const[x,z]of[[54,-92],[94,-76],[66,-96],[52,-48]]){const g=group(x,0,z);cyl(.18,.4,3.6,'#2a1e24',0,1.8,0,g,6);for(const[a,y]of[[.9,2.6],[-1,3.1],[.4,3.7]]){cyl(.06,.12,1.5,'#2a1e24',Math.sin(a)*.65,y+.4,0,g,5).rotation.z=-a}}
 // ── цахлай, алсад явах хөлөг ──
 const birds=Array.from({length:9},(_,i)=>{const g=group(0,0,0),w=[-1,1].map(k=>{const p=group(0,0,0,g);box(1,.06,.34,lit('#ffffff'),k*.5,0,0,p,false);return p});ball(.16,lit('#ffffff'),0,0,0,g,false);return{g,w,r:R(18,48),c:ISL[i%3],h:R(11,22),p:R(0,6),v:R(.18,.32)}});
 up(t=>birds.forEach(b=>{const a=t*b.v+b.p;b.g.position.set(b.c.x+Math.cos(a)*b.r,b.h+Math.sin(t+b.p),b.c.z+Math.sin(a)*b.r);b.g.rotation.y=-a;const f=Math.sin(t*7+b.p)*.55;b.w[0].rotation.z=-f;b.w[1].rotation.z=f}));
 {const g=group(0,0,0);box(4,1.8,9,'#5a3a5e',0,0,0,g);cyl(.18,.18,8,'#3a2a2a',0,4.5,0,g,8);box(5,3.6,.12,'#d6293a',0,5,.15,g);box(3,2,.12,'#f4efe4',0,7.8,.15,g);up(t=>{const a=t*.025+2;g.position.set(-2+Math.cos(a)*185,-.5+Math.sin(t)*.2,-75+Math.sin(a)*160);g.rotation.y=-a})}
 return{glow,update(t,cam){sky.position.copy(cam.position);for(const f of ups)f(t)}}}
