// ✨ Бүх тоглоомын нийтлэг гоёл: загвар, салют, тусгах эффект
document.head.insertAdjacentHTML('beforeend',`<style>
#num:not([hidden]),#star:not([hidden]),#mini:not([hidden]),#obby:not([hidden]),#home main section{animation:popin .35s cubic-bezier(.2,1.4,.4,1)}
@keyframes popin{from{transform:scale(.93);opacity:0}}
button.buy{transition:transform .09s,filter .15s}button.buy:not(:disabled):active{transform:scale(.93)}button.buy:not(:disabled):hover{filter:brightness(1.12)}
#mt:not(:empty),#sr:not(:empty),#gr:not(:empty),#rate:not(:empty){display:inline-block;justify-self:center;background:#0b143d80;border:2px solid #ffffff40;color:#fff;border-radius:99px;padding:8px 18px;font-weight:800;box-shadow:0 4px 12px #0003}
/* тоо таах */
#g{width:150px!important;font:800 30px Rubik,system-ui!important;text-align:center;border:4px solid #ffc933;border-radius:16px;color:#1b2559;background:#fff;box-shadow:0 5px 0 #a85a00}
.rng{position:relative;height:18px;margin:14px 6px 30px;background:#0b143d66;border-radius:99px;border:2px solid #ffffff55}
.rng i{position:absolute;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#45e07a,#ffd43a,#ff7b3a);transition:left .4s,right .4s}
.rng b,.rng s{position:absolute;top:18px;font:800 15px Rubik;color:#fff;text-decoration:none;transition:left .4s,right .4s}
/* од барих */
#star:not([hidden])>div{background:radial-gradient(circle at 80% 18%,#fff8c9 0 22px,#fff8c933 26px,transparent 60px),radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 70%,#fff,transparent),radial-gradient(2px 2px at 35% 80%,#fff,transparent),radial-gradient(1px 1px at 75% 50%,#fff,transparent),radial-gradient(1.5px 1.5px at 10% 65%,#fff,transparent),radial-gradient(1px 1px at 45% 15%,#fff,transparent),linear-gradient(#0b1245,#3b2a82)!important;border:3px solid #ffffff44}
#st{filter:drop-shadow(0 0 10px #ffd43a) drop-shadow(0 0 22px #ffb300);font-size:52px!important;animation:tw .7s ease-in-out infinite alternate}
@keyframes tw{to{filter:drop-shadow(0 0 18px #fff3a8) drop-shadow(0 0 36px #ffb300)}}
/* X ба O */
.xo{background:linear-gradient(#fff,#dfe6ff)!important;font-size:46px!important;font-weight:900!important;min-height:92px!important;border:0!important;box-shadow:0 6px 0 #8f9bd0!important;text-shadow:none!important}
.xo.X{color:#ff3d6e!important}.xo.O{color:#1f8fff!important}.xo.X,.xo.O{animation:popin .25s}
.xo.won{background:linear-gradient(#fff3a6,#ffc933)!important;animation:pulse .6s ease-in-out infinite alternate}
@keyframes pulse{to{transform:scale(1.07)}}
/* хайч чулуу даавуу */
#rscr{background:radial-gradient(circle at 0 50%,#ff3d6e66,transparent 55%),radial-gradient(circle at 100% 50%,#1f8fff66,transparent 55%),#16213a!important;border-color:#ffc933!important;box-shadow:0 0 22px #ffc93366}
.rp{font-size:38px!important;min-height:86px!important;border-radius:50%!important}
/* хос олох */
.pr{min-height:76px!important;font-size:34px!important;background:repeating-linear-gradient(45deg,#ffffff22 0 6px,transparent 6px 12px),linear-gradient(#8a6bff,#5630c9)!important}
.pr.face{background:linear-gradient(#fff,#e8edff)!important;animation:flip .3s;text-shadow:none!important}
.pr.ok{background:linear-gradient(#b9ffb0,#4fd06a)!important;box-shadow:0 0 16px #7dff8a!important}
@keyframes flip{from{transform:rotateY(90deg)}}
/* тоо бодох */
.qz{grid-column:1/-1;background:#fff;color:#1b2559;border-radius:20px;padding:18px;font:900 46px Rubik,system-ui;box-shadow:0 7px 0 #8f9bd0}
.qz small{display:block;height:10px;background:#dfe6ff;border-radius:9px;margin-top:10px;overflow:hidden}.qz small i{display:block;height:100%;background:linear-gradient(90deg,#45e07a,#ffd43a)}
.ans{min-height:78px!important;font-size:30px!important}
.good{background:linear-gradient(#6be585,#1f9e4a)!important}.bad{background:linear-gradient(#ff7b7b,#cf1f2a)!important;animation:shake .3s}
@keyframes shake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
/* хурдан дар */
.fa{justify-self:center;width:220px;height:220px;border-radius:50%!important;border:10px solid #fff!important;font-size:34px!important;background:radial-gradient(circle at 35% 28%,#ff8a8a,#c81e2b)!important;box-shadow:0 12px 0 #7d0c14,0 0 30px #ff525288!important}
.fa.go{background:radial-gradient(circle at 35% 28%,#a5ff9a,#17953a)!important;box-shadow:0 12px 0 #0c5c22,0 0 45px #5fe07a!important;animation:pulse .25s ease-in-out infinite alternate}
/* cookie */
#cookie{position:relative;filter:drop-shadow(0 12px 14px #0005)}#cookie svg{width:min(58vw,230px);display:block;animation:bob 2.4s ease-in-out infinite alternate}
@keyframes bob{to{transform:rotate(7deg) scale(1.03)}}
#money{display:inline-block;background:linear-gradient(#ffe27a,#ffb01f);color:#5a3300;border-radius:99px;padding:6px 28px;box-shadow:0 6px 0 #a85a00;text-shadow:none!important}
.item{box-shadow:0 5px 0 #0003;transition:transform .15s}.item:hover{transform:translateY(-2px)}
.fxp{position:fixed;white-space:nowrap;z-index:99;pointer-events:none;font:900 24px Rubik,system-ui;color:#fff;text-shadow:0 2px 0 #0008}
</style>`);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// нэг ширхэг хөөрөх зүйл: өөрөө арилна
function fx(x,y,dx,dy,text,css,ms=700){if(calm)return;const e=document.createElement('span');e.className='fxp';e.textContent=text;e.style.cssText=`left:${x}px;top:${y}px;${css||''}`;document.body.append(e);
 e.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${dx*3}deg) scale(.8)`,opacity:0}],{duration:ms,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>e.remove()}
function burst(x,y,n,far){const C=['#ffd43a','#ff5252','#45b6f5','#7ed83c','#b45cf0','#ff66ad'];for(let i=0;i<n;i++){const a=Math.random()*7,r=far*(.4+Math.random()*.6);fx(x,y,Math.cos(a)*r,Math.sin(a)*r+far*.4,'',`width:${7+i%3*3}px;height:${7+i%2*5}px;background:${C[i%6]};border-radius:${i%2?'50%':'2px'}`,800+Math.random()*500)}}
// оноо авах бүрт салют
const _win=win;win=p=>{_win(p);const x=innerWidth/2,y=innerHeight*.35;if(p>=5){burst(x,y,70,240);fx(x,y,0,-90,`+${p} оноо`,'font-size:44px;color:#ffd43a',1300)}else fx(x,y,0,-70,`+${p}`,'color:#ffd43a')};
// ⭐ од дарахад очтой
$('st').addEventListener('pointerdown',e=>{if(time>0){burst(e.clientX,e.clientY,12,60);fx(e.clientX,e.clientY,0,-50,'+1')}});
// 🍪 өөрсдийн зурсан жигнэмэг
$('cookie').innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="ck" cx="38%" cy="32%"><stop offset="0" stop-color="#ffdc97"/><stop offset=".65" stop-color="#dd9642"/><stop offset="1" stop-color="#a8621f"/></radialGradient></defs><circle cx="100" cy="100" r="92" fill="url(#ck)" stroke="#8a4d16" stroke-width="5"/>${[[62,56,15],[125,48,12],[150,98,16],[96,100,18],[50,115,13],[80,155,15],[135,148,14],[108,68,7],[62,84,6]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.85}" fill="#5a2f12"/><ellipse cx="${x-r*.3}" cy="${y-r*.3}" rx="${r*.3}" ry="${r*.2}" fill="#fff" opacity=".35"/>`).join('')}<ellipse cx="68" cy="40" rx="30" ry="12" fill="#fff" opacity=".25" transform="rotate(-28 68 40)"/></svg>`;
$('cookie').addEventListener('click',e=>{const r=$('cookie').getBoundingClientRect(),x=e.clientX||r.x+r.width/2,y=e.clientY||r.y+r.height/2;fx(x,y,(Math.random()-.5)*60,-90,`+${1+per(3)}₮`,'color:#ffe27a');for(let i=0;i<5;i++)fx(x,y,(Math.random()-.5)*150,40+Math.random()*90,'','width:8px;height:7px;border-radius:3px;background:#b9742c')});
// 🔢 тоо таах: үлдсэн хүрээг зурна
{const bar=document.createElement('div');bar.className='rng';bar.innerHTML='<i></i><b></b><s></s>';$('gf').after(bar);const[i,b,s2]=bar.children;let lo,hi;
 const paint=()=>{i.style.left=(lo-1)+'%';i.style.right=(100-hi)+'%';b.textContent=lo;s2.textContent=hi;b.style.left=Math.min(82,lo-1)+'%';s2.style.right=Math.min(82,100-hi)+'%'};
 const reset=()=>{lo=1;hi=100;paint()};reset();$('gn').addEventListener('click',reset);
 $('gf').addEventListener('submit',()=>{const t=$('gr').textContent;if(!guessed)return;if(t.includes('⬆️'))lo=Math.max(lo,guessed+1);else if(t.includes('⬇️'))hi=Math.min(hi,guessed-1);else lo=hi=guessed;paint()});
 let guessed=0;$('gf').addEventListener('submit',()=>guessed=+$('g').value,true);
 // capture дараалал: дарсан тоог тоглоомын код арилгахаас өмнө авна
 $('gf').parentNode.addEventListener('submit',()=>guessed=+$('g').value,true)}
