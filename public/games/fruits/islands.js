// 🗺 Жимсний Арлын шинэ 4 арал: цас, цөл, болор, харанхуй цайз (гоёл ба саад)
function fruitIslands({T,scene,add,box,cyl,ball,mat,lit,ISL,solids,free,art}){
 const ups=[],up=f=>ups.push(f),R=(a,b)=>a+Math.random()*(b-a),glow=art.glow,o=new T.Object3D();
 const group=(x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g},solid=(x,z,r)=>solids.push([x,z,r]);
 const see=(c,op=.8,e=.35)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:e,transparent:true,opacity:op,roughness:.15,metalness:.2,flatShading:true});
 const disc=(x,z,r,m,y=.03)=>{const d=add(new T.CircleGeometry(r,28),m,x,y,z,scene,false);d.rotation.x=-Math.PI/2;return d};
 const path=(x,z,w,d,c)=>{const m=add(new T.PlaneGeometry(w,d),mat(c),x,.012,z,scene,false);m.rotation.x=-Math.PI/2;m.receiveShadow=true};
 const scatter=(geo,col,count,s,y,size)=>{const m=new T.InstancedMesh(geo,mat(col),count);let k=0,n=0;while(k<count&&n++<count*6){const a=R(0,6.283),r=Math.sqrt(Math.random())*(s.r-1.5),x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;if(!free(x,z,.2))continue;o.position.set(x,y,z);o.rotation.set(R(0,1),R(0,6),0);o.scale.setScalar(size*R(.6,1.4));o.updateMatrix();m.setMatrixAt(k++,o.matrix)}m.count=k;scene.add(m)};
 const[,,,SN,DE,CR,DK]=ISL;
 // замууд
 path(70,-125,3.2,20,'#b9d3e8');path(48,-145,34,3,'#b9d3e8');path(18,-145,26,3,'#c99a4e');path(-57,-145,24,3,'#6a52a8');path(-75,-105,3.2,14,'#4a4456');
 // ── ❄️ цаст арал ──
 for(const[x,z,s]of[[52,-136,1.1],[55,-158,1.3],[64,-167,.9],[84,-164,1.2],[92,-150,1],[90,-133,1.15],[82,-123,.85],[58,-128,.9],[48,-150,.8]]){const g=group(x,0,z);cyl(.3,.4,1.4,'#5a3f2c',0,.7,0,g,8);for(let i=0;i<3;i++){add(new T.ConeGeometry(2.1-i*.5,2,8),'#2f6e55',0,2.2+i*1.15,0,g);add(new T.ConeGeometry(1.25-i*.32,.9,8),'#ffffff',0,2.9+i*1.15,0,g)}g.scale.setScalar(s);solid(x,z,.7*s)}
 for(const[x,z]of[[62,-136],[83,-146]]){const g=group(x,0,z);ball(.8,'#ffffff',0,.7,0,g);ball(.56,'#ffffff',0,1.75,0,g);ball(.38,'#ffffff',0,2.5,0,g);add(new T.ConeGeometry(.09,.5,8),'#ff8a1a',0,2.5,.55,g).rotation.x=Math.PI/2;cyl(.3,.3,.4,'#2b2b3a',0,2.95,0,g,10);for(const k of[-1,1])ball(.05,'#222',k*.13,2.6,.35,g);box(.9,.18,.9,'#d6293a',0,2.17,0,g);solid(x,z,.9)}
 {const g=group(58,0,-150);add(new T.SphereGeometry(2.6,16,10,0,6.283,0,1.571),new T.MeshStandardMaterial({color:'#dcefff',flatShading:true}),0,0,0,g);box(1.2,1.3,1.2,'#c4dcf2',2.5,.65,0,g);box(.1,.95,.75,'#1c2a4a',3.12,.48,0,g);solid(58,-150,2.7)}
 {const ice=see('#8fdcff',.8);disc(80,-157,5,see('#a8e8ff',.75,.2));for(const[x,z,h]of[[47,-141,4],[95,-142,5],[77,-171,6],[73,-170,3.5],[62,-121,3],[88,-159,3.5]]){add(new T.ConeGeometry(.8,h,6),ice,x,h/2,z);add(new T.ConeGeometry(.45,h*.55,6),ice,x+.9,h*.27,z+.3).rotation.z=-.3;solid(x,z,.9)}}
 scatter(new T.IcosahedronGeometry(.18,0),'#ffffff',320,SN,.08,1.3);
 {const N=600,a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set([SN.x+R(-34,34),R(0,18),SN.z+R(-34,34)],i*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:.22,transparent:true,opacity:.9,depthWrite:false}));scene.add(p);let last=0;up(t=>{const d=Math.min(.1,t-last);last=t;for(let i=0;i<N;i++){a[i*3+1]-=d*(1.6+i%5*.2);a[i*3]+=Math.sin(t+i)*d*.5;if(a[i*3+1]<0)a[i*3+1]=18}g.attributes.position.needsUpdate=true})}
 // ── 🏜 цөлийн арал ──
 for(const[x,z,s]of[[-14,-163,9],[15,-164,6.5]]){const p=add(new T.ConeGeometry(s*.72,s*.9,4),'#d9a84e',x,s*.45,z);p.rotation.y=Math.PI/4;const t=add(new T.ConeGeometry(s*.14,s*.18,4),lit('#ffe27a'),x,s*.84,z,scene,false);t.rotation.y=Math.PI/4;glow('#ffd46a',s*.5,x,s*.9,z,scene,.5);solid(x,z,s*.52)}
 for(const[x,z,h]of[[-22,-138,3],[-18,-152,2.4],[20,-135,3.2],[24,-158,2.6],[-6,-126,2.2],[10,-121,2.8],[-23,-160,2]]){const g=group(x,0,z);cyl(.35,.4,h,'#2f8f4a',0,h/2,0,g,9);ball(.35,'#2f8f4a',0,h,0,g);for(const k of[-1,1]){box(.7,.3,.3,'#2f8f4a',k*.55,h*(k>0?.55:.4),0,g);cyl(.18,.2,h*.35,'#36a356',k*.88,h*(k>0?.72:.57),0,g,8)}ball(.16,lit('#ff5a8a'),0,h+.4,0,g,false);solid(x,z,.6)}
 for(const[x,z]of[[-5,-152],[5,-152]]){box(1.4,.5,1.4,'#b98a3e',x,.25,z);const c=add(new T.CylinderGeometry(.3,.55,5,4),'#c99a4e',x,3,z);c.rotation.y=Math.PI/4;add(new T.ConeGeometry(.42,.8,4),lit('#ffe27a'),x,5.9,z,scene,false).rotation.y=Math.PI/4;solid(x,z,.8)}
 {disc(-12,-133,4.6,'#d9c07a',.025);disc(-12,-133,3.8,see('#2ec8e8',.9,.25),.04);for(const[dx,dz]of[[-4.6,1],[3,-4],[4.4,2.6]]){const x=-12+dx,z=-133+dz;for(let i=0;i<4;i++)cyl(.16,.2,1,'#8a6238',x+i*i*.05,.5+i*.95,z,scene,7);for(let i=0;i<6;i++){const l=box(2.2,.1,.6,'#3fb85a',x+.5+Math.cos(i*1.05),4,z+Math.sin(i*1.05));l.rotation.y=-i*1.05;l.rotation.z=-.3}solid(x,z,.4)}}
 for(const[x,z]of[[8,-134],[-18,-124]]){for(let i=0;i<4;i++){const r=add(new T.TorusGeometry(1-i*.16,.1,6,10,Math.PI),'#f1e8d2',x+i*.7,0,z);r.rotation.y=Math.PI/2}box(.7,.55,.6,'#f1e8d2',x-.8,.3,z)}
 scatter(new T.DodecahedronGeometry(.17,0),'#b98a4a',280,DE,.06,1.2);
 {const weeds=[0,1,2].map(i=>{const w=add(new T.IcosahedronGeometry(.7,1),new T.MeshBasicMaterial({color:'#9a7a3a',wireframe:true}),0,.7,0,scene,false);return[w,i]});up(t=>weeds.forEach(([w,i])=>{const p=(t*.07+i/3)%1;w.position.set(-24+p*48,.7+Math.abs(Math.sin(t*5+i))*.6,-140-i*8);w.rotation.z=-t*5}))}
 // ── 💎 болор арал ──
 {const C=['#ff6ad5','#6ae8ff','#b58cff','#6affb0','#ffd46a'],ms=C.map(c=>see(c,.9,.6));
  [[-96,-138],[-92,-160],[-80,-170],[-62,-166],[-53,-154],[-58,-128],[-70,-121],[-90,-126],[-100,-150],[-66,-133]].forEach(([x,z],i)=>{const c=C[i%5],h=R(2.6,5.5);for(let k=0;k<4;k++){const s=k?R(.35,.6):1,g=add(new T.OctahedronGeometry(.75*s,0),ms[i%5],x+(k?Math.cos(k*2.1)*1.1:0),h*s*.42,z+(k?Math.sin(k*2.1)*1.1:0));g.scale.y=h/1.4;g.rotation.set(k?Math.sin(k*2.1)*.35:0,R(0,3),k?-Math.cos(k*2.1)*.35:0)}glow(c,h*1.4,x,h*.6,z,scene,.45);solid(x,z,1.2)});
  const big=add(new T.OctahedronGeometry(2.6,0),see('#c9a8ff',.85,.7),-87,9,-145,scene,false),halo=glow('#b58cff',11,-87,9,-145,scene,.6),ring=add(new T.TorusGeometry(4.4,.14,8,48),lit('#6ae8ff'),-87,9,-145,scene,false);
  const bits=Array.from({length:9},(_,i)=>add(new T.DodecahedronGeometry(R(.4,1),0),'#4a3a7a',0,0,0));
  up(t=>{big.rotation.y=t*.8;big.position.y=halo.position.y=ring.position.y=9+Math.sin(t)*.7;ring.rotation.set(1.3+Math.sin(t*.7)*.3,t*.5,0);bits.forEach((b,i)=>{const a=t*.18+i*.7;b.position.set(-75+Math.cos(a)*(19+i%3*4),8+i%4*2+Math.sin(t+i),-145+Math.sin(a)*(19+i%3*4));b.rotation.x=t*.4+i})});
  for(let i=0;i<22;i++){const a=R(0,6.283),r=R(8,25),x=CR.x+Math.cos(a)*r,z=CR.z+Math.sin(a)*r;if(Math.abs(z+145)<3||!free(x,z,.5))continue;const h=R(.5,1.6),c=C[i%5];cyl(.13,.17,h,'#d8ccf0',x,h/2,z,scene,7);const cap=ball(.5*h,lit(c),x,h,z,scene,false);cap.scale.y=.45;glow(c,h*1.6,x,h,z,scene,.35)}
  scatter(new T.OctahedronGeometry(.17,0),'#a88cff',260,CR,.1,1.3)}
 // ── 🏰 харанхуй цайз ──
 {const wall='#3a3448',dark='#241f30';
  const tower=(x,z,h)=>{cyl(2,2.3,h,wall,x,h/2,z,scene,10);cyl(2.4,2.4,.6,dark,x,h+.3,z,scene,10);add(new T.ConeGeometry(2.5,3.2,10),'#4b1f5e',x,h+2.2,z);box(.5,1,.2,lit('#c87bff'),x,h*.65,z+2.12,scene,false);solid(x,z,2.3)};
  for(const[x,z,h]of[[-93,-46,9],[-57,-46,9],[-101,-70,7],[-49,-82,7]])tower(x,z,h);
  for(let x=-90;x<=-60;x+=3){box(3,4.5,1.4,wall,x,2.25,-43);if(x%2)box(1.2,.9,1.5,dark,x,4.9,-43);solid(x,-43,1.6)}
  {const g=group(-75,0,-44.5);box(9,8,2,dark,0,4,0,g);box(3.4,5,.2,'#0c0814',0,2.5,-1.05,g,false);box(3.8,.5,.3,lit('#c87bff'),0,5.2,-1.1,g,false);for(const x of[-3.5,-1.2,1.2,3.5])box(1.3,1.4,2.1,wall,x,8.6,0,g);solid(-77.5,-44.5,2.4);solid(-72.5,-44.5,2.4);solid(-75,-44,2)}
  for(const x of[-81,-69]){cyl(.1,.12,6,'#14101c',x,3,-58,scene,8);const f=box(2,3,.08,'#6b1f8a',x,4.4,-58);up(t=>f.rotation.y=Math.sin(t*2+x)*.25);solid(x,-58,.3)}
  const flame=(x,z)=>{cyl(.16,.22,1.8,dark,x,.9,z,scene,8);cyl(.5,.28,.45,wall,x,2,z,scene,10);const f=[['#7a1fff',1.6],['#c04bff',1.05],['#f3d0ff',.55]].map(([c,s],i)=>glow(c,s,x,2.45+i*.16,z,scene,.9));up(t=>f.forEach((m,i)=>m.scale.setScalar([1.6,1.05,.55][i]*(1+Math.sin(t*12+i*2+x)*.16))));solid(x,z,.5)};
  for(const[x,z]of[[-80,-88],[-70,-88],[-83,-66],[-67,-66],[-83,-50],[-67,-50]])flame(x,z);
  disc(-75,-56,7,'#191423',.02);const rune=add(new T.RingGeometry(5.4,6,6),lit('#a04bff'),-75,.05,-56,scene,false),rune2=add(new T.RingGeometry(3.4,3.8,3),lit('#d89aff'),-75,.055,-56,scene,false);rune.rotation.x=rune2.rotation.x=-Math.PI/2;up(t=>{rune.rotation.z=t*.4;rune2.rotation.z=-t*.7});
  const orb=ball(1.3,'#0b0612',-75,13,-56,scene,false),oh=glow('#9b30ff',8,-75,13,-56,scene,.75),sh=Array.from({length:14},(_,i)=>glow('#d89aff',.5,0,0,0,scene,.9));up(t=>{orb.position.y=oh.position.y=13+Math.sin(t*1.3)*.6;sh.forEach((m,i)=>{const a=t*1.4+i*.45;m.position.set(-75+Math.cos(a)*(2.4+i%3),orb.position.y+Math.sin(a*2+i)*1.2,-56+Math.sin(a)*(2.4+i%3))})});
  for(const[x,z]of[[-97,-58],[-92,-88],[-64,-96],[-52,-58],[-100,-82],[-56,-94]]){cyl(.18,.4,3.6,'#17111f',x,1.8,z,scene,6);for(const[a,y]of[[.9,2.6],[-1,3.1],[.4,3.7]])cyl(.06,.12,1.5,'#17111f',x+Math.sin(a)*.65,y+.4,z,scene,5).rotation.z=-a;solid(x,z,.5)}
  scatter(new T.DodecahedronGeometry(.17,0),'#120e1a',360,DK,.07,1.3)}
 return{update(t){for(const f of ups)f(t)}}}
