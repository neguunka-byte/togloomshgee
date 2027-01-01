// 🧱 Блок үсрэгч
const K={},cx=$('cv').getContext('2d');let P,B,last,coins,far,falls;
[['kj','j'],['kd','d']].forEach(([id,k])=>{const b=$(id);b.onpointerdown=()=>K[k]=true;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>K[k]=false;b.oncontextmenu=e=>e.preventDefault()});
const keys={ArrowUp:'j',' ':'j',ArrowDown:'d',Control:'d'};
['keydown','keyup'].forEach(t=>addEventListener(t,e=>{const k=keys[e.key];if(k&&!$('obby').hidden&&!$('home').hidden){e.preventDefault();K[k]=t==='keydown'}}));
let lv,won,wait;
function block(){const a=B[B.length-1],i=B.length,bar=i%(6-lv)===0&&i<30,y=Math.max(130,Math.min(220,a.y+Math.random()*60-30));B.push({x:a.x+a.w+[35,50,60][lv-1]+Math.random()*(lv<3?15:20),y,w:bar?230:100-lv*10+Math.random()*(45-lv*5),c:`hsl(${i*47%360} 70% 55%)`,coin:!bar&&Math.random()<.6,i,bar})}
function respawn(){P={x:last.x+10,y:last.y-30,v:0,on:false,h:30}}
function level(){B=[{x:0,y:190,w:260,c:'#4caf50',i:0}];while(B.length<8)block();last=B[0];far=0;respawn();wait=45}
const keep=()=>{s.lv=won?1:lv;s.coins=coins;s.falls=falls;save()};
function die(){falls++;level();keep()}
const inBar=(b,h)=>b.bar&&P.x+18>b.x+130&&P.x<b.x+155&&P.y+30-h<b.y-20;
function step(){
if(won)return;
const under=P.on&&B.some(b=>inBar(b,30));
P.h=(K.d&&P.on)||under?16:30;
if(wait>0)wait--;else P.x+=[2.6,3,3.4][lv-1];
if(B.some(b=>inBar(b,P.h)))die();
if(K.j&&P.on&&P.h===30){P.v=-9;P.on=false}
const old=P.y+30;P.v+=.5;P.y+=P.v;P.on=false;
for(const b of B){if(P.v>=0&&P.x+18>b.x&&P.x<b.x+b.w&&old<=b.y&&P.y+30>=b.y){P.y=b.y-30;P.v=0;P.on=true;last=b;far=Math.max(far,b.i)}if(b.coin&&Math.abs(P.x+9-b.x-b.w/2)<18&&Math.abs(P.y+15-b.y+25)<28){b.coin=false;coins++;keep()}}
if(P.y>270)die();
if(far>=30){if(lv<3){lv++;level();keep()}else{won=true;s.m+=100;win(30);keep();draw()}}
while(B[B.length-1].x<P.x+500)block();
const c=P.x-110;cx.fillStyle=['#8fd3ff','#ffc7a8','#b9a7f0'][lv-1];cx.fillRect(0,0,360,260);cx.fillStyle='#ff5a1f';cx.fillRect(0,245,360,15);
for(const b of B){const x=b.x-c;if(x>360||x+b.w<0)continue;cx.fillStyle=b.c;cx.fillRect(x,b.y,b.w,18);cx.fillStyle='#fff6';for(let q=8;q<b.w-6;q+=18)cx.fillRect(x+q,b.y-4,9,4);if(b.bar){cx.fillStyle='#5b4a6f';cx.fillRect(x+130,0,25,b.y-20);cx.fillStyle='#ffd21f';cx.fillRect(x+130,b.y-26,25,6)}if(b.coin){cx.fillStyle='#ffd21f';cx.fillRect(x+b.w/2-7,b.y-32,14,14)}}
const x=P.x-c,y=P.y+30-P.h,k=P.h/30;cx.fillStyle='#ffd39b';cx.fillRect(x+3,y,12,10*k);cx.fillStyle='#e8456b';cx.fillRect(x,y+10*k,18,12*k);cx.fillStyle='#2b2340';cx.fillRect(x+2,y+22*k,6,8*k);cx.fillRect(x+10,y+22*k,6,8*k);cx.fillRect(x+10,y+3*k,3,3*k);
if(won){cx.fillStyle='#000a';cx.fillRect(0,80,360,90);cx.fillStyle='#fff';cx.font='800 30px Rubik,sans-serif';cx.textAlign='center';cx.fillText('Та яллаа! 🏆',180,125);cx.font='500 18px Rubik,sans-serif';cx.fillText('Cookie тоглоомд +100₮',180,155);cx.textAlign='left'}
$('os').textContent=`Level ${lv}/3, оноо: ${far}/30, зоос: ${coins}, үхсэн: ${falls}`}
$('go').onclick=()=>{view('obby');lv=s.lv||1;won=false;coins=s.coins||0;falls=s.falls||0;K.j=K.d=false;level();step();cancelAnimationFrame(raf);prev=performance.now();acc=0;raf=requestAnimationFrame(loop)};
let raf,prev,acc;
function loop(t){if($('obby').hidden||$('home').hidden)return;raf=requestAnimationFrame(loop);acc+=Math.min(t-prev,100);prev=t;while(acc>=15){step();acc-=1000/60}}
