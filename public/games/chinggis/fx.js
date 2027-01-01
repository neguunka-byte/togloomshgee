// Cinematic layers: storm sky behind the hero, mist and rain in front, living hero picture
const FX=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const LIB=`precision highp float;varying vec2 v;uniform float t,s,f,bx,hz,asp;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return r;}`;
const BACK=LIB+`void main(){vec2 u=vec2(v.x*asp,v.y);float up=max(v.y-hz,0.)/(1.-hz);vec3 c=vec3(0);float a=0.;
 if(v.y>hz){float k=1./(up+.16);vec2 q=vec2((v.x-.5)*asp*k*1.1,k*1.5);q+=vec2(t*.035,t*.02);float w=fb(q*.8+fb(q+t*.03)*1.1);float d=smoothstep(.62-.34*s,.86-.26*s,w)*smoothstep(0.,.16,up);
  float l=smoothstep(-.05,.16,w-fb(q*.8+vec2(-.16,.2)+fb(q+t*.03)*1.1));vec3 warm=mix(vec3(.50,.50,.56),vec3(1.,.86,.66),l),dark=mix(vec3(.05,.07,.10),vec3(.30,.34,.40),l);
  c=mix(warm,dark,s);c+=f*vec3(.75,.82,1.)*(.25+l)*exp(-3.*abs(u.x-bx*asp));a=d*mix(.75,.95,s);c*=a;
  float x=bx*asp+(fb(vec2(v.y*5.,bx*40.))-.5)*.34+(n(vec2(v.y*34.,bx*9.))-.5)*.035;float b=.0016/abs(u.x-x);c+=min(b,1.6)*f*vec3(.8,.9,1.3)*smoothstep(hz,hz+.04,v.y);
  float ang=atan(v.y-1.15,(v.x+.1)*asp);float ray=pow(n(vec2(ang*13.,t*.08))*n(vec2(ang*29.,-t*.05)),1.4);c+=ray*(1.-s)*vec3(1.,.72,.38)*.55*(1.-v.x*.7);}
 float sm=fb(vec2(u.x*1.7-t*.05,v.y*4.6-t*.018)+fb(u*2.3+t*.04));float band=exp(-pow((v.y-hz+.02)/.17,2.));float m=band*smoothstep(.32,.8,sm)*(.45+.4*s);c=c*(1.-m)+mix(vec3(.92,.80,.66),vec3(.36,.41,.47),s)*m;a=a+m-a*m;
 float dk=.36*s*(1.-.7*f);c*=1.-dk*.35;a=a+dk-a*dk;gl_FragColor=vec4(c,a);}`;
const FRONT=LIB+`void main(){vec2 u=vec2(v.x*asp,v.y);float w=fb(vec2(u.x*1.3+t*.09,v.y*3.4-t*.02)+fb(u*2.+t*.05)*1.2);float m=smoothstep(.34,.86,w)*(smoothstep(.34,.0,v.y)*(.5+.3*s)+.10*s*smoothstep(.9,.2,v.y));
 float e=fb(vec2(u.x*2.4-t*.16,v.y*2.+t*.05));m+=smoothstep(.55,.9,e)*.2*smoothstep(.5,.1,v.y);vec3 c=mix(vec3(.95,.84,.70),vec3(.52,.58,.64),s)+f*.25;gl_FragColor=vec4(c*m,m);}`;
function prog(cv,fs){const gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return null;const sh=(k,src)=>{const o=gl.createShader(k);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
 const L={};return{gl,draw(u){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);for(const k in u){L[k]??=gl.getUniformLocation(P,k);gl.uniform1f(L[k],u[k])}gl.drawArrays(gl.TRIANGLES,0,3)}}}
