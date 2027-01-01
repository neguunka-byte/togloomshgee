// ✂️ Хайч чулуу даавуу
function rps(){const h=['✊','✋','✂️'];let w=0,l=0,busy=false;say('Нэгийг сонго.');const btns=tiles(3,h);btns.forEach(b=>b.classList.add('rp'));
 // Тоглолтын дэлгэц
 const scr=document.createElement('div');scr.id='rscr';scr.style.cssText='grid-column:1/-1;background:#16213a;color:#fff;border:6px solid #2b2340;border-radius:16px;padding:12px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px';
 scr.innerHTML='<b></b><b></b><b>🤖 Компьютер</b><div style="font-size:64px"></div><div style="font-size:22px;opacity:.7">VS</div><div style="font-size:64px"></div><div style="grid-column:1/-1;font-size:20px;font-weight:800;min-height:28px"></div>';
 const[pn,score,,me,,bot,res]=scr.children;pn.textContent=(get('ava')||'🙂')+' '+(get('nick')||'Чи');score.textContent='0 : 0';me.textContent=bot.textContent='❔';res.textContent='Сонголтоо дар 👇';$('mb').prepend(scr);
 btns.forEach((b,i)=>b.onclick=()=>{if(busy)return;busy=true;me.textContent=bot.textContent='✊';res.textContent='Нэг, хоёр, гурав...';say('');
  for(const[el,dir]of[[me,1],[bot,-1]])el.animate?.([{transform:'translateY(0)'},{transform:`translateY(-18px) rotate(${dir*12}deg)`},{transform:'translateY(0)'}],{duration:260,iterations:3});
  setTimeout(()=>{if(!scr.isConnected)return;busy=false;const k=rnd(3),r=(i-k+3)%3;if(r===1){w++;win(2)}if(r===2)l++;me.textContent=h[i];bot.textContent=h[k];score.textContent=`${w} : ${l}`;res.textContent=['🤝 Тэнцлээ','🎉 Чи хожлоо!','😢 Чи хожигдлоо'][r];res.style.color=['#ffd84d','#5fe07a','#ff7b8a'][r]},800)})}
$('g2').onclick=()=>mini(rps);
