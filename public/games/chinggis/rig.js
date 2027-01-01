// Puppet made from the user's own picture: bends painted layers on meshes, so nothing is redrawn.
// Units are pixels of the original picture (1152 x 864), y down.
const Rig=(()=>{
const R=Math.PI/180,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const rot=(p,c,a)=>{if(!a)return p;const s=Math.sin(a*R),k=Math.cos(a*R),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*k-y*s,c[1]+x*s+y*k]};
const E={l:k=>k,i:k=>k*k*k,o:k=>1-Math.pow(1-k,3),io:k=>k*k*(3-2*k),b:k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)};
const kf=(t,...f)=>{if(t<=f[0][0])return f[0][1];for(let i=1;i<f.length;i++)if(t<f[i][0]){const a=f[i-1],b=f[i];return mix(a[1],b[1],E[b[2]||'io']((t-a[0])/(b[0]-a[0])))}return f[f.length-1][1]};
const MAN0=()=>({x:0,y:0,rot:0,sq:1,sy:1,crouch:0,lean:0,arm:0,elb:0,wr:0,fl:0,tuck:0,sway:0,sword:0,yaw:null,reins:1,fire:1,dark:0});
const HORSE0=()=>({x:0,y:0,rear:0,a1:0,a2:0,b1:0,b2:0,nod:0,tail:0,h1:0,h2:0,k1:0,k2:0});
// sq -1 = turned round, so the sword hand and every cut are on the side away from the horse
const GUARD={sq:-1,arm:-26,elb:-28,wr:46,sword:1,reins:0,crouch:.12};
// ---- moves: t in seconds -> pose; ev = things that happen once
const MOVES={
Q:{d:1.35,pose(t,m,h){m.reins=0;m.crouch=kf(t,[0,.1],[.3,1],[.46,1],[.56,-.05,'o'],[1.35,.12]);m.x=kf(t,[0,0],[.3,-46],[.46,-52],[.58,-4,'o'],[1.35,-20]);m.lean=kf(t,[0,0],[.3,13],[.46,15],[.58,-13,'o'],[.95,-9],[1.35,0]);
  m.arm=kf(t,[0,-10],[.3,62],[.46,64],[.60,-108,'o'],[1,-102],[1.35,GUARD.arm]);m.elb=kf(t,[0,0],[.3,30],[.46,30],[.58,0,'o'],[1.35,GUARD.elb]);m.wr=kf(t,[0,0],[.46,62],[.60,112,'o'],[1,104],[1.35,GUARD.wr]);m.sword=t>.45?1:0;m.fl=kf(t,[0,0],[.3,-22],[.46,-24],[.6,26,'o'],[1.35,0]);m.fire=1+kf(t,[.4,0],[.6,.6],[1.2,0]);h.nod=kf(t,[.45,0],[.62,-7],[1.2,0])},
 ev:[[0,'whoosh',.5],[.24,'draw'],[.44,'glint'],[.47,'cut',1],[.47,'flash',.55],[.5,'shake',7],[.5,'gust']]},
W:{d:1.95,pose(t,m,h){m.reins=0;m.sword=1;const up=cl((t-.3)/.72);m.y=t>.3&&t<1.02?-345*Math.pow(Math.sin(Math.PI*Math.pow(up,.82)),.8):0;m.x=kf(t,[0,0],[.3,-30],[1.02,-75],[1.95,-20]);
  m.crouch=kf(t,[0,.1],[.24,1.25],[.36,-.25,'o'],[.95,-.1],[1.03,1.55,'o'],[1.45,1.4],[1.95,.12]);m.tuck=kf(t,[.32,0],[.5,1],[.85,.75],[1,0]);m.rot=kf(t,[.3,0],[.55,-9],[.85,10],[1.03,2],[1.4,0]);
  m.arm=kf(t,[0,GUARD.arm],[.24,20],[.55,-118,'o'],[.86,-128],[1.03,16,'i'],[1.45,12],[1.95,GUARD.arm]);m.elb=kf(t,[0,GUARD.elb],[.5,-14],[.86,-26],[1.03,14,'i'],[1.95,GUARD.elb]);m.wr=kf(t,[0,46],[.55,96],[.86,48],[1.03,66,'i'],[1.45,62],[1.95,GUARD.wr]);
  m.fl=kf(t,[.3,0],[.55,-34],[.86,-30],[1.05,30],[1.95,0]);m.lean=kf(t,[0,0],[.24,7],[.5,-6],[1.03,12],[1.5,10],[1.95,0]);m.sway=t>.3&&t<.66?-34:t<1.02&&t>.66?30:0;m.fire=1.4;h.rear=kf(t,[1.05,0],[1.22,9,'o'],[1.5,0]);h.nod=kf(t,[.3,0],[.6,-9],[1,-5],[1.15,8],[1.6,0])},
 ev:[[.05,'creak'],[.28,'whoosh',1],[.3,'dust',14],[.9,'whoosh',1.3],[1.03,'slam'],[1.03,'cut',.8],[1.03,'quake'],[1.03,'shake',20],[1.03,'flash',.5],[1.12,'hoofs']]},
E:{d:1.75,pose(t,m,h){m.reins=0;m.sword=1;m.crouch=kf(t,[0,.1],[.22,.8],[.4,.35],[1.35,.35],[1.5,.7],[1.75,.12]);m.x=kf(t,[0,0],[.22,-46],[1.4,-96],[1.75,-20]);m.y=kf(t,[.25,0],[.6,-42],[1.1,-42],[1.4,0]);
  const k=cl((t-.22)/1.2);m.yaw=t>.22&&t<1.42?360*5*(k<.15?k*k/.255:k>.85?1-(1-k)*(1-k)/.255:(k*2-.15)/1.7):null;m.arm=kf(t,[0,GUARD.arm],[.22,20],[.3,-62],[1.4,-62],[1.56,-36],[1.75,GUARD.arm]);m.elb=kf(t,[0,GUARD.elb],[.22,10],[.3,0],[1.5,0],[1.75,GUARD.elb]);m.wr=kf(t,[0,46],[.3,118],[1.42,118],[1.75,GUARD.wr]);m.sway=m.yaw!==null?22:kf(t,[1.42,26],[1.75,0]);m.lean=kf(t,[0,0],[.22,10],[.35,0],[1.42,-8],[1.75,0]);m.fl=kf(t,[0,0],[.22,-16],[.35,20],[1.42,20],[1.75,0]);h.nod=kf(t,[.3,0],[.5,-8],[1.4,-4],[1.75,0])},
 ev:[[.15,'spin'],[.25,'wind'],[.25,'dust',8],[.7,'dust',8],[1.0,'dust',8],[1.4,'cut',.9],[1.42,'shake',9],[1.42,'gust']]},
R:{d:2.75,pose(t,m,h){m.reins=0;m.sword=1;m.dark=kf(t,[.5,0],[.9,1],[1.72,1],[1.8,0]);m.x=kf(t,[0,0],[.2,-34],[.5,-74],[1.25,-60],[1.78,-96],[2.75,-20]);
  m.arm=kf(t,[0,GUARD.arm],[.14,-100],[.27,48,'o'],[.40,54],[.55,-98,'o'],[.72,-102],[1.12,-122],[1.62,-130],[1.77,30,'i'],[2.3,26],[2.75,GUARD.arm]);m.elb=kf(t,[0,GUARD.elb],[.27,10],[.55,-10],[1.2,-6],[1.62,-20],[1.77,12,'i'],[2.75,GUARD.elb]);m.wr=kf(t,[0,46],[.14,70],[.27,98,'o'],[.4,96],[.55,108,'o'],[1.2,100],[1.62,46],[1.77,56,'i'],[2.3,56],[2.75,GUARD.wr]);
  m.crouch=kf(t,[0,.1],[.27,.7],[.55,.1],[1.2,-.15],[1.62,-.2],[1.78,1.6,'i'],[2.3,1.45],[2.75,.12]);m.lean=kf(t,[0,0],[.14,-10],[.27,12],[.55,-9],[1.2,-7],[1.62,-15],[1.77,17,'i'],[2.3,14],[2.75,0]);m.sway=t>1.77&&t<2?34:0;m.fl=kf(t,[0,0],[.3,-20],[.55,18],[1.2,-30],[1.62,-34],[1.78,32],[2.75,0]);m.fire=1+kf(t,[.8,0],[1.5,1.4],[1.9,0]);m.y=kf(t,[1.1,0],[1.55,-26],[1.68,-34],[1.77,0,'i']);
  h.nod=kf(t,[.5,0],[1,-9],[1.6,-9],[1.8,9],[2.2,0]);h.rear=kf(t,[1.8,0],[2,13,'o'],[2.4,0])},
 ev:[[.1,'whoosh',.8],[.16,'cut',.6],[.27,'shake',5],[.42,'whoosh',.9],[.44,'cut',.7],[.5,'shake',5],[.8,'charge'],[1.2,'bolt'],[1.2,'shake',9],[1.62,'whoosh',1.5],[1.76,'slam'],[1.76,'blast'],[1.76,'cut',1],[1.76,'wave'],[1.76,'quake'],[1.76,'shake',28],[1.76,'flash',.95],[2.0,'hoofs']]},
rear:{d:2.3,pose(t,m,h){const a=kf(t,[0,0],[.18,-4],[.62,35,'o'],[1.35,37],[1.68,0,'i'],[1.78,-2],[2,0]);h.rear=a;const on=kf(t,[.2,0],[.5,1],[1.38,1],[1.66,0]),w=Math.sin(t*15)*on;h.a1=on*(62+w*17);h.a2=on*(-96+w*26);h.b1=on*(50-w*19);h.b2=on*(-84-w*24);h.nod=kf(t,[0,0],[.2,10],[.55,-15],[.9,-8],[1.2,-15],[1.7,9],[2.1,0]);h.tail=on*16;
  m.sword=m.ride?1:m.sword;if(m.ride){m.arm=kf(t,[0,GUARD.arm],[.6,-104,'o'],[1.4,-100],[1.75,-20],[2.3,GUARD.arm]);m.wr=kf(t,[0,GUARD.wr],[.6,112],[1.4,106],[2.3,GUARD.wr]);m.lean=-a*.42}else{m.reins=0;m.x=kf(t,[0,0],[.5,-34],[1.9,-34],[2.3,0]);m.lean=kf(t,[0,0],[.5,-6],[1.6,-5],[2.1,0])}},
 ev:[[0,'rear'],[1.62,'hoofs'],[1.62,'shake',11],[1.62,'land']]}};