let back,front,rc,rx,W=1,H=1,q=.5,storm=.8,flash=0,bolt=.3,t0=performance.now(),last=t0,nextB=4,slow=0,frames=0,glow=0,active=true,onThunder=()=>{},onWeather=()=>{};
const drops=Array.from({length:190},()=>({x:Math.random(),y:Math.random(),z:.35+Math.random()*.65}));
const motes=Array.from({length:40},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.9,s:.2+Math.random(),p:Math.random()*6}));
function size(){W=innerWidth;H=innerHeight;for(const o of[back,front])if(o){o.c.width=Math.max(2,W*q*(o===front?.6:1));o.c.height=Math.max(2,H*q*(o===front?.6:1))}const d=Math.min(devicePixelRatio||1,1.5);rc.width=W*d;rc.height=H*d;rx.setTransform(d,0,0,d,0,0)}
function rain(t,dt){rx.clearRect(0,0,W,H);const r=Math.max(0,(storm-.35)/.65);if(r>0){rx.lineCap='round';for(let b=0;b<3;b++){rx.beginPath();drops.forEach((p,i)=>{if(i%3!==b||i/190>r)return;p.y+=dt*(1.1+p.z*1.5);p.x-=dt*.22*p.z;if(p.y>1.05){p.y=-.08;p.x=Math.random()*1.2}const l=H*.05*p.z;rx.moveTo(p.x*W,p.y*H);rx.lineTo(p.x*W-l*.16,p.y*H+l)});rx.strokeStyle=`rgba(205,222,240,${.16+.10*b+flash*.3})`;rx.lineWidth=.8+b*.45;rx.stroke()}
  rx.strokeStyle=`rgba(215,230,245,${.35*r})`;rx.lineWidth=1;for(let i=0;i<14*r;i++){const x=Math.random()*W,y=H*(.72+Math.random()*.28),k=2+Math.random()*5;rx.beginPath();rx.ellipse(x,y,k,k*.35,0,0,7);rx.stroke()}}
 if(storm<.6)for(const p of motes){const a=(p.x+t*p.s*.018)%1,b=((p.y-t*p.s*.012)%1+1)%1;rx.globalAlpha=(.6-storm)*(.5+.9*Math.abs(Math.sin(t*p.s+p.p)));rx.fillStyle='#ffdf8e';rx.beginPath();rx.arc(a*W,b*H,p.r,0,7);rx.fill()}rx.globalAlpha=1}
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
 const wave=.5+.62*Math.cos((t-6)*6.283/64);storm=Math.min(1,Math.max(0,wave));flash*=Math.exp(-dt*3.4);glow*=Math.exp(-dt*1.6);
 if(storm>.6&&t>nextB){nextB=t+7+Math.random()*7;bolt=.08+Math.random()*.5;flash=1;onThunder()}
 if((frames++)%30===0)onWeather(Math.max(0,(storm-.35)/.65),.3+.7*storm);
 if(active){const hz=W>H?.655:.50,u={t,s:storm,f:flash,bx:bolt,hz,asp:W/H};back&&back.p.draw(u);front&&front.p.draw(u);rain(t,dt);document.documentElement.style.setProperty('--dim',(1-.26*storm+.5*flash*storm).toFixed(3));
  if(frames>40&&frames<400){slow=slow*.95+dt*.05;if(slow>.034&&q>.2){q*=.7;slow=0;size()}}}}
return{start(b,f,r,cb){onThunder=cb.thunder;onWeather=cb.weather;rc=r;rx=r.getContext('2d');try{const pb=prog(b,BACK),pf=prog(f,FRONT);if(pb)back={c:b,p:pb};if(pf)front={c:f,p:pf}}catch(e){console.warn(e)}size();addEventListener('resize',size);if(still){storm=.35;back&&back.p.draw({t:9,s:.35,f:0,bx:0,hz:W>H?.655:.5,asp:W/H})}else requestAnimationFrame(frame)},
 state:()=>({s:active?storm:.1,f:active?flash:0,g:glow}),still,active(v){active=v;if(!v)flash=0},glow(){glow=1.6},_set(s,f){t0=performance.now()-s*1000;if(f!==undefined)flash=f}}})();
