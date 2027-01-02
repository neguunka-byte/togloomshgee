// Эхлүүлэх (хамгийн сүүлд ачаална)
try{const u=localStorage.getItem('who');if(u){load(u,true);paint();$('hello').textContent=u;if(localStorage.getItem('pw:'+u.toLowerCase()))$('intro').style.display='none'}}catch(e){}
draw();

// Тоглогчийн нэр: анх орж ирэхэд асууна
// Account: нэр + нууц үг (серверт)
let amode='reg';
const askName=(mode='reg')=>{amode=mode;const ren=mode==='rename';$('atitle').textContent={reg:'Account нээх',log:'Account руу орох',rename:'Нэр солих'}[mode];$('ago').textContent={reg:'Бүртгүүлэх',log:'Орох',rename:'Хадгалах'}[mode];$('aswitch').textContent=ren?'Буцах':mode==='reg'?'🔑 Account руу орох':'✨ Шинэ account нээх';
 $('apw').hidden=$('apw').disabled=ren;$('apw').type='password';$('asug').hidden=mode!=='reg';$('apw').value='';$('apw').autocomplete=mode==='log'?'current-password':'new-password';$('nick').value=mode==='log'?'':get('nick')||'';$('amsg').textContent='';$('ask').hidden=false;$('ask').style.display='flex';$('nick').focus()};
