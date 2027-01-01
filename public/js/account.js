// Нүүр хуудас, account, дэвсгэр зураг
let reg=false;
let fg=false;
function mode(r){reg=r;fg=false;$('forgot').hidden=true;$('pw').placeholder='Нууц үг (4+ тэмдэгт)';['year','mon','day','sec'].forEach(k=>{$(k).hidden=$(k).disabled=!r;$(k).required=true});$('sub').textContent=r?'Нээх':'Орох';$('sub').style.background=r?'#23823f':'';$('mlog').style.outline=r?'':'3px solid var(--ink)';$('mreg').style.outline=r?'3px solid var(--ink)':'';$('no').textContent=''}
$('mlog').onclick=()=>mode(false);$('forgot').onclick=()=>{mode(false);fg=true;['year','mon','day','sec'].forEach(k=>{$(k).hidden=$(k).disabled=$(k).required=false});$('pw').value='';$('pw').placeholder='Шинэ нууц үг';$('sub').textContent='Нууц үг солих';$('no').textContent='Нууц хариултаа бичнэ үү. Хуучин account бол төрсөн он, сар, өдрөө бичнэ үү.'};
$('mreg').onclick=()=>mode(true);mode(false);
$('guest').onclick=()=>{load(get('nick')||'guest');$('hello').textContent=get('nick')||'Зочин';paint();left=0;draw();$('intro').style.display='none'};
$('cards').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('guest').click();if(b.dataset.g!=='gc'){$('home').hidden=false;$(b.dataset.g).click()}};
const hash=async t=>!window.crypto||!crypto.subtle?String([...t].reduce((a,c)=>(Math.imul(a,31)+c.codePointAt(0))|0,7)):Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))).join('.');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
$('start').onsubmit=async e=>{e.preventDefault();const say=t=>$('no').textContent=t,n=$('who').value.trim(),pre=n.toLowerCase()+', ';if(!n)return say('Нэрээ бичнэ үү.');
let ids=[];try{ids=[...new Set(Object.keys(localStorage).filter(k=>k.startsWith('pw:'+pre)||k.startsWith('ck:'+pre)).map(k=>k.slice(3)))]}catch(err){}
let name,h;
if(reg){if(+$('year').value>=2024)return say('Уучлаарай, 2024 он болон түүнээс хойш төрсөн хүн тоглох боломжгүй.');if(ids.length)return say('⚠️ Энэ нэртэй account байна. Өөр нэр оруулах эсвэл нэрээ өөрчлөөрэй.');name=`${n}, ${$('year').value} оны ${$('mon').value} сарын ${$('day').value}`;h=await hash(name.toLowerCase()+'|'+$('pw').value)}
else if(fg){const born=pre+`${$('year').value} оны ${$('mon').value} сарын ${$('day').value}`,ans=$('sec').value.trim().toLowerCase();for(const id of ids){const q=get('sec:'+id);if(q?q===await hash(id+'|sec|'+ans):id===born){name=n+id.slice(n.length);h=await hash(id+'|'+$('pw').value);break}}if(!name)return say('Мэдээлэл таарахгүй байна.')}
else{if(!ids.length)return say('Ийм account алга. Ногоон «Account нээх» товчийг дарна уу.');ids.sort((x,y)=>!!get('pw:'+y)-!!get('pw:'+x));for(const id of ids){const t=await hash(id+'|'+$('pw').value),old=get('pw:'+id);if(!old||old===t){name=n+id.slice(n.length);h=t;break}}if(!name){$('forgot').hidden=false;return say('Нууц үг буруу байна.')}}
try{if(reg)localStorage.setItem('sec:'+name.toLowerCase(),await hash(name.toLowerCase()+'|sec|'+$('sec').value.trim().toLowerCase()));localStorage.setItem('pw:'+name.toLowerCase(),h);localStorage.setItem('who',name)}catch(err){}
$('hello').textContent=name;load(name);paint();left=0;draw();$('pw').value='';say('');$('intro').style.display='none'};
$('logout').onclick=$('out2').onclick=()=>{save();uid='';s=fresh();left=0;draw();paint();try{localStorage.removeItem('who')}catch(e){}view('menu');$('home').hidden=true;$('start').reset();mode(false);$('intro').style.display='flex'};
function paint(){let u='';try{u=uid&&localStorage.getItem('bg:'+uid)||''}catch(e){}for(const el of[document.body,$('home')]){el.style.backgroundImage=u?`url(${u})`:'';el.style.backgroundSize=u?'cover':'';el.style.backgroundPosition='center';el.style.backgroundAttachment='fixed'}document.body.classList.toggle('pic',!!u);$('bgm').textContent=''}

$('bgf').onchange=()=>{const f=$('bgf').files[0];if(!f||!uid)return;const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);try{localStorage.setItem('bg:'+uid,c.toDataURL('image/jpeg',.7));paint()}catch(e){$('bgm').textContent='Зургийг хадгалж чадсангүй.'}$('bgf').value=''};img.onerror=()=>$('bgm').textContent='Энэ зургийг нээж чадсангүй.';img.src=url};
$('bgx').onclick=()=>{try{localStorage.removeItem('bg:'+uid)}catch(e){}paint()};
