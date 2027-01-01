// 🐍 Могой
function snake(){const N=13,S=26,c=board2d(N*S,N*S),x=c.getContext('2d');c.style.maxWidth='min(520px,max(250px,calc(100vh - 430px)))';let body=[[6,6],[5,6],[4,6]],dir=[1,0],next=dir,food,n=0,over=false,tail=null,at=0;
 const drop=()=>{do food=[rnd(N),rnd(N)];while(body.some(p=>p[0]===food[0]&&p[1]===food[1]))};
 // гялгар алим: гэрэлтэх туяа, хоёр гүдгэр, иш, навч, гялбаа; бага зэрэг лугшина
 const apple=(px,py)=>{const k=S/26*(1+.07*Math.sin(performance.now()/160));x.save();x.translate(px,py);x.scale(k,k);
  const glow=x.createRadialGradient(0,1,4,0,1,19);glow.addColorStop(0,'rgba(255,90,90,.55)');glow.addColorStop(1,'rgba(255,90,90,0)');x.fillStyle=glow;x.beginPath();x.arc(0,1,19,0,7);x.fill();
  const red=x.createRadialGradient(-4,-3,1,0,2,13);red.addColorStop(0,'#ff9a8a');red.addColorStop(.45,'#f5333f');red.addColorStop(1,'#9c0f22');x.fillStyle=red;
  x.beginPath();x.moveTo(0,-5);x.bezierCurveTo(6,-10,13,-4,11,3);x.bezierCurveTo(10,10,4,13,0,10);x.bezierCurveTo(-4,13,-10,10,-11,3);x.bezierCurveTo(-13,-4,-6,-10,0,-5);x.fill();
  x.strokeStyle='#8a5a2b';x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(0,-5);x.quadraticCurveTo(0,-10,3,-12);x.stroke();
  x.fillStyle='#5fd64a';x.beginPath();x.moveTo(1,-8);x.quadraticCurveTo(5,-15,12,-11);x.quadraticCurveTo(8,-5,1,-8);x.fill();
  x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(-5,-1,2.2,3.8,.6,0,7);x.fill();x.restore()};
 let won=false;const STEP=170,V=snake3d(c,N,S,()=>({body,tail,food,at,STEP,over,won,n})),draw=(t=1)=>{if(V.on)return x.clearRect(0,0,N*S,N*S);x.fillStyle='#173a24';x.fillRect(0,0,N*S,N*S);x.strokeStyle='#3f7a4f';x.lineWidth=1;x.beginPath();for(let i=0;i<=N;i++){const q=Math.min(N*S-.5,i*S+.5);x.moveTo(q,0);x.lineTo(q,N*S);x.moveTo(0,q);x.lineTo(N*S,q)}x.stroke();apple(food[0]*S+S/2,food[1]*S+S/2);
  // алхам хооронд толгой, сүүлийг аажим гулсуулна
  const mid=(a,b)=>[(a[0]+(b[0]-a[0])*t)*S+S/2,(a[1]+(b[1]-a[1])*t)*S+S/2],mind=p=>[p[0]*S+S/2,p[1]*S+S/2],last=body[body.length-1];
  const head=mid(body[1],body[0]),path=[head,...body.slice(1).map(mind),mid(tail||last,last)];
  x.strokeStyle='#7ed83c';x.lineWidth=S-6;x.lineCap=x.lineJoin='round';x.beginPath();path.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
  x.fillStyle='#c8ff7a';x.beginPath();x.arc(...head,S/2-2,0,7);x.fill();
  const u=[body[0][0]-body[1][0],body[0][1]-body[1][1]];x.fillStyle='#173a24';for(const k of[-1,1]){x.beginPath();x.arc(head[0]+u[0]*4-u[1]*5*k,head[1]+u[1]*4+u[0]*5*k,2.5,0,7);x.fill()}};
 const frame=now=>{if(over||!c.isConnected||$('mini').hidden||$('home').hidden)return;draw(at?Math.min(1,(now-at)/STEP):1);requestAnimationFrame(frame)};
 const end=t=>{over=true;snd.play(won?'quest':'crash');draw();clearInterval(timer);if(n)win(n);say(`${t} ${n} алим идлээ. «Дахин» дар.`)};
 steer=(dx,dy)=>{if(dx!==-dir[0]||dy!==-dir[1])next=[dx,dy]};
 drop();draw();pad();say('Сум, товч эсвэл хуруугаараа чиглүүл.');
 timer=setInterval(()=>{if(over)return;dir=next;const h=[body[0][0]+dir[0],body[0][1]+dir[1]],eat=h[0]===food[0]&&h[1]===food[1];
  if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||(eat?body:body.slice(0,-1)).some(p=>p[0]===h[0]&&p[1]===h[1]))return end('💥 Мөргөлөө!');
  body.unshift(h);at=performance.now();tail=eat?null:body[body.length-1];if(eat){n++;snd.play('eat');say(`🍎 ${n}`);if(body.length===N*N)return won=true,end('🏆 Яллаа!');drop()}else body.pop()},STEP);requestAnimationFrame(frame)}
$('g7').onclick=()=>mini(snake);
