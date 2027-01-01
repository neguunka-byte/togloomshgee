// 🎨 Mongol-D-ийн график: бүтэц (texture), тэнгэр, буу, дүр, орчны чимэглэл, эффект. Бүгдийг код зурна.
function mdGfx(T,scene,ren,MP){
 const rr=(()=>{let s=MP.n.length*977+31;return()=>(s=(s*16807)%2147483647)/2147483647})(),R=(a,b)=>a+rr()*(b-a),pick=a=>a[rr()*a.length|0];
 const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c};
 const texOf=(c,rx=1,ry=1,color=true)=>{const t=new T.CanvasTexture(c);if(color)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 // өндрийн зургаас товгорын (normal) зураг
 const normalOf=(c,k,rx=1,ry=1)=>{const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,o=canvas(w,h,g=>{const im=g.createImageData(w,h),d=im.data,H=(x,y)=>s[(((y+h)%h)*w+(x+w)%w)*4]/255;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(H(x-1,y)-H(x+1,y))*k,ny=(H(x,y+1)-H(x,y-1))*k,l=Math.hypot(nx,ny,1),i=(y*w+x)*4;d[i]=(nx/l*.5+.5)*255;d[i+1]=(ny/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=255}g.putImageData(im,0,0)});return texOf(o,rx,ry,false)};
 // өнгө ба өндрийг зэрэг зурна
 const paint=(w,h,base,draw)=>{const c=canvas(w,h,()=>{}),b=canvas(w,h,()=>{}),g=c.getContext('2d'),e=b.getContext('2d');g.fillStyle=base;g.fillRect(0,0,w,h);e.fillStyle='#808080';e.fillRect(0,0,w,h);draw(g,e,w,h);return[c,b]};
 const grain=(g,e,w,h,n,cols)=>{for(let i=0;i<n;i++){const x=rr()*w,y=rr()*h,s=1+rr()*3;g.globalAlpha=.35;g.fillStyle=pick(cols);g.fillRect(x,y,s,s);g.globalAlpha=1;e.fillStyle=rr()<.5?'#6c6c6c':'#969696';e.fillRect(x,y,s,s)}};
 const block=(g,e,x,y,w,h,col,rad=5)=>{e.fillStyle='#404040';e.fillRect(x,y,w,h);for(let i=0;i<3;i++){e.fillStyle=['#777','#a0a0a0','#c4c4c4'][i];e.beginPath();e.roundRect(x+2+i*2,y+2+i*2,w-4-i*4,h-4-i*4,rad);e.fill()}
  g.fillStyle=col;g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='#ffffff2e';g.fillRect(x+2,y+2,w-4,3);g.fillStyle='#0000002a';g.fillRect(x+2,y+h-5,w-4,4)};
 const blot=(g,x,y,r,col)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
 const crack=(g,e,x,y,n)=>{g.strokeStyle='#0000004d';e.strokeStyle='#333';g.lineWidth=e.lineWidth=1.5;g.beginPath();e.beginPath();g.moveTo(x,y);e.moveTo(x,y);for(let i=0;i<n;i++){x+=R(-9,9);y+=R(3,14);g.lineTo(x,y);e.lineTo(x,y)}g.stroke();e.stroke()};
 const W=MP.wall,D=MP.deco;
 const[wc,wb]=paint(256,448,W[0],(g,e,w,h)=>{
  if(D==='desert'||D==='village'){const rh=D==='desert'?44:34;for(let y=0,row=0;y<h;y+=rh,row++){for(let x=-((row%2)*40);x<w;){const bw=D==='desert'?84:R(34,78)|0;block(g,e,x,y,bw,rh,pick([W[0],W[0],...W[1]]),D==='village'?13:4);x+=bw}}}
  else if(D==='market'){grain(g,e,w,h,1500,W[1]);for(let i=0;i<9;i++)blot(g,rr()*w,rr()*h,R(25,70),pick(['#ffffff40','#b89a6a33']));for(let i=0;i<4;i++){const x=rr()*w,y=R(30,300);for(let r=0;r<3;r++)for(let k=0;k<3;k++)if(rr()<.75)block(g,e,x+k*30+(r%2)*15,y+r*15,29,14,pick(['#b8704a','#a9603c','#c07f58']),2)}
   for(let x=0;x<w;x+=32){block(g,e,x,h-118,32,32,'#1f7f86',3);g.fillStyle='#e8c15a';g.beginPath();g.moveTo(x+16,h-112);g.lineTo(x+26,h-102);g.lineTo(x+16,h-92);g.lineTo(x+6,h-102);g.fill()}}
  else{for(let y=0;y<h;y+=112)for(let x=0;x<w;x+=128){block(g,e,x,y,128,112,pick([W[0],...W[1]]),3);for(const[i,j]of[[12,12],[116,12],[12,100],[116,100]]){g.fillStyle='#3d464c';g.beginPath();g.arc(x+i,y+j,4,0,7);g.fill();e.fillStyle='#eee';e.beginPath();e.arc(x+i,y+j,4,0,7);e.fill()}}
   for(let x=-40;x<w;x+=40){g.fillStyle='#e0a81e';g.beginPath();g.moveTo(x,h-60);g.lineTo(x+20,h-60);g.lineTo(x+52,h-28);g.lineTo(x+32,h-28);g.fill()}for(let i=0;i<7;i++){const x=rr()*w,y=rr()*200,gr=g.createLinearGradient(0,y,0,y+150);gr.addColorStop(0,'#8a4a2066');gr.addColorStop(1,'#8a4a2000');g.fillStyle=gr;g.fillRect(x,y,R(3,10),150)}}
  grain(g,e,w,h,1400,W[1]);for(let i=0;i<7;i++)crack(g,e,rr()*w,rr()*h*.8,2+rr()*6|0);
  const gr=g.createLinearGradient(0,h-100,0,h);gr.addColorStop(0,'#3a281600');gr.addColorStop(1,'#3a2816b0');g.fillStyle=gr;g.fillRect(0,h-100,w,100);g.fillStyle=W[3];g.globalAlpha=.75;g.fillRect(0,h-26,w,26);g.globalAlpha=1;g.fillStyle='#fff3';g.fillRect(0,0,w,5)});
 const G=MP.ground;
 const[gc,gb]=paint(512,512,G[0],(g,e,w,h)=>{
  for(let i=0;i<26;i++)blot(g,R(60,452),R(60,452),R(30,60),pick(['#00000016','#ffffff18',G[1][0]+'55']));
  if(D==='desert'){for(let y=0;y<h;y+=18){e.strokeStyle='#989898';e.lineWidth=5;e.beginPath();for(let x=0;x<=w;x+=16)e.lineTo(x,y+Math.sin(x/w*12.566+y)*5);e.stroke()}for(let i=0;i<9;i++)block(g,e,R(0,440),R(0,440),R(40,76),R(30,62),pick(G[1])+'',14)}
  else if(D==='village'){for(let y=0,r=0;y<h;y+=32,r++)for(let x=-(r%2)*20;x<w;x+=42)block(g,e,x+R(-2,2),y+R(-2,2),39,30,pick([G[0],...G[1]]),13)}
  else{const s=D==='plant'?256:64;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s)block(g,e,x,y,s,s,pick([G[0],G[0],...G[1]]),3)}
  grain(g,e,w,h,4200,G[1]);for(let i=0;i<14;i++)crack(g,e,R(20,490),R(20,420),3+rr()*6|0);
  for(let i=0;i<240;i++){const x=R(4,508),y=R(4,508),s=R(1.5,4);g.fillStyle='#00000040';g.beginPath();g.ellipse(x+1,y+1.5,s,s*.7,0,0,7);g.fill();g.fillStyle=pick(G[1]);g.beginPath();g.ellipse(x,y,s,s*.7,0,0,7);g.fill();e.fillStyle='#ddd';e.beginPath();e.arc(x,y,s,0,7);e.fill()}});
 const wallMat=new T.MeshStandardMaterial({map:texOf(wc),normalMap:normalOf(wb,2.2),roughness:.92});
 const groundMat=new T.MeshStandardMaterial({map:texOf(gc,14,13),normalMap:normalOf(gb,1.8,14,13),roughness:.96});
 // ── тэнгэр, нар, үүл, тусгал ──
 const dot=texOf(canvas(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#fff8');gr.addColorStop(1,'#fff0');g.fillStyle=gr;g.fillRect(0,0,128,128)}));
 const skyTex=texOf(canvas(16,512,g=>{const gr=g.createLinearGradient(0,0,0,512);[[0,'#2f6fc4'],[.28,'#5f9fe0'],[.44,MP.sky],[.5,MP.fog],[1,MP.fog]].forEach(s=>gr.addColorStop(...s));g.fillStyle=gr;g.fillRect(0,0,16,512)}));
 const dome=new T.Mesh(new T.SphereGeometry(400,32,20),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false}));dome.renderOrder=-1;scene.add(dome);
 const sprite=(col,s,op=1,add=false,tex=dot,fog=false)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,color:col,opacity:op,transparent:true,depthWrite:false,fog,blending:add?T.AdditiveBlending:T.NormalBlending,toneMapped:false}));m.scale.setScalar(s);return m};
 const sunPos=new T.Vector3(38,60,22).normalize().multiplyScalar(330);for(const[s,c,o]of[[150,'#ffd27a',.35],[55,'#fff2c0',.9],[26,'#ffffff',1]]){const m=sprite(c,s,o,true);m.position.copy(sunPos);scene.add(m)}
 const cloudTex=texOf(canvas(256,128,g=>{for(let i=0;i<60;i++){const x=R(45,210),y=R(55,85),r=R(14,36);blot(g,x,Math.min(y,128-r),r,'#ffffff55')}}));
 for(let i=0;i<22;i++){const a=R(0,6.283),d=R(220,320),m=sprite('#ffffff',1,R(.55,.9),false,cloudTex);m.scale.set(R(80,150),R(30,55),1);m.position.set(Math.cos(a)*d,R(60,150),Math.sin(a)*d);scene.add(m)}
 const pm=new T.PMREMGenerator(ren),env=(()=>{const s=new T.Scene();s.add(new T.Mesh(new T.SphereGeometry(10,24,16),new T.MeshBasicMaterial({map:skyTex,side:T.BackSide})));const a=new T.Mesh(new T.SphereGeometry(1.6,12,8),new T.MeshBasicMaterial({color:'#fff6d8'}));a.position.set(5,7,3);s.add(a);const f=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshBasicMaterial({color:G[0],side:T.DoubleSide}));f.rotation.x=Math.PI/2;f.position.y=-2;s.add(f);return pm.fromScene(s,.04).texture})();pm.dispose();
 // ── материал, дугуйруулсан хайрцаг, нэгтгэх ──
 const mats={};
 const M=(c,rough=.85,metal=0)=>mats[c+rough+metal]||=new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(metal?{envMap:env,envMapIntensity:1.3}:{})});
 const glow=c=>mats['g'+c]||=new T.MeshBasicMaterial({color:c,toneMapped:false});
 const geos={},rbox=(w,h,d,r=Math.min(w,h,d)*.28)=>geos[[w,h,d,r]]||=(()=>{const g=new T.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r,snap=(x,half,i)=>Math.abs(Math.abs(x)-half)<1e-5?x:Math.sign(x)*i;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(snap(v.x,w/2,hw),snap(v.y,h/2,hh),snap(v.z,d/2,hd));c.set(Math.max(-hw,Math.min(hw,v.x)),Math.max(-hh,Math.min(hh,v.y)),Math.max(-hd,Math.min(hd,v.z)));v.sub(c).normalize();n.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(c);p.setXYZ(i,v.x,v.y,v.z)}return g})();
 const mesh=(to,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);to.add(o);return o};
 const B=(to,w,h,d,m,x,y,z,rx,ry,rz)=>mesh(to,rbox(w,h,d),m,x,y,z,rx,ry,rz);
 const cg={},Cy=(to,a,b,h,m,x,y,z,rx,ry,rz,n=12)=>mesh(to,cg[[a,b,h,n]]||=new T.CylinderGeometry(a,b,h,n),m,x,y,z,rx,ry,rz);
 // ижил материалтай хэсгүүдийг нэг болгож зурах ачааллыг багасгана
 function bake(group,shadow=true){group.updateMatrixWorld(true);const inv=group.matrixWorld.clone().invert(),by=new Map();group.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inv.clone().multiply(o.matrixWorld));(by.get(o.material)||by.set(o.material,[]).get(o.material)).push(g)});
  const out=new T.Group();for(const[m,list]of by){const g=new T.BufferGeometry();for(const k of['position','normal','uv']){const a=new Float32Array(list.reduce((s,x)=>s+x.attributes[k].array.length,0));let i=0;for(const x of list){a.set(x.attributes[k].array,i);i+=x.attributes[k].array.length}g.setAttribute(k,new T.BufferAttribute(a,k==='uv'?2:3))}list.forEach(x=>x.dispose());const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=shadow;out.add(o)}return out}
 // ── буу ──
 const guns={};
 function gun(w){if(guns[w])return guns[w].clone();const g=new T.Group(),steel=M('#59606e',.32,.85),dark=M('#23262e',.45,.7),black=M('#15161a',.7,.15),wood=M('#8a4f24',.5,.05),green=M('#46583f',.55,.25),gold=M('#d9a83a',.28,.9);
  const grip=(z,y=-.13)=>B(g,.065,.17,.09,black,0,y,z,.28),guard=z=>mesh(g,new T.TorusGeometry(.042,.008,6,14),dark,0,-.085,z,0,Math.PI/2),sight=(z,y=.1)=>{B(g,.018,.04,.018,black,0,y,z)};
  if(!w){B(g,.045,.06,.17,wood,0,0,-.02);for(let i=0;i<3;i++)Cy(g,.012,.012,.05,gold,0,0,-.07+i*.05,0,0,Math.PI/2,8);B(g,.09,.028,.028,gold,0,.005,.08);const s=new T.Shape([[0,-.03],[.26,-.03],[.34,.02],[.24,.045],[0,.04]].map(p=>new T.Vector2(...p))),bl=new T.ExtrudeGeometry(s,{depth:.008,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2});mesh(g,bl,M('#e9eef8',.12,1),.004,0,.09,0,-Math.PI/2)}
  else if(w===1){B(g,.07,.085,.34,steel,0,.012,.02);B(g,.062,.05,.28,dark,0,-.05,0);Cy(g,.018,.018,.06,black,0,.02,.21,Math.PI/2);grip(-.09);guard(-.02);sight(.17,.07);sight(-.13,.07);for(let i=0;i<5;i++)B(g,.074,.06,.008,black,0,.015,-.13+i*.022)}
  else if(w===2){Cy(g,.027,.027,.52,dark,0,.04,.24,Math.PI/2);Cy(g,.024,.024,.44,steel,0,-.02,.2,Math.PI/2);B(g,.085,.12,.26,steel,0,0,-.08);B(g,.09,.075,.17,wood,0,-.025,.22);for(let i=0;i<4;i++)B(g,.096,.08,.012,black,0,-.025,.16+i*.04);B(g,.07,.12,.24,wood,0,-.05,-.31,-.18);B(g,.076,.14,.03,black,0,-.075,-.43,-.18);grip(-.17);guard(-.08);sight(.48,.08)}
  else if(w===3){B(g,.085,.11,.32,dark,0,0,-.03);B(g,.07,.04,.3,steel,0,.07,-.03);Cy(g,.032,.032,.16,black,0,.015,.2,Math.PI/2);Cy(g,.016,.016,.1,steel,0,.015,.31,Math.PI/2);B(g,.05,.26,.075,steel,0,-.18,.05,-.08);grip(-.14);guard(-.05);B(g,.03,.03,.22,black,0,.025,-.29);B(g,.05,.12,.03,black,0,-.01,-.41);sight(.1,.11);B(g,.04,.035,.05,black,0,.11,-.13);B(g,.01,.012,.012,glow('#ff3b30'),0,.122,-.155)}
  else if(w===4){B(g,.085,.11,.36,dark,0,0,-.02);B(g,.075,.035,.34,steel,0,.07,-.02);B(g,.092,.085,.22,wood,0,-.005,.27);for(let i=0;i<3;i++)B(g,.098,.016,.035,black,0,.025,.21+i*.065);Cy(g,.019,.019,.3,steel,0,.012,.52,Math.PI/2);Cy(g,.016,.016,.24,dark,0,.055,.45,Math.PI/2);Cy(g,.028,.025,.07,black,0,.012,.69,Math.PI/2);B(g,.02,.08,.02,black,0,.065,.6);
   for(let i=0;i<4;i++)B(g,.056,.085,.085,gold,0,-.12-i*.062,.05+i*i*.012,-.1-i*.17);grip(-.15);guard(-.06);B(g,.07,.105,.2,wood,0,-.02,-.3,-.1);B(g,.08,.15,.08,wood,0,-.05,-.41);B(g,.084,.16,.025,black,0,-.05,-.455);B(g,.03,.045,.05,black,0,.105,-.08)}
  else{B(g,.09,.12,.4,green,0,0,-.04);Cy(g,.022,.022,.6,steel,0,.02,.46,Math.PI/2);Cy(g,.034,.034,.1,black,0,.02,.79,Math.PI/2);Cy(g,.038,.038,.34,black,0,.14,-.02,Math.PI/2,0,0,16);Cy(g,.054,.038,.08,black,0,.14,.18,Math.PI/2,0,0,16);Cy(g,.046,.038,.06,black,0,.14,-.21,Math.PI/2,0,0,16);mesh(g,new T.CircleGeometry(.046,16),M('#3aa0ff',.05,1),0,.14,.222);mesh(g,new T.CircleGeometry(.034,16),M('#7a3aff',.05,1),0,.14,-.242,0,Math.PI);
   for(const z of[-.1,.07])B(g,.03,.06,.035,dark,0,.085,z);Cy(g,.012,.012,.08,gold,.07,.03,-.1,0,0,Math.PI/2);Cy(g,.02,.02,.02,gold,.115,.03,-.1,0,0,Math.PI/2);B(g,.06,.14,.09,black,0,-.11,.06);grip(-.19);guard(-.09);B(g,.075,.13,.26,green,0,-.035,-.37);B(g,.06,.05,.16,black,0,.05,-.37);B(g,.082,.17,.028,black,0,-.04,-.51);for(const s of[-1,1])B(g,.014,.014,.26,dark,s*.035,-.05,.36,0,0,0)}
  guns[w]=bake(g,false);return guns[w].clone()}
 // тоглогчийн гар
 function arms(g,w,team){const skin=M('#d9a070',.75),glove=M('#1d1f24',.8),sleeve=M(team?'#2c5488':'#9a6c34',.9),cuff=M(team?'#1b3152':'#5c4022',.9),h=new T.Group();
  const arm=(x,y,z,ex,ey,ez)=>{B(h,.085,.075,.095,glove,x,y,z);for(let i=0;i<3;i++)B(h,.026,.03,.07,skin,x-.035+i*.033,y+.045,z+.02,.3);const a=new T.Vector3(x,y-.015,z),b=new T.Vector3(ex,ey,ez),d=b.clone().sub(a),len=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());const seg=(r0,r1,from,to,m)=>{const o=Cy(h,r1,r0,len*(to-from),m,0,0,0);o.position.copy(a).addScaledVector(d,len*(from+to)/2);o.quaternion.copy(q)};seg(.032,.042,0,.3,skin);seg(.052,.054,.3,.38,cuff);seg(.05,.072,.38,1,sleeve)};
  if(!w)arm(0,-.02,-.03,.1,-.28,-.36);else{arm(.012,-.14,w===1?-.1:-.17,.16,-.34,-.5);arm(w===1?-.02:-.01,w===1?-.16:-.07,w===1?-.07:w===5?.1:.22,-.3,-.36,-.3)}
  g.add(bake(h,false))}
 // ── дайчид ──
 function soldier(team){const g=new T.Group(),main=M(team?'#2f5f9e':'#a8763c',.85),mid=M(team?'#1d3a66':'#6e4f2a',.85),vest=M(team?'#16202f':'#3f3222',.7,.1),skin=M('#d9a070',.75),boot=M('#191714',.7),metal=M('#4a505c',.35,.8),accent=M(team?'#59b7ff':'#e2503c',.6);
  const legs=[-1,1].map(k=>{const l=new T.Group();B(l,.24,.42,.28,mid,0,-.2,0);B(l,.21,.36,.24,mid,0,-.56,0);B(l,.22,.14,.08,vest,0,-.42,.14);B(l,.25,.17,.38,boot,0,-.76,.05);const b=bake(l);b.position.set(k*.16,.85,0);g.add(b);return b});
  const t=new T.Group();B(t,.58,.2,.34,mid,0,.9,0);B(t,.6,.08,.36,boot,0,1.02,0);B(t,.08,.07,.03,metal,0,1.02,.19);B(t,.64,.56,.36,main,0,1.33,0);B(t,.52,.46,.46,vest,0,1.3,0);for(const x of[-.16,0,.16])B(t,.13,.17,.09,mid,x,1.18,.26);B(t,.16,.11,.04,accent,-.13,1.45,.245);
  B(t,.4,.46,.2,vest,0,1.33,-.29);B(t,.3,.16,.08,mid,0,1.2,-.4);Cy(t,.05,.05,.44,mid,0,1.62,-.3,0,0,Math.PI/2);Cy(t,.085,.09,.1,skin,0,1.65,0);
  B(t,.36,.38,.36,skin,0,1.84,.01);for(const k of[-1,1]){B(t,.07,.045,.02,M('#f4f4f4'),k*.085,1.86,.19);B(t,.035,.04,.02,M('#20140c'),k*.085,1.86,.2);B(t,.1,.022,.02,M('#3a2616'),k*.085,1.905,.195)}B(t,.06,.08,.06,skin,0,1.805,.2);
  if(team){mesh(t,new T.SphereGeometry(.255,16,10,0,6.283,0,1.75),M('#28497a',.4,.35),0,1.94,0);B(t,.46,.07,.06,accent,0,1.955,.23);for(const k of[-1,1])B(t,.07,.16,.18,vest,k*.23,1.84,0);B(t,.34,.1,.05,vest,0,1.725,.19)}
  else{mesh(t,new T.SphereGeometry(.235,16,10,0,6.283,0,1.6),accent,0,1.95,0);B(t,.42,.08,.42,M('#b23a2a',.9),0,1.955,0);B(t,.4,.15,.4,accent,0,1.73,.015);B(t,.1,.22,.05,accent,.08,1.85,-.24,-.4)}
  // мөр, гар
  const limb=(ax,ay,az,bx,by,bz,r0,r1,m)=>{const a=new T.Vector3(ax,ay,az),d=new T.Vector3(bx,by,bz).sub(a),len=d.length(),o=Cy(t,r1,r0,len,m,0,0,0);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
  for(const k of[-1,1]){B(t,.2,.2,.22,main,k*.4,1.52,0);const ex=k*.43,ey=1.24,ez=.14,hx=k>0?.1:-.02,hy=1.31,hz=k>0?.34:.6;limb(k*.42,1.52,0,ex,ey,ez,.095,.085,main);limb(ex,ey,ez,hx,hy,hz,.082,.062,mid);B(t,.11,.1,.11,boot,hx,hy,hz)}
  g.add(bake(t));const hold=new T.Group();hold.position.set(.04,1.36,.46);g.add(hold);return{g,legs,hold}}
 // ── орчны чимэглэл: хана дагуу эд зүйл, дээгүүр утас, туг ──
 function dress({edge,open,W:gw,H:gh,X,Z,C,SITES,WH}){const root=new T.Group(),stone=M(MP.cap,.9),wood=M('#7a5230',.8),woodL=M('#a8793f',.75),iron=M('#3a3f47',.4,.75),cloth=['#b8432f','#2f7a6a','#c9872e','#3a5f9e'].map(c=>M(c,.95)),leaf=M('#3f8a3a',.9),sack=M('#bfa574',1),rust=M('#8a5230',.6,.5);
  const faces=[];edge.forEach(([x,z])=>{for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=z+dz;if(a>=0&&b>=0&&a<gw&&b<gh&&open[b*gw+a])faces.push([x,z,dx,dz])}});
  const ao=texOf(canvas(8,64,g=>{const gr=g.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#0000');gr.addColorStop(1,'#000c');g.fillStyle=gr;g.fillRect(0,0,8,64)})),aoMat=new T.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,opacity:.65}),aoGeo=new T.PlaneGeometry(C,1.1),aos=new T.Group();
  faces.forEach(([x,z,dx,dz],n)=>{const a=Math.atan2(dx,dz),f=new T.Group();f.position.set(X(x)+dx*C/2,0,Z(z)+dz*C/2);f.rotation.y=a;root.add(f);
   // шалны сүүдэр
   const p=mesh(aos,aoGeo,aoMat,X(x)+dx*(C/2+.55),.015,Z(z)+dz*(C/2+.55),0,0,0);p.rotation.set(-Math.PI/2,0,a);
   B(f,C+.02,.34,.14,stone,0,.17,.05);B(f,C+.02,.16,.2,stone,0,WH-.25,.06);if(n%5===0)B(f,.34,WH-.2,.2,stone,C/2-.17,(WH-.2)/2,.06);
   const k=(x*13+z*29+dx*7+dz*11+128)%31;
   if(k===1){for(const[i,s]of[[-.55,.3],[.05,.26]]){Cy(f,s*.7,s*.5,s*1.3,M('#b0603a',.9),i,s*.65,.32,0,0,0,14);Cy(f,s*.78,s*.78,.07,M('#c9784a',.9),i,s*1.3,.32,0,0,0,14);for(let j=0;j<5;j++)B(f,s*.9,s*.5,s*.9,leaf,i+R(-.1,.1),s*1.5+R(0,.25),.32+R(-.08,.08),R(-.6,.6),R(0,3),R(-.6,.6))}}
   else if(k===2){for(let r=0;r<3;r++)for(let i=0;i<3-r;i++)B(f,.66,.24,.34,sack,-.66+i*.64+r*.32,.14+r*.22,.24,0,R(-.08,.08),R(-.05,.05))}
   else if(k===3){Cy(f,.36,.36,1,M(D==='plant'?'#c08a1e':'#5a6e4a',.55,.45),.5,.5,.38,0,0,0,18);for(const y of[.18,.5,.82])Cy(f,.385,.385,.05,iron,.5,y,.38,0,0,0,18);Cy(f,.3,.3,.75,rust,-.22,.38,.34,0,0,0,18)}
   else if(k===5){B(f,.08,.08,.5,iron,0,3.5,.28);B(f,.3,.05,.3,iron,0,3.44,.5);B(f,.2,.28,.2,glow('#ffd98a'),0,3.27,.5);Cy(f,.02,.2,.16,iron,0,3.52,.5)}
   else if(k===8){B(f,.5,.5,.06,iron,.4,2.6,.04);for(let i=0;i<4;i++)B(f,.44,.04,.03,M('#aab2bd',.4,.7),.4,2.45+i*.1,.08);Cy(f,.06,.06,WH-.4,rust,-.9,(WH-.4)/2,.14);for(const y of[1,2.6,4])Cy(f,.085,.085,.1,iron,-.9,y,.14)}
   else if(k===11){B(f,1.25,.09,.36,woodL,0,1.9,.2);for(const i of[-.5,.5])B(f,.07,.4,.07,wood,i,1.68,.1,.6);for(let i=0;i<4;i++)Cy(f,.09,.11,R(.18,.34),pick([M('#b0603a',.8),M('#2f7a8a',.35,.3),M('#d9c9a0',.9)]),-.42+i*.28,2.08,.22)}
   else if(k===14){const c=pick(cloth);B(f,.07,.07,.4,wood,0,4.45,.2);B(f,.8,.05,.05,wood,0,4.43,.38);B(f,.68,1.5,.025,c,0,3.65,.38);B(f,.34,.34,.03,M('#f1dca0',.9),0,3.75,.39,0,0,Math.PI/4);for(const i of[-.22,0,.22])B(f,.12,.22,.03,c,i,2.82,.38,0,0,Math.PI/4)}
   else if(k===17){for(let i=0;i<2;i++){B(f,.62,.34,.34,woodL,-.3+i*.08,.18+i*.34,.22,0,R(-.15,.15),0);B(f,.64,.05,.36,wood,-.3+i*.08,.18+i*.34,.22)}mesh(f,new T.TorusGeometry(.38,.09,8,20),M('#1a1a1c',.9),.62,.4,.2)}
   else if(k===20){for(let i=0;i<9;i++)B(f,R(.14,.34),R(.08,.22),R(.14,.3),i%3?stone:sack,R(-1.2,1.2),R(.04,.1),R(.15,.5),R(-.4,.4),R(0,3),R(-.4,.4))}
   else if(k===23){for(const i of[-.34,.34])Cy(f,.035,.035,3.4,wood,i,1.7,.32,-.09);for(let y=.35;y<3.2;y+=.38)Cy(f,.022,.022,.7,woodL,0,y,.47-y*.09,0,0,Math.PI/2,6)}});
  // дээгүүр гудамж гатлах утас, туг
  let strung=0;for(const[x,z,dx,dz]of faces){if(strung>=16||(x*7+z*3)%4||(dx<0||dz<0))continue;let n=1;while(n<8&&open[(z+dz*n)*gw+x+dx*n])n++;const len=n-1;if(len<2||len>6)continue;strung++;
   const L=len*C,ax=X(x)+dx*C/2,az=Z(z)+dz*C/2,y=4.7+rr()*.5,cols=['#d9412f','#f2b21a','#2f8fd0','#3aa75a','#f4f0e6'];
   for(let i=0;i<14;i++){const t=(i+.5)/14,s=Math.sin(Math.PI*t)*.45,px=ax+dx*L*t,pz=az+dz*L*t;B(root,dx?L/14+.02:.025,.025,dz?L/14+.02:.025,iron,px,y-s,pz);if(strung%2)B(root,dx?.24:.02,.3,dz?.24:.02,M(cols[i%5],.9),px,y-s-.17,pz,0,0,0);else if(i%3===1)B(root,.12,.17,.12,glow('#ffcf6a'),px,y-s-.13,pz)}}
  // цэгийн тэмдэглэгээ: гэрэлтсэн багана
  for(const s of SITES){const m=new T.Mesh(new T.CylinderGeometry(.9,.9,16,20,1,true),new T.MeshBasicMaterial({map:ao,color:'#000000',transparent:true,depthWrite:false,side:T.DoubleSide}));m.material=new T.MeshBasicMaterial({color:'#ff4456',transparent:true,opacity:.07,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});m.position.set(s.x,8,s.z);scene.add(m)}
  scene.add(bake(root),aos)}
 // ── агаарт хөвөх тоос ──
 const dustGeo=new T.BufferGeometry(),dp=new Float32Array(260*3);for(let i=0;i<260;i++){dp[i*3]=R(-14,14);dp[i*3+1]=R(.2,6);dp[i*3+2]=R(-14,14)}dustGeo.setAttribute('position',new T.BufferAttribute(dp,3));
 const dust=new T.Points(dustGeo,new T.PointsMaterial({map:dot,color:MP.cap,size:.07,transparent:true,opacity:.55,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
 // ── эффект ──
 const live=[],spawn=(o,t,f,own)=>{scene.add(o);live.push({o,t,max:t,f,own});if(live.length>220){const a=live.shift();scene.remove(a.o);if(a.own)a.o.material.dispose()}return o};
 const holeTex=texOf(canvas(64,64,g=>{blot(g,32,32,30,'#000000aa');g.fillStyle='#0a0806';g.beginPath();g.arc(32,32,9,0,7);g.fill();g.strokeStyle='#0008';for(let i=0;i<7;i++){const a=i*.9;g.beginPath();g.moveTo(32,32);g.lineTo(32+Math.cos(a)*R(14,28),32+Math.sin(a)*R(14,28));g.stroke()}})),holeMat=new T.MeshBasicMaterial({map:holeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),holeGeo=new T.PlaneGeometry(.17,.17),casing=new T.CylinderGeometry(.012,.012,.05,6),brass=M('#d9a83a',.25,.9);
 const puffS=(x,y,z,col,s,t,rise,op=.6,add=false)=>{const m=sprite(col,s,op,add,dot,!add);m.position.set(x,y,z);return spawn(m,t,(o,k,dt)=>{o.position.y+=rise*dt;o.scale.setScalar(s*(1+(1-k)*1.6));o.material.opacity=op*k},true)};
 const fx={
  // сумны мөр (хана, шал)
  hole(x,y,z,nx,ny,nz){const m=new T.Mesh(holeGeo,holeMat);m.position.set(x+nx*.02,y+ny*.02,z+nz*.02);m.lookAt(x+nx,y+ny,z+nz);spawn(m,14,(o,k)=>{if(k<.08)o.scale.setScalar(k/.08)})},
  hit(x,y,z,blood){if(blood){for(let i=0;i<3;i++)puffS(x+R(-.1,.1),y+R(-.1,.1),z+R(-.1,.1),'#b0101c',R(.18,.34),.35,-.4,.85)}else{puffS(x,y,z,MP.cap,.32,.5,.5,.55);puffS(x,y,z,'#ffd27a',.22,.08,0,1,true)}},
  muzzle(x,y,z,s=.6){puffS(x,y,z,'#ffb020',s,.05,0,1,true);puffS(x,y,z,'#ffffff',s*.45,.05,0,1,true);if(rr()<.35)puffS(x,y+.03,z,'#cfcfcf',.14,.5,.6,.28)},
  shell(x,y,z,vx,vz){const m=new T.Mesh(casing,brass);m.position.set(x,y,z);const v=[vx+R(-.4,.4),R(1.2,2.2),vz+R(-.4,.4)];spawn(m,1.6,(o,k,dt)=>{if(o.position.y>.03){v[1]-=11*dt;o.position.x+=v[0]*dt;o.position.y+=v[1]*dt;o.position.z+=v[2]*dt;o.rotation.x+=dt*14;o.rotation.z+=dt*9}else o.position.y=.028})},
  boom(x,z){puffS(x,2,z,'#fff6d0',16,.18,0,1,true);for(let i=0;i<26;i++)puffS(x+R(-3,3),R(.4,4),z+R(-3,3),pick(['#ff7a1a','#ffc233','#ff4a12']),R(2,5),R(.5,1.1),R(1,4),.95,true);for(let i=0;i<22;i++)puffS(x+R(-4,4),R(.5,5),z+R(-4,4),pick(['#3a342e','#5a5048','#201c18']),R(2.5,5),R(1.8,3.6),R(1,2.6),.75)
   const ring=new T.Mesh(new T.RingGeometry(.8,1,40),new T.MeshBasicMaterial({color:'#ffd9a0',transparent:true,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.1,z);spawn(ring,.6,(o,k)=>{o.scale.setScalar(1+(1-k)*18);o.material.opacity=k},true)}};
 function tick(dt,cam,clock){for(let i=live.length-1;i>=0;i--){const a=live[i];a.t-=dt;if(a.t<=0){scene.remove(a.o);if(a.own)a.o.material.dispose();live.splice(i,1)}else a.f?.(a.o,a.t/a.max,dt)}
  dust.position.set(Math.round(cam.position.x/28)*28*0+cam.position.x,0,cam.position.z);dust.rotation.y=Math.sin(clock*.07)*.4;dome.position.set(cam.position.x,0,cam.position.z)}
 return{wallMat,groundMat,env,M,gun,arms,soldier,dress,fx,tick,bake}}
