// ⚔️ Minecraft PvP: бот-той 1:1
(()=>{
const cv=$('pc'),c=cv.getContext('2d'),W=720,H=360,G=300,K={};cv.width=W*2;cv.height=H*2;c.scale(2,2);let V;
const LV=[{n:'Амархан',sp:2,think:700,hit:.45,block:.05},{n:'Дунд',sp:2.8,think:420,hit:.7,block:.3},{n:'Хэцүү',sp:3.4,think:240,hit:.9,block:.55}];
let pops=[],me,bot,lv=1,wins,lose,round,state='idle',msg,until=0,arrows,raf,prev,acc;
const man=(x,f,shirt,skin)=>({x,y:G,vy:0,f,shirt,skin,hp:20,cd:0,swing:0,block:false,w:1,apples:4,eat:0,walk:0,going:false});
function start(){me=man(160,1,'#e8456b','#ffd39b');bot=man(560,-1,'#6b6f80','#b8c0cc');arrows=[];state='wait';msg='Round '+round;until=90;for(const k in K)delete K[k]}
function ready(){wins=0;lose=0;round=1;start();state='menu';msg='Minecraft PvP';cancelAnimationFrame(raf);prev=performance.now();acc=0;raf=requestAnimationFrame(loop)}
function match(){ready();state='wait';msg='Round 1'}
const play=()=>{match();weapon(1)};
// PLAY товч: canvas дээрх байрлал
function onPlay(e){const r=cv.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H),x=(e.clientX-r.left-(r.width-W*k)/2)/k,y=(e.clientY-r.top-(r.height-H*k)/2)/k;return x>=250&&x<=470&&y>=165&&y<=235}
function hurt(a,b,dmg){const front=b.f===Math.sign(a.x-b.x);if(b.block&&front)dmg=Math.ceil(dmg/4);snd.play(b.block&&front?'shield':dmg>4?'crit':'sword');b.hp=Math.max(0,b.hp-dmg);pops.push({x:b.x,y:b.y-70,t:40,d:dmg});b.x+=Math.sign(b.x-a.x||1)*(b.block?10:26);b.eat=0}
function attack(a,b){if(a.cd>0||a.block||a.eat>0)return;
 if(a.w===1){a.cd=a===me?0:32;a.swing=12;snd.play('punch');const d=(b.x-a.x)*a.f;if(d>-10&&d<70&&Math.abs(a.y-b.y)<50){const crit=a.y<G&&a.vy>0;hurt(a,b,crit?6:3)}}
 else if(a.w===2){a.cd=55;snd.play('bow');arrows.push({x:a.x+a.f*18,y:a.y-40,vx:a.f*9,vy:-1.2,a,b})}
 else if(a.apples>0&&a.hp<20){a.cd=50;a.eat=45;snd.play('eat')}}
function move(p,dx,jump){if(p.block||p.eat>0)dx*=.35;p.going=dx!==0;p.walk+=Math.abs(dx);p.x=Math.max(20,Math.min(W-20,p.x+dx));if(jump&&p.y>=G){p.vy=-10;if(p===me)snd.play('jump')}p.vy+=.55;p.y+=p.vy;if(p.y>=G){p.y=G;p.vy=0}
 if(p.cd>0)p.cd--;if(p.swing>0)p.swing--;if(p.eat>0&&--p.eat===0){p.apples--;p.hp=Math.min(20,p.hp+6)}}
let plan={dx:0,jump:false},wait=0;
function think(){const L=LV[lv],d=me.x-bot.x,far=Math.abs(d);bot.f=d>0?1:-1;
 if(--wait<=0){wait=L.think/16;plan={dx:0,jump:false};bot.block=false;
  if(bot.hp<9&&bot.apples&&lv>0&&far>120){bot.w=3;attack(bot,me)}
  else if(far>220&&lv===2&&Math.random()<.6){bot.w=2;attack(bot,me)}
  else{bot.w=1;if(far<80&&me.swing>0&&Math.random()<L.block)bot.block=true;else if(far>55)plan.dx=bot.f*L.sp;plan.jump=Math.random()<lv*.12}}
 if(bot.w===1&&!bot.block&&far<62&&bot.cd===0){if(Math.random()<L.hit)attack(bot,me);else bot.cd=20}}
function step(){
 if(state==='wait'){if(--until<=0){state='fight';snd.play('horn')}return}
 if(state==='over'){if(--until<=0){round++;start()}return}
 if(state!=='fight')return;
 const dx=(K.r?3.4:0)-(K.l?3.4:0);if(dx)me.f=Math.sign(dx);else me.f=bot.x>me.x?1:-1;
 me.block=!!K.b;think();move(me,dx,K.j);move(bot,plan.dx,plan.jump);plan.jump=false;
 for(const a of arrows){a.x+=a.vx;a.y+=a.vy;a.vy+=.08;if(!a.done&&Math.abs(a.x-a.b.x)<16&&a.y>a.b.y-66&&a.y<a.b.y){hurt(a.a,a.b,4);a.done=true}}
 arrows=arrows.filter(a=>!a.done&&a.x>0&&a.x<W&&a.y<G);
 if(me.hp<=0||bot.hp<=0){const won=bot.hp<=0;won?wins++:lose++;snd.play(won?(wins===2?'level':'quest'):'down');
  if(wins===2||lose===2){state='done';msg=wins===2?'Та яллаа! 🏆':'Бот яллаа';if(wins===2){s.bw=(s.bw||0)+1;s.m+=50*(lv+1);win(10*(lv+1))}else{s.bl=(s.bl||0)+1;save()}}
  else{state='over';until=100;msg=won?'Round авлаа!':'Round алдлаа'}}}
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function drawMan(p){c.save();c.translate(p.x,p.y);c.scale(p.f,1);
 R(-14,-64,28,28,p.skin);R(4,-54,7,7,'#222');R(-16,-36,32,24,p.shirt);const sw=p.y<G?.55:p.going&&state==='fight'?Math.sin(p.walk/11)*.7:0;for(const[hx,a]of[[-7,sw],[7,-sw]]){c.save();c.translate(hx,-14);c.rotate(a);R(-5.5,0,11,14,'#2b2340');c.restore()}
 const sx=p.block?12:-30;R(sx,-40,18,34,'#8a5a2b');R(sx+3,-37,12,28,'#c98f4e');
 if(p.w===1){if(p.swing>6){R(16,-30,42,7,'#dfe8f0')}else{R(16,-58,7,36,'#dfe8f0');R(12,-26,15,5,'#8a5a2b')}}
 else if(p.w===2){c.strokeStyle='#c9a227';c.lineWidth=4;c.beginPath();c.arc(14,-28,18,-1.4,1.4);c.stroke()}
 else{c.fillStyle='#d62839';c.beginPath();c.arc(24,p.eat?-46:-24,8,0,7);c.fill()}
 c.restore()}
// 10 зүрх: нэг зүрх = 2 ам
const HEART=['0110110','1111111','1111111','0111110','0011100','0001000'];
function hearts(x,hp){for(let i=0;i<10;i++){const full=hp-i*2;for(let r=0;r<6;r++)for(let q=0;q<7;q++)if(HEART[r][q]==='1')R(x+i*23+q*3,34+r*3,3,3,full>=2||(full===1&&q<4)?(r<1?'#ff8a8a':r<3?'#ff3b4e':'#c91a30'):'#3d1f0c')}}
// Блокон байгалийн дэвсгэр (өөрсдийн зурсан): нэг удаа зураад дахин ашиглана
const bg=document.createElement('canvas');bg.width=W;bg.height=H;
(()=>{const g=bg.getContext('2d'),S=24;let seed=9;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const F=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#5fb8ff');sky.addColorStop(1,'#cdeeff');F(0,0,W,H,sky);
 for(const[x,y,w]of[[96,62,96],[312,80,72],[528,56,120]]){F(x,y,w,18,'#fff');F(x+24,y-12,w-48,12,'#fff');F(x,y+18,w,5,'#d5e9f7')}
 // нэг куб: өнгө, дээд тал нь цайвар, баруун тал нь сүүдэртэй
 const cube=(x,y,base,top)=>{F(x,y,S,S,base);for(let i=0;i<5;i++)F(x+((rnd()*5)|0)*5,y+((rnd()*5)|0)*5,4,4,rnd()<.5?'#0002':'#fff2');F(x,y,S,6,top);F(x+S-3,y,3,S,'#0003');F(x,y+S-2,S,2,'#0003')};
 const tree=(x,y)=>{for(let i=1;i<=3;i++)cube(x,y-i*S,'#6b4423','#7d5230');for(const[dx,dy]of[[-2,3],[-1,3],[0,3],[1,3],[2,3],[-2,4],[-1,4],[0,4],[1,4],[2,4],[-1,5],[0,5],[1,5]])cube(x+dx*S,y-dy*S,rnd()<.5?'#2f8f34':'#3aa540','#55bd4d')};
 const hill=(heights,dirt,grass,top,haze)=>{heights.forEach((n,i)=>{for(let j=0;j<n;j++){const y=G-(j+1)*S;if(j===n-1)cube(i*S,y,dirt,grass);else if(j<n-3)cube(i*S,y,'#7f8790','#929aa3');else cube(i*S,y,dirt,top)}});if(haze)F(0,0,W,G,haze)};
 hill([8,8,7,7,6,6,5,5,4,4,4,3,3,3,4,4,5,5,5,6,6,7,7,7,8,8,8,9,9,9],'#8d6a4a','#63b852','#9b7654','#c4e8ffa6');
 hill([4,4,4,3,3,2,2,1,1,1,1,0,0,0,0,0,0,0,1,1,1,2,2,2,3,3,4,4,4,4],'#9a6b42','#57b04a','#a8774b');
 tree(48,G-96);tree(648,G-96);
 for(let x=0;x<W;x+=S){cube(x,G,'#8a5a34','#5fbf45');F(x,G+6,S,5,'#4aa536');cube(x,G+S,'#8a5a34','#99663d');cube(x,G+2*S,'#737b84','#868e97')}
 for(let i=0;i<18;i++){const x=(rnd()*W)|0;F(x,G-7,3,7,'#3a8f2e');if(i%3===0)F(x-2,G-11,7,6,i%2?'#ffd93b':'#ff5a6e')}
})();
// тоглоомын дэлгэцийн гадна талын дэвсгэр мөн адил
document.head.insertAdjacentHTML('beforeend',`<style>#home:has(#pvp:not([hidden])){background-image:linear-gradient(#0003,#0003),url(${bg.toDataURL()})!important;background-size:cover!important;background-position:center bottom!important}@media (pointer:coarse){#home #pvp:not([hidden]){background:#5fb8ff url(${bg.toDataURL()}) center/cover!important}}</style>`);
function draw(){if(V&&V.on)c.clearRect(0,0,W,H);else{c.drawImage(bg,0,0);drawMan(me);drawMan(bot)}
 // цохилт: хохирлын тоо, оч
 c.textAlign='center';c.font='900 24px Rubik,sans-serif';pops=pops.filter(q=>--q.t>0);for(const q of pops){c.globalAlpha=Math.min(1,q.t/20);c.fillStyle='#fff';c.fillText('-'+q.d,q.x+2,q.y-(40-q.t)+2);c.fillStyle='#e01e37';c.fillText('-'+q.d,q.x,q.y-(40-q.t));if(q.t>30)for(let i=0;i<8;i++){const a=i*.785,r=(40-q.t)*4;R(q.x+Math.cos(a)*r-3,q.y+30+Math.sin(a)*r-3,6,6,i%2?'#ffd43a':'#fff')}}c.globalAlpha=1;if(!V?.on)for(const a of arrows)R(a.x-10,a.y,20,3,'#5b3b1a');
 c.font='800 18px Rubik,sans-serif';c.textBaseline='middle';
 woodBox(c,8,5,262,64);woodBox(c,W-270,5,262,64);woodBox(c,W/2-80,6,160,32,12);
 for(const[p,x,n]of[[me,16,get('nick')||'Чи'],[bot,W-262,'Бот ('+LV[lv].n+')']]){c.fillStyle='#fff3d8';c.textAlign='left';c.fillText(n+'  🍎'+p.apples,x,20);hearts(x,p.hp)}
 c.textAlign='center';c.fillStyle='#ffe27a';c.fillText(`Round ${round}   ${wins} : ${lose}`,W/2,23);
 if(state!=='fight'){c.font='900 50px Rubik,sans-serif';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#6b2f0c';c.strokeText(msg,W/2,122);const g=c.createLinearGradient(0,95,0,145);g.addColorStop(0,'#fff6c0');g.addColorStop(1,'#ffb81f');c.fillStyle=g;c.fillText(msg,W/2,122)}
 if(state==='menu'||state==='done'){woodBtn(c,250,165,220,70,'▶ PLAY',34);c.textBaseline='middle';
  // утсан дээр canvas жижгэрдэг тул том үсэг, богино мөр
  const pc=matchMedia('(pointer:fine)').matches;woodBox(c,60,248,600,108,20);c.fillStyle='#fff';c.font=`600 ${pc?22:28}px Rubik,sans-serif`;
  (pc?['A D явах · Space үсрэх · хулгана / F цохих','Shift хамгаалах · 1 сэлэм, 2 нум, 3 алим','2 round авбал ялна']:['1 ⚔️ сэлэм · 2 🏹 нум · 3 🍎 алим','«Цохих»: цохих, харвах, идэх','2 round авбал ялна']).forEach((t,i)=>c.fillText(t,W/2,270+i*32))}}
function loop(t){if($('pvp').hidden||$('home').hidden)return;raf=requestAnimationFrame(loop);acc+=Math.min(t-prev,100);prev=t;while(acc>=16){step();acc-=1000/60}draw()}
const weapon=n=>{if(me)me.w=n;document.querySelectorAll('[data-w]').forEach(b=>b.style.outline=+b.dataset.w===n?'3px solid var(--ink)':'')};
const keys={a:'l',d:'r',ф:'l',б:'r',arrowleft:'l',arrowright:'r',' ':'j',w:'j',arrowup:'j',shift:'b'};
['keydown','keyup'].forEach(ev=>addEventListener(ev,e=>{if($('pvp').hidden||$('home').hidden)return;const down=ev==='keydown',byCode={KeyA:'a',KeyD:'d',KeyW:'w'}[e.code],k=keys[byCode||e.key.toLowerCase()];
 if(k){e.preventDefault();K[k]=down}else if(down&&e.key==='Enter'&&(state==='menu'||state==='done')){e.preventDefault();play()}else if(down&&e.code==='KeyF'){e.preventDefault();if(!e.repeat&&state==='fight')attack(me,bot)}else if(down&&'123'.includes(e.key))weapon(+e.key)}));
cv.onpointerdown=e=>{e.preventDefault();if(state==='menu'||state==='done'){if(e.button===0&&onPlay(e))play()}else if(e.button===2)K.b=true;else if(state==='fight')attack(me,bot)};
cv.onpointerup=cv.onpointerleave=e=>{if(e.button===2||e.type==='pointerleave')K.b=false};
cv.oncontextmenu=e=>e.preventDefault();
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=()=>{if(k==='x'){if(state==='fight')attack(me,bot)}else K[k]=true};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[k]=false;b.oncontextmenu=e=>e.preventDefault()});
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{weapon(+b.dataset.w);b.blur()});
document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;document.querySelectorAll('[data-lv]').forEach(x=>x.style.outline=x===b?'3px solid var(--ink)':'');b.blur();ready();weapon(1);V=pvp3d(cv,W,H,G,()=>({me,bot,arrows,state,lv}))});
$('g6').onclick=()=>{view('pvp');document.querySelector(`[data-lv="${lv}"]`).click()};
$('pr').onclick=e=>{e.target.blur();match();weapon(1)};
window.pvp=()=>({me,bot,state,wins,lose});
})();