const api=async(path,body)=>{const r=await fetch('api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw 0;return r.json()};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del=k=>{try{localStorage.removeItem(k)}catch(e){}};
const ckey=()=>'ck:'+(get('nick')||'guest').toLowerCase(),creds=()=>({id:get('pid'),key:get('pkey')});
const closeAsk=()=>{$('ask').style.display='none';$('ask').hidden=true};
const ERR={taken:'⚠️ Энэ нэртэй account байна. Өөр нэр сонго эсвэл «Account руу орох» дар.',wrong:'Нэр эсвэл нууц үг буруу байна.',locked:'Олон удаа буруу оролдлоо. 10 минутын дараа дахин үзээрэй.',wait:'⏳ Нэрийг 1 хоногт нэг удаа солино.',bad:'Нэр, нууц үгээ шалгана уу.',auth:'Дахин нэвтэрнэ үү.'};
// явцыг серверт хадгална (зөвхөн өөрчлөгдсөн үед)
async function push(){if(!get('acct'))return;const d=localStorage.getItem(ckey());if(!d||d===get('pushed'))return;try{if((await api('save',{...creds(),data:d})).ok)put('pushed',d)}catch(e){}}
async function pull(){if(!get('acct'))return;const d=get(ckey());if(d&&d!==get('pushed'))return push();try{const r=await api('me',creds());if(r.name){put('nick',r.name);if(r.data){put(ckey(),r.data);put('pushed',r.data);load(get('nick'))}draw();showName()}}catch(e){}}
setInterval(push,15000);addEventListener('visibilitychange',()=>{if(document.hidden)push()});
function signOut(){push().finally(()=>{if(get('acct')&&get(ckey())&&get(ckey())!==get('pushed'))return alert('Интернэтгүй тул явц хадгалагдаагүй байна. Холболтоо шалгаад дахин гараарай.');del(ckey());['acct','nick','pid','pkey','pushed','ava','pic','nickAt','who'].forEach(del);location.reload()})}
const showName=()=>{const n=get('nick');$('exit').hidden=!get('acct');$('rename').hidden=!n;$('rename').textContent=(get('ava')||'😎')+' '+n+' • Profile';$('hname').textContent=n?'Сайн уу, '+n+'!':'Сайн уу!';
 // нүүрний том зураг: хүний зураг, сонгосон дүрс, эсвэл тогооч
 chefImg=chefImg||$('chef');const i=face(150),e=get('ava');$('hava').className=!i&&e?'emo':'';$('hava').textContent=!i&&e?e:'';if(i)$('hava').append(i);else if(!e)$('hava').append(chefImg)};
let chefImg;
function face(px){const u=get('pic');if(!u)return null;const i=document.createElement('img');i.src=u;i.alt='';i.style.cssText=`width:${px}px;height:${px}px;border-radius:50%;object-fit:cover;vertical-align:middle`;return i}
$('askf').onsubmit=async e=>{e.preventDefault();const n=$('nick').value.trim();if(!n)return;const say=t=>$('amsg').textContent=t;
 if(amode==='rename'&&n===get('nick'))return closeAsk();$('ago').disabled=true;say('Түр хүлээнэ үү...');
 try{const r=amode==='reg'?await api('register',{name:n,pw:$('apw').value,...creds()}):amode==='log'?await api('login',{name:n,pw:$('apw').value}):await api('rename',{name:n,...creds()});
  if(r.error)return say(ERR[r.error]||'Алдаа гарлаа.');
  const from=ckey(),to='ck:'+r.name.toLowerCase();
  if(amode==='log'){put(to,r.data||JSON.stringify(fresh()))}else{const v=localStorage.getItem(from);if(v&&from!==to){put(to,v);del(from)}}
  put('nick',r.name);if(amode==='rename')put('nickAt',Date.now());else{put('pid',r.id);put('pkey',r.key);put('acct','1')}
  del('pushed');if(amode==='log'&&r.data)put('pushed',r.data);
  load(r.name);draw();closeAsk();showName();if(!$('prof').hidden)profile();push();sync()
 }catch(err){say('Сервертэй холбогдож чадсангүй. Интернэтээ шалгаад дахин оролдоорой.')}finally{$('ago').disabled=false}};
// санахад амар: амьтан + юм + 2 тоо
$('asug').onclick=()=>{const r=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n,pick=a=>a[r(a.length)];
 const pw=pick(['muur','nohoi','baavgai','tuulai','unega','mori','temee','honi','yamaa','zaan','arslan','bar','chono','shuvuu','zagas','melhii','tarvaga','zuram','irves','buga'])+'-'+pick(['alim','buuz','nar','sar','od','uul','tsetseg','bumbug','nom','talh','suu','guzeelzgene','tarvas','mod','gol','salhi','tsas','boroo','ongots','mashin'])+'-'+(10+r(90));
 $('apw').type='text';$('apw').value=pw;$('amsg').textContent='📝 Нууц үгээ бичиж эсвэл зургийг нь авч аваарай. Дахин дарвал өөр үг гарна.'};
$('aswitch').onclick=()=>amode==='rename'?closeAsk():askName(amode==='reg'?'log':'reg');
$('exit').onclick=$('pout').onclick=$('logout').onclick=signOut;
const AVA=['🙂','😎','🥷','🤖','🐱','🐶','🦊','🐼'],ava=()=>get('ava')||AVA[0];
function profile(){const n=get('nick');load(n||'guest');$('pava').textContent=ava();const pi=face(120);if(pi){$('pava').textContent='';$('pava').append(pi)}$('pname').textContent=n||'Зочин';
 $('pavas').innerHTML='';for(const a of AVA){const b=document.createElement('button');b.type='button';b.textContent=a;b.style.cssText='font-size:26px;padding:6px 8px;background:none;border:0;border-radius:10px;cursor:pointer';if(a===ava()&&!get('pic'))b.style.outline='3px solid var(--btn)';b.onclick=()=>{try{localStorage.setItem('ava',a);localStorage.removeItem('pic')}catch(e){}showName();profile()};$('pavas').append(b)}
 $('pstat').innerHTML='';for(const t of['🏅 Нийт оноо: '+(s.pt||0)]){const d=document.createElement('div');d.className='item';d.style.margin=0;d.textContent=t;$('pstat').append(d)}
 $('prof').hidden=false}
$('hava').onclick=()=>{if(get('nick'))$('rename').click()};
$('rename').onclick=()=>{$('picm').textContent='';profile()};$('pedit').onclick=()=>{const left=+get('nickAt')+864e5-Date.now();if(left<=0)return askName('rename');const m=Math.ceil(left/6e4);$('picm').textContent=`⏳ Нэрийг 1 хоногт нэг удаа солино. ${Math.floor(m/60)} цаг ${m%60} минутын дараа дахин солиорой.`;$('picm').scrollIntoView({block:'nearest'})};$('pclose').onclick=()=>$('prof').hidden=true;
showName();if(!get('acct'))askName();pull().then(sync);
// Профайлын зураг: дөрвөлжин тайрч 240px болгон хадгална
$('picf').onchange=()=>{const f=$('picf').files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);$('picm').textContent='';
 img.onload=()=>{const m=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=240;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,240,240);URL.revokeObjectURL(url);try{localStorage.setItem('pic',c.toDataURL('image/jpeg',.8));showName();profile()}catch(e){$('picm').textContent='Зургийг хадгалж чадсангүй.'}$('picf').value=''};
 img.onerror=()=>{$('picm').textContent='Энэ зургийг нээж чадсангүй.';$('picf').value=''};img.src=url};

