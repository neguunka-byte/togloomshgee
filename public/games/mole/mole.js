// 🔨 Мэнгэ цохих (зургуудыг өөрсдөө SVG-ээр зурсан)
const MOLE=`<svg viewBox="0 0 100 100" aria-hidden="true">
<ellipse cx="50" cy="66" rx="33" ry="44" fill="#8a5734"/><ellipse cx="50" cy="80" rx="22" ry="28" fill="#d9a877"/>
<circle cx="23" cy="34" r="9" fill="#8a5734"/><circle cx="77" cy="34" r="9" fill="#8a5734"/><circle cx="23" cy="34" r="4" fill="#f0a0a0"/><circle cx="77" cy="34" r="4" fill="#f0a0a0"/>
<g class="eye"><ellipse cx="38" cy="43" rx="7" ry="9" fill="#fff"/><ellipse cx="62" cy="43" rx="7" ry="9" fill="#fff"/><circle cx="39" cy="45" r="5" fill="#241208"/><circle cx="61" cy="45" r="5" fill="#241208"/><circle cx="41" cy="42" r="1.8" fill="#fff"/><circle cx="63" cy="42" r="1.8" fill="#fff"/></g>
<path class="dead" d="M32 37l12 12m0-12L32 49M56 37l12 12m0-12L56 49" stroke="#241208" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="50" cy="59" rx="17" ry="12" fill="#e8c09a"/><ellipse cx="50" cy="53" rx="8" ry="6" fill="#ff7d92"/><ellipse cx="47" cy="51" rx="2.5" ry="1.5" fill="#fff9"/>
<path d="M44 65q6 5 12 0" stroke="#5a2f18" stroke-width="2" fill="none"/><path d="M46 66h4v7h-4zM51 66h4v7h-4z" fill="#fff"/>
<path d="M32 58L14 54M32 63L15 66M68 58l18-4M68 63l17 3" stroke="#5a2f18" stroke-width="1.5"/></svg>`;
// алх: цохих хэсэг нь (20,34) цэг дээр
const HAMMER=`<svg class="ham" viewBox="0 0 100 100" aria-hidden="true"><path d="M42 38L88 84" stroke="#a8692f" stroke-width="12" stroke-linecap="round"/><path d="M62 58L88 84" stroke="#e8456b" stroke-width="14" stroke-linecap="round"/><g transform="rotate(-45 30 27)"><rect x="6" y="11" width="48" height="32" rx="8" fill="#8d99ab" stroke="#4a5568" stroke-width="3"/><rect x="6" y="11" width="11" height="32" rx="5" fill="#c9d2df"/><rect x="43" y="11" width="11" height="32" rx="5" fill="#6b768a"/><path d="M19 18h22" stroke="#fff8" stroke-width="4" stroke-linecap="round"/></g></svg>`;
document.head.insertAdjacentHTML('beforeend',`<style>
.mf{position:relative;background:radial-gradient(circle at 20% 15%,#9be15d,transparent 45%),linear-gradient(#6fcf4a,#3f9a33);border-radius:18px;padding:10px;box-shadow:inset 0 0 0 4px #2f7a26;touch-action:manipulation;user-select:none;-webkit-user-select:none;overflow:hidden}
.mg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mh{position:relative;aspect-ratio:1;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.mh::before{content:'';position:absolute;left:6%;right:6%;bottom:8%;height:34%;border-radius:50%;background:radial-gradient(#140a04 55%,#3a2110);box-shadow:0 0 0 5px #8b5a2b,0 7px 0 5px #5e3a19}
.mc{position:absolute;left:10%;right:10%;top:0;bottom:24%;overflow:hidden;border-radius:0 0 50% 50%}
.mc svg{width:100%;height:100%;transform:translateY(105%);transition:transform .16s cubic-bezier(.3,1.5,.5,1)}
.mh.up svg,.mh.hit svg{transform:translateY(6%)}
.mh.hit svg{transform:translateY(22%) scale(1.1,.85);transition:transform .08s}
.mc .dead,.mh.hit .eye{display:none}.mh.hit .dead{display:block}
.mh.hit::after{content:'💥 +1';position:absolute;left:0;right:0;top:2%;font:900 20px Rubik,system-ui;color:#fff;text-shadow:0 2px 0 #b3400a;animation:pop .45s ease-out forwards}
@keyframes pop{from{transform:translateY(12px) scale(.6)}to{transform:translateY(-8px) scale(1.15);opacity:0}}
.mt{height:12px;background:#0004;border-radius:9px;margin-bottom:10px;overflow:hidden}.mt i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ffd43a,#ff8a1f);transition:width 1s linear}
.mf.over .mh{cursor:default}
.ham{position:absolute;width:86px;height:86px;left:0;top:0;pointer-events:none;z-index:3;transform-origin:75% 75%;filter:drop-shadow(0 5px 3px #0006);opacity:0}
.ham.on{opacity:1}.ham.bang{animation:bang .22s ease-out}
@keyframes bang{0%{transform:rotate(45deg)}45%{transform:rotate(-30deg)}100%{transform:rotate(0)}}
@media(hover:hover) and (pointer:fine){.mf:not(.over),.mf:not(.over) .mh{cursor:none}}
.mf.d3{background:none;box-shadow:none}.mf.d3 .mh::before,.mf.d3 .mc{opacity:0}.mf.d3 .ham{visibility:hidden}.mf.d3 .mt{position:relative;border:3px solid #6b3a18;height:16px;box-sizing:border-box;background:#3d1f0c}
</style>`);
function mole(){let at=-1,n=0,left=30,tick=0;
 $('mb').style.gridTemplateColumns='1fr';$('mb').innerHTML=`<div class="mf"><div class="mt"><i></i></div><div class="mg">${`<button type="button" class="mh" aria-label="Нүх"><span class="mc">${MOLE}</span></button>`.repeat(9)}</div>${HAMMER}</div>`;
 const f=$('mb').firstChild,bar=f.querySelector('.mt i'),c=[...f.querySelectorAll('.mh')];
 const info=()=>{say(`🔨 ${n} цохилт · ⏱ ${left} сек`);bar.style.width=left/30*100+'%'};
 const show=()=>{c.forEach(x=>x.classList.remove('up'));let k;do k=rnd(9);while(k===at);at=k;c[at].classList.add('up');snd.play('peek')};
 // алх хулганыг дагаж, дарахад савна; утсан дээр дарсан газарт гарч ирнэ
 const h=f.querySelector('.ham');let hide;
 const move=e=>{const r=f.getBoundingClientRect();h.style.left=e.clientX-r.left-17+'px';h.style.top=e.clientY-r.top-29+'px';h.classList.add('on')};
 f.onpointermove=e=>{if(e.pointerType==='mouse'&&left>0)move(e)};f.onpointerleave=()=>h.classList.remove('on');
 f.onpointerdown=e=>{if(left<=0)return;move(e);h.classList.remove('bang');void h.getBoundingClientRect();h.classList.add('bang');h._n=(h._n||0)+1;clearTimeout(hide);if(e.pointerType!=='mouse')hide=setTimeout(()=>h.classList.remove('on'),320)};
 c.forEach((b,i)=>b.onpointerdown=()=>{if(left>0&&i===at){n++;at=-1;snd.play('bonk');b.classList.remove('up');b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),450);info()}});
 show();info();mole3d(f,c,h);
 timer=setInterval(()=>{tick++;if(tick%5===0){left--;info()}if(left<=0){clearInterval(timer);f.classList.add('over');h.classList.remove('on');c.forEach(x=>x.classList.remove('up'));if(n>=15)win(10);say(`Дууслаа! ${n} мэнгэ цохилоо.${n>=15?' +10 оноо 🎉':' 15 хүрвэл оноо авна.'}`)}else if(tick%4===0)show()},200)}
$('g8').onclick=()=>mini(mole);
