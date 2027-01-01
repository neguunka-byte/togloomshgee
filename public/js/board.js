// 🏆 Шилдэг жагсаалт: бүх тоглогчийн дунд
const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const me=k=>{let v=get(k);if(!v){v=rid();try{localStorage.setItem(k,v)}catch(e){}}return v};
async function send(){if(window.push&&get('acct'))push();const n=get('nick');if(!n)return;let pt=0;try{pt=JSON.parse(localStorage.getItem('ck:'+n.toLowerCase())).pt||0}catch(e){}
 await fetch('api/score',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:me('pid'),key:me('pkey'),name:n,ava:get('ava')||'🙂',pt})})}
let syncT;function sync(){clearTimeout(syncT);syncT=setTimeout(()=>send().catch(()=>{}),2000)}
function line(text,mine){const d=document.createElement('div');d.className='item';d.style.margin=0;if(mine)d.style.outline='3px solid var(--btn)';d.textContent=text;$('mb').append(d);return d}
// улсын туг (зураг) + нэр. Туг: flag-icons (MIT). Windows emoji туг зурдаггүй тул зураг ашиглана
function land(d,cc){if(!cc)return;let n=cc;try{n=cc==='MN'?'Монгол':new Intl.DisplayNames(['mn','en'],{type:'region'}).of(cc)}catch(e){}
 const i=document.createElement('img');i.src=`https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/${cc.toLowerCase()}.svg`;i.alt='';i.title=n;i.style.cssText='width:24px;height:18px;border-radius:3px;vertical-align:-3px;margin:0 6px 0 2px;box-shadow:0 0 0 1px #0002';i.onerror=()=>i.remove();
 d.append(' · ',i,n===cc?'':n)}
document.head.insertAdjacentHTML('beforeend',`<style>
#mt:empty{display:none}
.podium{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:end;margin:4px 0 2px}
.podium>div{display:grid;justify-items:center;gap:2px;color:#fff;font-size:14px;line-height:1.25;text-shadow:0 2px 0 #16265c99}
.podium .av{position:relative;font-size:38px;width:68px;height:68px;border-radius:50%;display:grid;place-items:center;background:#16265c;border:4px solid var(--m);box-shadow:0 4px 10px #0005}
.podium .p1 .av{width:86px;height:86px;font-size:50px}.podium .p1 .av::before{content:'👑';position:absolute;top:-24px;font-size:26px}
.podium b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}
.podium .step{width:100%;margin-top:6px;border-radius:14px 14px 6px 6px;background:var(--m);color:#1b2559;text-shadow:none;font-weight:900;font-size:34px;display:grid;place-items:center;box-shadow:inset 0 3px 0 #fff8,0 4px 0 #0003}
.podium .p1{--m:#ffc933}.podium .p2{--m:#d5dde8}.podium .p3{--m:#e79a5b}.podium .p1 .step{height:84px}.podium .p2 .step{height:62px}.podium .p3 .step{height:46px}
.podium .me b{color:#ffe27a}
.mine{justify-self:center;margin:10px 0 4px;padding:9px 18px;border-radius:99px;background:#16265ccc;border:2px solid #ffffff40;font-weight:900;color:#fff}
</style>`);
// шилдэг 3: тавцан дээр (2 · 1 · 3)
function podium(top){const box=document.createElement('div');box.className='podium';
 for(const i of[1,0,2]){const p=top[i],d=document.createElement('div');d.className=`p${i+1}${p?.me?' me':''}`;const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;e.textContent=x;d.append(e);return e};
  el('span','av',p?p.ava:'❔');el('b','',p?p.name:'—');const pts=el('span','',p?`${p.pt} оноо`:'');if(p)land(pts,p.cc);el('span','step',i+1);box.append(d)}
 $('mb').append(box)}
async function board(){save();say('🏆 Шилдэг 10');$('mb').style.gridTemplateColumns='1fr';$('mb').innerHTML='';line('Ачаалж байна...');
 try{await send();const res=await fetch('api/top?id='+me('pid'));if(!res.ok)throw 0;const r=await res.json();if($('mini').hidden)return;$('mb').innerHTML='';
  const row=(p,i)=>land(line(`${['🥇','🥈','🥉'][i]||i+1+'.'} ${p.ava} ${p.name}: ${p.pt} оноо`,p.me),p.cc);
  say('');podium(r.top);
  if(r.rank){const m=document.createElement('div');m.className='mine';m.textContent=`🏆 Чи ${r.total} тоглогчоос ${r.rank}-р байрт`;$('mb').append(m)}
  r.top.slice(3).forEach((p,i)=>row(p,i+3));
  if(r.rank>10){line('⋯');row(r.mine,r.rank-1)}
  if(!r.top.length)line('Одоохондоо тоглогч алга.')
 }catch(e){if($('mini').hidden)return;$('mb').innerHTML='';line('Жагсаалт ачаалсангүй. Интернэтээ шалгаад «Дахин» дар.')}}
$('top').onclick=()=>{const run=()=>{view('mini');board()};$('mr').onclick=run;run()};
