// 🏓 Тоосго эвдэх
const held={};addEventListener('keydown',e=>held[e.key]=true);addEventListener('keyup',e=>held[e.key]=false);
function bricks(){const W=360,H=420,c=board2d(W,H),x=c.getContext('2d'),COL=['#ff5252','#ff9140','#ffd43a','#7ed83c','#45b6f5'];
 const dpr=Math.min(3,devicePixelRatio||1);c.width=W*dpr;c.height=H*dpr;x.scale(dpr,dpr);
 let tx=W/2,trail=[],bits=[],px=W/2,bx=px,by=H-36,vx=0,vy=0,live=3,n=0,over=false;
 const B=[];for(let r=0;r<5;r++)for(let k=0;k<7;k++)B.push({x:8+k*49.6,y:40+r*22,c:COL[r],on:true});
 const clamp=v=>Math.max(38,Math.min(W-38,v)),info=()=>say(`🧱 ${n}/35 · ❤️ ${live}`);
 const launch=()=>{if(!over&&!vy){snd.play('bounce');vx=Math.random()<.5?-2.6:2.6;vy=-4.2;info()}};
 // тавцан хулганыг дагахгүй: компьютерт сумаар, утсанд хуруугаар
 const aim=e=>{if(e.pointerType==='mouse')return;const r=c.getBoundingClientRect();tx=clamp((e.clientX-r.left)*W/r.width)};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);aim(e);launch()};c.onpointermove=aim;c.onpointerup=null;
 steer=(dx,dy)=>{if(dy<0)launch()};
 const V=bricks3d(c,W,H,()=>({B,bx,by,px,vy,live,over,n}));
 const draw=()=>{if(V.on)x.clearRect(0,0,W,H);else{const bgr=x.createLinearGradient(0,0,0,H);bgr.addColorStop(0,'#0b1245');bgr.addColorStop(1,'#3b2a82');x.fillStyle=bgr;x.fillRect(0,0,W,H);x.fillStyle='#fff7';for(let i=0;i<40;i++)x.fillRect(i*97%W,i*53%H,1.6,1.6);
  for(const b of B)if(b.on){x.fillStyle=b.c;x.beginPath();x.roundRect(b.x,b.y,46,18,5);x.fill();x.fillStyle='#fff6';x.fillRect(b.x+5,b.y+3,36,4);x.fillStyle='#0003';x.fillRect(b.x+3,b.y+13,40,3)}
  for(const q of bits){x.globalAlpha=Math.max(0,q.t/30);x.fillStyle=q.c;x.fillRect(q.x,q.y,5,5)}x.globalAlpha=1;x.shadowColor='#8fd3ff';x.shadowBlur=14;
  x.fillStyle='#e8eefc';x.beginPath();x.roundRect(px-38,H-28,76,12,6);x.fill();
  trail.forEach(([tx,ty],i)=>{x.fillStyle=`rgba(255,255,255,${(i+1)/trail.length*.25})`;x.beginPath();x.arc(tx,ty,3+4*i/trail.length,0,7);x.fill()});
  x.fillStyle='#fff';x.beginPath();x.arc(bx,by,7,0,7);x.fill();x.shadowBlur=0}
  if(!vy&&!over){x.fillStyle='#fffc';x.font='800 20px Rubik,sans-serif';x.textAlign='center';x.fillText('Дарж бөмбөгөө хөөргө',W/2,H*.65)}};
 const end=t=>{over=true;trail=[];const p=Math.floor(n/5);if(p)win(p);draw();say(`${t} ${n} тоосго эвдлээ${p?`, +${p} оноо`:''}. «Дахин» дар.`)};
 // f = 60fps-ийн хэдэн кадртай тэнцэх хугацаа өнгөрсөн
 const step=f=>{const k=(held.ArrowRight||held.d?1:0)-(held.ArrowLeft||held.a?1:0);if(k)tx=clamp(tx+k*7*f);
  px+=(tx-px)*(1-Math.pow(.6,f));
  if(!vy){bx=px;by=H-36;return}
  bx+=vx*f;by+=vy*f;
  if(bx<7||bx>W-7){vx=-vx;bx=Math.max(7,Math.min(W-7,bx))}
  if(by<7){vy=-vy;by=7}
  if(vy>0&&by>=H-35&&by<=H-22&&Math.abs(bx-px)<45){vy=-Math.abs(vy);vx=(bx-px)/38*4.4;by=H-35;snd.play('bounce')}
  for(const b of B)if(b.on&&bx>b.x-7&&bx<b.x+53&&by>b.y-7&&by<b.y+25){b.on=false;snd.play('brick',n%10,.02);n++;for(let i=0;i<10;i++)bits.push({x:b.x+23,y:b.y+9,vx:Math.random()*5-2.5,vy:Math.random()*4-3,t:30,c:b.c});
   // хажуугаас нь мөргөвөл хөндлөн, дээр доороос бол босоо ойно
   if(bx<b.x||bx>b.x+46)vx=-vx;else vy=-vy;info();if(n===B.length)return end('🏆 Бүгдийг эвдлээ!');break}
  if(by>H+10){live--;snd.play(live?'hurt':'down');vy=0;trail=[];info();if(!live)end('Бөмбөг дууслаа.')}};
 info();draw();
 if(matchMedia('(pointer:fine)').matches)say('Дарж эхлээд, ← → сумаар хөдөлгө.');
 let last=performance.now();
 const frame=now=>{if(over||!c.isConnected||$('mini').hidden||$('home').hidden)return;
  const f=Math.min(3,Math.max(0,now-last)/(1000/60)),m=Math.ceil(f*2);last=now;for(let i=0;i<m&&!over;i++)step(f/m);
  bits=bits.filter(q=>(q.t-=f)>0);for(const q of bits){q.x+=q.vx*f;q.y+=q.vy*f;q.vy+=.18*f}
  if(!over){if(vy){trail.push([bx,by]);if(trail.length>8)trail.shift()}draw();requestAnimationFrame(frame)}};
 requestAnimationFrame(frame)}
$('g9').onclick=()=>mini(bricks);
