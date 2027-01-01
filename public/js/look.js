// 🪵 Нийтлэг төрх: модон самбар, алтан товч, гэрэл, тоглоом бүрийн ая, товчны дуу (хамгийн сүүлд ачаална)
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--w1:#c98a50;--w2:#8a4f26;--w3:#5a2e12}
/* модон самбар */
#num:not([hidden]),#star:not([hidden]),#mini:not([hidden]){background:repeating-linear-gradient(91deg,#0000 0 46px,#4a24101f 47px 49px,#fff1 50px 52px),linear-gradient(#a8693a,#7a4320)!important;border:5px solid #ffcf6a!important;outline:5px solid var(--w3);border-radius:28px!important;box-shadow:inset 0 0 0 4px #5a2e1299,inset 0 6px 22px #ffd9a044,inset 0 -18px 40px #3a1a0866,0 14px 30px #0007;min-height:0!important;padding:18px 14px!important;margin:8px 5px;position:relative}
#num:not([hidden])::before,#star:not([hidden])::before,#mini:not([hidden])::before{content:'';position:absolute;inset:-5px;border-radius:28px;pointer-events:none;background:radial-gradient(circle at 16px 16px,#fff6c8 0 3px,#d98a10 4px 8px,transparent 9px),radial-gradient(circle at calc(100% - 16px) 16px,#fff6c8 0 3px,#d98a10 4px 8px,transparent 9px),radial-gradient(circle at 16px calc(100% - 16px),#fff6c8 0 3px,#d98a10 4px 8px,transparent 9px),radial-gradient(circle at calc(100% - 16px) calc(100% - 16px),#fff6c8 0 3px,#d98a10 4px 8px,transparent 9px)}
#mb>canvas:not(.v3){box-shadow:0 0 0 4px #5a2e12,0 0 0 7px #ffcf6a,0 10px 22px #0008}#mb{position:relative}
#mt:not(:empty),#sr:not(:empty),#gr:not(:empty){background:linear-gradient(#fff6dc,#f2d39a)!important;border:3px solid #6b3a18!important;color:#5a2e12!important;text-shadow:none!important;box-shadow:inset 0 2px 0 #fff,0 4px 0 #5a2e12,0 8px 14px #0005!important;font-weight:900!important}
/* товч: алт (үндсэн), цэнхэр (бусад) */
#home button.buy,main button.buy,#gx{border:0!important;border-radius:18px!important;color:#fff;background:linear-gradient(#8fe0ff,#3aa7f2 45%,#1c74d0)!important;box-shadow:inset 0 3px 0 #ffffffa6,inset 0 -5px 0 #0f4f98,0 0 0 3px #0d3f7c,0 6px 10px #0006!important;text-shadow:0 2px 0 #0d3f7c!important}
#home #mr,#home #again,#home #gf .buy,#pvp #pr{background:linear-gradient(#ffef8f,#ffc21f 45%,#f38d0b)!important;box-shadow:inset 0 3px 0 #fffbd8,inset 0 -6px 0 #cf6a05,0 0 0 3px #8a4a06,0 0 20px #ffc93a66,0 7px 12px #0006!important;text-shadow:0 2px 0 #9a4f06,0 0 2px #9a4f06!important}
#home button.buy:disabled,main button.buy:disabled{filter:saturate(.25) brightness(.85)}
#home button.buy:not(:disabled):active{transform:translateY(3px) scale(.96)}
#mr{min-width:150px;font-size:19px!important;padding:13px 26px!important}
#mr::after,#gp::after{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(105deg,transparent 42%,#ffffffb0 50%,transparent 58%) no-repeat -160% 0/60% 100%;animation:shine 3.6s ease-in-out infinite}
@keyframes shine{0%,62%{background-position:-160% 0}100%{background-position:280% 0}}
#mr{position:relative}
/* PLAY дэлгэц */
#gate{background:radial-gradient(circle at 50% 32%,#ffe9a8 0,#ffc24a66 18%,transparent 42%),linear-gradient(#2a8fe0,#57bdf5 46%,#ffdc9a 78%,#f0a84a)!important;overflow:hidden auto;isolation:isolate}
#gate::before{content:'';position:fixed;left:50%;top:32%;width:190vmax;height:190vmax;margin:-95vmax;z-index:-1;background:repeating-conic-gradient(#fff3c04d 0 9deg,transparent 9deg 20deg);-webkit-mask:radial-gradient(#000,transparent 55%);mask:radial-gradient(#000,transparent 55%);animation:rays 60s linear infinite}
@keyframes rays{to{transform:rotate(360deg)}}
#gi{font-size:112px!important;line-height:1.15;filter:drop-shadow(0 12px 10px #5a2e1288);animation:hop 1.9s ease-in-out infinite}#gi.px{font-size:0!important;width:170px;height:170px}
@keyframes hop{0%,100%{transform:translateY(0) scale(1.04,.96)}45%{transform:translateY(-16px) scale(.98,1.03)}}
#gt{font-weight:900;color:#fff;letter-spacing:.5px;text-shadow:0 2px 0 #6b2f0c,0 -2px 0 #6b2f0c,3px 0 0 #6b2f0c,-3px 0 0 #6b2f0c,2px 2px 0 #6b2f0c,-2px 2px 0 #6b2f0c,2px -2px 0 #6b2f0c,-2px -2px 0 #6b2f0c,0 7px 0 #6b2f0c,0 12px 16px #0006!important}
#gz{background:linear-gradient(#a8693a,#7a4320)!important;border:4px solid #ffcf6a;outline:4px solid var(--w3);border-radius:22px!important;color:#fff3d8;box-shadow:inset 0 3px 0 #ffffff33,0 12px 22px #0006;text-shadow:0 2px 0 #4a2410;font-weight:700}
#gp{position:relative;overflow:hidden;border:0!important;border-radius:30px!important;padding:17px 60px!important;background:linear-gradient(#ffef8f,#ffc21f 45%,#f38d0b)!important;box-shadow:inset 0 4px 0 #fffbd8,inset 0 -8px 0 #cf6a05,0 0 0 4px #8a4a06,0 0 44px #ffe27a,0 12px 20px #0007!important;text-shadow:0 3px 0 #9a4f06,0 0 3px #9a4f06!important;animation:pulse2 1.4s ease-in-out infinite alternate}#gp:active{transform:scale(.94);animation:none}
@keyframes pulse2{to{transform:scale(1.045)}}
/* 3D зурагтай нүд */
.px{font-size:0!important;position:relative}.px::after{content:''!important;position:absolute!important;inset:7%!important;background:var(--pic) center/contain no-repeat!important;filter:drop-shadow(0 4px 3px #0005);pointer-events:none;animation:none}
#home button.buy.xo{min-height:0!important;aspect-ratio:1;background:linear-gradient(#fff3d6,#eecb92)!important;box-shadow:inset 0 3px 0 #fff,inset 0 -6px 0 #c9975a,0 0 0 3px #6b3a18,0 6px 10px #0005!important;border-radius:20px!important}
.xo.px::after{animation:drop .38s cubic-bezier(.2,1.6,.4,1)!important}@keyframes drop{from{transform:translateY(-70px) scale(1.7) rotate(40deg);opacity:0}}
#home button.buy.xo.won{background:linear-gradient(#fff6a0,#ffc62b)!important;box-shadow:inset 0 3px 0 #fff,inset 0 -6px 0 #d98a10,0 0 0 3px #8a4a06,0 0 30px #ffe27a!important}.xo.won.px::after{animation:spin 1.2s ease-in-out infinite!important}@keyframes spin{50%{transform:scale(1.14) rotate(12deg)}}
#mb{gap:12px!important}
#home #rscr{background:radial-gradient(circle at 18% 60%,#ff7a5a99,transparent 48%),radial-gradient(circle at 82% 60%,#4fb4ff99,transparent 48%),linear-gradient(#4a2a7a,#2a1850)!important;border:4px solid #ffcf6a!important;outline:3px solid #5a2e12;border-radius:22px!important;padding:14px 10px!important;overflow:hidden}
#rscr .hand{height:clamp(110px,30vw,170px);width:100%;position:relative}#rscr>div:nth-child(6){transform:scaleX(-1)}#rscr .win{animation:spin .7s ease-in-out 2}
#home button.buy.rp{border-radius:50%!important;aspect-ratio:1;min-height:0!important;width:min(100%,128px);justify-self:center;background:radial-gradient(circle at 36% 26%,#fff,#ffe9b8 45%,#f2b65a)!important;box-shadow:inset 0 3px 0 #fff,inset 0 -7px 0 #cf8a30,0 0 0 4px #6b3a18,0 8px 14px #0006!important}
#home button.buy.pr{min-height:0!important;aspect-ratio:1;font-size:30px!important;color:#ffe27a!important;border-radius:18px!important;background:radial-gradient(circle,#ffe27a00 30%,#ffe27a55 31% 34%,transparent 35%),linear-gradient(135deg,#ff6a5a,#c9264a)!important;box-shadow:inset 0 0 0 4px #ffcf6a,inset 0 -5px 0 #0003,0 0 0 2px #6b2f0c,0 6px 10px #0006!important;transition:transform .15s}#home button.buy.pr:not(.face):hover{transform:translateY(-4px) rotate(-2deg)}
#home button.buy.pr.face{background:linear-gradient(#fffaf0,#ffe6b8)!important;animation:flip .32s cubic-bezier(.3,1.4,.5,1)}#home button.buy.pr.ok{background:linear-gradient(#e4ffce,#9be86a)!important;box-shadow:inset 0 0 0 4px #fff,0 0 0 2px #2a7a1c,0 0 22px #b6ff7a!important;animation:ok .5s}@keyframes ok{40%{transform:scale(1.16) rotate(6deg)}}
.qz{background:radial-gradient(circle at 30% 10%,#3f8f6a,#1f5a44 70%)!important;color:#fff!important;border:8px solid #c98a50;outline:3px solid #5a2e12;border-radius:16px!important;box-shadow:inset 0 0 30px #0006,0 8px 14px #0006!important;font-size:clamp(40px,11vw,60px)!important;text-shadow:0 0 12px #fff6;animation:popin .3s}.qz small{background:#0005!important;border:2px solid #fff4}
#home button.buy.ans{font-size:34px!important;min-height:86px!important;font-weight:900!important}#home button.buy.ans.good{background:linear-gradient(#c8ff9a,#4fcf3a 45%,#238f22)!important;box-shadow:inset 0 3px 0 #fff9,0 0 0 3px #14601a,0 0 26px #8cf05a!important;animation:ok .4s}#home button.buy.ans.bad{background:linear-gradient(#ff9a8a,#f0352f 45%,#b0121f)!important}
#home button.buy.fa{border:0!important;width:min(64vw,260px)!important;height:min(64vw,260px)!important;border-radius:50%!important;margin:16px;background:radial-gradient(circle at 36% 24%,#ffc8c0 0,#ff5a4a 26%,#d81a2c 62%,#8a0a18)!important;box-shadow:inset 0 10px 18px #ffffff55,inset 0 -16px 24px #5a0010aa,0 0 0 10px #ffcf6a,0 0 0 16px #8a4a06,0 22px 26px #0009!important;font-weight:900!important}
#home button.buy.fa.go{background:radial-gradient(circle at 36% 24%,#efffd0 0,#7df05a 26%,#23a83a 62%,#0c5c22)!important;box-shadow:inset 0 10px 18px #ffffff77,inset 0 -16px 24px #053a14aa,0 0 0 10px #ffcf6a,0 0 0 16px #8a4a06,0 0 70px #8cff6a!important}
#star:not([hidden])>div{box-shadow:0 0 0 4px #5a2e12,0 0 0 7px #ffcf6a,inset 0 0 60px #0008}#st{width:96px;height:96px;transition:left .16s cubic-bezier(.3,1.5,.5,1),top .16s cubic-bezier(.3,1.5,.5,1)}#st.px::after{inset:0!important}
#chst{width:190px;height:170px;justify-self:center;margin:auto}#chst.no{animation:shake .35s}#chst.yes{animation:ok .6s}
#g{border-color:#ffcf6a!important;box-shadow:inset 0 3px 6px #0003,0 0 0 3px #5a2e12,0 6px 10px #0005!important}.rng{background:#3d1f0c!important;border-color:#ffcf6a!important}
/* жигнэмэгийн дэлгүүр */
#cookie.px{width:min(64vw,300px);height:min(64vw,300px)}#cookie.px svg{visibility:hidden}#cookie.px::after{inset:0!important;filter:drop-shadow(0 16px 14px #0007)!important;animation:bob 2.4s ease-in-out infinite alternate!important}#cookie:active{transform:scale(.9)}
.item{border:3px solid #6b3a18;border-radius:18px!important;background:linear-gradient(#fff6dc,#f6d9a0)!important;color:#5a2e12!important;box-shadow:inset 0 2px 0 #fff,0 5px 0 #6b3a18,0 9px 14px #0004!important}.item i.px{width:58px;height:58px;flex:none}
/* гар утасны удирдлага */
#pvp .pad button,#pvp .hot button,#obby .opad button{border-radius:20px!important}#pvp .pad button{background:linear-gradient(#8fe0ffcc,#1c74d0cc)!important}#obby .opad button{border-radius:50%!important}
#sndb{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:12;width:46px;height:46px;border-radius:50%;border:0;font-size:20px;cursor:pointer;background:linear-gradient(#ffef8f,#ffc21f 45%,#f38d0b);box-shadow:inset 0 2px 0 #fffbd8,inset 0 -4px 0 #cf6a05,0 0 0 3px #8a4a06,0 5px 9px #0006}#sndb[hidden]{display:none}#sndb:active{transform:scale(.9)}
@media (pointer:coarse){#home:has(#pvp:not([hidden])) ~ #sndb,#home:has(#obby:not([hidden])) ~ #sndb{top:calc(env(safe-area-inset-top,0px) + 58px)}}
@media (prefers-reduced-motion:reduce){#gate::before,#gi,#gp,#mr::after,#gp::after{animation:none!important}}
</style>`);
(()=>{
const MUS={gc:'calm',gn:'calm',gs:'play',g1:'calm',g2:'play',g3:'calm',g4:'play',g5:'calm',g6:'march',g7:'play',g8:'play',g9:'play',g10:'play',g11:'march',go:'isle',g12:'march'},b=document.createElement('button');
b.type='button';b.id='sndb';b.hidden=true;b.setAttribute('aria-label','Дуу');document.body.append(b);
const face=()=>b.textContent=shSound?'🔊':'🔇';b.onclick=()=>{sndToggle();face()};
let now='';
const quit=()=>{now='';b.hidden=true;if(Object.values(MUS).includes(snd.now))snd.music()};
$('menu').addEventListener('click',e=>{const id=e.target.id;if(MUS[id]){if(id==='g12')return now=id,b.hidden=true;now=id;snd.music(MUS[id]);face();b.hidden=false}else quit()});
for(const id of['back','homebtn','logout'])$(id).addEventListener('click',quit);
// товчны дуу (өөрийн дуутай товчнуудад давхардуулахгүй)
document.addEventListener('click',e=>{const t=e.target.closest?.('button');if(!t||t.closest('.sh,#dad,.dad')||t.matches('.xo,.pr,.rp,.ans,.fa,#st,#cookie,.mh,[data-k],#sndb'))return;if(e.isTrusted)snd.play(t.id==='gp'?'start':'click')},true);
// оноо
const w0=win;win=p=>{w0(p);snd.play(p>=5?'level':'coin')};
// Cookie дэлгүүр цэсээр дамждаггүй тул ая, зургийг нь энд асаана
let pickd='';$('cards').addEventListener('click',e=>{const c=e.target.closest('button');if(c)pickd=c.dataset.g},true);$('gp').addEventListener('click',()=>{if(pickd==='gc')$('gc').click()});
// PLAY дэлгэцийн зураг
const GP={gc:'cookie',gn:'chest',gs:'star',g1:'cross',g2:'scissors',g3:'berry'};$('cards').addEventListener('click',e=>{const c=e.target.closest('button');if(c&&!$('gate').hidden){$('gi').classList.remove('px');$('gi')._pic=null;if(GP[c.dataset.g])pix($('gi'),GP[c.dataset.g])}});
// ⭐ од
pix2('gs',()=>pix($('st'),'star'));$('st').addEventListener('pointerdown',()=>{if(time>0)snd.play('orb')});
// 🍪 дэлгүүр
pix2('gc',()=>{pix($('cookie'),'cookie');document.querySelectorAll('#shop .item i,main .item i').forEach(i=>{const k=i.textContent;if(PIC_OF[k])pix(i,k)})});$('cookie').addEventListener('click',()=>snd.play('eat',0,.06));
// 🔢 авдар: зөв таавал нээгдэнэ
const ch=document.createElement('div');ch.id='chst';$('num').prepend(ch);pix2('gn',()=>{ch.className='';pix(ch,'chest')});
$('gf').addEventListener('submit',()=>setTimeout(()=>{const ok=$('gr').textContent.startsWith(T('Зөв'));ch.classList.remove('no','yes');void ch.offsetWidth;ch.classList.add(ok?'yes':'no');if(ok){pix(ch,'open');const r=ch.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,30,160)}else snd.play('no')}));
function pix2(id,f){$(id).addEventListener('click',f)}
// Ямар ч замаар гарсан ая зогсоно
setInterval(()=>{if(now&&($('intro').style.display==='flex'||!$('phone')?.hidden))quit()},600);
})();
