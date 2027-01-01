// 🐤 Flappy Bird
let flap=null;
addEventListener('keydown',e=>{if(flap&&(e.key===' '||e.key==='ArrowUp'||e.key==='w')&&!$('mini').hidden&&!$('home').hidden){e.preventDefault();if(!e.repeat)flap()}});
function bird(){const W=360,H=420,G=390,GAP=130,c=board2d(W,H),x=c.getContext('2d'),dpr=Math.min(3,devicePixelRatio||1);c.width=W*dpr;c.height=H*dpr;x.scale(dpr,dpr);
 let y=190,v=0,n=0,go=false,over=false,t=0,pipes=[{x:W+40,h:60+rnd(160),done:false}];
 const dot=(px,py,r,col)=>{x.fillStyle=col;x.beginPath();x.arc(px,py,r,0,7);x.fill()},box=(px,py,w,h,col)=>{x.fillStyle=col;x.fillRect(px,py,w,h)};
 const V=bird3d(c,W,H,G,GAP,()=>({y,v,n,go,over,t,pipes}));
 const draw=()=>{if(V.on)x.clearRect(0,0,W,H);else{const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#55b7f5');sky.addColorStop(1,'#c9ecff');box(0,0,W,H,sky);
  for(const[cx,cy]of[[60,70],[230,130],[330,50]]){const q=(cx-t*.25%460+520)%460-50;dot(q,cy,18,'#fff');dot(q+20,cy-8,22,'#fff');dot(q+42,cy,16,'#fff')}
  dot(300,80,30,'#fff6');dot(300,80,20,'#ffe066');for(const[col,h,sp,gapx]of[['#9fd8b8',92,.35,150],['#6fc48a',58,.7,110]])for(let i=-1;i<5;i++){const q=i*gapx-(t*sp%gapx);x.fillStyle=col;x.beginPath();x.ellipse(q+40,G,gapx*.7,h,0,3.15,6.29);x.fill()}
  for(const p of pipes)for(const[a,b,lip]of[[0,p.h,p.h-18],[p.h+GAP,G-p.h-GAP,p.h+GAP]]){box(p.x,a,52,b,'#4fbf3a');box(p.x+7,a,8,b,'#8ee06f');box(p.x+42,a,10,b,'#2f8a24');box(p.x-4,lip,60,18,'#4fbf3a');box(p.x+3,lip,8,18,'#8ee06f')}
  box(0,G,W,H-G,'#d9b56a');box(0,G,W,8,'#5fbf45');for(let i=-(t*2.2%40);i<W;i+=40)box(i,G+12,20,8,'#c49c52');
  x.save();x.translate(90,y);x.rotate(Math.max(-.4,Math.min(1,v*.07)));dot(0,0,15,'#ffd43a');dot(-3,5,9,'#ffe999');dot(6,-6,6,'#fff');dot(8,-6,3,'#241208');
  x.fillStyle='#ff8a1f';x.beginPath();x.moveTo(12,-1);x.lineTo(25,3);x.lineTo(12,8);x.fill();x.fillStyle='#f0a811';x.beginPath();x.ellipse(-8,go&&v<0?-3:3,9,6,go&&v<0?.6:-.3,0,7);x.fill();x.restore()}
  x.textAlign='center';x.font='800 40px Rubik,sans-serif';x.lineWidth=6;x.lineJoin='round';x.strokeStyle='#14204a';x.strokeText(n,W/2,56);x.fillStyle='#fff';x.fillText(n,W/2,56);
  if(!go&&!over){x.font='800 20px Rubik,sans-serif';x.strokeText('Дарж нис!',W/2,280);x.fillText('Дарж нис!',W/2,280)}};
 const end=()=>{over=true;snd.play('crash');flap=null;if(n)win(n);draw();say(`💥 ${n} хоолой давлаа${n?`, +${n} оноо`:''}. «Дахин» дар.`)};
 // f = 60fps-ийн хэдэн кадртай тэнцэх хугацаа өнгөрсөн
 const step=f=>{t+=f;if(!go){y=190+Math.sin(t/14)*6;return}
  v=Math.min(8,v+.34*f);y+=v*f;if(y<14){y=14;v=0}
  for(const p of pipes){p.x-=2.2*f;if(!p.done&&p.x+52<77){p.done=true;n++;snd.play('ding');say(`🐤 ${n}`)}
   if(p.x<103&&p.x+52>77&&(y-11<p.h||y+11>p.h+GAP))return end()}
  if(pipes[pipes.length-1].x<W-190)pipes.push({x:W,h:60+rnd(160),done:false});if(pipes[0].x<-60)pipes.shift();
  if(y>G-13){y=G-13;end()}};
 steer=null;flap=()=>{if(!over&&c.isConnected){go=true;v=-6;snd.play('flap')}};
 c.onpointerdown=e=>{e.preventDefault();flap&&flap()};c.onpointermove=c.onpointerup=null;
 say(matchMedia('(pointer:fine)').matches?'Дарж эсвэл Space-ээр нис.':'Дэлгэц дээр дарж нис.');draw();
 let last=performance.now();
 const frame=now=>{if(over||!c.isConnected||$('mini').hidden||$('home').hidden)return;
  const f=Math.min(3,Math.max(0,now-last)/(1000/60));last=now;step(f);if(!over){draw();requestAnimationFrame(frame)}};
 requestAnimationFrame(frame)}
$('g10').onclick=()=>mini(bird);
