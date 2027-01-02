// 💰 Их дээрэм: нэгдүгээр хүний 3D сэм дээрмийн тоглоом (5 үе). Харуул, камер, лазерт баригдалгүй эрдэнэ аваад зугтана (өөрсдийн зохиол, зэвсэг, цус байхгүй)
(()=>{
const C=2,WH=3.2; // нүдний хэмжээ, ханын өндөр
// # хана · o хайрцаг (харагдац халхална) · t ширээ · P гарц · $ мөнгө · g алт · d алмаз · S сейф · C камер · | - лазер
const LV=[
{n:'Музей',need:1200,pts:10,cop:120,gv:2,cv:4.4,see:7.4,fov:.66,react:.75,lon:1.9,loff:1.8,floor:['#e6dcc4','#cbbd9d'],wall:'#8a3450',trim:'#f0cf72',art:true,
 map:['#################','#d..|.#.....#C.g#','#.tt..#..o..#...#','#.....#.....#...#','###.###..$..##.##','#....C..........#','#.$.o..tt...o.$.#','#...............#','##.####.#.####.##','#.....#.#.#.....#','#..$..#...#..$..#','#.....#.P.#.....#','#################'],
 guards:[[[1,5],[15,5],[15,7],[1,7]],[[7,1],[11,1],[11,3],[7,3]],[[15,7],[8,7],[8,5],[15,5]]]},
{n:'Баян харш',need:1800,pts:20,cop:110,gv:2.2,cv:4.6,see:7.8,fov:.69,react:.65,lon:2,loff:1.7,floor:['#7a4a2c','#6a3d22'],wall:'#2f5a4a',trim:'#e8d9a0',art:true,
 map:['###################','#$....#.....#....g#','#.tt..#.ooo.#..t..#','#.....|.....|.....#','#..o..#..C..#..o..#','##.####.###.####.##','#.................#','#.t.#####.#####.t.#','#...#d..#.#..S#...#','#.$.#...|.|...#.$.#','#...#.o.#.#.o.#...#','#...###.#.#.###...#','#.................#','#.$..tt..P..tt..$.#','###################'],
 guards:[[[5,1],[1,1],[1,4],[5,4]],[[13,3],[17,3],[17,1],[13,1]],[[1,6],[17,6]],[[17,12],[15,12],[15,6],[17,6]]]},
{n:'Банк',need:2200,pts:30,cop:100,gv:2.3,cv:4.8,see:8,fov:.71,react:.58,lon:2.1,loff:1.6,floor:['#2f6f72','#255a62'],wall:'#d8d2c2',trim:'#2b4a6a',
 map:['#####################','#g.g.g#.......#C...S#','#.....#.tt.tt.#.....#','#..$..|.......|..o..#','#.....#.tt.tt.#.....#','###.###.......###.###','#.........C.........#','#.oo.$..#####..$.oo.#','#.oo....#.d.#....oo.#','#C......#...#......C#','####.#####-#####.####','#.....#.......#.....#','#.$.t.#.......#.t.$.#','#.........P.........#','#####################'],
 guards:[[[7,1],[13,1],[13,5],[7,5]],[[1,9],[1,6],[7,6],[7,9]],[[19,9],[19,6],[13,6],[13,9]],[[1,6],[19,6]]]},
{n:'Алмазын цамхаг',need:2700,pts:40,cop:90,gv:2.25,cv:4.8,see:7.8,fov:.68,react:.55,lon:2.2,loff:1.5,floor:['#3a2a63','#2d2050'],wall:'#1e2a48',trim:'#6fe8ff',
 map:['#######################','#S...#...........#...S#','#.o..#.oo.###.oo.#..o.#','#....|....#d#....|....#','#.o..#.oo.#-#.oo.#..o.#','##.###...........###.##','#.........ooo.........#','#.$.#.####...####.#.$.#','#...#.#g.#...#.g#.#...#','#C..#.#..|...|..#.#..C#','#...#.####...####.#...#','#.....................#','###.#####.###.#####.###','#.....#....$....#.....#','#.$.t.#.oo...oo.#.t.$.#','#.........#P#.........#','#######################'],
 guards:[[[6,1],[9,1],[9,5],[6,5]],[[16,1],[13,1],[13,5],[16,5]],[[5,6],[5,11],[1,11],[1,6]],[[21,11],[17,11],[17,6],[21,6]]]},
{n:'Төв сан',need:3000,pts:50,cop:80,gv:2.3,cv:4.9,see:8,fov:.69,react:.5,lon:2.3,loff:1.4,floor:['#3d3d46','#2e2e36'],wall:'#5a4a22',trim:'#ffd23a',
 map:['#########################','#g..#.....#...#.....#..g#','#...|..o..|.d.|..o..|...#','#C..#.....#...#.....#..C#','##.###.#####-#####.###.##','#.......................#','#.##.oo.##..C..##.oo.##.#','#.#S....$..###..$....S#.#','#.##.oo.##.#g#.##.oo.##.#','#.......##.|.|.##.......#','#.#####.##.###.##.#####.#','#.......................#','####.####.#####.####.####','#.....#.tt.....tt.#.....#','#.$t..|.o.......o.|..t$.#','#.....#....#P#....#.....#','#########################'],
 guards:[[[5,1],[9,1],[9,3],[5,3]],[[19,1],[15,1],[15,3],[19,3]],[[1,5],[11,5]],[[23,11],[13,11]],[[1,11],[7,11],[7,5],[1,5]]]}];
const VAL={'$':100,g:250,d:900,S:800};
const SHOP=[{k:'shoes',i:'👟',n:'Хурдан пүүз',d:'Илүү хурдан явна',p:[600,1500,3000]},{k:'soft',i:'🧦',n:'Зөөлөн ул',d:'Гүйхэд чимээ бага гарна',p:[800,2000]},{k:'coin',i:'🪙',n:'Зоосны уут',d:'Харуул хуурах зоос +2',p:[400,1000]},{k:'tool',i:'🩺',n:'Сейфний чагнуур',d:'Ногоон хэсэг өргөснө',p:[700,1800]}];
const SKINS=[{n:'Судалтай',p:0,a:'#23232b',b:'#f2f2f2',hat:'#23232b',leg:'#2a2a38'},{n:'Хар нинжа',p:1500,a:'#15151c',b:'#15151c',hat:'#c81e3a',leg:'#15151c'},{n:'Улаан үнэг',p:2500,a:'#e8641e',b:'#ffb066',hat:'#b83c10',leg:'#3a2418'},{n:'Алтан костюм',p:5000,a:'#ffd23a',b:'#fff0a8',hat:'#c99000',leg:'#8a6400'}];
const key=()=>'heist:'+(get('nick')||'').toLowerCase();
const loadSave=()=>{const d={cash:0,up:{shoes:0,soft:0,coin:0,tool:0},stars:[0,0,0],skins:[0],skin:0};try{const s=JSON.parse(localStorage.getItem(key())||'{}');return Object.assign(d,s,{up:Object.assign(d.up,s.up)})}catch(e){return d}};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),tr=s=>window.T?window.T(s):s;
document.head.insertAdjacentHTML('beforeend',`<style>
[data-g=g18]{--a:#2f9a6a;--b:#0f4a38;--edge:#072418}
.hst{position:fixed;inset:0;z-index:7;overflow:hidden;background:#0a0c1c;color:#fff;font:800 15px Rubik,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.hst canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.hst button{border:2px solid #fff5;border-radius:16px;background:#141a38dd;color:#fff;font:900 15px Rubik,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.hst button:disabled{opacity:.45;cursor:default}
.hst .x,.hst .snd{position:absolute;z-index:5;width:46px;height:46px;right:8px;top:calc(8px + env(safe-area-inset-top,0px))}.hst .snd{right:62px}
.hst .info{position:absolute;z-index:2;left:8px;top:calc(8px + env(safe-area-inset-top,0px));display:grid;gap:6px;justify-items:start;pointer-events:none}
.hst .info span{background:#000a;border:2px solid #fff3;border-radius:99px;padding:5px 12px}.hst .info .money.ok{background:#1c8a4acc;border-color:#8affb0}
.hst .mini{position:absolute;z-index:2;right:8px;top:calc(62px + env(safe-area-inset-top,0px));border:2px solid #fff4;border-radius:10px;background:#000a;pointer-events:none;max-width:34vw;height:auto}
.hst .msg{position:absolute;z-index:2;left:12px;right:12px;top:25%;text-align:center;font-size:clamp(17px,4.4vw,26px);pointer-events:none;text-shadow:0 2px 8px #000,0 0 4px #000}
.hst .pop{position:absolute;z-index:2;left:50%;top:40%;transform:translateX(-50%);font-size:28px;color:#ffe27a;text-shadow:0 2px 0 #000;pointer-events:none;animation:hstp .9s ease-out forwards;white-space:nowrap}@keyframes hstp{to{top:28%;opacity:0}}
.hst .fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(120% 100% at 50% 48%,#0000 52%,#000000a8)}.hst .fx::after{content:'';position:absolute;inset:-128px;background-image:var(--grain);animation:hstg .5s steps(5) infinite}@keyframes hstg{20%{transform:translate(-37px,21px)}40%{transform:translate(29px,-44px)}60%{transform:translate(-51px,-13px)}80%{transform:translate(17px,39px)}}
.hst .red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px #e0102c;opacity:0}
.hst .dot{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fffb;pointer-events:none}
.hst .dir{position:absolute;z-index:2;left:50%;top:50%;width:0;height:0;pointer-events:none}.hst .dir i{position:absolute;left:-20px;top:-104px;border-left:20px solid transparent;border-right:20px solid transparent;border-bottom:32px solid currentColor;filter:drop-shadow(0 0 6px #000)}
.hst .info .cop{background:#c8102acc;border-color:#ff9aa8}
.hst .pad{position:absolute;z-index:2;width:62px;height:62px;border-radius:50%;font-size:25px;right:12px}.hst .run{bottom:calc(18px + env(safe-area-inset-bottom,0px))}.hst .duck{bottom:calc(88px + env(safe-area-inset-bottom,0px))}.hst .toss{bottom:calc(158px + env(safe-area-inset-bottom,0px))}.hst .pad.on{background:#2f9a6a}
.hst .use{position:absolute;z-index:3;left:50%;transform:translateX(-50%);bottom:calc(30px + env(safe-area-inset-bottom,0px));padding:14px 22px;font-size:17px;background:#c98a10ee;white-space:nowrap}
.hst .joy{position:absolute;width:110px;height:110px;margin:-55px;border-radius:50%;border:2px solid #fff4;pointer-events:none}.hst .joy i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:#fff5}
.hst .safe{position:absolute;z-index:2;left:50%;top:42%;transform:translate(-50%,-50%);display:grid;justify-items:center;gap:8px;pointer-events:none;text-shadow:0 2px 6px #000}
.hst .dial{position:relative;width:170px;height:170px;border-radius:50%;border:8px solid #b8c0d0;box-shadow:0 8px 30px #000a}
.hst .dial::after{content:'';position:absolute;inset:28px;border-radius:50%;background:radial-gradient(#8a93a8,#3a4258);border:4px solid #d8deea}
.hst .needle{position:absolute;z-index:1;left:50%;top:0;width:6px;height:50%;margin-left:-3px;border-radius:3px;background:#ff3b52;transform-origin:50% 100%}
.hst .panel{position:absolute;z-index:4;inset:0;overflow:auto;display:flex;background:radial-gradient(#1c2450ee,#070916fa)}
.hst .box{margin:auto;display:grid;justify-items:center;gap:10px;padding:64px 16px 24px;text-align:center;width:min(440px,100%);box-sizing:border-box}
.hst .panel h2{margin:0;font-size:clamp(30px,8vw,50px);color:#ffe27a;text-shadow:0 4px 0 #8a5a00}.hst .panel p{margin:0;font-weight:700;line-height:1.5}
.hst .panel button{width:100%;padding:12px;font-size:18px}.hst .panel button.go{background:linear-gradient(#3cc184,#14704a)}.hst .panel button.shop{background:linear-gradient(#f0a830,#a86408)}.hst .panel button small{display:block;font-size:12px;opacity:.9}
.hst .row{display:grid;grid-template-columns:44px 1fr 104px;align-items:center;gap:8px;width:100%;text-align:left;background:#ffffff14;border-radius:14px;padding:8px}.hst .row>i{font-style:normal;font-size:30px;text-align:center}.hst .row small{display:block;font-weight:600;opacity:.8}.hst .panel .row button{padding:9px 4px;font-size:14px}
.hst .stars{font-size:44px;letter-spacing:6px}
.hst [hidden]{display:none!important}
</style>`);
function load(){say('Ачаалж байна...');if(window.THREE)return game();const sc=document.createElement('script');sc.src=THREE_URL;sc.onload=()=>{if(!$('mini').hidden&&!$('home').hidden)game()};sc.onerror=()=>say('Ачаалж чадсангүй. Интернэтээ шалгаад «Дахин» дар.');document.head.append(sc)}
// ── дуу: цуурай, алхам, орчны чимээ, зүрхний цохилт ──
function audio(){let ac,out,wet,noiseBuf,amb,nx=0,beat=0,hb=0;const on=()=>shSound;
 const init=()=>{if(ac)return ac.resume?.();try{ac=new(window.AudioContext||window.webkitAudioContext)();const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);out=ac.createGain();out.connect(comp);
   const len=ac.sampleRate*1.5|0,ir=ac.createBuffer(2,len,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
   const conv=ac.createConvolver();conv.buffer=ir;wet=ac.createGain();wet.gain.value=.28;out.connect(wet);wet.connect(conv);conv.connect(comp);
   noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const n=noiseBuf.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
   const src=ac.createBufferSource(),lp=ac.createBiquadFilter(),hum=ac.createOscillator(),hg=ac.createGain();src.buffer=noiseBuf;src.loop=true;lp.type='lowpass';lp.frequency.value=160;amb=ac.createGain();amb.gain.value=0;hum.frequency.value=50;hg.gain.value=.12;src.connect(lp).connect(amb);hum.connect(hg).connect(amb);amb.connect(comp);src.start();hum.start()}catch(e){ac=null}};
 const to=(node,pan)=>{if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));node.connect(p).connect(out)}else node.connect(out)};
 const tone=(f,f2,d,v,type='sine',at=0,pan=0)=>{if(!ac||!on())return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);to(g,pan);o.start(t);o.stop(t+d+.05)};
 const hiss=(f,d,v,type='lowpass',at=0,pan=0,qv=1)=>{if(!ac||!on())return;const t=ac.currentTime+at,src=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();src.buffer=noiseBuf;fl.type=type;fl.frequency.value=f;fl.Q.value=qv;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.connect(fl).connect(g);to(g,pan);src.start(t,Math.random()*1.5);src.stop(t+d+.05)};
 const ring=(f,d,v,at=0)=>[1,2.76,5.4].forEach((k,i)=>tone(f*k,f*k*.995,d/(i+1),v/(i+1.5),'sine',at));
 return{init,
  step:v=>{hiss(420,.11,v*3.2);hiss(2600,.035,v*.9,'highpass',.012);tone(95,50,.08,v*1.4)},
  foot:(pan,v)=>{hiss(650,.12,v*2.2,'lowpass',0,pan);tone(120,45,.1,v,'sine',0,pan);hiss(3000,.03,v*.5,'highpass',.06,pan)},
  music:hot=>{if(!ac)return;amb.gain.value=on()?.16:0;if(!on()||ac.currentTime<nx)return;if(hot){nx=ac.currentTime+.16;const f=[73,73,78,73,73,82,78,73][beat++%8];tone(f,f*.97,.15,.11,'sawtooth');if(beat%2)hiss(6000,.04,.03,'highpass')}else{nx=ac.currentTime+4+Math.random()*5;const r=Math.random();if(r<.4)tone(62,48,2.2,.07);else if(r<.7){tone(190,140,.5,.02,'sawtooth');tone(196,150,.6,.015,'sawtooth',.1)}else hiss(900,1.6,.02,'bandpass',0,Math.random()*2-1,6)}},
  heart:(dt,k)=>{if((hb-=dt)>0)return;hb=1.05-.6*k;tone(62,38,.13,.12+.22*k);tone(54,34,.12,.08+.16*k,'sine',.17)},
  cash:()=>{for(let i=0;i<4;i++)hiss(3800+i*500,.07,.16,'bandpass',i*.05,0,1.5);tone(1320,1320,.25,.05,'triangle',.18)},coin:()=>{ring(2350,.6,.12);ring(2600,.4,.07,.13);ring(2500,.25,.04,.24)},
  click:()=>{hiss(4200,.03,.35,'bandpass',0,0,3);tone(220,120,.06,.12)},bad:()=>{hiss(1200,.25,.3,'bandpass',0,0,2);tone(160,80,.35,.16,'sawtooth')},huh:()=>{tone(230,300,.18,.09,'sawtooth');tone(460,600,.18,.04,'triangle')},
  alert:()=>{tone(880,880,.12,.12,'square');tone(1175,1175,.22,.12,'square',.13)},siren:()=>{for(let i=0;i<3;i++){tone(520,1080,.75,.05,'sawtooth',i*1.5);tone(1080,520,.75,.05,'sawtooth',i*1.5+.75)}},
  zap:()=>{hiss(5000,.35,.3,'highpass');tone(1600,80,.3,.12,'sawtooth')},caught:()=>{for(let i=0;i<3;i++)tone(2300,2500,.16,.07,'square',i*.2);tone(110,40,1.1,.25,'sawtooth',.6);hiss(500,.5,.4,'lowpass',.6)},win:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,f,.22,.12,'triangle',i*.11)),
  door:()=>{hiss(700,.5,.25,'bandpass',0,0,3);ring(180,.9,.16,.25);tone(70,45,.5,.2,'sine',.3)},
  close(){ac?.close?.();ac=null}}}
