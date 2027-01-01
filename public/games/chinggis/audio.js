// Sound effects are synthesised here, except the horse's neigh (sfx/neigh.mp3); narration plays files from voice/<lang>/<chapter>.mp3
const Snd=(()=>{
let C,out,fxG,muG,wxG,nz,rainG,windG,on=true,mus=true,timer=0,duck=1;
const dst=()=>fxG;
function init(c){if(C)return;C=c||new (window.AudioContext||window.webkitAudioContext)();
 const lim=C.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=6;out=C.createGain();out.gain.value=on?.9:0;out.connect(lim).connect(C.destination);
 const rv=C.createConvolver(),L=C.sampleRate*2.4|0,b=C.createBuffer(2,L,C.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}rv.buffer=b;
 const wet=C.createGain();wet.gain.value=.22;rv.connect(wet).connect(out);
 const bus=v=>{const g=C.createGain();g.gain.value=v;g.connect(out);g.connect(rv);return g};fxG=bus(.8);muG=C.createGain();muG.gain.value=mus?.62:0;muG.connect(lim);wxG=C.createGain();wxG.gain.value=.6;wxG.connect(out);
 fetch('sfx/neigh.mp3').then(r=>r.arrayBuffer()).then(b=>C.decodeAudioData(b)).then(b=>{whinny=b}).catch(()=>{});
 const n=C.sampleRate*3;nz=C.createBuffer(1,n,C.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const loop=(type,f,q)=>{const s=C.createBufferSource();s.buffer=nz;s.loop=true;const fl=C.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=C.createGain();g.gain.value=0;s.connect(fl).connect(g).connect(wxG);s.start();return[g,fl]};
 rainG=loop('highpass',2600,.3)[0];const w=loop('bandpass',380,1.4);windG=w[0];const lf=C.createOscillator(),lg=C.createGain();lf.frequency.value=.13;lg.gain.value=170;lf.connect(lg).connect(w[1].frequency);lf.start();}
const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function noise(t,type,f,q,v,a,d,f2,to){const s=C.createBufferSource();s.buffer=nz;const fl=C.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+d);fl.Q.value=q;const g=C.createGain();env(g,t,a,v,d);s.connect(fl).connect(g).connect(to||dst());s.start(t,Math.random()*1.5);s.stop(t+a+d+.05)}
function tone(t,type,f,v,a,d,f2,to){const o=C.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d);const g=C.createGain();env(g,t,a,v,d);o.connect(g).connect(to||dst());o.start(t);o.stop(t+a+d+.05)}
// plucked string, like a shudarga
const pluck=(t,f,v,to)=>{tone(t,'triangle',f,v,.004,.7,0,to);tone(t,'sawtooth',f*2,v*.16,.003,.18,0,to);noise(t,'bandpass',f*3,3,v*.3,.001,.04,0,to)};
// bowed string, like a horse-head fiddle
function bow(t,f,len,v,to){const g=C.createGain(),lp=C.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*5;const body=C.createBiquadFilter();body.type='peaking';body.frequency.value=520;body.gain.value=7;const vb=C.createOscillator(),vg=C.createGain();vb.frequency.value=5.2;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.011,t+Math.min(.7,len*.5));vb.connect(vg);
 for(const k of[1,1.004]){const o=C.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*k*.965,t);o.frequency.linearRampToValueAtTime(f*k,t+.09);vg.connect(o.frequency);o.connect(lp);o.start(t);o.stop(t+len+.3)}
 vb.start(t);vb.stop(t+len+.3);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.14);g.gain.setValueAtTime(v,t+Math.max(.15,len-.12));g.gain.linearRampToValueAtTime(.0001,t+len+.25);lp.connect(body).connect(g).connect(to||dst())}