async function create(cv,o={}){
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl)throw Error('no webgl');
 const vs='attribute vec2 p,u;attribute float a;uniform vec4 w;varying vec2 v;varying float k;void main(){v=u;k=a;gl_Position=vec4(p*w.xy+w.zw,0.,1.);}';
 const fs='precision mediump float;varying vec2 v;varying float k;uniform sampler2D x;uniform vec4 m;uniform vec2 d;void main(){vec4 c=texture2D(x,v)*k*m.w;float e=c.a*(1.-texture2D(x,v+d).a),e2=c.a*(1.-texture2D(x,v+vec2(-d.x,d.y)).a);c.rgb=c.rgb*m.x+c.a*m.y*vec3(.30,.36,.50)*.5+e*vec3(.7,.85,1.)*m.y*1.4+e2*vec3(1.,.74,.32)*m.z;gl_FragColor=c;}';
 const sh=(k,s)=>{const q=gl.createShader(k);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));return q},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
 const at=n=>gl.getAttribLocation(P,n),un=n=>gl.getUniformLocation(P,n),ap=at('p'),au=at('u'),aa=at('a'),uw=un('w'),um=un('m'),ud=un('d');for(const a of[ap,au,aa])gl.enableVertexAttribArray(a);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const need=o.ride?['body','arm','pad','sword','fire','horse','legA','legB','neck']:['body','arm','pad','hilt','sword','reins','fire','horse','legA','legB','side','back'];const G={};
 await Promise.all(need.map(async n=>{const bm=await createImageBitmap(await(await fetch(`hero/${n}.webp`)).blob());const k=o.ride?.5:1,c=document.createElement('canvas');c.width=Math.max(2,bm.width*k|0);c.height=Math.max(2,bm.height*k|0);const cx=c.getContext('2d');cx.imageSmoothingQuality='high';cx.drawImage(bm,0,0,c.width,c.height);bm.close&&bm.close();
  const T=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);for(const[a,b]of[[10241,9729],[10240,9729],[10242,33071],[10243,33071]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  const[x,y,w,h]=PARTS[n],st=n==='horse'||n==='body'||n==='neck'?15:n==='sword'||n==='side'||n==='back'?60:12,nx=Math.ceil(w/st),ny=Math.ceil(h/st),N=(nx+1)*(ny+1),src=new Float32Array(N*2),uv=new Float32Array(N*2),ix=[];for(let j=0,i=0;j<=ny;j++)for(let q=0;q<=nx;q++,i+=2){uv[i]=q/nx;uv[i+1]=j/ny;src[i]=x+w*q/nx;src[i+1]=y+h*j/ny}for(let j=0;j<ny;j++)for(let q=0;q<nx;q++){const b=j*(nx+1)+q;ix.push(b,b+1,b+nx+1,b+1,b+nx+2,b+nx+1)}
  const bu=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bu);gl.bufferData(gl.ARRAY_BUFFER,uv,gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);G[n]={T,N,src,bu,ib,n:ix.length,pos:new Float32Array(N*2),al:new Float32Array(N).fill(1),pb:gl.createBuffer(),ab:gl.createBuffer(),sx:1/w,sy:1/h}}));
 let m=MAN0(),h=HORSE0(),T=0,cam=[1,0,0],cw=1,ch=1,light=[1,0,0];
 // --- man
 const SH=[430,280],EL=[424,366],FI=[512,400],WA=[285,500];
 const bod=(x,y)=>{const br=Math.sin(T*1.5)*1.7;let X=x,Y=y;
  const fw=ss(232,172,x)*ss(470,410,y)*ss(225,262,y)+ss(170,140,x)*ss(300,240,y);if(fw>0&&m.fl){const p=rot([X,Y],[196,322],m.fl*cl(fw));X=p[0];Y=p[1]}
  if(y>600&&m.tuck){const k=m.tuck*ss(620,740,y),l=x<305?1:-1;Y-=k*(l>0?74:112);X+=k*l*(l>0?-22:-16)}
  Y+=m.crouch*52*ss(800,560,y);if(m.crouch>0)X+=(x<300?-1:1)*m.crouch*15*ss(520,740,y)*(y<821);
  Y-=br*ss(640,300,y);X+=Math.sin(T*1.1)*1.5*ss(700,200,y);
  const hw=ss(480,620,y)*ss(752,700,y);X+=hw*(m.sway*(x<290?-.5:.9)+Math.sin(T*1.9+y*.02+x*.01)*(2.4+5*light[3]));if(m.sway<0)Y+=hw*m.sway*.5;
  const pl=ss(120,70,y)*ss(300,340,x);X+=pl*(5+9*light[3])*Math.sin(T*3.3+y*.1);
  if(m.lean){const p=rot([X,Y],[WA[0],WA[1]+m.crouch*36],m.lean*ss(560,330,y));X=p[0];Y=p[1]}
  return[X,Y]};
 const seat=(x,y)=>{if(y>410){x=262+(x-262)*(1-.26*ss(410,700,y));y=410+(y-410)*.63}x+=574;y-=121;return hor(x,y,1)};
 const wld=p=>{let[x,y]=p;if(m.ride)return seat(x,y);x=285+(x-285)*m.sq;y=812+(y-812)*m.sy;if(m.rot){const q=rot([x,y],[285,480],m.rot);x=q[0];y=q[1]}return[x+m.x,y+m.y]};
 const arm=(x,y,only)=>{const S0=bod(SH[0],SH[1]),l=m.lean;let p=[x,y];const ew=ss(-16,20,(x-EL[0])*.86+(y-EL[1])*.5);if(m.elb)p=rot(p,EL,m.elb*ew);const sw=only?1:.35+.65*ss(262,318,y);p=rot(p,SH,m.arm*sw+l);return[p[0]+S0[0]-SH[0],p[1]+S0[1]-SH[1]]};
 const swd=(lx,ly)=>{const a=(m.arm+m.elb+m.lean+m.wr),c=arm(FI[0],FI[1],1);const q=rot([c[0]+(lx-60),c[1]+(ly-262)],c,a+25);return q};
 const orb=(lx,ly)=>{const a=m.yaw*R,c=Math.cos(a),s=Math.sin(a),u=262-ly,v=lx-60;return[280-c*(150+u)+s*v*.2,345+s*(46+u*.24)+v*.8]};
 // --- horse
 const HI=[948,500];
 const hor=(x,y,rigid)=>{let X=x,Y=y;if(!rigid){const nw=ss(770,660,x)*ss(440,300,y);if(nw)[X,Y]=rot([X,Y],[735,345],(h.nod+Math.sin(T*.9)*1.1)*nw);
   const tx=1005+28*ss(480,590,y),tw=ss(tx,tx+mix(40,12,ss(480,590,y)),x)*ss(320,420,y);if(tw){[X,Y]=rot([X,Y],[1010,340],(-h.tail-3-Math.sin(T*1.3+y*.006)*(4+5*light[3]))*tw*ss(330,640,y))}
   if(y>540&&x>800&&x<1005+28*ss(480,590,y)+6&&(h.h1||h.h2)){const f=x<935,kb=f?h.k1:h.k2;if(kb)[X,Y]=rot([X,Y],f?[898,612]:[996,612],kb*ss(592,636,y));[X,Y]=rot([X,Y],f?[890,540]:[990,540],(f?h.h1:h.h2)*ss(540,650,y))}
   Y-=Math.sin(T*1.25)*1.4*ss(560,380,y)}
  if(h.rear){const k=x>800?1-ss(545,735,y):1;const a=h.rear*k;[X,Y]=rot([X,Y],HI,a);const s=Math.sin(h.rear*R);X+=s*38*k;Y+=s*44*k}
  return[X+h.x,Y+h.y]};
 const leg=(ax,a1,a2)=>(x,y)=>{let p=[x,y];const kn=642;if(a2)p=rot(p,[ax,kn],a2*ss(kn-24,kn+24,y));if(a1)p=rot(p,[ax,552],a1*ss(520,585,y));return hor(p[0],p[1],1)};
 // --- drawing
 const pv=p=>p;
 function lay(n,f,alpha,lit=1){const g=G[n];if(!g)return;for(let i=0;i<g.N;i++){const x=g.src[i*2],y=g.src[i*2+1],p=f(x,y);g.pos[i*2]=p[0];g.pos[i*2+1]=p[1];g.al[i]=typeof alpha==='function'?alpha(x,y):1}
  gl.bindTexture(gl.TEXTURE_2D,g.T);gl.bindBuffer(gl.ARRAY_BUFFER,g.bu);gl.vertexAttribPointer(au,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.pb);gl.bufferData(gl.ARRAY_BUFFER,g.pos,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.ab);gl.bufferData(gl.ARRAY_BUFFER,g.al,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(aa,1,gl.FLOAT,false,0,0);
  gl.uniform4f(um,lit?light[0]:1,lit?light[1]:0,lit?light[2]:0,typeof alpha==='number'?alpha:1);gl.uniform2f(ud,3*g.sx,-4*g.sy);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)}
 const B=(x,y)=>wld(bod(x,y)),A=(x,y)=>wld(arm(x,y)),Pd=(x,y)=>{const w=ss(390,440,x),p=rot([x,y],[396,232],cl(m.arm*.2,-26,10)*w);return wld(bod(p[0],p[1]))},Sw=(x,y)=>wld(swd(x,y)),legs=m=>y=>1;
 const hand=(x,y)=>{const a=bod(104,290),q=rot([x-104,y-290],[0,0],m.fl+T*0);const s=.94+.06*Math.sin(T*5);const k=m.fire;const r=rot([q[0],(q[1]+62)],[0,0],0);return wld([a[0]+q[0]*s*Math.sqrt(k),a[1]+(q[1]+40)*s*Math.sqrt(k)-40])};
 const turn=(n,flip,sq)=>{const[,,w]=PARTS[n];return(x,y)=>{const q=wld([0,0]);let X=(x-w/2+(n==='side'?-6:0))*(flip?-1:1)*sq,Y=y-745;Y*=1-.07*m.crouch;const hw=ss(-300,-120,Y)*ss(-60,-110,Y);X*=1+hw*.22;return[285+X+m.x,812+Y+m.y]}};
 function man(){if(m.yaw!==null&&!m.ride){const a=((m.yaw%360)+360)%360,s=Math.sin(a*R),front=a<52||a>308,bk=a>128&&a<232;const O=(x,y)=>{const p=orb(x,y);return[p[0]+m.x,p[1]+m.y]};if(s<0)lay('sword',O);if(front){m.sq=-Math.max(.74,Math.cos(a*R));lay('body',B);lay('hilt',B,0)}else if(bk)lay('back',turn('back',0,Math.max(.74,-Math.cos(a*R))));else lay('side',turn('side',a<180,.8+.2*Math.abs(s)));if(s>=0)lay('sword',O);m.sq=-1;return}
  const vis=m.ride?(x,y)=>x>325?1-ss(700,722,y):1:undefined;lay('body',B,vis);if(!m.sword&&!m.ride)lay('hilt',B);if(m.fire)lay('fire',hand,cl(.86+.14*Math.sin(T*7)),0);if(m.reins>0&&!m.ride)lay('reins',(x,y)=>{const a=wld(arm(x,y)),b=hor(x,y);const k=ss(520,566,x);return[mix(a[0],b[0],k),mix(a[1],b[1],k)]},m.reins);if(m.sword)lay('sword',Sw,m.sword);lay('arm',A);lay('pad',Pd)}
 function horse(){lay('legB',leg(658,h.b1,h.b2));lay('horse',(x,y)=>hor(x,y));lay('legA',leg(738,h.a1,h.a2))}
 function draw(t,L){T=t;light=[1-.13*L.s,L.f,L.g||0,L.s];gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const[k,ox,oy]=cam;gl.uniform4f(uw,2*k/cw,-2*k/ch,2*ox/cw-1,1-2*oy/ch);if(o.ride){horse();man();lay('neck',(x,y)=>hor(x,y))}else{horse();man()}}
 const pt=p=>[p[0]*cam[0]+cam[1],p[1]*cam[0]+cam[2]];
 return{draw,pt,set:(a,b)=>{m=a;h=b},size(w,H,k,x,y){cw=w;ch=H;cam=[k,x,y]},get k(){return cam[0]},
  blade:()=>m.sword?(m.yaw!==null?[orb(60,225),orb(94,12)].map(p=>[p[0]+m.x,p[1]+m.y]):[wld(swd(60,225)),wld(swd(94,12))]):null,hilt:()=>wld(bod(372,466)),feet:()=>[285+m.x,808],hoof:()=>[735,800]}}
return{create,MOVES,MAN0,HORSE0,GUARD,kf,ss,mix}})();
