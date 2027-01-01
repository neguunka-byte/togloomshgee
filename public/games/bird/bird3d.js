// 🐤 Flappy Bird-ийн 3D дүрслэл. st() = {y,v,n,go,over,t,pipes}
const bird3d=(c,W,H,G,GAP,st)=>V3(c,{W,H,tilt:.1,side:.06,dist:40,sky:['#3aa0f0','#8fd6ff','#ffeecb'],glow:.3,sat:1.38},S=>{const{T}=S,U=S.U,gy=(H/2-G)/U,wide=W/U+14;
 // нар, үүл, уулс
 const sun=S.add(new T.CircleGeometry(2.2,40),new T.MeshBasicMaterial({color:new T.Color('#fff0b0').multiplyScalar(3)}),[6.5,6.4,-26],S.sc,false);S.add(new T.CircleGeometry(5.5,40),new T.MeshBasicMaterial({color:'#fff3c8',transparent:true,opacity:.16,depthWrite:false}),[6.5,6.4,-26.2],S.sc,false);
 const clouds=[0,1,2,3,4,5].map(i=>Object.assign(cloudMesh(S,[(i*6.1)%26-13,3+(i*2.7)%7,-10-i%3*5],1+i%3*.35),{sp:.35+i%3*.18}));
 const lf=S.leaf||=new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),hills=[];for(const[z,col,k,sp,h]of[[-22,'#6fd0b0',5.6,.25,1.1],[-13,'#48bd6c',3.9,.5,.8],[-7,'#3fae36',2.4,.9,.6]])for(let i=0;i<7;i++){const m=S.add(FX3.puff(k*(.85+i%3*.18),col,i+k,'#e8ff90',.2),lf,[i*k*1.5-k*4.5,gy-k*.35,z],S.sc,false);m.scale.y=h;hills.push([m,sp,k*1.5*7])}
 const trees=[0,1,2,3,4].map(i=>[treeMesh(S,[i*6.4-14,gy,-3.6-i%2*1.2],S.sc,1.15+i%3*.2,['#4caf3f','#7cc43a','#38a05a'][i%3],i+1),1.7,32]);
 // газар: зүлэгтэй ирмэг, шороо
 const gt=FX3.grain('turf').clone();gt.repeat.set(7,2);gt.needsUpdate=true;gt.userData.own=1;const top=S.add(FX3.rbox(wide,.45,9,.2),S.mat('#7ccf3c',{roughness:.95,map:gt}),[0,gy-.22,-1.4]);S.add(FX3.rbox(wide,3,8.7,.2),S.mat('#b8763a',{roughness:.95,map:FX3.grain('sand')}),[0,gy-1.9,-1.5]);
 const studs=[];for(let i=0;i<16;i++)studs.push(S.add(FX3.puff(.22+i%3*.07,'#e0a766',i,'#fff',.2),lf,[i*1.9-15,gy-.85-i%2*.3,2.9],S.sc));
 const blades=new T.InstancedMesh(new T.ConeGeometry(.07,.5,5),S.mat('#5cb82e',{roughness:.8}),90),d=new T.Object3D(),bx=Array.from({length:90},(_,i)=>[i*.36-16,-.9+(i*37%40)/11,.6+(i*13%7)/9]);S.sc.add(blades);
 // хоолой: гялгар, амсартай
 const PW=52/U,PH=26,cyl=(a,h)=>new T.CylinderGeometry(a,a,h,36),body=S.mat('#3fc22e',{roughness:.22,metalness:.1,envMapIntensity:1}),band=S.mat('#9bf04a',{roughness:.2,envMapIntensity:1}),dark=S.mat('#1d6d1c',{roughness:.5}),gb=cyl(PW/2*.94,PH),gl=cyl(PW/2+.22,.9),gr=new T.TorusGeometry(PW/2+.2,.1,10,36),gi=cyl(PW/2*.8,.06);
 const mk=()=>{const g=S.group();for(const k of[1,-1]){const h=S.group([0,0,0],g);S.add(gb,body,[0,k*PH/2,0],h);S.add(gl,body,[0,k*.45,0],h);for(const y of[.04,.86]){const r=S.add(gr,band,[0,k*y,0],h);r.rotation.x=1.5708}S.add(gi,dark,[0,0,0],h);g[k>0?'up':'dn']=h}return g},pool=[mk(),mk(),mk(),mk()];
 // шувуу
 const b=S.group(),Sp=new T.SphereGeometry(1,26,20),bird=S.group([0,0,0],b);S.mold([[Sp,'#ffcf24',[0,0,0],{s:[.86,.78,.76],g:.42}],[Sp,'#fff2c2',[.16,-.22,0],{s:[.62,.52,.66],g:.5}],[Sp,'#ff8a1c',[.86,-.02,0],{s:[.36,.17,.24],g:.3}],[Sp,'#e0641a',[.8,-.16,0],{s:[.27,.1,.2],g:.35}],
  ...[-1,1].flatMap(k=>[[Sp,'#ffffff',[.45,.27,k*.42],{s:[.27,.31,.24],g:.12,ao:.05}],[Sp,'#1a1210',[.6,.27,k*.56],{s:[.13,.17,.11],g:.1}],[Sp,'#ffffff',[.67,.35,k*.63],{s:[.05,.055,.04],e:1}],[Sp,'#ff9a7a',[.38,-.06,k*.64],{s:[.15,.09,.06],ao:0}]]),
  ...[-1,0,1].map(k=>[Sp,k?'#ffb81c':'#ff9a1c',[-.86,.12+k*.02,k*.16],{s:[.4,.09,.15],r:[0,k*.35,-.45]}]),...[0,1,2].map(i=>[Sp,'#ffb81c',[-.02-i*.13,.8-i*.05,0],{s:[.09,.24,.07],r:[0,0,.5+i*.35]}])],[0,0,0],bird);
 const wings=[-1,1].map(k=>{const w=S.group([-.1,.08,k*.62],bird);S.mold([[Sp,'#ffae16',[-.14,0,k*.3],{s:[.42,.1,.4],g:.45}],[Sp,'#ff8f12',[-.34,-.01,k*.44],{s:[.3,.07,.3],g:.45}]],[0,0,0],w);return w});
 let n0=0,v0=0,beat=0,x0=0,dead=null,puff=0;
 return(dt,t)=>{const s=st(),mv=(s.over?0:1)*(s.t-x0)/60;x0=s.t;
  const wrap=(m,sp,span)=>{m.position.x-=sp*mv*2;if(m.position.x<-span/2)m.position.x+=span};for(const[m,sp,span]of hills)wrap(m,sp,span);for(const[m,sp,span]of trees)wrap(m,sp*1.5,span);for(const m of clouds)wrap(m,m.sp,30);for(const m of studs)wrap(m,3.3,30.4);gt.offset.x=(s.t*2.2/U/wide*7)%1;
  for(let i=0;i<90;i++){const q=bx[i];q[0]-=mv*6.6;if(q[0]<-16)q[0]+=32.4;d.position.set(q[0],gy+.12,q[1]-.6);d.scale.set(1,q[2],1);d.rotation.z=Math.sin(t*3+i)*.15;d.updateMatrix();blades.setMatrixAt(i,d.matrix)}blades.instanceMatrix.needsUpdate=true;
  pool.forEach((g,i)=>{const p=s.pipes[i];g.visible=!!p;if(p){g.position.x=(p.x+26-W/2)/U;g.up.position.y=(H/2-p.h)/U;g.dn.position.y=(H/2-p.h-GAP)/U}});
  const p=S.at(90,s.y,0);b.position.set(...p);if(s.v<v0-2){beat=1;S.puffs([p[0]-.7,p[1]-.5,.2],'#ffffff',3,.55)}v0=s.v;beat=Math.max(0,beat-dt*3.2);
  const fl=s.over?0:Math.sin(t*(beat?34:13))*(beat?.95:.4);wings.forEach((w,i)=>w.rotation.x=(i?-1:1)*(fl+.1));
  bird.rotation.z=-Math.max(-.45,Math.min(1.2,s.v*.08));bird.scale.set(1-beat*.08,1+beat*.1,1);bird.rotation.y=-.28;
  if(s.n>n0){n0=s.n;S.spark([p[0]+.6,p[1],.8],['#ffe27a','#fff','#8cf05a'],12,.8);S.ring([p[0],p[1],1],'#ffe27a',1.8)}
  if(s.over){if(dead==null){dead=0;S.shake(.4);S.spark([p[0]+.5,p[1],.8],['#ffd23a','#fff','#ff8a1c'],30,1.2);S.puffs(p,'#fff',8,1.2)}dead+=dt;const y=p[1]+dead*5-dead*dead*16;b.position.y=Math.max(gy+.62,y);b.position.z=Math.min(1.6,dead*3);bird.rotation.z=b.position.y>gy+.63?-dead*7:-2.9}
 }});