// steel ringing: partials of a struck bar
const ring=(t,v,g)=>{for(const[f,a,d]of[[1870,1,.9],[2930,.7,.7],[4410,.5,.5],[6220,.32,.34],[8300,.2,.2]]){tone(t,'sine',f*(1+Math.random()*.006),g*a*v,.002,d)}};
const drum=(t,v=.9,f=92)=>{tone(t,'sine',f,v,.003,.42,f*.45);noise(t,'lowpass',420,.7,v*.5,.002,.07)};
const hoof=(t,v)=>{noise(t,'bandpass',300+Math.random()*120,2.2,v*1.6,.002,.07);tone(t,'sine',118,v*.8,.002,.08,58)};
// real horse: "horse's whinny" by Kubuzz, freesound.org/s/347036, CC0. Slightly lowered for a big stallion, with an echo over the steppe
let whinny=null;
function neigh(t){if(!whinny)return;const s=C.createBufferSource(),g=C.createGain(),e=C.createDelay(1),eg=C.createGain(),lp=C.createBiquadFilter();s.buffer=whinny;s.playbackRate.value=.89+Math.random()*.06;g.gain.value=1.5;e.delayTime.value=.34;eg.gain.value=.24;lp.type='lowpass';lp.frequency.value=1700;s.connect(g).connect(dst());g.connect(e).connect(lp).connect(eg).connect(dst());s.start(t)}
function horn(t,f,len,v){for(const k of[1,2,3]){const o=C.createOscillator(),g=C.createGain(),lp=C.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*k*.94,t);o.frequency.linearRampToValueAtTime(f*k,t+.2);lp.type='lowpass';lp.frequency.setValueAtTime(280,t);lp.frequency.linearRampToValueAtTime(1150,t+.35);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v/k,t+.18);g.gain.setValueAtTime(v/k,t+len-.25);g.gain.linearRampToValueAtTime(.0001,t+len);o.connect(lp).connect(g).connect(dst());o.start(t);o.stop(t+len+.05)}}
const N=[146.8,174.6,196,220,261.6,293.7,349.2,392,440,523.3];
const fx={
 tap:t=>{pluck(t,440,.3)},open:t=>{noise(t,'bandpass',700,.8,.35,.12,.3,1900);pluck(t+.05,293.7,.3)},
 right:t=>{[3,5,6,7,8].forEach((n,i)=>pluck(t+i*.085,N[n],.42));drum(t,.6)},
 wrong:t=>{drum(t,.8,78);drum(t+.17,.6,62);tone(t,'triangle',185,.3,.01,.5,130)},
 whoosh:(t,v=1)=>{noise(t,'bandpass',320,.9,2.6*v,.09,.24,1900);noise(t+.05,'bandpass',1500,1.4,1.2*v,.06,.2,420)},
 draw:t=>{for(const[f,q,v]of[[3100,9,1.1],[4700,12,.8],[6900,14,.5]])noise(t,'bandpass',f*.72,q,v,.05,.26,f*1.25);ring(t+.2,1,.28)},
 sheath:t=>{for(const[f,q,v]of[[3600,9,.5],[5200,12,.34]])noise(t,'bandpass',f*1.2,q,v,.05,.24,f*.6);tone(t+.27,'triangle',240,.4,.002,.07,120);noise(t+.27,'bandpass',1300,2,.5,.002,.05)},
 cut:(t,v=1)=>{noise(t,'highpass',2300,.5,.6*v,.012,.15,5200);noise(t,'bandpass',800,1,.9*v,.02,.2,2600);ring(t+.02,v,.16);drum(t+.02,.75*v,86)},
 creak:t=>{noise(t,'bandpass',420,3,.35,.05,.16,240);hoof(t+.1,.5)},
 slam:(t,v=1)=>{tone(t,'sine',110,1.5*v,.003,.85,26);tone(t,'triangle',64,1*v,.003,.5,24);noise(t,'lowpass',900,.6,1.5*v,.003,.5,70);noise(t+.02,'bandpass',1700,.7,.5*v,.003,.12);for(let i=0;i<9;i++)noise(t+.16+Math.random()*.6,'bandpass',500+Math.random()*1700,3,.22*v,.003,.05)},
 blast:t=>{noise(t,'lowpass',2600,.6,1.3,.01,1.5,90);tone(t+.02,'sawtooth',170,.4,.01,.9,32);horn(t+.04,110,1.3,.2);horn(t+.04,164.8,1.3,.14);ring(t+.03,1,.3);drum(t+.28,.9,70);drum(t+.5,.7,64)},
 charge:t=>{[0,.2,.38,.53,.66,.77,.86].forEach((d,i)=>drum(t+d,.45+i*.09,76+i*5));noise(t,'bandpass',240,1.1,.6,.85,.1,2600);tone(t,'sawtooth',73.4,.2,.8,.15,146.8)},
 wind:t=>{for(let i=0;i<5;i++){noise(t+i*.235,'bandpass',420,1.2,2.2,.11,.17,1700);noise(t+i*.235+.1,'bandpass',2600,3,.25,.05,.1,1400)}noise(t,'lowpass',520,.8,.7,.35,.95)},
 hoofs:t=>{hoof(t,1.1);hoof(t+.09,.8)},
 gallop:(t,o=1.7)=>{for(let k=0;k<o/.34;k++)[0,.085,.17].forEach((d,i)=>hoof(t+k*.34+d,[.5,.42,.7][i]))},
 neigh,rear:t=>neigh(t+.06),
 flag:t=>{for(let i=0;i<5;i++)noise(t+i*.13,'bandpass',500+i*90,1,.34,.03,.09,900);tone(t,'sine',150,.7,.003,.14,70)},
 conquer:t=>{[0,.24,.48,.6,.72].forEach((d,i)=>drum(t+d,i==4?1.1:.7,i==4?80:100));horn(t+.72,146.8,1.5,.34);horn(t+.78,220,1.45,.2);[0,2,3,5,7,8].forEach((n,i)=>pluck(t+1.3+i*.1,N[n+1]||440,.32))},
 thunder:t=>{noise(t,'highpass',1300,.4,.9,.004,.13,0,wxG);noise(t+.03,'lowpass',520,.6,3,.03,2.8,55,wxG);noise(t+.5,'lowpass',170,.8,2.8,.25,2.6,45,wxG)}};