// ▶ PLAY дэлгэц: Obby, PvP өөрийн PLAY-тэй, жагсаалт шууд нээгдэнэ
// тоглоомын заавар: PLAY-ийн өмнө харагдана (pc = хулгана, гартай төхөөрөмж)
const pc=matchMedia('(pointer:fine)').matches;
const HOW={
 gc:['🍪 Cookie дарж мөнгө олно','🍔 Дэлгүүрээс хоол авбал илүү хурдан олно','🏅 Хоол авах бүрт +1 оноо'],
 gn:['🔢 1–100 хооронд нэг тоо бодсон','⬆️⬇️ Сануулгыг хараад дахин таа','🏅 Таавал +10 оноо'],
 gs:['⭐ Од гарч ирэх бүрт дар','⏱ 20 секунд','🏅 10-аас олон барьвал +10 оноо'],
 g1:['❌ Чи X, компьютер O','👉 Хоосон нүд дээр дар','🏅 3-ыг эгнүүлбэл +10 оноо'],
 g2:['✊✋✂️ Нэгийг сонго','🪨 Чулуу хайчийг, хайч даавууг, даавуу чулууг ялна','🏅 Хожих бүрт +2 оноо'],
 g3:['🃏 Карт дээр дарж эргүүл','🍎 Ижил хоёрыг ол','🏅 Бүгдийг олбол +15 оноо'],
 g4:['➕ Үржвэрийн 10 бодлого','👉 Зөв хариуг дар','🏅 8-аас дээш зөв бол +10 оноо'],
 g5:['⏳ Товч ногоон болтол хүлээ','⚡ Ногоон болмогц дар','🏅 0.4 секундээс хурдан бол +5 оноо'],
 g7:[pc?'⌨️ Сум эсвэл W A S D-ээр чиглүүл':'👆 Товч эсвэл хуруугаараа чиглүүл','🍎 Алим идэж урт бол','💥 Хана, өөрийгөө бүү мөргө','🏅 Алим бүр +1 оноо'],
 g8:['🔨 Мэнгэ гарч ирэхэд алхаар цохи','⏱ 30 секунд','🏅 15 цохивол +10 оноо'],
 g9:[pc?'🖱 Дарж бөмбөг хөөргөөд ← → сумаар тавцанг хөдөлгө':'👆 Дарж бөмбөг хөөргөөд хуруугаараа тавцанг хөдөлгө','🧱 Бүх тоосгыг эвд','❤️ 3 амьтай','🏅 5 тоосго тутамд +1 оноо'],
 g10:[pc?'🖱 Дарж эсвэл Space-ээр нис':'👆 Дэлгэц дээр дарж нис','🌿 Хоолойнуудын завсраар өнгөр','💥 Хоолой, газар мөргөвөл дуусна','🏅 Хоолой бүр +1 оноо'],
 g11:['🏗 Ногоон нүд дарж цамхаг барь: 🏹 нум, 💣 их буу, ❄️ мөс','⬆️ Цамхаг дээрээ дарж сайжруул','🌊 10 давалгаа, 5 ба 10 дээр boss гарна','❤️ Дайсан цайзад хүрвэл амь хасна','🏅 Ялбал +30 оноо'],
 g12:['💣 5v5: 4 map, ботын 4 түвшин. Довтлогч A эсвэл B цэгт бөмбөг тавина, хамгаалагч саармагжуулна. 7 раунд авсан баг ялна. 🌐 Найзтайгаа: 5v5 эсвэл 1v1 өрөө нээгээд кодоо өг',pc?'⌨️ WASD явах · 🖱 харах, буудах · B буу авах · F барьж тавих/саармагжуулах · R цэнэглэх · E унасан буу авах · 1 2 3 буу · баруун товч дуран':'👆 Зүүн талд чирж яв, баруун талд чирж хар, 🔫 буудах, 🛒 буу авах','🧟 Зомби горим бас бий','🏅 Тоглолт хожвол +30 оноо'],
 g15:['🏎️ 3D уралдаан: 3 зам, 3 бот, 3 тойрог',pc?'⌨️ W хаазлах · A D эргэх · Space дрифт · Shift нитро':'👆 ◀ ▶ эргэх · 🛞 дрифт · 🔥 нитро','🏅 Түрүүлбэл +10, +20, +30 оноо'],
 g18:['💰 Нэгдүгээр хүний 3D дээрэм: эрдэнэ аваад гарцаар зугт (5 үе)',pc?'⌨️ Хулганаар харна · WASD явах · Shift гүйх · C бөхийх · E сейф · Q зоос':'👆 Зүүн талд чирж яв, баруун талд чирж хар · 🏃 гүйх · 🧎 бөхийх · 🪙 зоос','🚓 Илэрвэл цагдаа ирэхээс өмнө зугт · 🏅 +10…+50 оноо'],
 g17:['👻 3D аймшгийн тоглоом: түлхүүр олж, харанхуй сургуулиас гар',pc?'⌨️ WASD явах · Shift гүйх · F чийдэн · E нуугдах · Space амьсгаа түгжих':'👆 Зүүн талд чирж явна, баруун талд чирж харна','👁 Сүүдэр хүн харвал шүүгээнд нуугд','🏅 Гарвал +10, +20, +35 оноо'],
 g16:['🎣 3D загас барих: дэгээ хаяж, ховор загас цуглуул',pc?'⌨️ Space эсвэл хулганаа дараад тавьж хаяна · A D чиглүүлнэ':'👆 Товчийг дараад тавьж хаяна · чирж чиглүүлнэ','❗ Хөвөгч живмэгц тат, дараа нь дарж ороо','🛒 Загасны мөнгөөр дэлгүүрээс илүү сайн уурга ав','🏅 Загас бүр +2-оос +25 оноо'],
 g14:['🧱 3D блок арена: сэлэм, нум, блок, алимаар ботой тулалд',pc?'⌨️ WASD · Space · Shift Lock (Shift) · 🖱 зүүн цохих, баруун тавих · 1–4':'👆 Зүүн талд чирж явна, баруун талд чирж харна','🏅 3 round ялбал +10, +20, +30 оноо'],
 g13:['🍈 Жимсээ сонгоод чадвар ав: Гал, Мөс, Цахилгаан, Салхи, Таталцал',pc?'⌨️ WASD явах · 🖱 дарж цохих · Z X C чадвар · Space×2 үсрэх · Shift гүйх · E Shift Lock':'👆 Зүүн талд чирж яв, 👊 цохи, Z X C чадвар, ⤴ хоёр үсэр','📜 Даалгавраа биелүүлж түвшин ахи, гүүрээр 7 арлыг дараалан туул','🏅 Даалгавар тутамд +5, эцсийн босс +30 оноо']};
const openCard=$('cards').onclick;let gated;
const shut=()=>{$('gate').hidden=true;gated=null};
$('cards').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(['go','g6','top'].includes(b.dataset.g))return openCard(e);
 gated=b;$('gi').textContent=b.querySelector('span').textContent;$('gt').textContent=b.textContent.replace($('gi').textContent,'');$('gz').replaceChildren(...(HOW[b.dataset.g]||[]).map(t=>Object.assign(document.createElement('li'),{textContent:t})));$('gate').hidden=false;$('gp').focus()};
$('gp').onclick=()=>{const b=gated;if(!b)return;shut();openCard({target:b})};
$('gx').onclick=shut;