function game(){say('');document.querySelector('.hst')?.remove();
 const T=THREE,save=loadSave(),touch=matchMedia('(pointer:coarse)').matches,au=audio(),el=document.createElement('div');el.className='hst';
 el.innerHTML=`<canvas class="gl"></canvas><div class="fx"></div><div class="red"></div><div class="info"><span class="money"></span><span class="tm"></span><span class="cn"></span><span class="cop" hidden></span></div><div class="dot"></div><div class="dir" hidden><i></i></div><canvas class="mini"></canvas><div class="msg" role="status"></div><div class="safe" hidden><div class="dial"><div class="needle"></div></div><b class="lock"></b></div><div class="joy" hidden><i></i></div><button type="button" class="pad toss" aria-label="Зоос шидэх">🪙</button><button type="button" class="pad duck" aria-label="Бөхийх">🧎</button><button type="button" class="pad run" aria-label="Гүйх">🏃</button><button type="button" class="use" hidden></button><button type="button" class="x" aria-label="Гарах">✕</button><button type="button" class="snd" aria-label="Дуу">${shSound?'🔊':'🔇'}</button><div class="panel"></div>`;
 document.body.append(el);{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),im=g.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=Math.random()*255;im.data[i+3]=16}g.putImageData(im,0,0);el.querySelector('.fx').style.setProperty('--grain',`url(${c.toDataURL()})`)}const q=s=>el.querySelector(s),cv=q('.gl'),msg=q('.msg'),use=q('.use'),panel=q('.panel'),joy=q('.joy'),safeBox=q('.safe'),mm=q('.mini'),mg=mm.getContext('2d'),red=q('.red'),dir=q('.dir'),dot0=q('.dot');
 if(!touch)for(const s of['.toss','.run','.duck'])q(s).hidden=true;
 let ren;try{ren=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){el.remove();return say('Энэ төхөөрөмж 3D дэмжихгүй байна.')}
 ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.18;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.06,70);cam.rotation.order='YXZ';scene.add(cam);scene.background=new T.Color('#05060b');scene.fog=new T.Fog('#05060b',8,30);
 ren.shadowMap.enabled=!touch;ren.shadowMap.type=T.PCFSoftShadowMap;
 const hemi=new T.HemisphereLight('#9aa6cc','#3a2c22',.75);scene.add(hemi);
 const mine=new T.PointLight('#ffe6c4',1.4,6,1.5);mine.position.set(0,.25,.1);cam.add(mine);
 // гэрлийн тоо тогтмол: хамгийн ойрын чийдэн, харуулын гар чийдэнд хуваарилна
 const lampL=[...Array(touch?3:6)].map(()=>{const l=new T.PointLight('#ffe2b0',0,11,1.6);scene.add(l);return l});
 const spot=(c,i,d,a,p,sh)=>{const l=new T.SpotLight(c,i,d,a,p,1.4);scene.add(l,l.target);if(sh&&!touch){l.castShadow=true;l.shadow.mapSize.set(sh,sh);l.shadow.bias=-.002;l.shadow.normalBias=.03;l.shadow.camera.near=.2;l.shadow.camera.far=d}return l};
 const torch=[...Array(touch?2:3)].map(()=>spot('#fff1cc',0,15,.46,.45,512)),down=spot('#ffe6bc',0,7,1.05,.7,1024);
 // металлын тусгал
 const env=(()=>{const es=new T.Scene();es.background=new T.Color('#161822');const p=(c,w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);es.add(m)};p('#fff2d8',3,.1,3,0,4.9,0);p('#9fb4e0',.1,2,3,-4.9,1,0);p('#ffcf90',.1,1,2,4.9,0,1);p('#ffffff',1.5,.6,.1,1,2,-4.9);p('#3a2c20',10,.1,10,0,-4.9,0);const pm=new T.PMREMGenerator(ren),t=pm.fromScene(es,.04).texture;pm.dispose();return t})();
 // ── бодит материал ──
 const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
 const ctex=(c,rx=1,ry=1,srgb=true)=>{const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy());return t};
 const grain=(g,w,h,n,a=.08,r=2)=>{for(let i=0;i<n;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,r*Math.random()+1,r*Math.random()+1)}};
 const blot=(g,w,h,n,a,R)=>{for(let i=0;i<n;i++){const x=Math.random()*w,y=Math.random()*h,r=R*(.3+Math.random()),v=Math.random()<.5?0:255,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${v},${v},${v},${a})`);gr.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}};
 const vein=(g,x,y,len,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);let a=Math.random()*7;for(let i=0;i<len;i++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*9;y+=Math.sin(a)*9;g.lineTo(x,y);if(i%9===4){g.stroke();g.lineWidth=w*Math.random();g.beginPath();g.moveTo(x,y)}}g.stroke()};
 const woodFill=(g,x,y,w,h,base,vert)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=base;g.fillRect(x,y,w,h);g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:180},0,${Math.random()*.1})`;g.fillRect(x,y,w,h);
   const n=(vert?w:h)/3;for(let i=0;i<n;i++){const p=(vert?x:y)+Math.random()*(vert?w:h),ph=Math.random()*7;g.strokeStyle=`rgba(${Math.random()<.65?'30,14,4':'255,220,170'},${.06+Math.random()*.2})`;g.lineWidth=.5+Math.random()*2;g.beginPath();for(let t=0;t<=(vert?h:w);t+=14){const d=Math.sin(t*.022+ph)*3+Math.sin(t*.071+ph*2)*1.2;vert?g.lineTo(p+d,y+t):g.lineTo(x+t,p+d)}g.stroke()}
   if(Math.random()<.35){const kx=x+Math.random()*w,ky=y+Math.random()*h;for(let r=9;r>1;r-=2){g.strokeStyle='rgba(30,12,2,.35)';g.beginPath();g.ellipse(kx,ky,vert?r*.6:r*1.8,vert?r*1.8:r*.6,0,0,7);g.stroke()}}g.restore()};
 // шал: 4×4 метрийн нэг хэсэг
 const FLOOR=[
  g=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){const x=a*128,y=b*128;g.save();g.beginPath();g.rect(x,y,128,128);g.clip();g.fillStyle=(a+b)%2?'#b8a688':'#e4dccb';g.fillRect(x,y,128,128);blot(g,512,512,3,.14,90);for(let i=0;i<5;i++)vein(g,x+Math.random()*128,y+Math.random()*128,22,(a+b)%2?'rgba(70,50,30,.38)':'rgba(110,100,90,.3)',1.8);g.restore();g.strokeStyle='#5a5040';g.lineWidth=2;g.strokeRect(x,y,128,128)}},
  g=>{for(let col=0;col<8;col++){let y=-Math.random()*200;while(y<512){const h=120+Math.random()*180;woodFill(g,col*64,y,64,h,['#7c4a26','#8a562d','#6d3f20','#93602f'][Math.random()*4|0],true);g.fillStyle='#1c0c04';g.fillRect(col*64,y,64,2);if(y<0)woodFill(g,col*64,y+512,64,Math.min(h,-y),'#7c4a26',true);y+=h}g.fillStyle='#1c0c04';g.fillRect(col*64,0,2,512)}},
  g=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){const x=a*128,y=b*128;g.fillStyle=(a+b)%2?'#2a4a47':'#3d625c';g.fillRect(x,y,128,128);grain(g,0,0,0);for(let i=0;i<700;i++){g.fillStyle=['#0a1a18','#9ac0b4','#55807a','#c8d8d0'][i%4];g.globalAlpha=.22+Math.random()*.4;g.fillRect(x+Math.random()*126,y+Math.random()*126,1+Math.random()*3,1+Math.random()*3)}g.globalAlpha=1;g.strokeStyle='#0c1816';g.lineWidth=3;g.strokeRect(x,y,128,128);g.strokeStyle='#b89a50';g.lineWidth=1;g.strokeRect(x+9,y+9,110,110)}},
  g=>{g.fillStyle='#12101c';g.fillRect(0,0,512,512);blot(g,512,512,60,.07,80);for(let i=0;i<22;i++)vein(g,Math.random()*512,Math.random()*512,30,`rgba(${i%4?'150,140,210':'230,190,110'},${.14+Math.random()*.3})`,1.6);g.strokeStyle='#04040a';g.lineWidth=2;for(let a=0;a<=512;a+=256){g.strokeRect(a,0,0,512);g.strokeRect(0,a,512,0)}},
  g=>{g.fillStyle='#4a4d54';g.fillRect(0,0,512,512);blot(g,512,512,50,.09,70);for(let a=0;a<16;a++)for(let b=0;b<16;b++){g.save();g.translate(a*32+16,b*32+16);g.rotate((a+b)%2?.78:-.78);g.fillStyle='#7c808a';g.fillRect(-11,-2.5,22,5);g.fillStyle='#24262c';g.fillRect(-11,2.5,22,2);g.restore()}g.strokeStyle='#14161a';g.lineWidth=5;for(let a=0;a<=512;a+=256){g.strokeRect(a,0,0,512);g.strokeRect(0,a,512,0)}for(let a=12;a<512;a+=256)for(let b=12;b<512;b+=256)for(const[u,v]of[[0,0],[232,0],[0,232],[232,232]]){g.fillStyle='#9aa0aa';g.beginPath();g.arc(a+u,b+v,5,0,7);g.fill()}grain(g,512,512,2500,.12)}];
 // хана: 2 м өргөн, 3.2 м өндөр (384×614)
 const wallBase=(g,w,h)=>{let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.12,'rgba(0,0,0,0)');gr.addColorStop(.86,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(0,0,w,h)};
 const panels=(g,y,base)=>{for(let i=0;i<6;i++)woodFill(g,i*64,y,64,614-y,base,true);for(let i=0;i<2;i++){const x=i*192+24;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x,y+30,144,4);g.fillRect(x,y+30,4,130);g.fillStyle='rgba(255,220,170,.28)';g.fillRect(x,y+160,148,4);g.fillRect(x+144,y+30,4,134);woodFill(g,x+14,y+44,116,102,base,true)}};
 const WALL=[
  g=>{g.fillStyle='#6e2238';g.fillRect(0,0,384,614);g.fillStyle='rgba(255,190,140,.09)';for(let y=0;y<420;y+=72)for(let x=(y/72%2)*32;x<400;x+=64){g.beginPath();g.ellipse(x,y+36,10,26,0,0,7);g.fill();for(const k of[-1,1]){g.beginPath();g.ellipse(x+k*14,y+40,6,15,k*.7,0,7);g.fill()}g.beginPath();g.arc(x,y+4,5,0,7);g.fill()}blot(g,384,420,30,.06,60);panels(g,422,'#4a2614');grain(g,384,614,3000,.07)},
  g=>{g.fillStyle='#27463c';g.fillRect(0,0,384,614);for(let x=0;x<384;x+=48){g.fillStyle='rgba(220,200,140,.13)';g.fillRect(x+6,0,3,430);g.fillRect(x+13,0,1,430);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x+24,0,20,430)}blot(g,384,430,30,.06,60);panels(g,422,'#5a3018');grain(g,384,614,3000,.07)},
  g=>{g.fillStyle='#b9b2a2';g.fillRect(0,0,384,614);for(let r=0;r<6;r++){const y=r*86,o=r%2*96;for(let x=-o;x<384;x+=192){g.fillStyle=`rgba(${Math.random()<.5?'60,50,40':'255,250,235'},${Math.random()*.16})`;g.fillRect(x,y,192,86);g.fillStyle='#6a655a';g.fillRect(x,y,3,86);g.fillStyle='#e8e2d2';g.fillRect(x+3,y+3,3,80)}g.fillStyle='#6a655a';g.fillRect(0,y,384,3);g.fillStyle='#ece6d6';g.fillRect(0,y+3,384,3)}g.fillStyle='#24303e';g.fillRect(0,516,384,98);for(let i=0;i<5;i++)vein(g,Math.random()*384,516+Math.random()*90,14,'rgba(190,200,220,.35)',1.4);grain(g,384,614,6000,.1)},
  g=>{g.fillStyle='#1a2338';g.fillRect(0,0,384,614);for(let x=0;x<384;x+=128){const gr=g.createLinearGradient(x,0,x+128,0);gr.addColorStop(0,'rgba(255,255,255,.1)');gr.addColorStop(.4,'rgba(255,255,255,.01)');gr.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=gr;g.fillRect(x,0,128,614);g.fillStyle='#05070e';g.fillRect(x,0,3,614);g.fillStyle='#46567a';g.fillRect(x+3,0,2,614);g.fillStyle='#05070e';g.fillRect(x,440,128,3);for(const y of[24,422,462,590])for(const u of[14,114]){g.fillStyle='#6a7a9c';g.beginPath();g.arc(x+u,y,3,0,7);g.fill()}}for(let i=0;i<500;i++){g.fillStyle=`rgba(190,210,255,${Math.random()*.06})`;g.fillRect(0,Math.random()*614,384,1)}},
  g=>{g.fillStyle='#6a6a66';g.fillRect(0,0,384,614);blot(g,384,614,90,.11,70);grain(g,384,614,9000,.14,3);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.strokeRect(0,204,384,204);g.strokeRect(192,0,0,614);for(const x of[28,164,220,356])for(const y of[100,306,510]){g.fillStyle='#2a2a28';g.beginPath();g.arc(x,y,6,0,7);g.fill()}for(let i=0;i<5;i++)vein(g,Math.random()*384,Math.random()*614,16,'rgba(20,20,18,.4)',1);g.fillStyle='#3a3f4a';g.fillRect(0,540,384,74);for(let x=-40;x<384;x+=40){g.fillStyle='#d8a820';g.beginPath();g.moveTo(x,540);g.lineTo(x+20,540);g.lineTo(x+40,562);g.lineTo(x+20,562);g.fill()}grain(g,384,614,2000,.1)}];
 const mats={},mat=(c,o)=>{if(o&&(o.map||o.own||o.envMap)){const{own,...r}=o;return new T.MeshStandardMaterial({color:c,roughness:.7,...r})}return mats[c+(o?JSON.stringify(o):'')]||=new T.MeshStandardMaterial({color:c,roughness:.7,...o})},lit=c=>mats['l'+c]||=new T.MeshBasicMaterial({color:c}),metal=(c,r=.28,m=1)=>mats['m'+c+r+m]||=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMap:env,envMapIntensity:1.15});
 const add=(g,m,x,y,z,to,sh=true)=>{const o=new T.Mesh(g,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;to.add(o);return o};
 const box=(w,h,d,m,x,y,z,to,sh)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,to,sh),cyl=(r,r2,h,m,x,y,z,to,n=14)=>add(new T.CylinderGeometry(r,r2,h,n),m,x,y,z,to),ball=(r,m,x,y,z,to,n=18)=>add(new T.SphereGeometry(r,n,n*.75|0),m,x,y,z,to),cap=(r,l,m,x,y,z,to)=>add(new T.CapsuleGeometry(r,l,5,12),m,x,y,z,to);
 const dot=ctex(cvs(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.35,'#fff8');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}));
 const glow=(c,s,x,y,z,to,o=.7)=>{const m=new T.Sprite(new T.SpriteMaterial({map:dot,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));m.scale.setScalar(s);m.position.set(x,y,z);to.add(m);return m};
 const word=(text,c,s)=>{const t=ctex(cvs(256,128,g=>{g.font='900 '+(text.length>2?54:104)+'px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#000';g.strokeText(text,128,68);g.fillStyle=c;g.fillText(text,128,68)}));const m=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false}));m.scale.set(s*2,s,1);m.renderOrder=9;return m};
 // сүүдрийн толбо (объект шалан дээр "суух")
 const blobT=ctex(cvs(64,64,g=>{const r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}));
 const blob=(w,d,x,z,to)=>{const m=add(new T.PlaneGeometry(w,d),mats.blob||=new T.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false}),x,.012,z,to,false);m.rotation.x=-Math.PI/2;m.receiveShadow=false;return m};
 // ── харуул (хүний хэмжээтэй, үе мөчтэй) ──
 const cloth=(c,r=.85)=>mats['c'+c]||=(()=>{const t=ctex(cvs(128,128,g=>{g.fillStyle=c;g.fillRect(0,0,128,128);for(let i=0;i<128;i+=3){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(i,0,1,128);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,i,128,1)}blot(g,128,128,12,.08,30)}),2,2);return new T.MeshStandardMaterial({map:t,roughness:r})})();
 const faceT=skin=>ctex(cvs(512,256,g=>{g.fillStyle=skin;g.fillRect(0,0,512,256);blot(g,512,256,40,.05,30);const X=128;
   g.fillStyle='rgba(40,25,15,.22)';g.beginPath();g.ellipse(X,190,46,36,0,0,7);g.fill();grain(g,512,256,900,.1,1);
   for(const k of[-1,1]){const x=X+k*27;g.fillStyle='rgba(90,40,30,.25)';g.beginPath();g.ellipse(x,112,21,13,0,0,7);g.fill();g.fillStyle='#e8e0d8';g.beginPath();g.ellipse(x,113,13,6.5,0,0,7);g.fill();g.fillStyle='#3a2212';g.beginPath();g.arc(x,113,5.4,0,7);g.fill();g.fillStyle='#0a0604';g.beginPath();g.arc(x,113,2.6,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+1,110,2,2);
    g.strokeStyle='#2a1a10';g.lineWidth=5;g.beginPath();g.moveTo(x-k*15,98);g.quadraticCurveTo(x,93,x+k*16,97);g.stroke();g.lineWidth=2;g.strokeStyle='rgba(60,30,20,.7)';g.beginPath();g.moveTo(x-14,111);g.quadraticCurveTo(x,103,x+14,111);g.stroke()}
   g.strokeStyle='rgba(110,60,45,.5)';g.lineWidth=3;g.beginPath();g.moveTo(X-5,118);g.lineTo(X-9,148);g.quadraticCurveTo(X,155,X+9,148);g.stroke();
   g.strokeStyle='#8a453c';g.lineWidth=5;g.beginPath();g.moveTo(X-19,174);g.quadraticCurveTo(X,169,X+19,174);g.stroke();g.strokeStyle='rgba(170,90,80,.7)';g.lineWidth=4;g.beginPath();g.moveTo(X-13,180);g.quadraticCurveTo(X,184,X+13,180);g.stroke()}));
 const SKIN=['#c99270','#b07a58','#d8a684','#9c6a4a','#c08a64'];
 function cop(n=0){const g=new T.Group(),body=new T.Group();g.add(body);const skinC=SKIN[n%5],skin=mat(skinC,{roughness:.6}),shirt=cloth(n%2?'#26395f':'#203052'),pant=cloth('#151a26'),leather=mat('#0e0e10',{roughness:.35}),gold=metal('#d8b04a',.3);
  const torso=add(new T.LatheGeometry([[.001,.94],[.16,.96],[.155,1.1],[.19,1.27],[.22,1.4],[.205,1.48],[.12,1.54],[.06,1.56]].map(([r,y])=>new T.Vector2(r,y)),20),shirt,0,0,0,body);torso.scale.z=.66;
  const belt=cyl(.165,.165,.075,leather,0,1.0,0,body,20);belt.scale.z=.7;box(.07,.05,.02,gold,0,1.0,.118,body);
  for(const k of[-1,1]){box(.07,.1,.05,leather,k*.12,.96,.09,body);const col=box(.085,.03,.04,shirt,k*.055,1.525,.085,body);col.rotation.set(.3,0,-k*.5);box(.09,.022,.11,shirt,k*.16,1.505,0,body).rotation.z=-k*.25;box(.08,.075,.012,cloth('#1a2844'),k*.095,1.33,.136,body)}
  box(.035,.24,.012,'#0c0f18',0,1.38,.14,body).rotation.x=-.03;const badge=cyl(.028,.028,.008,gold,.095,1.4,.148,body);badge.rotation.x=Math.PI/2;
  box(.07,.13,.045,leather,-.17,1.38,.1,body);cyl(.006,.006,.08,leather,-.19,1.48,.1,body,6);box(.055,.14,.07,leather,.175,.93,.03,body);
  cyl(.052,.062,.11,skin,0,1.58,0,body);
  const head=new T.Group();head.position.set(0,1.7,0);body.add(head);const hm=new T.MeshStandardMaterial({map:faceT(skinC),roughness:.62});ball(.115,hm,0,0,0,head,28).scale.set(.95,1.14,1);
  const nose=add(new T.ConeGeometry(.024,.06,8),skin,0,-.008,.118,head);nose.rotation.x=-.25;nose.scale.z=.8;
  for(const k of[-1,1])ball(.027,skin,k*.11,0,0,head,10).scale.set(.45,1,.75);
  const hair=add(new T.SphereGeometry(.119,18,12,Math.PI*.9,Math.PI*1.2,0,Math.PI*.68),mat(n%3?'#120c08':'#3a2414',{roughness:.9}),0,.004,-.004,head);hair.scale.set(.97,1.14,1.03);
  const blue=cloth('#131c34');cyl(.135,.12,.065,blue,0,.118,-.005,head,24);cyl(.138,.138,.018,blue,0,.155,-.005,head,24);cyl(.122,.122,.028,leather,0,.085,-.003,head,24);
  const visor=add(new T.CylinderGeometry(.15,.15,.012,20,1,false,-1.15,2.3),leather,0,.08,.005,head);visor.rotation.x=.18;cyl(.022,.022,.012,gold,0,.115,.128,head).rotation.x=Math.PI/2;
  const legs=[-1,1].map(k=>{const th=new T.Group();th.position.set(k*.095,.96,0);body.add(th);cap(.078,.3,pant,0,-.22,0,th);const kn=new T.Group();kn.position.y=-.45;th.add(kn);cap(.06,.32,pant,0,-.2,0,kn);
    cyl(.068,.066,.14,leather,0,-.38,0,kn);cap(.058,.13,leather,0,-.455,.045,kn).rotation.x=Math.PI/2;box(.125,.022,.26,'#050506',0,-.5,.045,kn);th.knee=kn;return th});
  const arms=[-1,1].map(k=>{const up=new T.Group();up.position.set(k*.235,1.44,0);body.add(up);ball(.075,shirt,-k*.012,-.01,0,up);cap(.052,.22,shirt,0,-.15,0,up).rotation.z=0;const fo=new T.Group();fo.position.y=-.3;up.add(fo);cap(.042,.19,shirt,0,-.11,0,fo);cyl(.044,.044,.035,shirt,0,-.215,0,fo);
    const hd=new T.Group();hd.position.y=-.285;fo.add(hd);ball(.043,skin,0,0,0,hd,12).scale.set(.65,1.15,.95);for(let i=0;i<3;i++)cap(.011,.04,skin,0,-.05,-.022+i*.022,hd);cap(.012,.03,skin,-k*.02,-.012,.035,hd).rotation.x=-.6;
    up.rotation.z=k*.07;up.fore=fo;up.hand=hd;return up});
  // гар чийдэн ба гэрлийн туяа
  const fh=new T.Group();fh.position.set(0,-.02,.02);arms[1].hand.add(fh);cyl(.028,.022,.2,metal('#3a3d46',.4),0,-.05,0,fh);cyl(.038,.03,.045,metal('#888c98',.25),0,-.16,0,fh);const lens=cyl(.032,.032,.006,lit('#fffbe6'),0,-.186,0,fh);glow('#fff2b0',.28,0,-.2,0,fh,.9);
  const bg=new T.CylinderGeometry(.03,1.15,4.2,20,6,true),pos=bg.attributes.position,col=[];for(let i=0;i<pos.count;i++){const t=(2.1-pos.getY(i))/4.2,a=Math.pow(1-t,1.6)*.11;col.push(a,a*.93,a*.72)}bg.setAttribute('color',new T.Float32BufferAttribute(col,3));
  const beam=new T.Mesh(bg,mats.beam||=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));beam.position.y=-2.29;beam.renderOrder=3;fh.add(beam);
  blob(.8,.8,0,0,g);g.traverse(o=>{if(o.isMesh&&(o===beam||o===lens))o.castShadow=o.receiveShadow=false});return{g,body,legs,arms,head,beam,t:Math.random()*6,amp:0}}
 function walk(p,dt,speed,chase){p.amp+=(Math.min(1,speed/2.2)-p.amp)*Math.min(1,dt*8);const a=p.amp,run=chase&&speed>.1;p.t+=dt*(speed>.1?speed*2.9:1.4);const t=p.t,s=Math.sin(t);
  p.legs.forEach((l,i)=>{const q=t+(i?Math.PI:0);l.rotation.x=-Math.sin(q)*(run?.75:.46)*a;l.knee.rotation.x=(Math.max(0,Math.cos(q))*(run?1.5:.85)+.04)*a});
  p.body.position.y=(Math.abs(Math.cos(t))*.045-.03)*a+(1-a)*Math.sin(t)*.006;p.body.rotation.x=run?.16:.02*a;p.body.rotation.z=s*.025*a;p.body.rotation.y=s*.06*a;p.head.rotation.y=(1-a)*Math.sin(t*.45)*.5;p.head.rotation.x=run?-.1:0;
  const L0=p.arms[0],R=p.arms[1];L0.rotation.x=s*(run?.8:.4)*a;L0.fore.rotation.x=-(run?1.3:.18)-(1-a)*.05;
  R.rotation.x=-.42+(run?-.15:0)+s*.05*a;R.fore.rotation.x=-1.05;R.hand.rotation.x=-.04}
 // ── миний гар ──
 function makeHands(){const k=SKINS[save.skin]||SKINS[0],g=new T.Group(),glove=mats.glove||=new T.MeshStandardMaterial({color:'#17171c',roughness:.42,metalness:.1}),
   sleeve=new T.MeshStandardMaterial({roughness:.82,map:ctex(cvs(128,128,c=>{c.fillStyle=k.a;c.fillRect(0,0,128,128);if(k.b!==k.a&&!save.skin){c.fillStyle=k.b;for(let i=0;i<128;i+=32)c.fillRect(0,i,128,14)}for(let i=0;i<128;i+=3){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(i,0,1,128);c.fillStyle='rgba(255,255,255,.06)';c.fillRect(0,i,128,1)}blot(c,128,128,10,.12,30)}),1,1)});
  for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.16,-.2,-.4);a.rotation.set(.48,s*.3,-s*.18);a.scale.setScalar(.74);
   cyl(.06,.033,.34,sleeve,0,0,.22,a,18).rotation.x=Math.PI/2;for(const[z,r]of[[.1,.04],[.17,.046]]){const f=add(new T.TorusGeometry(r,.007,6,18),sleeve,0,0,z,a,false)}
   cyl(.035,.033,.035,glove,0,0,.042,a,18).rotation.x=Math.PI/2;const band=add(new T.TorusGeometry(.035,.004,6,20),mat(k.b),0,0,.058,a,false);
   ball(.04,glove,0,0,0,a).scale.set(.95,.55,1.18);
   for(let n=0;n<4;n++){const f=new T.Group();f.position.set(s*(-.027+n*.018),.002,-.036);f.rotation.x=-.28-n*.05;a.add(f);const len=[.03,.036,.034,.026][n];cap(.0092,len,glove,0,0,-len/2,f).rotation.x=Math.PI/2;const f2=new T.Group();f2.position.z=-len-.004;f2.rotation.x=-.62;f.add(f2);cap(.0083,len*.7,glove,0,0,-len*.35,f2).rotation.x=Math.PI/2}
   const th=new T.Group();th.position.set(-s*.032,-.006,.002);th.rotation.set(-.3,s*.55,0);a.add(th);cap(.012,.028,glove,0,0,-.018,th).rotation.x=Math.PI/2;const t2=new T.Group();t2.position.z=-.038;t2.rotation.x=-.45;th.add(t2);cap(.01,.022,glove,0,0,-.012,t2).rotation.x=Math.PI/2;
   g.add(a)}g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}});return g}
 const RAYS=26;
 function coneMesh(){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(RAYS*9),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffe060',transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));m.frustumCulled=false;m.renderOrder=2;return m}
 // ── түвшин ──
 let L=LV[0],li=0,level=new T.Group(),grid=[],W=0,H=0,start={x:0,z:0},guards=[],cams=[],lasers=[],loots=[],safes=[],exitRing,rings=[],coinsFly=[];
 const at=(i,j)=>(grid[j]&&grid[j][i])||'#',solid=(i,j)=>'#otS'.includes(at(i,j)),opaque=(i,j,low)=>(low?'#ot':'#o').includes(at(i,j)),cx=i=>(i+.5)*C,cell=o=>[Math.floor(o.x/C),Math.floor(o.z/C)];
 const blocked=(x,z,r)=>[[r,r],[-r,r],[r,-r],[-r,-r]].some(([a,b])=>solid(Math.floor((x+a)/C),Math.floor((z+b)/C)));
 // туяа: (x,z)-ээс a чиглэлд юм халхлах хүртэлх зай
 const ray=(x,z,a,max,low)=>{const dx=Math.sin(a),dz=Math.cos(a);for(let d=.2;d<max;d+=.2)if(opaque(Math.floor((x+dx*d)/C),Math.floor((z+dz*d)/C),low))return d;return max};
 const clear=(a,b,low)=>{const d=Math.hypot(b.x-a.x,b.z-a.z);return ray(a.x,a.z,Math.atan2(b.x-a.x,b.z-a.z),d,low)>=d};
 const walkable=(a,b)=>{const d=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(d/.3);for(let i=1;i<=n;i++)if(blocked(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,.36))return false;return true};
 function route(a,b){if(solid(b[0],b[1]))return[];const prev=new Map([[b[0]+b[1]*W,-1]]),list=[b];for(let h=0;h<list.length;h++){const[x,y]=list[h];if(x===a[0]&&y===a[1])break;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+u,Y=y+v;if(!solid(X,Y)&&!prev.has(X+Y*W)){prev.set(X+Y*W,x+y*W);list.push([X,Y])}}}const path=[];let k=prev.get(a[0]+a[1]*W);while(k!==undefined&&k>=0){path.push({x:cx(k%W),z:cx(k/W|0)});k=prev.get(k)}return path}
 const adiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 // эд зүйлс
 const crateT=()=>mats.crate||=(()=>{const c=cvs(256,256,g=>{for(let i=0;i<5;i++){woodFill(g,0,i*51.2,256,51.2,'#a4763e',false);g.fillStyle='#2a1808';g.fillRect(0,i*51.2,256,3)}g.save();g.translate(128,128);g.rotate(Math.PI/4);woodFill(g,-170,-17,340,34,'#8c6030',false);g.restore();for(const[x,y,w,h]of[[0,0,256,30],[0,226,256,30],[0,0,30,256],[226,0,30,256]])woodFill(g,x,y,w,h,'#85592b',w<h);g.strokeStyle='#2a1808';g.lineWidth=3;g.strokeRect(30,30,196,196);for(const x of[14,242])for(const y of[14,242]){g.fillStyle='#b8bcc4';g.beginPath();g.arc(x,y,5,0,7);g.fill();g.fillStyle='#4a4e56';g.beginPath();g.arc(x+1,y+1,2,0,7);g.fill()}g.fillStyle='rgba(20,10,0,.55)';g.font='900 30px monospace';g.textAlign='center';g.fillText('⇧ ⇧',128,70);blot(g,256,256,14,.12,50)});return new T.MeshStandardMaterial({map:ctex(c),bumpMap:ctex(c,1,1,false),bumpScale:2.5,roughness:.75})})();
 const woodM=base=>mats['w'+base]||=new T.MeshStandardMaterial({map:ctex(cvs(256,256,g=>woodFill(g,0,0,256,256,base,false))),roughness:.38});
 const noteT=()=>mats.note||=new T.MeshStandardMaterial({roughness:.75,map:ctex(cvs(256,128,g=>{g.fillStyle='#7fae7a';g.fillRect(0,0,256,128);g.strokeStyle='#2f5a34';g.lineWidth=8;g.strokeRect(6,6,244,116);g.lineWidth=2;g.strokeRect(16,16,224,96);for(let i=0;i<40;i++){g.strokeStyle='rgba(40,90,50,.25)';g.beginPath();g.ellipse(128,64,10+i*3,6+i*1.3,i*.2,0,7);g.stroke()}g.fillStyle='#d8e4c8';g.beginPath();g.arc(128,64,34,0,7);g.fill();g.fillStyle='#234a2a';g.font='900 44px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('₮',128,66);g.font='800 20px serif';for(const[x,y]of[[36,30],[220,30],[36,100],[220,100]])g.fillText('100',x,y);grain(g,256,128,600,.15)}))});
 function bundle(x,y,z,ry,to){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;to.add(g);const paper=mat('#cfd8bc',{roughness:.9}),top=noteT();add(new T.BoxGeometry(.3,.07,.145),[paper,paper,top,paper,paper,paper],0,0,0,g);box(.06,.074,.149,'#e8dfc4',0,0,0,g)}
 function ingot(x,y,z,ry,to){const g=new T.BoxGeometry(.26,.07,.12),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*.82);p.setZ(i,p.getZ(i)*.72)}g.computeVertexNormals();const m=add(g,metal('#ffc64a',.24),x,y,z,to);m.rotation.y=ry;return m}
 function pedestal(x,z,to){const st=mat('#d8d2c8',{roughness:.22});cyl(.2,.24,.06,st,x,.03,z,to,24);cyl(.1,.12,.56,st,x,.34,z,to,20);cyl(.27,.22,.06,st,x,.65,z,to,24);cyl(.25,.25,.012,mat('#5a0f1e',{roughness:.95}),x,.687,z,to,24);blob(.9,.9,x,z,to)}
 const artT=n=>ctex(cvs(256,192,g=>{const H0=(n*47)%360,sky=g.createLinearGradient(0,0,0,120);sky.addColorStop(0,n%3===2?'#1a1e48':'#5a90c8');sky.addColorStop(1,n%3===2?'#c8603a':'#f0d8a8');g.fillStyle=sky;g.fillRect(0,0,256,192);g.fillStyle='#fff0c0';g.beginPath();g.arc(60+n*37%150,46,15,0,7);g.fill();
   for(let k=0;k<3;k++){g.fillStyle=`hsl(${200+k*18+H0%40} ${22+k*6}% ${52-k*13}%)`;g.beginPath();g.moveTo(0,192);let x=0;while(x<=256){g.lineTo(x,70+k*26+Math.random()*30);x+=26}g.lineTo(256,192);g.fill()}g.fillStyle='#8a9a48';g.fillRect(0,150,256,42);const gx=50+n*53%150;g.fillStyle='#f0ead8';g.beginPath();g.ellipse(gx,158,22,14,0,Math.PI,0);g.fill();g.fillRect(gx-22,157,44,10);g.fillStyle='#b04a28';g.fillRect(gx-5,157,10,10);grain(g,256,192,2500,.14)}));
 const signT=(text,bg,fg)=>ctex(cvs(256,96,g=>{g.fillStyle=bg;g.fillRect(0,0,256,96);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(6,6,244,84);g.fillStyle=fg;g.font='900 46px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,51)}));
 let lamps=[],lvTex=[];
 // гэрлийн зураг: чийдэнгийн толбо + буланд хуримтлах сүүдэр
 function lightmap(){const S2=12,w=W*S2,h=H*S2,c=cvs(w,h,g=>{const im=g.createImageData(w,h),d=im.data,wall=(x,z)=>at(Math.floor(x/C),Math.floor(z/C))==='#';
    for(let py=0;py<h;py++)for(let px=0;px<w;px++){const x=(px+.5)/S2*C,z=(py+.5)/S2*C;let v=.06;
     for(const[k,j]of lamps){const lx=cx(k),lz=cx(j),r=Math.hypot(lx-x,lz-z);if(r>6)continue;let seen=true;for(let t=.4;t<r;t+=.4)if(wall(x+(lx-x)*t/r,z+(lz-z)*t/r)){seen=false;break}if(seen)v+=.62/(1+r*r*.32)*(1-r/6)}
     let near=1;const i0=Math.floor(x/C),j0=Math.floor(z/C);for(let u=-1;u<=1;u++)for(let q2=-1;q2<=1;q2++){if((!u&&!q2)||!solid(i0+u,j0+q2))continue;const dx=Math.max((i0+u)*C-x,0,x-(i0+u+1)*C),dz=Math.max((j0+q2)*C-z,0,z-(j0+q2+1)*C);near=Math.min(near,.45+Math.hypot(dx,dz)/.7*.55)}
     const o=(py*w+px)*4,val=Math.min(255,v*Math.min(1,near)*255);d[o]=val;d[o+1]=val*.92;d[o+2]=val*.8;d[o+3]=255}g.putImageData(im,0,0)});return c}
 function build(i){li=i;L=LV[i];scene.remove(level);level.traverse(o=>{o.geometry?.dispose()});lvTex.forEach(t=>t.dispose());lvTex=[];level=new T.Group();scene.add(level);guards=[];cams=[];lasers=[];loots=[];safes=[];rings=[];coinsFly=[];
  grid=L.map.map(r=>[...r]);H=grid.length;W=grid[0].length;
  const keep=t=>(lvTex.push(t),t);
  lamps=[];for(let j=1;j<H;j+=3)for(let k=1;k<W;k+=3)if(grid[j][k]!=='#')lamps.push([k,j]);
  const lm=lightmap(),lmF=keep(ctex(lm)),lmC=keep(ctex(lm));lmF.wrapS=lmF.wrapT=lmC.wrapS=lmC.wrapT=T.ClampToEdgeWrapping;lmC.flipY=false;
  const fc=cvs(512,512,FLOOR[i]),rough=[.16,.3,.14,.1,.42][i];
  const fm=new T.MeshStandardMaterial({map:keep(ctex(fc,W*C/4,H*C/4)),bumpMap:keep(ctex(fc,W*C/4,H*C/4,false)),bumpScale:i===4?2.5:i===2?.25:.7,roughness:rough,metalness:i===4?.55:.06,envMap:env,envMapIntensity:i===4?.6:.32,lightMap:lmF,lightMapIntensity:2.4});
  const fl=add(new T.PlaneGeometry(W*C,H*C),fm,W*C/2,0,H*C/2,level,false);fl.rotation.x=-Math.PI/2;
  const ceilT=keep(ctex(cvs(256,256,g=>{g.fillStyle=['#8a7a70','#6a5a48','#a8a296','#1c2234','#4a4a48'][i];g.fillRect(0,0,256,256);grain(g,256,256,2000,.1);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,0,256,14);g.fillRect(0,0,14,256);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(14,14,242,5);g.fillRect(14,14,5,242);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(48,48,174,174);g.fillStyle=['#93837a','#746450','#b0aa9e','#242c42','#53534f'][i];g.fillRect(56,56,158,158)}),W,H));
  const ceil=add(new T.PlaneGeometry(W*C,H*C),new T.MeshStandardMaterial({map:ceilT,roughness:.95,lightMap:lmC,lightMapIntensity:1.5}),W*C/2,WH,H*C/2,level,false);ceil.rotation.x=Math.PI/2;
  const wc=cvs(384,614,(g,w,h)=>{WALL[i](g);wallBase(g,w,h)}),wm=new T.MeshStandardMaterial({map:keep(ctex(wc)),bumpMap:keep(ctex(wc,1,1,false)),bumpScale:[1.2,1.2,3.5,1.5,2.5][i],roughness:[.62,.6,.55,.34,.85][i],metalness:i===3?.5:0,envMap:i===3?env:null});
  const walls=[],faces=[];for(let j=0;j<H;j++)for(let k=0;k<W;k++)if(grid[j][k]==='#'){walls.push([k,j]);for(const[u,v]of[[0,1],[1,0],[0,-1],[-1,0]]){const ch=grid[j+v]?.[k+u];if(ch&&ch!=='#')faces.push([k,j,u,v])}}
  const m4=new T.Matrix4(),wi=new T.InstancedMesh(new T.BoxGeometry(C,WH,C),wm,walls.length);walls.forEach(([a,b],n)=>wi.setMatrixAt(n,m4.makeTranslation(cx(a),WH/2,cx(b))));wi.receiveShadow=wi.castShadow=true;level.add(wi);
  // хөлийн болон таазны хүрээ
  const ry=new T.Quaternion(),one=new T.Vector3(1,1,1),up=new T.Vector3(0,1,0),trim=(h,d,y,m)=>{const im=new T.InstancedMesh(new T.BoxGeometry(C+d*2,h,d),m,faces.length);faces.forEach(([k,j,u,v],n)=>{ry.setFromAxisAngle(up,Math.atan2(u,v));im.setMatrixAt(n,m4.compose(new T.Vector3(cx(k)+u*(C/2+d/2),y,cx(j)+v*(C/2+d/2)),ry,one))});im.receiveShadow=true;level.add(im)};
  const base=[woodM('#3a1c0e'),woodM('#4a2814'),mat('#1c2430',{roughness:.2}),metal('#5a6a8c',.3),metal('#5a5e68',.45)][i],crown=[metal('#c8a050',.35),woodM('#5a3418'),mat('#d8d2c2',{roughness:.5}),metal('#3a4660',.3),metal('#6a6458',.5)][i];
  trim(.16,.045,.08,base);trim(.07,.09,WH-.035,crown);trim(.04,.05,WH-.11,crown);if(i<2)trim(.055,.035,.99,woodM('#5a3018'));if(i===3)trim(.035,.02,2.6,lit('#58d8f0'));
  // чийдэнгийн их бие
  for(const[k,j]of lamps){cyl(.34,.34,.035,metal('#c8c4b8',.3),cx(k),WH-.02,cx(j),level,28).castShadow=false;cyl(.27,.27,.02,lit(i===3?'#dff4ff':'#fff1cc'),cx(k),WH-.045,cx(j),level,28).castShadow=false;glow(i===3?'#a0d8ff':'#ffd890',1.5,cx(k),WH-.14,cx(j),level,.28)}
  let arts=0;
  for(let j=0;j<H;j++)for(let k=0;k<W;k++){const c=grid[j][k],x=cx(k),z=cx(j);
   if(c==='#'){const side=[[0,1],[1,0],[-1,0],[0,-1]].find(([u,v])=>{const ch=at(k+u,j+v);return ch!=='#'&&'.$g'.includes(ch)});if(!side)continue;const pick=(k*7+j*3)%11;if(pick>4)continue;
     const f=new T.Group();f.position.set(x+side[0]*C/2,0,z+side[1]*C/2);f.rotation.y=Math.atan2(side[0],side[1]);level.add(f);
     if(pick<2&&L.art&&arts<14){arts++;const gold=metal('#c89a3c',.35);box(1.08,.84,.035,'#1a0e06',0,1.74,.02,f,false);for(const[w,h,u,v]of[[1.2,.09,0,.45],[1.2,.09,0,-.45],[.09,.84,-.555,0],[.09,.84,.555,0]]){box(w,h,.08,gold,u,1.74+v,.045,f)}
       add(new T.PlaneGeometry(1.02,.8),new T.MeshStandardMaterial({map:keep(artT(arts+i*5)),roughness:.45}),0,1.74,.044,f,false);box(.4,.04,.1,gold,0,2.34,.09,f,false);box(.36,.012,.05,lit('#fff2c0'),0,2.318,.12,f,false);glow('#ffd890',1.3,0,2.05,.14,f,.16)}
     else if(pick===2){cyl(.09,.09,.46,mat('#b81c20',{roughness:.3}),0,1.1,.11,f,18);ball(.09,mat('#b81c20',{roughness:.3}),0,1.33,.11,f).scale.y=.5;cyl(.025,.025,.08,metal('#b0b4bc'),0,1.4,.11,f,8);box(.14,.025,.03,'#111',.03,1.45,.11,f);box(.05,.5,.02,metal('#808490'),0,1.1,.01,f)}
     else if(pick===3){box(.62,.4,.03,metal('#8a9098',.45),0,.5,.015,f,false);for(let n=0;n<6;n++)box(.52,.025,.02,'#20242a',0,.36+n*.056,.035,f,false)}
     else if(pick===4){box(.5,.7,.1,metal('#6a7078',.5),0,1.5,.05,f);box(.03,.08,.02,'#222',.18,1.5,.11,f);add(new T.PlaneGeometry(.34,.13),new T.MeshBasicMaterial({map:keep(signT('⚡ 380V','#e8c020','#141414'))}),0,1.72,.102,f,false);cyl(.022,.022,1.35,metal('#9aa0a8',.4),-.1,2.5,.04,f,8)}
     continue}
   if(c==='o'){const m=crateT();box(1.68,1.16,1.68,m,x,.58,z,level);const t2=box(1.18,.8,1.18,m,x+((k+j)%2?.14:-.14),1.56,z,level);t2.rotation.y=((k*5+j)%7-3)*.09;box(1.74,.05,1.74,'#4a3018',x,.025,z,level);blob(2.4,2.4,x,z,level)}
   if(c==='t'){const wd=woodM('#6a3a1c'),st=metal('#26282e',.4);box(1.8,.07,1.0,wd,x,.78,z,level);for(const a of[-.84,.84])for(const b of[-.43,.43])box(.05,.75,.05,st,x+a,.375,z+b,level);box(.5,.62,.9,wd,x+.6,.43,z,level);for(let n=0;n<3;n++)box(.16,.025,.02,metal('#c8b070'),x+.6,.62-n*.18,z+.462,level);
     const scr=keep(ctex(cvs(256,160,g=>{g.fillStyle='#05080a';g.fillRect(0,0,256,160);for(let a=0;a<2;a++)for(let b=0;b<2;b++){g.fillStyle=`hsl(140 20% ${12+(a+b)*3}%)`;g.fillRect(a*128+4,b*80+4,120,72);g.fillStyle='rgba(180,255,200,.35)';g.fillRect(a*128+30+b*20,b*80+30,16,34);g.fillRect(a*128+4,b*80+62,120,2);g.font='700 11px monospace';g.fillText('CAM '+(a*2+b+1),a*128+10,b*80+16)}for(let y=0;y<160;y+=3){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y,256,1)}})));
     box(.62,.4,.04,st,x-.2,1.14,z-.22,level);add(new T.PlaneGeometry(.57,.35),new T.MeshBasicMaterial({map:scr}),x-.2,1.14,z-.197,level,false);box(.05,.14,.03,st,x-.2,.9,z-.24,level);box(.22,.015,.16,st,x-.2,.822,z-.22,level);glow('#90ffc0',.9,x-.2,1.14,z-.1,level,.14);
     box(.46,.025,.17,'#121316',x-.22,.828,z+.18,level);for(let a=0;a<12;a++)for(let b=0;b<4;b++)box(.027,.008,.027,'#33363e',x-.41+a*.034,.844,z+.125+b*.036,level,false);
     cyl(.055,.048,.12,mat('#e8e4da',{roughness:.25}),x+.22,.875,z+.16,level);add(new T.TorusGeometry(.035,.01,6,14),'#e8e4da',x+.285,.875,z+.16,level);for(let n=0;n<4;n++)box(.26,.006,.35,'#e8e6dc',x+.55,.822+n*.007,z-.05,level).rotation.y=n*.08-.1;blob(2.4,1.6,x,z,level)}
   if(c==='S'){const g=new T.Group();g.position.set(x,0,z);level.add(g);const body=metal('#7c889c',.34,.85),door=metal('#a2aec2',.28,.9),bright=metal('#d8dce4',.18),gold=metal('#d8b050',.25);
     for(const[w,h,d,u,v,q2]of[[1.5,.14,1.4,0,.07,0],[1.5,.14,1.4,0,1.53,0],[.14,1.34,1.4,-.68,.8,0],[.14,1.34,1.4,.68,.8,0],[1.24,1.34,.14,0,.8,-.63]])box(w,h,d,body,u,v,q2,g);
     box(1.22,1.32,.02,'#0c0e12',0,.8,-.55,g);box(1.22,.03,1.1,body,0,.62,0,g);for(let n=0;n<3;n++)ingot(-.3+n*.3,.68,.25,0,g);for(const[a,b]of[[-.15,.75],[.15,.75],[0,.82]])ingot(a,b,.25,0,g);for(let n=0;n<4;n++)bundle(-.3+n%2*.6,.19+(n/2|0)*.075,.2,.1*n,g);
     const d=new T.Group();d.position.set(-.64,.8,.72);box(1.28,1.38,.13,door,.64,0,0,d);box(1.1,1.2,.03,metal('#8c98ac',.32),.64,0,.075,d);
     const wheel=new T.Group();wheel.position.set(.72,-.16,.14);d.add(wheel);add(new T.TorusGeometry(.19,.028,10,28),bright,0,0,0,wheel);for(let n=0;n<3;n++)box(.38,.035,.035,bright,0,0,0,wheel).rotation.z=n*Math.PI/3;ball(.06,bright,0,0,.02,wheel);
     const dl=cyl(.13,.14,.06,bright,.72,.3,.12,d,28);dl.rotation.x=Math.PI/2;cyl(.07,.08,.05,'#14161c',.72,.3,.17,d,20).rotation.x=Math.PI/2;for(let n=0;n<20;n++)box(.006,.022,.004,'#14161c',.72+Math.sin(n*.314)*.11,.3+Math.cos(n*.314)*.11,.153,d,false).rotation.z=-n*.314;
     for(const v of[-.5,.5]){cyl(.045,.045,.22,bright,.02,v,.08,d,12)}for(let n=0;n<5;n++)for(const[u,v]of[[.16+n*.24,.54],[.16+n*.24,-.54]]){ball(.018,bright,u,v,.095,d,8)}box(.34,.1,.012,gold,.34,.34,.097,d);g.add(d);
     blob(2.2,2.2,x,z,level);const gl=glow('#ffcf40',.7,0,1.75,.3,g,.35);safes.push({x,z,door:d,gl,open:false})}
   if(c==='P'){start={x,z};exitRing=add(new T.TorusGeometry(.72,.025,8,48),mat('#ff4a5a',{emissive:'#801020',own:1}),x,.03,z,level,false);exitRing.rotation.x=Math.PI/2;exitRing.sign=word(tr('ГАРЦ'),'#8affb0',.45);exitRing.sign.position.set(x,2.15,z+C/2-.2);level.add(exitRing.sign);
     const dz=z+C/2,fr=metal('#8a9098',.4);for(const u of[-.82,.82])box(.1,2.5,.12,fr,x+u,1.25,dz-.06,level);box(1.74,.1,.12,fr,x,2.5,dz-.06,level);box(1.54,2.45,.06,metal('#2c4c3c',.5,.7),x,1.225,dz-.03,level);for(const v of[.55,1.75])box(1.2,.8,.012,metal('#34584a',.45,.7),x,v,dz-.065,level);
     box(1.2,.06,.07,metal('#d8dce4',.2),x,1.08,dz-.13,level);for(const u of[-.6,.6])box(.08,.12,.1,fr,x+u,1.08,dz-.1,level);const es=add(new T.PlaneGeometry(.8,.3),new T.MeshBasicMaterial({map:keep(signT(tr('ГАРЦ')+' ➜','#0a7a3c','#eafff0'))}),x,2.78,dz-.07,level,false);es.rotation.y=Math.PI;glow('#50ff90',1.2,x,2.78,dz-.18,level,.3)}
   if('$gd'.includes(c)){const it=new T.Group();level.add(it);it.position.set(x,0,z);pedestal(x,z,level);
    if(c==='$'){for(let n=0;n<7;n++)bundle((n%3-1)*.06+((n/3|0)%2)*.03,.73+(n/3|0)*.076,(n%3-1)*.11,(n%3)*.22-.2+(n/3|0)*.5,it);glow('#a0ffb0',.55,0,1.05,0,it,.12)}
    else if(c==='g'){for(let r=0;r<3;r++)for(let n=0;n<3-r;n++)ingot(0,.73+r*.072,(n-(2-r)/2)*.135,r*.04,it);ingot(0,.73,.0,1.57,it).position.x=.19;glow('#ffd060',.8,0,.95,0,it,.2)}
    else{const gem=new T.Group();gem.position.y=.9;it.add(gem);add(new T.LatheGeometry([[0,-.13],[.15,.01],[.105,.065],[0,.068]].map(([r,y])=>new T.Vector2(r,y)),10),new T.MeshStandardMaterial({color:'#d4f4ff',metalness:.85,roughness:.02,flatShading:true,envMap:env,envMapIntensity:3,emissive:'#2a7a9a',emissiveIntensity:.35}),0,0,0,gem);
      add(new T.BoxGeometry(.46,.5,.46),new T.MeshStandardMaterial({color:'#bfe0ff',transparent:true,opacity:.13,roughness:.02,metalness:.6,envMap:env,depthWrite:false}),0,.93,0,it,false);const fr=metal('#c8a858',.25);for(const a of[-.23,.23])for(const b of[-.23,.23])box(.014,.5,.014,fr,a,.93,b,it,false);box(.49,.022,.49,fr,0,1.19,0,it,false);glow('#80eaff',1.1,0,.92,0,it,.4);it.gem=gem}
    loots.push({x,z,v:VAL[c],c,g:it,it:it.gem||it})}
   if(c==='|'||c==='-'){const v=c==='|',g=new T.Group();g.position.set(x,0,z);level.add(g);const beams=new T.Group();g.add(beams);for(const y of[.35,.75,1.15]){for(const[r,o]of[[.007,1],[.032,.2]]){const b=add(new T.CylinderGeometry(r,r,C,8),new T.MeshBasicMaterial({color:o<1?'#ff1030':'#ff8090',transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}),0,y,0,beams,false);b.rotation[v?'x':'z']=Math.PI/2}glow('#ff2040',.16,v?0:.92,y,v?.92:0,beams,.9);glow('#ff2040',.16,v?0:-.92,y,v?-.92:0,beams,.9)}for(const s of[-1,1]){box(.14,1.4,.14,metal('#3a3f4c',.4),v?0:s*.95,.7,v?s*.95:0,g);for(const y of[.35,.75,1.15])box(.06,.08,.06,metal('#c8ccd6',.2),v?0:s*.87,y,v?s*.87:0,g)}lasers.push({x,z,v,beams,on:false,cool:0,off:0})}
   if(c==='C'){let ax=0,az=0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(k+u,j+v)==='#'){ax-=u;az-=v}const base=Math.atan2(ax,az),px=x-Math.sin(base)*.85,pz=z-Math.cos(base)*.85;const g=new T.Group();g.position.set(px,2.75,pz);level.add(g);const head=new T.Group();g.add(head);
     const white=mat('#d8dce2',{roughness:.3}),dk=mat('#0c0d10',{roughness:.15});box(.2,.2,.04,white,-Math.sin(base)*.13,.06,-Math.cos(base)*.13,g).rotation.y=base;cyl(.03,.03,.16,metal('#a0a6b0'),-Math.sin(base)*.06,.06,-Math.cos(base)*.06,g,10).rotation.set(Math.PI/2,0,-base);
     cap(.12,.28,white,0,0,.08,head).rotation.x=Math.PI/2;box(.27,.025,.46,white,0,.13,.12,head);cyl(.085,.095,.08,metal('#30343c',.35),0,0,.36,head,20).rotation.x=Math.PI/2;ball(.062,dk,0,0,.4,head).scale.z=.5;const led=ball(.018,lit('#ff2040'),.07,.07,.34,head,8);const cone=coneMesh();level.add(cone);cams.push({x:px,z:pz,base,a:base,m:0,cool:0,ph:k+j,head,led,cone})}}
  L.guards.forEach((w,n)=>{const wp=w.map(([a,b])=>({x:cx(a),z:cx(b)})),p=cop(n+i),cone=coneMesh(),q1=word('?','#ffe060',.4),q2=word('!','#ff3a50',.5);q1.material.depthTest=q2.material.depthTest=true;q1.position.y=q2.position.y=2.2;p.g.add(q1,q2);level.add(p.g,cone);const nx=wp[1];guards.push({x:wp[0].x,z:wp[0].z,a:Math.atan2(nx.x-wp[0].x,nx.z-wp[0].z),wp,i:1,mode:'patrol',m:0,path:[],think:0,lost:0,wait:n*.6,p,cone,q1,q2,last:null,speed:0,ft:0})});
  mm.width=W*5;mm.height=H*5}
 // ── төлөв ──
 let st='menu',P={x:0,z:0,a:Math.PI,pitch:0},hands=null,duck=false,eye=1.55,copT=-1,catcher=null,going=false,bob=0,lean=0,vel={x:0,z:0},q0=0,paused=false,locked=false,got=0,total=0,time=0,grace=0,coins=0,spotted=false,alarmT=0,msgT=0,stepT=0,clock=0,endT=0,mini=null,miniAng=0,frameN=0,running=false;
  const tell=(s,d=2.5)=>{msg.textContent=s;msgT=d};
 const pop=s=>{const d=document.createElement('div');d.className='pop';d.textContent=s;el.append(d);setTimeout(()=>d.remove(),950)};
 const store=()=>{try{localStorage.setItem(key(),JSON.stringify(save))}catch(e){}};
 const spawn=()=>{if(hands)cam.remove(hands);hands=makeHands();cam.add(hands);P.x=start.x;P.z=start.z;P.a=Math.PI;P.pitch=0};
 const setDuck=v=>{duck=v;q('.duck').classList.toggle('on',v)};
 const raiseAlarm=()=>{spotted=true;if(copT<0){copT=L.cop;au.siren()}};
 function begin(i){build(i);au.init();got=0;time=0;grace=3;coins=2+save.up.coin*2;copT=-1;eye=1.55;catcher=null;setDuck(false);spotted=false;alarmT=0;mini=null;total=loots.reduce((s,l)=>s+l.v,0)+safes.length*VAL.S;spawn();panel.hidden=true;safeBox.hidden=true;paused=false;st='play';tell(`${L.need}₮ цуглуулаад гарц руу буц!`,4);hud();lock()}
 const noise=(x,z,r)=>{const m=add(new T.RingGeometry(.85,1,40),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}),x,.1,z,level,false);m.rotation.x=-Math.PI/2;rings.push({m,t:0,r});
  let heard=false;for(const g of guards)if(g.mode!=='chase'&&Math.hypot(g.x-x,g.z-z)<r){if(g.mode!=='go'){heard=true;g.wait=.4}g.mode='go';g.last={x,z};g.think=0}if(heard)au.huh()};
 function alarm(why){raiseAlarm();alarmT=9;au.siren();tell(why,2.5);for(const g of guards)if(g.mode!=='chase'){g.mode='go';g.last={x:P.x,z:P.z};g.think=0;g.wait=0}}
 function grab(v){got+=v;au.cash();pop(`+${v}₮`);if(got>=L.need&&got-v<L.need){tell('🚪 Хангалттай! Гарц руу буц, эсвэл бүгдийг ав!',3.5);exitRing.material.color.set('#40ff90');exitRing.material.emissive.set('#108040')}}
 const newZone=()=>{mini.w=(mini.base-mini.prog*6+save.up.tool*12);mini.z=(miniAng+110+Math.random()*150)%360};
 function tap(){if(!mini||st!=='play')return;const d=((miniAng-mini.z)%360+360)%360;if(d<=mini.w){mini.prog++;au.click();if(mini.prog>=4){const s=mini.s;s.open=true;s.gl.material.opacity=0;mini=null;safeBox.hidden=true;au.door();au.win();grab(VAL.S);return}newZone()}else{mini.prog=Math.max(0,mini.prog-1);au.bad();tell('🔔 Чимээ гарлаа!',1.5);noise(mini.s.x,mini.s.z,9);newZone()}}
 const target=()=>safes.find(s=>!s.open&&Math.hypot(s.x-P.x,s.z-P.z)<2.3);
 function interact(){if(st!=='play')return;if(mini)return tap();const s=target();if(s){mini={s,prog:0,base:[60,52,46,40,36][li]};msgT=0;msg.textContent='';newZone()}}
 function toss(){if(st!=='play')return;if(coins<1)return tell('Зоос дууслаа',1.2);coins--;const d=Math.max(0,ray(P.x,P.z,P.a,7)-.5),x=P.x+Math.sin(P.a)*d,z=P.z+Math.cos(P.a)*d,m=cyl(.055,.055,.014,metal('#ffd060',.22),P.x,1.2,P.z,level,24);coinsFly.push({m,x0:P.x,z0:P.z,x,z,t:0});hud()}
 function end(won){st=won?'won':'lost';unlock();mini=null;dir.hidden=true;safeBox.hidden=true;use.hidden=true;msg.textContent='';
  let stars=0;if(won){stars=1+(got>=total?1:0)+(!spotted?1:0);save.cash+=got;save.stars[li]=Math.max(save.stars[li]||0,stars);store();win(L.pts);au.win()}
  show(`<h2>${won?'💰 Амжилттай зугтлаа!':copT===0?'🚓 Цагдаа ирлээ!':'🚓 Баригдлаа!'}</h2>${won?`<div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p>Олз: ${got}₮ · Хугацаа: ${fmt(time)} · +${L.pts} оноо</p><p>${got>=total?'✅':'⬜'} Бүх эрдэнийг авсан<br>${spotted?'⬜':'✅'} Нэг ч удаа илрээгүй</p>`:`<p>Олз чинь буцаагдлаа: ${got}₮</p>`}
   <button type="button" class="go" data-a="again">Дахин тоглох</button>${won&&li<LV.length-1?`<button type="button" class="go" data-a="next">Дараагийн түвшин ▶</button>`:''}<button type="button" class="shop" data-a="shop">🛒 Дэлгүүр</button><button type="button" data-a="menu">Түвшин сонгох</button>`,{again:()=>begin(li),next:()=>begin(li+1),shop,menu})}
 function show(html,acts){panel.hidden=false;panel.innerHTML=`<div class="box">${html}</div>`;panel.scrollTop=0;for(const b of panel.querySelectorAll('[data-a]'))b.onclick=()=>{au.init();acts[b.dataset.a](b)}}
 function menu(){st='menu';unlock();dir.hidden=true;const open=i=>!i||save.stars[i-1]>0;if(!hands||li!==0){build(0);spawn()}
  show(`<h2>💰 Их дээрэм</h2><p>Харуулд харагдалгүй эрдэнийг аваад гарцаар зугт.<br>Илэрвэл цагдаа ирэхээс өмнө амжаарай!</p><p>${touch?'👆 Зүүн талд чирж явна, баруун талд чирж харна':'⌨️ Хулганаар харна · WASD явах · Shift гүйх · C бөхийх · E сейф · Q зоос · Esc зогсоох'}</p>${LV.map((l,i)=>`<button type="button" class="go" data-a="l${i}" ${open(i)?'':'disabled'}>${open(i)?'':'🔒 '}${i+1}. ${l.n}<small>${'⭐'.repeat(save.stars[i]||0)}${'☆'.repeat(3-(save.stars[i]||0))} · +${l.pts} оноо</small></button>`).join('')}<button type="button" class="shop" data-a="shop">🛒 Дэлгүүр · ${save.cash}₮</button>`,Object.assign({shop},...LV.map((l,i)=>({['l'+i]:()=>begin(i)}))))}
 function shop(){st='menu';unlock();const rows=SHOP.map(s=>{const n=save.up[s.k],p=s.p[n];return`<div class="row"><i>${s.i}</i><div>${s.n} ${'●'.repeat(n)}${'○'.repeat(s.p.length-n)}<small>${s.d}</small></div><button type="button" class="${p&&save.cash>=p?'go':''}" data-a="u_${s.k}" ${p&&save.cash>=p?'':'disabled'}>${p?p+'₮':'Бүрэн'}</button></div>`}).join('');
  const sk=SKINS.map((s,i)=>{const has=save.skins.includes(i);return`<div class="row"><i style="background:linear-gradient(${s.hat} 0 34%,${s.a} 34% 67%,${s.b} 67%);border-radius:10px;height:40px"></i><div>${s.n}</div><button type="button" class="${has||save.cash>=s.p?'go':''}" data-a="s${i}" ${save.skin===i||(!has&&save.cash<s.p)?'disabled':''}>${save.skin===i?'Өмссөн':has?'Өмсөх':s.p+'₮'}</button></div>`}).join('');
  const acts={back:menu};for(const s of SHOP)acts['u_'+s.k]=()=>{const p=s.p[save.up[s.k]];if(p&&save.cash>=p){save.cash-=p;save.up[s.k]++;store();au.cash();shop()}};
  SKINS.forEach((s,i)=>acts['s'+i]=()=>{if(!save.skins.includes(i)){if(save.cash<s.p)return;save.cash-=s.p;save.skins.push(i);au.cash()}save.skin=i;store();spawn();shop()});
  show(`<h2>🛒 Дэлгүүр</h2><p>Мөнгө: ${save.cash}₮</p>${rows}<p>Хувцас</p>${sk}<button type="button" data-a="back">‹ Буцах</button>`,acts)}
 function hud(){const m=q('.money');m.textContent=`💰 ${got} / ${L.need}₮`;m.classList.toggle('ok',got>=L.need);q('.tm').textContent=`⏱ ${fmt(time)}`;q('.cn').textContent=`🪙 ${coins}`;const c=q('.cop');c.hidden=copT<0;if(copT>=0)c.textContent=`🚓 ${fmt(Math.ceil(copT))}`}
 // ── давталт ──
 const keys={};let move=null,look=null,runBtn=false;
 function cone(mesh,x,z,a,half,range,y){const p=mesh.geometry.attributes.position.array;let px,pz;for(let i=0;i<=RAYS;i++){const b=a-half+2*half*i/RAYS,d=ray(x,z,b,range),nx=x+Math.sin(b)*d,nz=z+Math.cos(b)*d;if(i){const o=(i-1)*9;p.set([x,y,z,px,y,pz,nx,y,nz],o)}px=nx;pz=nz}mesh.geometry.attributes.position.needsUpdate=true}
 const sees=(o,half,range)=>{const d=Math.hypot(P.x-o.x,P.z-o.z);return d<range*(duck?.75:1)&&Math.abs(adiff(Math.atan2(P.x-o.x,P.z-o.z),o.a))<half&&clear(o,P,duck)};
 function turnTo(g,a,dt,k=8){g.a+=adiff(a,g.a)*Math.min(1,dt*k)}
 function moveGuard(g,goal,speed,dt){let t=goal;if(!walkable(g,goal)){if((g.think-=dt)<=0||!g.path.length){g.think=.4;g.path=route(cell(g),cell(goal))}while(g.path.length&&Math.hypot(g.path[0].x-g.x,g.path[0].z-g.z)<.25)g.path.shift();if(g.path.length>1&&walkable(g,g.path[1]))g.path.shift();t=g.path[0]||goal}
  const dx=t.x-g.x,dz=t.z-g.z,l=Math.hypot(dx,dz);if(l<.05)return 0;const m=Math.min(l,speed*dt),nx=g.x+dx/l*m,nz=g.z+dz/l*m;if(!blocked(nx,g.z,.3))g.x=nx;if(!blocked(g.x,nz,.3))g.z=nz;turnTo(g,Math.atan2(dx,dz),dt);g.speed=speed;return l}
 function guardStep(g,dt){g.speed=0;const d=Math.hypot(P.x-g.x,P.z-g.z),see=grace<=0&&sees(g,L.fov,L.see*(alarmT>0?1.15:1));
  if(see){g.m=Math.min(1,g.m+dt/L.react*Math.max(.45,1.7-d/L.see*1.4)*(duck?.65:1));g.last={x:P.x,z:P.z}}else g.m=Math.max(0,g.m-dt*.4);
  if(g.mode==='chase'){if(see){g.lost=0;g.m=1}else if((g.lost+=dt)>2.6){g.mode='go';g.wait=0}if(g.mode==='chase')moveGuard(g,see?P:g.last,L.cv,dt)}
  else if(g.m>=1){g.mode='chase';g.lost=0;raiseAlarm();au.alert();tell('❗ Харуул чамайг харлаа! Зугт!',1.8)}
  else if(see&&g.m>.12){turnTo(g,Math.atan2(P.x-g.x,P.z-g.z),dt,5)}
  else if(g.mode==='go'){if(g.wait>0){g.wait-=dt;turnTo(g,Math.atan2(g.last.x-g.x,g.last.z-g.z),dt,4)}else{const left=moveGuard(g,g.last,L.gv*1.35,dt);if(left<.7){g.mode='look';g.wait=2.6}}}
  else if(g.mode==='look'){g.a+=Math.cos(g.wait*2.4)*dt*2.4;if((g.wait-=dt)<=0){g.mode='patrol';g.path=[]}}
  else{const w=g.wp[g.i];if(g.wait>0){g.wait-=dt;g.a+=Math.cos(g.wait*3)*dt*1.4}else{moveGuard(g,w,L.gv,dt);if(Math.hypot(w.x-g.x,w.z-g.z)<.3){g.i=(g.i+1)%g.wp.length;g.wait=1;g.path=[]}}}
  if(grace<=0&&d<.9&&clear(g,P)){st='caught';endT=1.4;catcher=g;unlock();dir.hidden=true;g.mode='chase';g.a=Math.atan2(P.x-g.x,P.z-g.z);mini=null;safeBox.hidden=true;au.caught();tell('🚓 Зогс!',1.2)}}
 function step(dt){if(paused)return;clock+=dt;if(msgT>0&&(msgT-=dt)<=0)msg.textContent='';
  for(const r of rings){r.t+=dt;const k=Math.min(1,r.t/.6);r.m.scale.setScalar(.2+k*r.r);r.m.material.opacity=.45*(1-k)}for(let i=rings.length;i--;)if(rings[i].t>.6){const m=rings[i].m;level.remove(m);m.geometry.dispose();m.material.dispose();rings.splice(i,1)}
  for(const l of loots)if(l.c==='d'){l.it.rotation.y=clock*.7;l.it.position.y=.9+Math.sin(clock*1.5+l.x)*.015}
  if(st==='caught'){if((endT-=dt)<=0)end(false);return}if(st!=='play')return;time+=dt;grace-=dt;alarmT=Math.max(0,alarmT-dt);if(copT>0&&(copT=Math.max(0,copT-dt))===0){au.caught();return end(false)}
  au.music(alarmT>0||guards.some(g=>g.mode==='chase'));
  // тоглогч (харж буй чиглэлээр)
  let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),sd=(keys.KeyD?1:0)-(keys.KeyA?1:0);if(move){f-=move.dy;sd+=move.dx}
  P.a+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2.4*dt;
  let len=Math.hypot(f,sd);if(mini){if(len>.5||!(Math.hypot(mini.s.x-P.x,mini.s.z-P.z)<2.5)){mini=null;safeBox.hidden=true}else len=0}
  going=len>.15;if(!going)vel.x=vel.z=0;running=going&&!duck&&(keys.ShiftLeft||keys.ShiftRight||runBtn);const v=(duck?1.7:running?5.4:3.1)*(1+save.up.shoes*.08);
  if(going){const k=Math.min(1,len)/len*v*dt,sin=Math.sin(P.a),cos=Math.cos(P.a),w=Math.min(1,dt*11);vel.x+=((sin*f-cos*sd)*k/dt-vel.x)*w;vel.z+=((cos*f+sin*sd)*k/dt-vel.z)*w;const nx=P.x+vel.x*dt,nz=P.z+vel.z*dt;if(!blocked(nx,P.z,.38))P.x=nx;if(!blocked(P.x,nz,.38))P.z=nz;bob+=dt*(running?11:duck?5:7.6);lean+=(sd/len-lean)*Math.min(1,dt*6);
   if((stepT-=dt)<=0){stepT=running?.27:duck?.6:.45;au.step(running?.12:duck?.012:.035);if(running){const r=[6.5,4.5,2.8][save.up.soft];noise(P.x,P.z,r)}}}
  {const k=Math.max(0,...guards.map(g=>g.mode==='chase'?1:g.m),...cams.map(c=>c.m),copT>=0&&copT<30?.7:0);if(k>.12)au.heart(dt,k)}
  // ойрын харуулын хөлийн чимээ (аль талаас нь сонсогдоно)
  for(const g of guards){const d=Math.hypot(g.x-P.x,g.z-P.z);if(g.speed>0&&d<11&&(g.ft-=dt)<=0){g.ft=g.mode==='chase'?.28:.52;au.foot(-Math.sin(adiff(Math.atan2(g.x-P.x,g.z-P.z),P.a)),.22*(1-d/11))}}
  for(let i=loots.length;i--;){const l=loots[i];if(Math.hypot(l.x-P.x,l.z-P.z)<(l.c==='d'?1.2:.95)){level.remove(l.g);loots.splice(i,1);grab(l.v)}}
  for(const c of coinsFly){c.t+=dt*2.2;const k=Math.min(1,c.t);c.m.position.set(c.x0+(c.x-c.x0)*k,.02+Math.sin(k*Math.PI)*1.8,c.z0+(c.z-c.z0)*k);c.m.rotation.x=c.t*12;if(c.t>=1&&!c.done){c.done=true;au.coin();noise(c.x,c.z,9)}if(c.t>4)level.remove(c.m)}coinsFly=coinsFly.filter(c=>c.t<=4);
  if(mini){miniAng=(miniAng+dt*(220+mini.prog*45))%360}
  for(const l of lasers){const t=clock%(L.lon+L.loff),on=t<L.lon,warn=!on&&t>L.lon+L.loff-.45;l.on=on;l.beams.visible=on||(warn&&Math.sin(clock*40)>0);l.cool-=dt;
   if(on&&l.cool<=0&&grace<=0&&Math.abs(l.v?P.x-l.x:P.z-l.z)<.35&&Math.abs(l.v?P.z-l.z:P.x-l.x)<1){l.cool=3;au.zap();alarm('🚨 Лазер! Дохиолол дуугарлаа!')}}
  for(const c of cams){c.a=c.base+Math.sin(clock*.7+c.ph)*.95;c.cool-=dt;const see=grace<=0&&c.cool<=0&&sees(c,.36,6.5);c.m=see?c.m+dt/(L.react+.25):Math.max(0,c.m-dt*.6);if(c.m>=1){c.m=0;c.cool=7;alarm('🚨 Камер чамайг харлаа!')}}
  for(const g of guards){guardStep(g,dt);if(st!=='play')return}
  // зугтах
  if(Math.hypot(start.x-P.x,start.z-P.z)<.9){if(got>=L.need){if(time>1.5)return end(true)}else if(msgT<=0&&time>5)tell(`Дахиад ${L.need-got}₮ хэрэгтэй`,1.5)}
  const s=target();use.hidden=!(mini||s);if(!use.hidden)use.textContent=mini?(touch?'✋ Одоо!':'E · Одоо!'):(touch?'✋ Сейф нээх':'E · Сейф нээх');hud()}
 function minimap(){mg.clearRect(0,0,mm.width,mm.height);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=grid[j][i];mg.fillStyle=c==='#'?'#8a92b8':c==='o'||c==='t'?'#6a5a44':'#1a2040';mg.fillRect(i*5,j*5,5,5)}
  const d=(x,z,c,r=2.4)=>{mg.fillStyle=c;mg.beginPath();mg.arc(x/C*5,z/C*5,r,0,7);mg.fill()},tri=(x,z,a,c,r)=>{const px=x/C*5,pz=z/C*5,p=(t,k)=>[px+Math.sin(a+t)*r*k,pz+Math.cos(a+t)*r*k];mg.fillStyle=c;mg.beginPath();mg.moveTo(...p(0,1.5));mg.lineTo(...p(2.5,1));mg.lineTo(...p(-2.5,1));mg.fill()};
  d(start.x,start.z,got>=L.need?'#40ff90':'#ff4a5a',3);for(const l of loots)d(l.x,l.z,l.c==='d'?'#80eaff':'#ffd23a',2);for(const s of safes)if(!s.open)d(s.x,s.z,'#ff9a30');
  for(const g of guards)if(Math.hypot(g.x-P.x,g.z-P.z)<14)tri(g.x,g.z,g.a,'#ff3a50',3.6);tri(P.x,P.z,P.a,'#fff',4)}
 function relight(){const near=[...lamps].map(([k,j])=>[cx(k),cx(j),Math.hypot(cx(k)-cam.position.x,cx(j)-cam.position.z)]).sort((a,b)=>a[2]-b[2]),col=li===3?'#bfe0ff':'#ffdfae';
  lampL.forEach((l,n)=>{const p=near[n];if(!p)return l.intensity=0;l.color.set(col);l.position.set(p[0],WH-.5,p[1]);l.intensity=7.5*Math.max(0,Math.min(1,(near[lampL.length]?.[2]??99)-p[2]+.15))});
  if(near[0]){down.position.set(near[0][0],WH-.1,near[0][1]);down.target.position.set(near[0][0],0,near[0][1]);down.color.set(col);down.intensity=touch?0:14*Math.max(0,Math.min(1,((near[1]?.[2]??99)-near[0][2])/1.2))}
  const gs=[...guards].sort((a,b)=>Math.hypot(a.x-cam.position.x,a.z-cam.position.z)-Math.hypot(b.x-cam.position.x,b.z-cam.position.z));
  torch.forEach((l,n)=>{const g=gs[n];if(!g)return l.intensity=0;const sn=Math.sin(g.a),cs=Math.cos(g.a),hx=g.x-cs*.22+sn*.5,hz=g.z+sn*.22+cs*.5;l.position.set(hx,1.12,hz);l.target.position.set(g.x+sn*6,.45,g.z+cs*6);l.intensity=opaque(Math.floor(hx/C),Math.floor(hz/C))?0:34;l.color.set(g.mode==='chase'?'#ffd0c8':'#fff1cc')})}
 function draw(dt=.016){
  for(const g of guards){g.p.g.position.set(g.x,0,g.z);g.p.g.rotation.y=g.a;walk(g.p,dt,st==='play'?g.speed:0,g.mode==='chase');g.q2.visible=g.mode==='chase';g.q1.visible=!g.q2.visible&&(g.m>.12||g.mode==='go'||g.mode==='look');
   cone(g.cone,g.x,g.z,g.a,L.fov,L.see,.025);g.cone.material.color.set(g.mode==='chase'?'#ff2040':g.m>.12||g.mode==='go'?'#ff7a10':'#ffc860');g.cone.material.opacity=g.mode==='chase'?.24:.075+g.m*.18}
  for(const c of cams){c.head.rotation.set(.55,c.a,0,'YXZ');cone(c.cone,c.x,c.z,c.a,.36,6.5,.035);c.cone.material.color.set(c.cool>0||c.m>.4?'#ff2040':'#4ac8ff');c.cone.material.opacity=c.cool>0?.04:.09+c.m*.3;c.led.visible=Math.sin(clock*6)>0}
  for(const s of safes)if(s.open&&s.door.rotation.y>-1.9)s.door.rotation.y=Math.max(-1.9,s.door.rotation.y-dt*2.2*(1.05+s.door.rotation.y*.4));
  if(exitRing){exitRing.sign.visible=got>=L.need;exitRing.sign.position.y=2.15+Math.sin(clock*3)*.04}
  red.style.opacity=alarmT>0?.25+Math.sin(clock*9)*.2:Math.max(0,...guards.map(g=>g.mode==='chase'?.3:g.m*.25),...cams.map(c=>c.m*.25));
  // дохиоллын улаан анивчаа
  if(alarmT>0){hemi.color.setRGB(1,.25+.2*Math.sin(clock*9),.25)}else hemi.color.set('#9aa6cc');
  // аль талаас харагдаж байгааг заах сум
  let w=null,wm=.04;if(st==='play'){for(const g of guards){const m=g.mode==='chase'?1.1:g.m;if(m>wm){wm=m;w=g}}for(const c of cams)if(c.m>wm){wm=c.m;w=c}}
  dir.hidden=!w;if(w){dir.style.transform=`rotate(${-adiff(Math.atan2(w.x-P.x,w.z-P.z),P.a)*180/Math.PI}deg)`;dir.style.color=wm>=1?'#ff2040':wm>.5?'#ff7a10':'#ffd000'}
  safeBox.hidden=!mini;if(mini){q('.dial').style.background=`conic-gradient(from ${mini.z}deg,#3ce878 0 ${mini.w}deg,#1c2238 0)`;q('.needle').style.transform=`rotate(${miniAng}deg)`;q('.lock').textContent='🔓'.repeat(mini.prog)+'🔒'.repeat(4-mini.prog)}
  // камер = нүд
  dot0.hidden=st!=='play';if(hands)hands.visible=st==='play'&&!mini;
  if(st==='menu'){cam.position.set(start.x,1.75,start.z);cam.rotation.set(-.08,Math.sin(clock*.18)*1.2,0)}
  else{if(st==='caught'&&catcher){P.a+=adiff(Math.atan2(catcher.x-P.x,catcher.z-P.z),P.a)*Math.min(1,dt*8);P.pitch*=.85}
   eye+=((duck?1.02:1.62)-eye)*Math.min(1,dt*9);const amp=going?(running?.052:duck?.018:.028):0,side=going?Math.cos(bob)*amp*.5:0;if(!going)lean*=.9;
   cam.position.set(P.x-Math.cos(P.a)*side,eye+(going?Math.abs(Math.sin(bob))*amp*1.4-amp*.7:Math.sin(clock*1.7)*.006),P.z+Math.sin(P.a)*side);cam.rotation.set(P.pitch+Math.sin(clock*1.7)*.0025,P.a+Math.PI,-lean*.016+(going?Math.cos(bob)*amp*.12:0));
   {const base=cam.aspect<1?82:70,want=base+(running?5:0);if(Math.abs(cam.fov-want)>.1){cam.fov+=(want-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix()}}
   if(hands){const x=cam.aspect<1?.08:.16;hands.children.forEach((a,i)=>a.position.x=i?x:-x)}
   if(hands){hands.position.set(going?Math.cos(bob)*(running?.022:.01):0,(going?Math.abs(Math.sin(bob))*(running?.026:.012):Math.sin(clock*1.7)*.0035)-(running?.02:0),0);hands.rotation.set(going&&running?Math.sin(bob*2)*.04:0,0,lean*.03)}}
  mm.hidden=st!=='play';if(st==='play'&&frameN++%5===0)minimap();relight();ren.render(scene,cam)}
 // ── удирдлага ──
 const joyEnd=()=>{move=null;joy.hidden=true};
 const onLock=()=>{if(document.pointerLockElement===cv){locked=true;paused=false;msg.textContent='';msgT=0}else if(locked){locked=false;if(st==='play'){paused=true;for(const k in keys)keys[k]=false;msg.textContent='⏸️ Түр зогслоо. Дэлгэц дээр дарж үргэлжлүүл';msgT=0}}};
 const lock=()=>{if(!touch)try{cv.requestPointerLock?.()?.catch?.(()=>{})}catch(e){}},unlock=()=>{if(document.pointerLockElement===cv)document.exitPointerLock();look=null;joyEnd();runBtn=false;q('.run').classList.remove('on')};
 const turn=(dx,dy,k)=>{if(st!=='play')return;P.a-=dx*k;P.pitch=Math.max(-1,Math.min(1,P.pitch-dy*k))};
 const onMouse=e=>{if(document.pointerLockElement===cv)turn(e.movementX,e.movementY,.0023)};
 const onKey=e=>{const k=e.code,down=e.type==='keydown';if(st!=='play'&&down)return;if(!/^(Key[WASDEQC]|Space|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(k))return;e.preventDefault();keys[k]=down;if(down&&!e.repeat){if(k==='KeyE'||k==='Space')interact();if(k==='KeyQ')toss();if(k==='KeyC')setDuck(!duck)}};
 const onBlur=()=>{for(const k in keys)keys[k]=false;unlock()};
 cv.onpointerdown=e=>{e.preventDefault();if(st!=='play')return;if(e.pointerType==='mouse'){if(document.pointerLockElement===cv){if(mini)tap();return}lock();look={id:e.pointerId,x:e.clientX,y:e.clientY};return}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(e.clientX<innerWidth*.45&&!move){move={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};joy.hidden=false;joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px';joy.firstChild.style.transform=''}else if(!look)look={id:e.pointerId,x:e.clientX,y:e.clientY}};
 cv.onpointermove=e=>{if(move&&e.pointerId===move.id){let x=e.clientX-move.x,y=e.clientY-move.y;const m=Math.min(1,48/(Math.hypot(x,y)||1));x*=m;y*=m;move.dx=x/48;move.dy=y/48;joy.firstChild.style.transform=`translate(${x}px,${y}px)`}else if(look&&e.pointerId===look.id&&!document.pointerLockElement){turn(e.clientX-look.x,e.clientY-look.y,.0065);look.x=e.clientX;look.y=e.clientY}};
 cv.onpointerup=cv.onpointercancel=e=>{if(move&&e.pointerId===move.id)joyEnd();if(look&&e.pointerId===look.id)look=null};cv.oncontextmenu=e=>e.preventDefault();
 const rb=q('.run');rb.onpointerdown=e=>{e.preventDefault();runBtn=!runBtn;if(runBtn)setDuck(false);rb.classList.toggle('on',runBtn)};
 q('.duck').onpointerdown=e=>{e.preventDefault();setDuck(!duck);if(duck){runBtn=false;rb.classList.remove('on')}};
 q('.toss').onpointerdown=e=>{e.preventDefault();toss()};use.onpointerdown=e=>{e.preventDefault();interact()};
 const size=()=>{const w=el.clientWidth,h=el.clientHeight;ren.setPixelRatio(Math.min(q0>2?.7:q0?1:1.5,devicePixelRatio||1));ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?82:70;cam.updateProjectionMatrix()};
 let over=false;
 function quit(){if(over)return;over=true;clearInterval(watch);removeEventListener('keydown',onKey);removeEventListener('keyup',onKey);removeEventListener('blur',onBlur);removeEventListener('resize',size);removeEventListener('mousemove',onMouse);document.removeEventListener('pointerlockchange',onLock);unlock();au.close();ren.dispose();ren.forceContextLoss?.();el.remove()}
 q('.x').onclick=()=>{quit();$('back').click()};q('.snd').onclick=e=>{e.currentTarget.textContent=sndToggle()?'🔊':'🔇'};
 const watch=setInterval(()=>{if($('mini').hidden||$('home').hidden)quit()},300);
 addEventListener('keydown',onKey);addEventListener('keyup',onKey);addEventListener('blur',onBlur);addEventListener('resize',size);addEventListener('mousemove',onMouse);document.addEventListener('pointerlockchange',onLock);size();snd.music();
 menu();
 el.sim={duck:setDuck,clear,step,draw,begin,interact,tap,toss,shop,menu,P,LV,save,route,cell,walkable,guards:()=>guards,cams:()=>cams,lasers:()=>lasers,loots:()=>loots,safes:()=>safes,start:()=>start,mini:()=>mini,angle:a=>{if(a!==undefined)miniAng=a;return miniAng},grid:()=>grid,state:()=>({st,got,total,time,coins,spotted,alarmT,copT,duck}),run:s=>{for(let i=0;i<s*60;i++)step(1/60)}};
 let last=performance.now(),slow=0,cnt=0;
 const adapt=ms=>{if(st!=='play'||ms>500)return;slow+=ms;if(++cnt<90)return;const avg=slow/cnt;slow=cnt=0;if(avg<34||q0>=3)return;q0++;if(q0===2){for(const l of[...torch,down])l.castShadow=false}else{ren.setPixelRatio(Math.min(devicePixelRatio||1,q0===1?1:.7));ren.setSize(el.clientWidth,el.clientHeight,false)}};
 (function frame(now=last){if(over)return;requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,now-last)/1000);adapt(now-last);last=now;if(window.FX_HOLD)return;step(dt);draw(dt)})()}
document.body.insertAdjacentHTML('beforeend','<button type="button" id="g18" hidden></button>');
$('g18').onclick=()=>{view('mini');say('');$('mb').innerHTML='';$('mr').onclick=load;load()};
})();
