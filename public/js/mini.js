// Жижиг тоглоомуудын нийтлэг хэсэг
const rnd=n=>Math.floor(Math.random()*n),say=t=>$('mt').textContent=t;
// чиглэлтэй тоглоомд (могой, 2048): гар, товч, хуруугаар чирэх
let steer=null;
const turn=(dx,dy)=>{if(steer&&!$('mini').hidden&&!$('home').hidden)steer(dx,dy)};
const DIRS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
addEventListener('keydown',e=>{const d=DIRS[e.key];if(d&&steer&&!$('mini').hidden&&!$('home').hidden){e.preventDefault();turn(...d)}});
function board2d(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.style.cssText=`width:100%;max-width:min(520px,max(250px,calc((100vh - 250px)*${w/h})));justify-self:center;border-radius:12px;touch-action:none`;
 let s;c.onpointerdown=e=>{s=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.max(Math.abs(x),Math.abs(y))<24)return;s=null;Math.abs(x)>Math.abs(y)?turn(Math.sign(x),0):turn(0,Math.sign(y))};c.onpointerup=()=>s=null;
 $('mb').style.gridTemplateColumns='1fr';$('mb').innerHTML='';$('mb').append(c);return c}
function pad(){const p=document.createElement('div');p.style.cssText='display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center';
 for(const[t,d,col,row]of[['▲',[0,-1],2,1],['◀',[-1,0],1,2],['▼',[0,1],2,2],['▶',[1,0],3,2]]){const b=document.createElement('button');b.type='button';b.className='buy';b.textContent=t;b.style.cssText=`min-width:0;height:52px;grid-column:${col};grid-row:${row};touch-action:manipulation`;b.onclick=()=>turn(...d);p.append(b)}$('mb').append(p)}
function tiles(cols,list){steer=null;$('mb').style.gridTemplateColumns=`repeat(${cols},1fr)`;$('mb').innerHTML='';return list.map((t,i)=>{const b=document.createElement('button');b.className='buy';b.style.cssText='min-width:0;min-height:64px;font-size:24px';b.textContent=t;$('mb').append(b);return b})}
const mini=f=>{const run=()=>{view('mini');steer=null;f()};$('mr').onclick=run;run()};
