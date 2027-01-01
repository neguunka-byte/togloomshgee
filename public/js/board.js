// 🏆 Шилдэг жагсаалт: бүх тоглогчийн дунд
const rid=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
const me=k=>{let v=get(k);if(!v){v=rid();try{localStorage.setItem(k,v)}catch(e){}}return v};
async function send(){const n=get('nick');if(!n)return;let pt=0;try{pt=JSON.parse(localStorage.getItem('ck:'+n.toLowerCase())).pt||0}catch(e){}
 await fetch('api/score',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:me('pid'),key:me('pkey'),name:n,ava:get('ava')||'🙂',pt})})}
let syncT;function sync(){clearTimeout(syncT);syncT=setTimeout(()=>send().catch(()=>{}),2000)}
function line(text,mine){const d=document.createElement('div');d.className='item';d.style.margin=0;if(mine)d.style.outline='3px solid var(--btn)';d.textContent=text;$('mb').append(d)}
async function board(){save();say('🏆 Шилдэг 10');$('mb').style.gridTemplateColumns='1fr';$('mb').innerHTML='';line('Ачаалж байна...');
 try{await send();const res=await fetch('api/top?id='+me('pid'));if(!res.ok)throw 0;const r=await res.json();if($('mini').hidden)return;$('mb').innerHTML='';
  const row=(p,i)=>line(`${['🥇','🥈','🥉'][i]||i+1+'.'} ${p.ava} ${p.name}: ${p.pt} оноо`,p.me);
  r.top.forEach(row);
  if(r.rank>10){line('⋯');row(r.mine,r.rank-1)}
  say(r.rank?`🏆 Чи ${r.total} тоглогчоос ${r.rank}-р байрт`:'🏆 Шилдэг 10');
  if(!r.top.length)line('Одоохондоо тоглогч алга.')
 }catch(e){if($('mini').hidden)return;$('mb').innerHTML='';line('Жагсаалт ачаалсангүй. Интернэтээ шалгаад «Дахин» дар.')}}
$('top').onclick=()=>{const run=()=>{view('mini');board()};$('mr').onclick=run;run()};
