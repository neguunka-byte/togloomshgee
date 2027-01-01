// 🎵 Дуу, хөгжим: бүгдийг код өөрөө тоглуулна (файл татахгүй). Аянууд нь өөрсдийн зохиол, таван дууны эгшигтэй.
// snd.play('hit') эффект · snd.music('isle') ая · snd.music() зогсоох · shSound=false бол чимээгүй
function sndKit(a,out){ // a = AudioContext (эсвэл OfflineAudioContext)
 const nb=a.createBuffer(1,a.sampleRate*1.5,a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 // цуурай
 const ir=a.createBuffer(2,a.sampleRate*1.8,a.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2)}
 const rev=a.createConvolver();rev.buffer=ir;const wet=a.createGain();wet.gain.value=.5;rev.connect(wet).connect(out);
 const end=(g,to,r)=>{g.connect(to||out);if(r){const s=a.createGain();s.gain.value=r;g.connect(s).connect(rev)}};
 // нэг эгшиг: f→to давтамж, d урт, v чанга
 const tone=(t,f,to,d,type='sine',v=.1,{at=.004,r=.15,bus,lp,vib,pan}={})=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=o;
  if(lp){const l=a.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(lp,t);l.frequency.exponentialRampToValueAtTime(Math.max(200,lp*.4),t+d);n.connect(l);n=l}n.connect(g);
  if(vib){const w=a.createOscillator(),wg=a.createGain();w.frequency.value=5.6;wg.gain.setValueAtTime(0,t);wg.gain.linearRampToValueAtTime(f*vib,t+Math.min(.35,d*.5));w.connect(wg).connect(o.frequency);w.start(t);w.stop(t+d)}
  let z=g;if(pan){z=a.createStereoPanner();z.pan.value=pan;g.connect(z)}end(z,bus,r);o.start(t);o.stop(t+d+.02)};
 const hiss=(t,f,to,d,v=.1,{q=1,type='bandpass',at=.004,r=.15,bus}={})=>{const s=a.createBufferSource(),l=a.createBiquadFilter(),g=a.createGain();s.buffer=nb;s.loop=true;l.type=type;l.Q.value=q;l.frequency.setValueAtTime(f,t);l.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l).connect(g);end(g,bus,r);s.start(t,Math.random());s.stop(t+d+.02)};
 const arp=(t,list,gap,d,type,v,o)=>list.forEach((f,i)=>tone(t+i*gap,f,f,d,type,v,o));
 const FX={
  click:t=>{tone(t,620,900,.07,'triangle',.16);hiss(t,2500,1200,.03,.08)},
  pick:t=>{hiss(t,500,3200,.25,.16,{at:.1});arp(t+.08,[392,523,659,784],.055,.32,'triangle',.13,{r:.5});tone(t,130,65,.3,'sine',.3)},
  start:t=>{arp(t,[523,659,784,1047,1319],.07,.5,'triangle',.14,{r:.6});tone(t,98,49,.5,'sine',.35);hiss(t,800,6000,.6,.1,{at:.3})},
  punch:t=>hiss(t,500,1900,.13,.2,{at:.05,q:.8}),
  hit:t=>{tone(t,190,62,.13,'sine',.5);hiss(t,1900,500,.09,.3,{q:.6});tone(t,320,120,.06,'square',.06)},
  crit:t=>{tone(t,150,38,.28,'sine',.65);hiss(t,2600,300,.22,.38,{q:.5});tone(t,900,220,.14,'sawtooth',.07)},
  hurt:t=>{tone(t,230,85,.2,'triangle',.3,{lp:900});hiss(t,700,250,.14,.2)},
  jump:t=>{tone(t,250,620,.17,'sine',.16);hiss(t,700,1700,.12,.07)},
  jump2:t=>{tone(t,380,980,.2,'sine',.16);hiss(t,900,3000,.2,.14)},
  land:t=>{tone(t,110,48,.12,'sine',.3);hiss(t,480,160,.14,.16)},
  step:t=>hiss(t,380+Math.random()*160,190,.06,.07,{r:0}),
  orb:t=>{const f=[784,880,1047,1175,1319][Math.random()*5|0];tone(t,f,f*1.5,.14,'sine',.09,{r:.3})},
  coin:t=>{tone(t,988,988,.08,'square',.05);tone(t+.07,1319,1319,.3,'square',.05,{r:.4})},
  die:t=>{tone(t,360,60,.35,'triangle',.22);hiss(t,1500,200,.35,.28,{q:.5});arp(t+.05,[659,880],.06,.2,'sine',.08)},
  boss:t=>{tone(t,70,30,1.2,'sine',.45);hiss(t,900,60,1.2,.34,{q:.4,type:'lowpass',r:.6});arp(t+.3,[392,523,659,784,1047],.1,.7,'triangle',.14,{r:.7})},
  quest:t=>{arp(t,[523,659,784],.1,.28,'triangle',.18,{r:.5});arp(t+.32,[1047,1319,1568],.02,.9,'triangle',.11,{r:.7});tone(t+.32,131,131,.7,'sine',.25)},
  level:t=>{arp(t,[392,494,587,784,988,1175,1568],.06,.55,'triangle',.14,{r:.6});tone(t,98,196,.6,'sawtooth',.07,{lp:1200});hiss(t,600,8000,.8,.12,{at:.5,r:.5})},
  down:t=>{arp(t,[392,330,262,196],.16,.4,'triangle',.18,{r:.5});tone(t,120,40,.9,'sine',.4)},
  // жижиг тоглоомууд
  eat:t=>{hiss(t,1400,500,.06,.22,{q:1.5});tone(t,420,880,.12,'triangle',.2);arp(t+.06,[784,1047],.06,.22,'sine',.12,{r:.3})},
  crash:t=>{tone(t,170,45,.4,'sine',.5);hiss(t,1800,200,.35,.36,{q:.5});arp(t+.12,[330,262,196],.11,.28,'triangle',.13,{r:.4})},
  flap:t=>{hiss(t,500,1500,.1,.16,{at:.03});tone(t,330,560,.11,'sine',.12)},
  ding:t=>{tone(t,1047,1047,.25,'triangle',.13,{r:.4});tone(t+.07,1568,1568,.3,'sine',.09,{r:.4})},
  brick:(t,n=0)=>{const f=hz(523,PENTA,n%12);tone(t,f,f,.2,'triangle',.17,{r:.35});hiss(t,2600,700,.08,.2,{q:.8})},
  bounce:t=>{tone(t,300,420,.09,'triangle',.2);tone(t,120,70,.08,'sine',.25)},
  bonk:t=>{tone(t,260,90,.16,'sine',.5);hiss(t,900,300,.08,.28);tone(t+.04,700,1200,.12,'triangle',.1)},
  peek:t=>tone(t,300,520,.07,'sine',.06,{r:.1}),
  tick:t=>tone(t,1200,1200,.04,'square',.035,{r:.05}),
  flip:t=>{hiss(t,900,2600,.08,.13,{at:.03});tone(t+.03,520,640,.06,'triangle',.08)},
  put:t=>{tone(t,210,120,.1,'triangle',.3);hiss(t,1500,600,.05,.16)},
  bow:t=>{tone(t,420,150,.09,'sawtooth',.06,{lp:1600});hiss(t,2600,1100,.1,.1)},
  cannon:t=>{tone(t,130,36,.3,'sine',.42);hiss(t,900,120,.25,.28,{q:.4})},
  freeze:t=>arp(t,[1568,2093,2637],.025,.16,'sine',.045,{r:.4}),
  build:t=>{for(const i of[0,.09]){tone(t+i,190,95,.1,'triangle',.32);hiss(t+i,1900,800,.05,.2)}arp(t+.16,[523,784],.06,.25,'triangle',.11,{r:.4})},
  up:t=>{arp(t,[523,659,784,1047],.05,.28,'triangle',.13,{r:.4});hiss(t,800,5000,.3,.07,{at:.15})},
  sword:t=>{tone(t,2200,1500,.16,'triangle',.07,{r:.3});hiss(t,4200,1800,.1,.2,{q:2});tone(t,180,70,.1,'sine',.35)},
  shield:t=>{tone(t,820,610,.18,'square',.05,{r:.4});tone(t,1330,1210,.22,'triangle',.07,{r:.4});hiss(t,3000,1400,.06,.16)},
  horn:t=>{for(const[i,f]of[[0,196],[.2,294]])tone(t+i,f*.98,f,.42,'sawtooth',.1,{at:.05,lp:1500,r:.5})},
  // буу: x=[давтамж, урт, чанга] — нам тусам хүнд
  gun:(t,[f,d,v]=[560,.08,1])=>{const k=d>.18?1.5:1,l=d*(f<400?2.2:f>1000?2.6:1.5);hiss(t,f<400?1800:3600,f<400?140:260,l,.42*v*k,{q:.35,type:'lowpass',at:.001,r:.3*k});tone(t,f<400?170:230,38,l*.9,'sine',.5*v*k,{at:.001,r:.1});hiss(t,6500,2500,.018,.3*v,{q:.5,at:.001});if(d>.18)hiss(t+.04,700,120,.6,.12*v,{q:.3,type:'lowpass',r:.9})},
  clip:t=>{for(const[i,f]of[[0,900],[.16,620],[.3,1300]]){hiss(t+i,f*3,f,.035,.2,{q:2});tone(t+i,f,f*.6,.03,'square',.03)}},
  no:t=>{tone(t,200,160,.12,'square',.05);tone(t+.1,160,120,.14,'square',.05)},
  // чадварууд: i = 0,1,2 (хүчтэй болох тусам гүн)
  fire:(t,i=0)=>{hiss(t,300,1500-i*300,.35+i*.3,.4+i*.1,{q:.5,at:.05,r:.3});tone(t,150-i*30,45,.4+i*.35,'sawtooth',.14,{lp:600});for(let k=0;k<5+i*3;k++)hiss(t+.05+Math.random()*.4,2500,1200,.03,.12)},
  ice:(t,i=0)=>{arp(t,[1568,2093,2637,3136,2349].slice(0,3+i),.035,.45,'sine',.09,{r:.8});hiss(t,5200,8500,.3+i*.2,.13,{q:3,r:.5});tone(t,330,110,.3,'triangle',.16)},
  bolt:(t,i=0)=>{for(let k=0;k<5+i*3;k++)tone(t+k*.028,1800-Math.random()*1300,90+Math.random()*200,.05,'sawtooth',.1);hiss(t,6000,700,.3+i*.25,.36,{q:.4,r:.4});tone(t+.05,80,34,.4+i*.4,'sine',.4)},
  wind:(t,i=0)=>{hiss(t,400,2600,.3+i*.35,.36,{q:2.5,at:.14,r:.4});hiss(t+.1,1700,350,.35+i*.4,.26,{q:3,at:.1,r:.4});tone(t,520,1040,.25,'sine',.06,{r:.5})},
  grav:(t,i=0)=>{tone(t,420-i*90,40,.45+i*.6,'sine',.4);tone(t,213-i*40,34,.5+i*.7,'sawtooth',.09,{lp:500});hiss(t,3000,180,.4+i*.55,.28,{q:3,at:.2,r:.4});arp(t+.05,[784,587,392],.05,.3,'sine',.07,{r:.6})},
  boom:(t,i=1)=>{tone(t,120,28,.5+i*.3,'sine',.42);hiss(t,1600,70,.5+i*.3,.34,{type:'lowpass',q:.5,r:.5})}};
 // ── ая: 16-ийн алхам бүрт эгшиг. Тоо = гаммын шат (0=үндсэн), . = үргэлжлэл, - = чимээгүй ──
 const PENTA=[0,2,4,7,9],MINOR=[0,3,5,7,10],hz=(root,sc,d)=>root*2**(Math.floor(d/5)+sc[(d%5+5)%5]/12);
 const S=s=>s.trim().split(/\s+/);
 const TUNE={
  // хөгжилтэй хурдан тоглоомууд (могой, шувуу, мэнгэ...)
  play:{bpm:124,root:329.63,sc:PENTA,lead:S('4 . 5 4 2 . 4 . 7 . . . 5 . 4 . 2 . 4 2 0 . 2 . 4 . . . - - - - 4 . 5 4 2 . 4 . 7 . 9 . 10 . 9 . 7 . 5 4 5 . 4 2 0 . . . - - - -'),bass:[0,-1,-2,0],pl:S('0 4 2 4 5 4 2 4'),drum:['k.h.s.h.k.k.s.hh']},
  // бодох тоглоомууд: намуухан
  calm:{bpm:92,root:261.63,sc:PENTA,lead:S('2 . . . 4 . 5 . 7 . . . . . - - 5 . 4 . 2 . 4 . 2 . . . . . - - 0 . . . 2 . 4 . 5 . . . 4 . 2 . 4 . 2 . 0 . . . . . . . - - - -'),bass:[0,-2,-1,-3],pl:S('0 4 5 7 4 7 5 4'),drum:['k.....h.s.....h.'],soft:1},
  // цайз, PvP: дайны хүрд
  march:{bpm:104,root:220,sc:PENTA,lead:S('0 . . 0 2 . 4 . 5 . . . 4 . . . 2 . . 2 4 . 2 . 0 . . . - - - - 4 . . 4 5 . 7 . 9 . . . 7 . 5 . 4 . 2 . 4 . 5 . 2 . 0 . . . - -'),bass:[0,0,-1,-2],pl:S('0 2 0 4 0 2 5 4'),drum:['k..kk.s.k.k.s.ss']},
  // баатар сонгох: дөлгөөн, дулаан
  hall:{bpm:84,root:293.66,sc:PENTA,lead:S('4 . . 5 7 . 5 4 2 . . . 4 . 2 . 0 . . 2 4 . 2 0 -1 . . . - - - - 2 . . 4 5 . 7 9 7 . . . 5 . 4 . 5 . 4 . 2 . 0 2 0 . . . - - - -'),bass:[0,-2,-3,-1],pl:S('0 2 4 5 7 5 4 2'),drum:['k...h...s...h...'],soft:1},
  // арлаар аялах: морин давхиа
  isle:{bpm:112,root:293.66,sc:PENTA,lead:S('0 . 2 4 . 2 4 5 7 . . 5 4 . . . 5 . 7 5 4 . 2 0 2 . . . - - - - 0 . 2 4 . 5 7 9 10 . . 9 7 . . . 9 . 7 5 . 4 2 4 0 . . . - - - - 7 . . . 9 . 7 5 4 . . . 5 . 4 2 0 . . . 2 . 4 5 4 . . . - - - - 7 . . . 9 . 10 . 12 . 10 9 7 . . . 5 . 4 2 4 . 2 . 0 . . . - - - -'),bass:[0,0,-2,-3,0,-2,-1,0],pl:S('0 - 4 5 2 - 5 4'),drum:['k..hk.h.s..hk.hh']},
  // хаадтай тулалдах
  boss:{bpm:138,root:220,sc:MINOR,lead:S('0 . 0 2 3 . 2 0 5 . . . 4 . 3 . 4 . 4 3 2 . 3 2 0 . . . - - - - 0 . 0 2 3 . 4 5 7 . . . 5 . 4 . 5 . 4 3 2 . 1 . 0 . . . - - - -'),bass:[0,0,-2,-1],pl:S('0 0 5 0 3 0 4 2'),drum:['k.hkk.h.s.hkk.hs']}};
 const khuur=(t,f,d,v,bus)=>{tone(t,f*.985,f,d,'sawtooth',v,{at:.05,lp:2300,vib:.007,r:.45,bus});tone(t,f*2,f*2,d*.9,'triangle',v*.35,{at:.06,vib:.006,r:.3,bus})};
 const pluck=(t,f,v,bus,pan)=>{tone(t,f,f,.42,'triangle',v,{r:.3,bus,pan});tone(t,f*3,f*3,.1,'sine',v*.3,{r:.1,bus,pan})};
 const drum=(t,c,v,bus)=>{if(c==='k'){tone(t,125,44,.24,'sine',v,{bus,r:.05})}else if(c==='s'){tone(t,210,110,.12,'triangle',v*.5,{bus});hiss(t,1900,900,.13,v*.42,{q:.7,bus})}else if(c==='h')hiss(t,7000,8500,.045,v*.2,{type:'highpass',bus,r:0})};
 // нэг алхам тоглуулна
 function step(name,n,t,bus,heat=0){const M=TUNE[name],b=15/M.bpm,L=M.lead,i=n%L.length,x=L[i],bar=Math.floor(n/16),k=n%16,rep=Math.floor(n/L.length)%4,quiet=rep===3&&!M.soft&&name!=='boss';
  if(x!=='.'&&x!=='-'&&!quiet){let d=1;while(L[(i+d)%L.length]==='.'&&d<16)d++;khuur(t,hz(M.root*(rep===2?.5:1),M.sc,+x),b*d*1.05,M.soft?.06:.065,bus)}
  const bs=M.bass[bar%M.bass.length];if(k%4===0||(!M.soft&&k%8===6))tone(t,hz(M.root/4,M.sc,bs+(k===12?2:0)),hz(M.root/4,M.sc,bs+(k===12?2:0)),b*3.4,'triangle',.17,{lp:700,bus,r:.05});
  if(k%2===0){const p=M.pl[(k/2)%M.pl.length];if(p!=='-')pluck(t,hz(M.root*(quiet?2:1),M.sc,+p+bs),(M.soft?.05:.042)*(k%4?.75:1),bus,k%4?.45:-.45)}
  if(k===0)for(const j of[0,2,4])tone(t,hz(M.root/2,M.sc,bs+j),hz(M.root/2,M.sc,bs+j),b*16,'sawtooth',.011,{at:b*4,lp:900,bus,r:.6});
  drum(t,M.drum[0][k],(M.soft?.16:.3)*(name==='isle'?.55+heat*.6:1),bus);if(heat>.5&&name==='isle'&&k%8===4)drum(t,'s',.2,bus)}
 return{play(n,t,x){FX[n]?.(t,x)},step,len:n=>15/TUNE[n].bpm,has:n=>n in TUNE}}
