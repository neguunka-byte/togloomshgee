// 🐍 Могойн 3D дүрслэл: цэцэрлэг, гялгар могой, алим. st() = {body,tail,food,at,STEP,over,n}
const snake3d=(c,N,S0,st)=>V3(c,{W:N*S0,H:N*S0,pad:30,top:true,tilt:.46,sat:1.1},S=>{const{T}=S,q=S0/S.U,C=(a,b,z=0)=>S.at(a*S0+S0/2,b*S0+S0/2,z),L=N*q;
 // зүлэг: хоёр өнгийн дөрвөлжин, эргэн тойрон модон хашаа, ой
 const turf=c=>S.mat(c,{map:FX3.grain('turf'),roughness:.95,envMapIntensity:.2}),tile=FX3.rbox(q,q,.5,.06,1),t1=new T.InstancedMesh(tile,turf('#74bd45'),N*N),d=new T.Object3D(),col=new T.Color();
 for(let i=0;i<N*N;i++){d.position.set(...C(i%N,i/N|0,-.25));d.updateMatrix();t1.setMatrixAt(i,d.matrix);t1.setColorAt(i,col.set(((i%N)+(i/N|0))%2?'#ffffff':'#c9dca0'))}t1.receiveShadow=true;S.sc.add(t1);
 S.add(new T.PlaneGeometry(60,60),turf('#5fae3c'),[0,0,-.35]);
 const log=[],R=new T.CylinderGeometry(.2,.2,1,12);for(const[x,y,r,l]of[[0,L/2+.28,[0,0,1.5708],L+.9],[0,-L/2-.28,[0,0,1.5708],L+.9],[L/2+.28,0,[0,0,0],L+.9],[-L/2-.28,0,[0,0,0],L+.9]])log.push([R,'#b9793f',[x,y,.28],{r,s:[1,l,1],g:.8}],[R,'#a06530',[x,y,.62],{r,s:[.75,l,.75],g:.8}]);
 for(let i=0;i<=8;i++)for(const k of[-1,1]){const u=(i/8-.5)*(L+.56);log.push([FX3.rbox(.34,.34,1.1,.08),'#8a5428',[u,k*(L/2+.28),.4]],[FX3.rbox(.34,.34,1.1,.08),'#8a5428',[k*(L/2+.28),u,.4]])}S.mold(log);
 for(const[x,y,k,s]of[[-1,1,1.15,1],[1,1,1.05,2],[-1,-1,.8,4],[1,-1,.85,7]])treeMesh(S,[0,0,0],S.stand([x*(L/2+1),y*(L/2+.95),0]),k,['#4caf3f','#6cbf3a','#3f9f4a'][s%3],s);
 for(let i=0;i<46;i++){const a=i/46*6.28,r=L/2+.85+(i*7%5)*.13,m=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),p=[Math.cos(a)/m*r,Math.sin(a)/m*r,0],g=S.stand(p),fc=['#ff6f9f','#ffd23a','#ffffff','#b77bff'][i%4];S.mold(i%3?[[new T.CylinderGeometry(.03,.04,.3,6),'#3f9f3a',[0,.15,0]],...[0,1,2,3,4].map(k=>[new T.SphereGeometry(.09,8,6),fc,[Math.cos(k*1.257)*.1,.32,Math.sin(k*1.257)*.1],{s:[1,.6,1]}]),[new T.SphereGeometry(.07,8,6),'#ffb020',[0,.35,0],{e:.3}]]:[[new T.SphereGeometry(.24,10,8),'#a7adb8',[0,.08,0],{s:[1.2,.7,1]}],[new T.ConeGeometry(.06,.4,5),'#57b845',[.24,.18,.1]],[new T.ConeGeometry(.06,.3,5),'#7fd35a',[-.24,.14,.1]]],[0,0,0],g)}
 // алим
 const ap=S.stand([0,0,.55]),sp=new T.SphereGeometry(.5,26,20);{const p=sp.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z);p.setY(i,y*.95-(y>0?.2*Math.exp(-r*r*28):-.1*Math.exp(-r*r*30)))}sp.computeVertexNormals()}
 const appleL=[[sp,'#ff2a32',[0,0,0],{g:.16,ao:.35}],[new T.CylinderGeometry(.035,.045,.3,8),'#6b3f1c',[.02,.5,0],{r:[0,0,-.2]}],[new T.SphereGeometry(.2,12,8),'#62cc3a',[.2,.56,0],{s:[1,.22,.55],r:[0,0,.35],g:.4}]];S.mold(appleL,[0,0,0],ap,'#ffd0b0');
 const halo=S.add(new T.CircleGeometry(.95,32),new T.MeshBasicMaterial({color:'#ffe98a',transparent:true,opacity:.2,depthWrite:false}),[0,0,.03],S.sc,false);
 // могой: бөмбөгнүүд нягт байрлаж нэг бие болно
 const MAX=1100,sk=new T.MeshPhysicalMaterial({color:'#fff',roughness:.28,clearcoat:.7,clearcoatRoughness:.25,envMap:S.env,envMapIntensity:.8}),bod=new T.InstancedMesh(new T.SphereGeometry(1,16,12),sk,MAX);bod.castShadow=bod.receiveShadow=true;bod.frustumCulled=false;for(let i=0;i<MAX;i++)bod.setColorAt(i,col.set('#5fd03a'));S.sc.add(bod);
 const head=S.stand([0,0,.5]),B=new T.SphereGeometry(1,22,16),eyes=[];S.mold([[B,'#ffa52e',[0,0,0],{s:[.6,.5,.66],g:.28}],[B,'#ffbf4a',[0,-.04,.38],{s:[.47,.36,.42],g:.28}],[B,'#fff0c4',[0,-.2,.3],{s:[.44,.22,.45],g:.4}],...[-1,1].flatMap(k=>[[B,'#7a3d10',[k*.13,.1,.77],{s:[.04,.035,.03]}],[B,'#ff9a8a',[k*.4,-.05,.45],{s:[.1,.07,.1],ao:0}]])],[0,0,0],head);
 for(const k of[-1,1]){const e=S.group([k*.27,.36,.24],head);S.mold([[B,'#ffffff',[0,0,0],{s:[.2,.23,.2],g:.12,ao:.05}],[B,'#1c1410',[k*.02,.05,.13],{s:[.11,.14,.1],g:.1}],[B,'#ffffff',[k*.02+.04,.12,.21],{s:[.04,.045,.03],e:1}]],[0,0,0],e);eyes.push(e)}
 const ton=S.mold([[FX3.rbox(.07,.03,.5,.015),'#ff3d5e',[0,0,.25]],[FX3.rbox(.05,.03,.2,.012),'#ff3d5e',[.05,0,.52],{r:[0,.5,0]}],[FX3.rbox(.05,.03,.2,.012),'#ff3d5e',[-.05,0,.52],{r:[0,-.5,0]}]],[0,-.1,.75],head);
 let n0=0,bulge=9,ang=null,dead=0,boom=false;
 return(dt,t)=>{const s=st(),k=s.at?Math.min(1,(performance.now()-s.at)/s.STEP):1,b=s.body,last=b[b.length-1],lerp=(a,z)=>[a[0]+(z[0]-a[0])*k,a[1]+(z[1]-a[1])*k],h=s.over&&!s.won?b[0]:lerp(b[1],b[0]),path=[h,...b.slice(1),lerp(s.tail||last,last)];
  if(s.n>n0){n0=s.n;bulge=0;const p=C(...b[0],.6);S.spark(p,['#ff4a4a','#ffd23a','#8cf05a','#fff'],20,1);S.ring([p[0],p[1],.15],'#ffe27a',1.6);S.shake(.04)}
  if(s.over&&!s.won&&!boom){boom=true;S.shake(.35);S.spark(C(...b[0],.7),['#ffd23a','#fff','#ff7b3a'],30,1.2);S.puffs(C(...b[0],.6),'#fff',8,1.1)}
  // алим
  const a=C(...s.food);ap.root.position.set(a[0],a[1],.62+Math.sin(t*4)*.09);ap.rotation.y=t*1.4;ap.scale.setScalar(1+Math.sin(t*6)*.04);halo.position.set(a[0],a[1],.03);halo.material.opacity=.16+Math.sin(t*5)*.07;
  // биеийн цэгүүд: булан бүрийг зөөлөн муруйлгана
  bulge+=dt*16;let i=0,len=0;const tot=path.length-1,pt=u=>{const j=Math.min(tot-1,Math.max(0,Math.floor(u))),f=u-j,P=path[j],Q=path[j+1];let x=P[0]+(Q[0]-P[0])*f,y=P[1]+(Q[1]-P[1])*f;const near=f<.5?j:j+1,w=.5-Math.abs(f-(f<.5?0:1));if(near>0&&near<tot){const A=path[near-1],Z=path[near+1],M=path[near];x+=((A[0]+Z[0])/2-M[0])*w*w;y+=((A[1]+Z[1])/2-M[1])*w*w}return[x,y]};
  for(let u=.15;u<tot&&i<MAX;u+=.17){const p=pt(u),e=Math.min(1,(tot-u)/2.2),r=(.3+.23*e)*(u<.6?.93:1)+.16*Math.exp(-((u-bulge)**2)*1.2),w=Math.sin(u*2.4-t*5)*.02;d.position.set(...C(p[0],p[1],r*.86+w));d.rotation.set(0,0,0);d.scale.set(r,r,r*.92);d.updateMatrix();bod.setMatrixAt(i,d.matrix);const z=Math.floor(u/.68)%3;bod.setColorAt(i,col.set(dead>0?'#c9a27a':z===0?'#e8531f':z===1?'#ffc23a':'#ff9a2a'));i++}
  bod.count=i;bod.instanceMatrix.needsUpdate=bod.instanceColor.needsUpdate=true;
  const g=pt(.35),v=s.over?[b[0][0]-b[1][0],b[0][1]-b[1][1]]:[h[0]-g[0],h[1]-g[1]],want=Math.atan2(v[0],v[1]);if(ang==null)ang=want;let df=want-ang;df=Math.atan2(Math.sin(df),Math.cos(df));ang+=df*Math.min(1,dt*18);
  head.root.position.set(...C(h[0],h[1],.52+Math.sin(t*3)*.03));head.rotation.y=ang;const bl=t%3.4<.12?.1:1;for(const e of eyes)e.scale.y=boom?.25:bl;ton.scale.z=Math.max(.05,Math.sin(t*2.2)>.55?Math.abs(Math.sin(t*18)):.05);
  if(boom){dead+=dt;head.rotation.z=Math.sin(dead*16)*.35*Math.exp(-dead*2)}
 }});
