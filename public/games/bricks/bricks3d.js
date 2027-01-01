// 🏓 Тоосго эвдэхийн 3D дүрслэл. st() = {B,bx,by,px,vy,live,over,n}
const bricks3d=(c,W,H,st)=>V3(c,{W,H,pad:12,tilt:.2,dist:36,sky:['#1a1f6a','#4a2f9a','#c25a8a'],amb:1.1,glow:.5,sat:1.3},S=>{const{T}=S,U=S.U,Sp=new T.SphereGeometry(1,24,18),d=new T.Object3D();
 // арын хана: бөөрөнхий чулуун хавтан, гэрэлт чулуунууд
 const wall=new T.InstancedMesh(FX3.rbox(1.9,1.9,.8,.28,1),S.mat('#4a46a8',{roughness:.55}),130),col=new T.Color();for(let i=0;i<130;i++){const a=i%10,b=i/10|0;d.position.set((a-4.5)*2,(b-6)*2,-3.4-((i*37)%5)*.09);d.updateMatrix();wall.setMatrixAt(i,d.matrix);wall.setColorAt(i,col.set(['#8f8cff','#7a76f0','#a09cff','#6c66d8'][(i*7+b)%4]))}wall.receiveShadow=true;S.sc.add(wall);
 for(const[x,y,q]of[[-7,-3,'#5fe0ff'],[7.2,1,'#ff8ae2'],[-6.5,8,'#ffd23a'],[6.5,-7,'#8cf05a'],[0,-1,'#b78cff']])S.mold([[new T.OctahedronGeometry(.42),q,[0,0,0],{e:1.5,g:.1}]],[x,y,-2.7]);
 // модон хүрээ
 const fr=[],L=H/U+1.3,R=new T.CylinderGeometry(.3,.3,1,14);for(const k of[-1,1])fr.push([R,'#b06f35',[k*(W/2/U+.32),0,0],{s:[1,L+2,1],g:.6}]);fr.push([R,'#c07c3c',[0,H/2/U+.32,0],{s:[1,W/U+1.2,1],r:[0,0,1.5708],g:.6}]);for(const k of[-1,1])for(const y of[-.55,-.1,.35,1])fr.push([new T.TorusGeometry(.32,.07,8,20),'#ffc43a',[k*(W/2/U+.32),y*(H/2/U+.1),0],{r:[1.5708,0,0],m:.9,g:.25}]);S.mold(fr);
 // тоосго: чихэр шиг гялгар
 const bg=FX3.rbox(46/U,18/U,1.15,.22),CM={},bm=q=>CM[q]||=new T.MeshPhysicalMaterial({color:new T.Color(q).multiplyScalar(.62),roughness:.3,clearcoat:.8,clearcoatRoughness:.15,envMap:S.env,envMapIntensity:.45,emissive:q,emissiveIntensity:.12}),meshes=st().B.map(b=>{const m=S.add(bg,bm(b.c),S.at(b.x+23,b.y+9,0));m.userData={p:m.position.clone(),b,i:0};return m});
 const falling=[];
 // тавцан, бөмбөг
 const pad=S.group(),pg=S.mold([[new T.CapsuleGeometry(.3,76/U-.6,8,20),'#c9803c',[0,0,0],{r:[0,0,1.5708],g:.35}],...[-1,1].flatMap(k=>[[new T.CylinderGeometry(.33,.33,.5,22),'#ffc43a',[k*1.15,0,0],{r:[0,0,1.5708],m:.95,g:.2}],[Sp,'#ffc43a',[k*1.6,0,0],{s:[.34,.33,.33],m:.95,g:.2}],[Sp,'#5fe0ff',[k*1.84,0,0],{s:[.14,.14,.14],e:1.8}]]),[Sp,'#ff4d6e',[0,.05,.28],{s:[.2,.15,.1],e:.9}]],[0,0,0],pad);
 const ball=S.add(Sp,new T.MeshStandardMaterial({color:'#ffffff',roughness:.12,metalness:.35,envMap:S.env,envMapIntensity:1.5,emissive:'#ffe9a8',emissiveIntensity:.5}),[0,0,0]);ball.scale.setScalar(.37);const glow=new T.PointLight('#ffdf9a',18,9);ball.add(glow);glow.position.z=3;
 const tr=new T.InstancedMesh(Sp,new T.MeshBasicMaterial({color:new T.Color('#ffd98a').multiplyScalar(1.6),transparent:true,opacity:.4,depthWrite:false}),14);tr.frustumCulled=false;S.sc.add(tr);const hist=[];
 let squash=0,wob=0,v0=0,l0=3,lx=0;
 return(dt,t)=>{const s=st();
  for(const m of meshes){const u=m.userData;if(!u.b.on&&!u.out){u.out=1;const p=u.p;S.spark([p.x,p.y,.6],[u.b.c,'#fff',u.b.c],12,.9,.3);S.ring([p.x,p.y,.7],u.b.c,1.5,.3);S.shake(.05);m.visible=false}else if(u.b.on){m.position.z=Math.sin(t*1.6+u.p.x*.5+u.p.y)*.06}}
  const p=S.at(s.bx,s.by,0);if(v0*s.vy<0){squash=1;if(s.vy<0&&p[1]<-7){wob=1;S.spark([p[0],p[1]-.3,.3],['#ffe27a','#fff'],8,.6)}}v0=s.vy;squash=Math.max(0,squash-dt*6);wob=Math.max(0,wob-dt*4);
  if(s.live<l0){l0=s.live;S.shake(.3)}
  ball.position.set(...p);ball.scale.set(.37*(1+squash*.25),.37*(1-squash*.25),.37);ball.visible=!s.over||s.n===35;
  hist.unshift(p);if(hist.length>14)hist.pop();hist.forEach((h,i)=>{d.position.set(h[0],h[1],-.05);d.rotation.set(0,0,0);d.scale.setScalar(s.vy?.34*(1-i/14):.001);d.updateMatrix();tr.setMatrixAt(i,d.matrix)});tr.count=hist.length;tr.instanceMatrix.needsUpdate=true;
  pad.position.set(...S.at(s.px,H-22,0));pad.position.y-=wob*.15;const vx=(s.px-lx);lx=s.px;pad.rotation.z+=((-vx*.02)-pad.rotation.z)*Math.min(1,dt*14);pg.rotation.x=t*.6}});