// steppe music (own composition, src/music.py): 'ride' at home and on horseback, 'story' while reading
const trk={};let want='ride';
async function song(n){want=n;if(!C||!mus)return;if(!trk[n]){const o=trk[n]={};o.p=(async()=>{const b=await C.decodeAudioData(await(await fetch(`music/${n}.mp3`)).arrayBuffer());const g=C.createGain(),q=C.createBufferSource();g.gain.value=0;q.buffer=b;q.loop=true;q.connect(g).connect(muG);q.start(C.currentTime+.05);o.g=g})();o.p.catch(()=>{delete trk[n]})}
 try{await trk[n].p}catch(e){return}for(const k in trk)if(trk[k].g)trk[k].g.gain.setTargetAtTime(k===want?1:0,C.currentTime,k===want?.5:.7)}
const ready=()=>C&&C.state==='running';
return{song,init,unlock(){init();if(C.state!=='running')C.resume();if(!timer){timer=1;song(want)}},
 play(n,...a){if(!on||!ready())return;fx[n](C.currentTime+.01,...a)},
 set(s,m){on=s;mus=m;if(!C)return;out.gain.setTargetAtTime(s?.9:0,C.currentTime,.05);if(m)song(want);muG.gain.setTargetAtTime(m?.62*duck:0,C.currentTime,.2)},
 duck(d){duck=d?.16:1;if(C){muG.gain.setTargetAtTime(mus?.62*duck:0,C.currentTime,.3);wxG.gain.setTargetAtTime(d?.18:.6,C.currentTime,.3)}},
 weather(r,w){if(ready()){rainG.gain.setTargetAtTime(r*.13,C.currentTime,.6);windG.gain.setTargetAtTime(w*.3,C.currentTime,.8)}},
 sleep(h){if(C)h?C.suspend():C.resume()},_fx:fx,_ctx:()=>C}})();

const Voice=(()=>{let a=null,q=[],cb=null,playing=false,idx=0,lang='',ch=-1;
const say=l=>window.speechSynthesis&&speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(l));
const mark=()=>cb&&cb(playing?idx:-1,playing);
const hush=()=>{if(a){a.onended=a.onerror=a.ontimeupdate=null;a.pause();a=null}if(window.speechSynthesis)speechSynthesis.cancel()};
function stop(){playing=false;hush();idx=0;Snd.duck(false);mark();lang='';ch=-1}
function run(){if(idx>=q.length){stop();return}playing=true;Snd.duck(true);mark();
 if(VOICE[lang]){const cu=VOICE[lang][ch];a=new Audio(`voice/${lang}/${ch+1}.mp3`);a.ontimeupdate=()=>{let i=0;while(i+1<cu.length&&a&&a.currentTime>=cu[i+1]-.1)i++;if(i!==idx){idx=i;mark()}};a.onended=stop;a.onerror=()=>{const f=cb;stop();f&&f(-2,false)};a.play().catch(()=>stop())}
 else{const v=say(lang),u=new SpeechSynthesisUtterance(q[idx]),my=idx;u.voice=v;u.lang=v.lang;u.rate=.92;u.onend=()=>{if(playing&&my===idx){idx++;run()}};speechSynthesis.speak(u)}}
return{can:l=>!!(VOICE[l]||say(l)),stop,on:()=>playing,
 toggle(l,c,ps,f){cb=f;if(playing){playing=false;Snd.duck(false);if(a)a.pause();else speechSynthesis.cancel();mark();return}
  if(l===lang&&c===ch){if(a){playing=true;Snd.duck(true);a.play();mark()}else run();return}
  hush();lang=l;ch=c;q=ps;idx=0;run()}}})();
if(window.speechSynthesis)speechSynthesis.getVoices();
