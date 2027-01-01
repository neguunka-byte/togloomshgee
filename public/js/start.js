// Эхлүүлэх (хамгийн сүүлд ачаална)
try{const u=localStorage.getItem('who');if(u){load(u,true);paint();$('hello').textContent=u;if(localStorage.getItem('pw:'+u.toLowerCase()))$('intro').style.display='none'}}catch(e){}
draw();

// Тоглогчийн нэр: анх орж ирэхэд асууна
const askName=()=>{$('nick').value=get('nick')||'';$('ask').hidden=false;$('ask').style.display='flex';$('nick').focus()};
const showName=()=>{const n=get('nick');$('rename').hidden=!n;$('rename').textContent=(get('pic')?'':ava()+' ')+n+' · Профайл';const i=face(32);if(i){i.style.marginRight='8px';$('rename').prepend(i)}};
function face(px){const u=get('pic');if(!u)return null;const i=document.createElement('img');i.src=u;i.alt='';i.style.cssText=`width:${px}px;height:${px}px;border-radius:50%;object-fit:cover;vertical-align:middle`;return i}
$('askf').onsubmit=e=>{e.preventDefault();const n=$('nick').value.trim();if(!n)return;
 try{const from='ck:'+(get('nick')||'guest').toLowerCase(),to='ck:'+n.toLowerCase(),v=localStorage.getItem(from);if(v&&from!==to&&!localStorage.getItem(to)){localStorage.setItem(to,v);localStorage.removeItem(from)}localStorage.setItem('nick',n)}catch(err){}
 $('ask').style.display='none';$('ask').hidden=true;showName();if(!$('prof').hidden)profile();sync()};
const AVA=['🙂','😎','🥷','🤖','🐱','🐶','🦊','🐼'],ava=()=>get('ava')||AVA[0];
function profile(){const n=get('nick');load(n||'guest');$('pava').textContent=ava();const pi=face(120);if(pi){$('pava').textContent='';$('pava').append(pi)}$('pname').textContent=n||'Зочин';
 $('pavas').innerHTML='';for(const a of AVA){const b=document.createElement('button');b.type='button';b.textContent=a;b.style.cssText='font-size:26px;padding:6px 8px;background:none;border:0;border-radius:10px;cursor:pointer';if(a===ava()&&!get('pic'))b.style.outline='3px solid var(--btn)';b.onclick=()=>{try{localStorage.setItem('ava',a);localStorage.removeItem('pic')}catch(e){}showName();profile()};$('pavas').append(b)}
 $('pstat').innerHTML='';for(const t of['🏅 Нийт оноо: '+(s.pt||0),'⚔️ Блок тулаан: '+(s.bw||0)+' ялалт · '+(s.bl||0)+' ялагдал']){const d=document.createElement('div');d.className='item';d.style.margin=0;d.textContent=t;$('pstat').append(d)}
 $('prof').hidden=false}
$('rename').onclick=profile;$('pedit').onclick=askName;$('pclose').onclick=()=>$('prof').hidden=true;
showName();if(!get('nick')&&!get('who'))askName();sync();
// Профайлын зураг: дөрвөлжин тайрч 240px болгон хадгална
$('picf').onchange=()=>{const f=$('picf').files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);$('picm').textContent='';
 img.onload=()=>{const m=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=240;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,240,240);URL.revokeObjectURL(url);try{localStorage.setItem('pic',c.toDataURL('image/jpeg',.8));showName();profile()}catch(e){$('picm').textContent='Зургийг хадгалж чадсангүй.'}$('picf').value=''};
 img.onerror=()=>{$('picm').textContent='Энэ зургийг нээж чадсангүй.';$('picf').value=''};img.src=url};
