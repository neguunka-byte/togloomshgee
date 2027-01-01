// 🧠 Хос олох
function pairs(){const e=['🍎','🍌','🍇','🍉','🍓','🍍','🥝','🍒'],d=[...e,...e].sort(()=>Math.random()-.5);let open=[],done=0,moves=0;say('Ижил хоёрыг ол.');const c=tiles(4,d.map(()=>'?'));c.forEach((b,i)=>b.onclick=()=>{if(open.length>1||b.textContent!=='?')return;b.textContent=d[i];open.push(i);if(open.length<2)return;moves++;const[x,y]=open;if(d[x]===d[y]){open=[];done++;if(done===8)win(15);say(done===8?`Бүгдийг оллоо! ${moves} нүүдэл 🎉`:`${done}/8 хос`)}else timer=setTimeout(()=>{c[x].textContent=c[y].textContent='?';open=[]},700)})}
$('g3').onclick=()=>mini(pairs);