const snd=(()=>{let vol=.8,kit,mus,master,cur=null,n=0,next=0,heat=0,last={};
 const wake=()=>{try{shAudio||=new AudioContext();if(shAudio.state==='suspended')shAudio.resume();if(!kit){const c=shAudio.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;master=shAudio.createGain();master.gain.value=1.1;const lim=shAudio.createDynamicsCompressor();lim.threshold.value=-5;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;master.connect(c).connect(lim).connect(shAudio.destination);kit=sndKit(shAudio,master);mus=shAudio.createGain();mus.gain.value=vol;mus.connect(master)}return true}catch(e){return false}};
 addEventListener('pointerdown',()=>{if(kit||cur)wake()},true);addEventListener('keydown',()=>{if(kit||cur)wake()},true);
 setInterval(()=>{if(!cur||!shSound||document.hidden||!wake()||shAudio.state!=='running')return;const t=shAudio.currentTime;if(next<t)next=t+.06;while(next<t+.22){kit.step(cur,n++,next,mus,heat);next+=kit.len(cur)}},70);
 return{
  // ижил дуу давхардаж чихрэхээс сэргийлнэ (gap секунд)
  play(name,x,gap=.045){if(!shSound||document.hidden||!wake())return;const t=shAudio.currentTime;window.sndLog?.push([name,x]);if(t-(last[name]??-9)<gap)return;last[name]=t;kit.play(name,t+.002,x)},
  music(name=null){this.vol();if(name===cur)return;cur=name;n=0;next=0;if(name&&shSound)wake()},
  vol(v=.8){vol=v;if(mus)mus.gain.value=v},
  heat(v){heat=v},get now(){return cur}}})();
// дуу хаасныг дараагийн удаа санана
try{if(localStorage.getItem('snd')==='0')shSound=false}catch(e){}
const sndToggle=()=>{shSound=!shSound;try{localStorage.setItem('snd',shSound?'1':'0')}catch(e){}if(shSound)snd.play('click');return shSound};

// Mongol-D-ийн энгийн дуунуудыг (beep) жинхэнэ мэт дуугаар солино
{const old=beep;beep=(f,to,d,type='square',v=.05)=>{const k=Math.min(1,v/.05);
 if(f===1400&&type==='sawtooth')return snd.play('punch');if(f===500&&to===180)return snd.play('clip');if(f===140&&to===70)return snd.play('hurt');if(f===160&&to===40)return snd.play('die');if(f===120&&to===25)return snd.play('boss');if(f===260&&to===620)return snd.play('jump');if(f===500&&type==='sine')return snd.play('quest');
 if(type==='triangle'&&v>=.1)return snd.play(to>f?'level':'down');
 if((type==='square'||type==='sawtooth')&&to<f*.35&&f!==900)return snd.play('gun',[f,d,k],.03);
 old(f,to,d,type,v)}}
