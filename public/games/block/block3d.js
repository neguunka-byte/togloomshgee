// 🧱 Obby-ийн 3D дүрслэл. st() = {P,B,lv,won,started,wait,coins,falls,save}
const block3d=(c,st)=>V3(c,{W:360,H:260,tilt:.2,side:.16,dist:30,sky:[['#2f8fe8','#9adcff','#fff1cf'],['#ff7a5a','#ffc08a','#ffeec0'],['#3b2f9a','#8a6ae0','#ffc0e0']][st().lv-1],amb:1.25,glow:.4,sat:1.22},S=>{const{T}=S,U=S.U,lv=st().lv,Sp=new T.SphereGeometry(1,20,14),lf=S.leaf||=new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),Y=y=>(130-y)/U,C=c=>new T.Color(c);
 const world=S.group(),far=S.group(),X=x=>x/U,pal=[['#6fd0b0','#48bd6c'],['#e8946a','#c96a4a'],['#9a86e8','#7a5fd0']][lv-1];
 S.add(new T.CircleGeometry(2,40),new T.MeshBasicMaterial({color:C('#fff0b0').multiplyScalar(3)}),[8,5,-30],S.sc,false);
 const wrap=[];for(let i=0;i<8;i++)wrap.push([cloudMesh(S,[i*5.4-20,2.6+(i*2.3)%5,-9-i%3*5],.9+i%3*.35),.25+i%3*.1,43]);
 for(let i=0;i<9;i++){const m=S.add(FX3.puff(3+i%3,pal[i%2],i,'#fff6c0',.25),lf,[i*6-27,Y(262)-.6,-15-i%2*5],S.sc,false);m.scale.y=1.1+i%3*.35;wrap.push([m,.4+i%2*-.15,54])}
 // агаарт хөвөх арлууд
 for(let i=0;i<5;i++){const g=S.group([i*9-20,1.2+(i*1.7)%3.4,-7-i%2*3]);S.mold([[new T.ConeGeometry(1.3,1.9,9),'#a5764a',[0,-.95,0],{r:[3.14,0,0],g:.9}],[new T.CylinderGeometry(1.45,1.3,.4,20),pal[1],[0,.05,0],{g:.9}]],[0,0,0],g);treeMesh(S,[.2,.2,0],g,.75,pal[0],i+2);wrap.push([g,.55,45,g.position.y])}
 // лав: урсаж гэрэлтэнэ
 const lt={value:0},lava=new T.ShaderMaterial({uniforms:{t:lt,x:{value:0}},vertexShader:'varying vec2 v;uniform float t;void main(){v=position.xy;vec3 p=position;p.z+=sin(p.x*1.1+t*2.)*.12+cos(p.y*1.7+t*1.6)*.1;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec2 v;uniform float t,x;float n(vec2 p){return sin(p.x+sin(p.y*1.3+t*.7))*cos(p.y-sin(p.x*.9-t*.5));}void main(){vec2 p=(v+vec2(x,0.))*.9;float a=n(p)+.5*n(p*2.3+3.);float k=smoothstep(-.9,1.2,a);vec3 c=mix(vec3(.5,.02,.0),vec3(1.6,.32,.02),k);c=mix(c,vec3(3.2,1.7,.35),smoothstep(.84,1.05,k));gl_FragColor=vec4(c,1.);}'}),lm=new T.Mesh(new T.PlaneGeometry(60,32,70,30),lava);lm.rotation.x=-1.5708;lm.position.set(0,Y(252),4);S.sc.add(lm);const lg=new T.PointLight('#ff6a1a',60,16);lg.position.set(0,Y(240),3);S.sc.add(lg);
 // тавцан
 const mats=new Map(),pm=c=>{const k=C(c.replace(/^hsl\((\S+) (\S+) /,'hsl($1,$2,'));k.multiplyScalar(.72);const h=k.getHexString();if(!mats.has(h))mats.set(h,new T.MeshPhysicalMaterial({color:k,roughness:.32,clearcoat:.6,clearcoatRoughness:.2,envMap:S.env,envMapIntensity:.5}));return mats.get(h)},white=S.mat('#fff8ea',{roughness:.5}),dark=S.mat('#3a2f4a'),gold=S.mat('#ffc32e',{metalness:.8,roughness:.25,emissive:'#ff9a10',emissiveIntensity:.25});
 const stud=new T.CylinderGeometry(.17,.17,.14,16),view=new Map(),capE=[S.mat('#ff4d5e',{side:T.DoubleSide}),S.mat('#ffd21f',{side:T.DoubleSide,emissive:'#ffb000',emissiveIntensity:.4})];
 const mk=b=>{const g=S.group([X(b.x+b.w/2),Y(b.y),0],world),w=b.w/U,m=pm(b.c);S.add(new T.BoxGeometry(w-.06,.72,2.3),S.mat('#4a3550',{roughness:.7}),[0,-.62,0],g);S.add(FX3.rbox(w,.5,2.6,.16),m,[0,-.25,0],g);S.add(FX3.rbox(w+.08,.12,2.66,.05),white,[0,-.5,0],g);
  const nx=Math.max(1,Math.floor((w-.3)/.62)),im=new T.InstancedMesh(stud,m,nx*3),d=new T.Object3D();im.castShadow=true;let i=0;for(let a=0;a<nx;a++)for(const z of[-.8,0,.8]){d.position.set((a-(nx-1)/2)*.62,.05,z);d.updateMatrix();im.setMatrixAt(i++,d.matrix)}g.add(im);const v={g,b,pop:0};
  if(b.coin)v.coin=coinMesh(S,[0,25/U,0],g);
  if(b.cp){const f=S.group([0,0,-.5],g);S.mold([[new T.CylinderGeometry(.06,.07,2.1,10),'#fff4dc',[0,1,0],{g:.4}],[Sp,'#ffc43a',[0,2.1,0],{s:[.13,.13,.13],m:.9,g:.25}]],[0,0,0],f);const geo=new T.PlaneGeometry(1,.65,8,2);geo.translate(.5,0,0);v.flag=S.add(geo,capE[0],[.06,1.68,0],f)}
  // бут цохих багана: шар хар судалтай
  if(b.bar){const h=b.y-20,y0=Y(0)+5-Y(b.y),bt=20/U,x=(142.5-b.w/2)/U,L=[[FX3.rbox(1.25,y0-bt-.5,1.9,.14),'#5b4a7a',[x,(y0+bt+.5)/2,0],{g:.5}],[FX3.rbox(1.45,.5,2.2,.12),'#ffcf24',[x,bt+.26,0],{g:.35}]];for(let k=-2;k<3;k++)L.push([FX3.rbox(.14,.46,.04,.01),'#2a2030',[x+k*.28,bt+.26,1.1],{r:[0,0,-.45]}]);for(let k=0;k<5;k++)L.push([new T.ConeGeometry(.11,.26,8),'#eef2f8',[x-.5+k*.25,bt+.02,.6],{r:[3.14,0,0],m:.8,g:.25}]);for(const y of[2.2,3.6,5])L.push([FX3.rbox(1.34,.16,1.98,.05),'#ffc43a',[x,y,0],{m:.8,g:.3}]);S.mold(L,[0,0,0],g)}
  return v};
 // баатар
 const r=blockMan(S,{shirt:'#e8456b',trim:'#ffd23a',pants:'#3553c9',hair:'#6b3a18',boots:'#f2f2f2'}),K=.58;r.g.scale.setScalar(K);const hero=S.group([0,0,0],world);hero.add(r.g);r.g.rotation.y=1.1;S.mold([[new T.TorusGeometry(.5,.06,8,24),'#ffd23a',[0,.62,0],{r:[1.57,0,0]}]],[0,0,0],r.head);
 let old=st(),on=true,falls=old.falls,coins=old.coins,sq=0,run=0,px=old.P.x,camx=old.P.x,cp=old.save,won=false,dust=0,vy=0;
 return(dt,t)=>{const s=st(),P=s.P;lt.value=t;
  if(s.falls>falls){falls=s.falls;const p=[0,Y(235),.5];p[0]=world.position.x+X(px);S.spark(p,['#ff7a1a','#ffe27a','#ff3a1a'],26,1.3);S.shake(.3)}
  const jumpBack=Math.abs(P.x-px)>60,mv=jumpBack?0:P.x-px;px=P.x;camx+=(P.x-camx)*(jumpBack?Math.min(1,dt*9):1);if(Math.abs(P.x-camx)>2&&!jumpBack)camx+=(P.x-camx)*Math.min(1,dt*9);
  // дэлгэцийн байрлал: тоглогч үргэлж x=110
  world.position.x=(110-180)/U-X(camx);lava.uniforms.x.value=X(camx);
  for(const w of wrap){w[0].position.x-=mv/U*w[1];if(w[0].position.x<-w[2]/2)w[0].position.x+=w[2];if(w[3])w[0].position.y=w[3]+Math.sin(t*.9+w[2]+w[1]*w[0].id)*.2}
  for(const b of s.B)if(b.x+b.w>camx-320&&!view.has(b))view.set(b,mk(b));
  for(const[b,v]of view){if(!s.B.includes(b)||b.x+b.w<camx-330){world.remove(v.g);v.g.traverse(o=>{if(o.isInstancedMesh)o.dispose()});view.delete(b);continue}
   if(v.coin){if(!b.coin){const p=[world.position.x+v.g.position.x,v.g.position.y+1.25,.6];S.spark(p,['#ffe27a','#fff','#ffb81f'],14,.8);S.ring(p,'#ffe27a',1.3);v.g.remove(v.coin);v.coin=null}else{v.coin.rotation.y=t*3+b.i;v.coin.position.y=1.25+Math.sin(t*3+b.i)*.08}}
   if(v.flag){const q=v.flag.geometry.attributes.position;for(let i=0;i<q.count;i++){const x=(i%9)/8;q.setZ(i,Math.sin(t*7-x*5)*.13*x)}q.needsUpdate=true;v.flag.material=capE[s.save.i>=b.i?1:0]}
   v.pop=Math.max(0,v.pop-dt*4);v.g.position.y=Y(b.y)-Math.sin(v.pop*3.14)*.12;v.g.scale.y=Math.min(1,(v.in=(v.in??0)+dt*3))}
  if(s.save!==cp){cp=s.save;if(cp.i){const p=[world.position.x+X(cp.x+cp.w/2),Y(cp.y)+2,.5];S.spark(p,['#ffe27a','#8cf05a','#6fe0ff','#ff6f9f'],34,1.3);S.ring(p,'#8cf05a',2.4)}}
  const feet=Y(P.y+30);hero.position.set(X(P.x+9),feet,.1);
  if(P.on&&!on){sq=1;for(const v of view.values())if(P.x+18>v.b.x&&P.x<v.b.x+v.b.w)v.pop=1;if(vy>3)S.puffs([world.position.x+hero.position.x,feet+.1,.7],'#fff',4,.6)}if(!P.on&&on&&P.v<0){sq=-1;S.puffs([world.position.x+hero.position.x,feet+.1,.7],'#fff',3,.5)}on=P.on;vy=P.v;sq+=(0-sq)*Math.min(1,dt*9);
  run+=mv/7.5;const idle=!s.started||s.wait>0;stride(r,idle?0:run,idle?0:.95,!P.on);if(idle){r.arms[0].rotation.x=Math.sin(t*3)*.12;r.arms[1].rotation.x=-2.7+Math.sin(t*9)*.25;r.arms[1].rotation.z=.25}else r.arms[1].rotation.z=0;
  const dk=P.h<30?.62:1;r.g.scale.set(K*(1+sq*.14),K*dk*(1-sq*.18),K*(1+sq*.14));r.torso.rotation.x=dk<1?.5:P.on&&!idle?.14:0;r.g.rotation.y=idle?.25:1.15;if(s.won){r.g.position.y=Math.abs(Math.sin(t*6))*.7;r.arms[0].rotation.x=r.arms[1].rotation.x=-2.8;r.g.rotation.y=.2;if(!won||Math.random()<dt*4){won=true;S.spark([(Math.random()-.5)*14,(Math.random()-.2)*7,1],['#ffe27a','#ff6f9f','#6fe0ff','#8cf05a'],26,1.5)}}else r.g.position.y=0}});
