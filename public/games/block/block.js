// 🧱 Roblox Obby
const K={},cx=$('cv').getContext('2d');let P,B,last,coins,far,falls;
[['kj','j'],['kd','d']].forEach(([id,k])=>{const b=$(id);b.onpointerdown=()=>K[k]=true;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[k]=false;b.oncontextmenu=e=>e.preventDefault()});
const keys={ArrowUp:'j',' ':'j',ArrowDown:'d',Control:'d'};
['keydown','keyup'].forEach(t=>addEventListener(t,e=>{const k=keys[e.key];if(k&&!$('obby').hidden&&!$('home').hidden){e.preventDefault();K[k]=t==='keydown'}}));
let lv,won,wait;
function block(){const a=B[B.length-1],i=B.length,cp=i%10===0&&i<30,bar=!cp&&i%(6-lv)===0&&i<30,y=Math.max(130,Math.min(220,a.y+Math.random()*60-30));B.push({x:a.x+a.w+[35,50,60][lv-1]+Math.random()*(lv<3?15:20),y,w:bar?230:100-lv*10+Math.random()*(45-lv*5),c:cp?'#2ecc40':`hsl(${i*47%360} 90% 55%)`,cp,coin:!cp&&!bar&&Math.random()<.6,i,bar})}
function respawn(){P={x:last.x+10,y:last.y-30,v:0,on:false,h:30}}
function level(){B=[{x:0,y:190,w:260,c:'#4caf50',i:0}];while(B.length<8)block();last=B[0];save0=B[0];far=0;respawn();wait=45}
const keep=()=>{s.lv=won?1:lv;s.coins=coins;s.falls=falls;save()};
// checkpoint: унавал хамгийн сүүлийн ногоон тавцангаас үргэлжилнэ
let save0;
function die(){falls++;last=save0;far=save0.i;respawn();wait=45;keep()}
const inBar=(b,h)=>b.bar&&P.x+18>b.x+130&&P.x<b.x+155&&P.y+30-h<b.y-20;
function step(){
if(won)return;
const under=P.on&&B.some(b=>inBar(b,30));
P.h=(K.d&&P.on)||under?16:30;
if(wait>0)wait--;else P.x+=[2.6,3,3.4][lv-1];
if(B.some(b=>inBar(b,P.h)))die();
if(K.j&&P.on&&P.h===30){P.v=-9;P.on=false}
const old=P.y+30;P.v+=.5;P.y+=P.v;P.on=false;
for(const b of B){if(P.v>=0&&P.x+18>b.x&&P.x<b.x+b.w&&old<=b.y&&P.y+30>=b.y){P.y=b.y-30;P.v=0;P.on=true;last=b;far=Math.max(far,b.i);if(b.cp&&b.i>save0.i)save0=b}if(b.coin&&Math.abs(P.x+9-b.x-b.w/2)<18&&Math.abs(P.y+15-b.y+25)<28){b.coin=false;coins++;keep()}}
if(P.y>270)die();
if(far>=30){if(lv<3){lv++;level();keep()}else{won=true;s.m+=100;win(30);keep();draw()}}
while(B[B.length-1].x<P.x+500)block();
const c=P.x-110,[top,bot,far1,near]=[['#4aa8f0','#cdefff','#a8d8c0','#78c294'],['#ff8a6b','#ffe2b8','#e0a58f','#c9806e'],['#5b4bb5','#d9c9ff','#8f7fd0','#6f5fb8']][lv-1];
const sky=cx.createLinearGradient(0,0,0,260);sky.addColorStop(0,top);sky.addColorStop(1,bot);cx.fillStyle=sky;cx.fillRect(0,0,360,260);
const ball=(a,b,r,col)=>{cx.fillStyle=col;cx.beginPath();cx.arc(a,b,r,0,7);cx.fill()};ball(305,48,30,'#fff5');ball(305,48,20,'#fff3a8');
for(let i=0;i<4;i++){const q=((i*130-c*.2)%520+520)%520-60,cy=38+i%3*22;ball(q,cy,13,'#ffffffdd');ball(q+16,cy-6,17,'#ffffffdd');ball(q+34,cy,12,'#ffffffdd')}
for(const[col,base,r,sp]of[[far1,250,80,.3],[near,262,60,.55]])for(let i=0;i<6;i++)ball(((i*110-c*sp)%660+660)%660-100,base,r,col);cx.fillStyle='#ff5a1f';cx.fillRect(0,245,360,15);
for(const b of B){const x=b.x-c;if(x>360||x+b.w<0)continue;cx.fillStyle='#0003';cx.fillRect(x+4,b.y+6,b.w,18);cx.fillStyle=b.c;cx.fillRect(x,b.y,b.w,18);cx.fillStyle='#fff5';cx.fillRect(x,b.y,b.w,4);cx.fillStyle='#0004';cx.fillRect(x,b.y+13,b.w,5);cx.fillStyle='#fff6';for(let q=8;q<b.w-6;q+=18)cx.fillRect(x+q,b.y-4,9,4);if(b.bar){cx.fillStyle='#5b4a6f';cx.fillRect(x+130,0,25,b.y-20);cx.fillStyle='#ffd21f';cx.fillRect(x+130,b.y-26,25,6)}if(b.cp){cx.fillStyle='#fff';cx.fillRect(x+b.w/2-1,b.y-34,3,34);cx.fillStyle=save0.i>=b.i?'#ffd21f':'#e8456b';cx.fillRect(x+b.w/2+2,b.y-34,18,12)}if(b.coin){const w=7*Math.abs(Math.cos(performance.now()/220+b.i))+1.5;cx.fillStyle='#c98a00';cx.beginPath();cx.ellipse(x+b.w/2,b.y-25,w+1.5,9.5,0,0,7);cx.fill();cx.fillStyle='#ffd21f';cx.beginPath();cx.ellipse(x+b.w/2,b.y-25,w,8,0,0,7);cx.fill()}}
const x=P.x-c,y=P.y+30-P.h,k=P.h/30;cx.fillStyle='#ffd39b';cx.fillRect(x+3,y,12,10*k);cx.fillStyle='#e8456b';cx.fillRect(x,y+10*k,18,12*k);cx.fillStyle='#2b2340';
// алхах хөдөлгөөн: хөл савлана, агаарт алцайна
const sw=!started||wait>0?0:P.on?Math.sin(P.x/9)*.75:.5;for(const[lx,a]of[[5,sw],[13,-sw]]){cx.save();cx.translate(x+lx,y+21*k);cx.rotate(a);cx.fillRect(-3,0,6,9*k);cx.restore()}cx.fillStyle='#2b2340';cx.fillRect(x+10,y+3*k,3,3*k);
if(won){cx.fillStyle='#000a';cx.fillRect(0,80,360,90);cx.fillStyle='#fff';cx.font='800 30px Rubik,sans-serif';cx.textAlign='center';cx.fillText('Та яллаа! 🏆',180,125);cx.font='500 18px Rubik,sans-serif';cx.fillText('Cookie тоглоомд +100₮',180,155);cx.textAlign='left'}
$('os').textContent=`Level ${lv}/3, оноо: ${far}/30, зоос: ${coins}, үхсэн: ${falls}`}
$('go').onclick=()=>{view('obby');lv=s.lv||1;won=false;coins=s.coins||0;falls=s.falls||0;K.j=K.d=false;level();cancelAnimationFrame(raf);started=true;step();started=false;cover()};
let raf,prev,acc,started=false;
// ▶ PLAY дарах хүртэл тоглоом эхлэхгүй
function cover(){cx.fillStyle='#0008';cx.fillRect(0,0,360,260);cx.textAlign='center';cx.fillStyle='#fff';cx.font='800 34px Rubik,sans-serif';cx.fillText('Roblox Obby',180,80);cx.fillStyle='#1c5c30';cx.fillRect(100,116,160,56);cx.fillStyle='#2f9e4f';cx.fillRect(100,110,160,56);cx.fillStyle='#fff';cx.font='800 28px Rubik,sans-serif';cx.fillText('▶ PLAY',180,148);cx.font='500 14px Rubik,sans-serif';
 (matchMedia('(pointer:fine)').matches?['Space / ↑ үсрэх · ↓ / Ctrl суух']:['«Үсрэх», «Суух» товчоор тоглоно']).concat('3 level, тус бүр 30 тавцан. Улаанд бүү уна!','Дуусгавал +30 оноо').forEach((t,i)=>cx.fillText(t,180,196+i*20));cx.textAlign='left'}
function play(){if(started)return;started=true;K.j=K.d=false;wait=45;prev=performance.now();acc=0;raf=requestAnimationFrame(loop)}
$('cv').onclick=e=>{const r=$('cv').getBoundingClientRect(),q=Math.min(r.width/360,r.height/260),x=(e.clientX-r.left-(r.width-360*q)/2)/q,y=(e.clientY-r.top-(r.height-260*q)/2)/q;if(x>=100&&x<=260&&y>=110&&y<=172)play()};
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!started&&!$('obby').hidden&&!$('home').hidden){e.preventDefault();play()}});
function loop(t){if($('obby').hidden||$('home').hidden)return;raf=requestAnimationFrame(loop);acc+=Math.min(t-prev,100);prev=t;while(acc>=15){step();acc-=1000/60}}
