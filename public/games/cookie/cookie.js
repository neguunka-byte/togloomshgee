// 🍪 Cookie дэлгүүр
F.forEach((f,i)=>{
 const d=document.createElement('div');d.className='item';
 d.innerHTML=`<i>${f[0]}</i><div>${f[1]}<small>${f[3]?'дарах бүрт +'+f[3]:'секунд бүрт +'+f[4]}₮</small></div><button class="buy" id="b${i}"></button>`;
 $('shop').append(d);
 $('b'+i).onclick=()=>{const p=price(i);if(s.m>=p){s.m-=p;s.n[i]++;win(1);draw();save()}};
});
function draw(){
 document.querySelectorAll('.pt').forEach(e=>e.textContent=s.pt||0);
 $('money').textContent=Math.floor(s.m).toLocaleString('en-US')+'₮';
 $('rate').textContent=`Дарахад +${1+per(3)}₮`;
 F.forEach((f,i)=>{const b=$('b'+i);b.textContent=price(i).toLocaleString('en-US')+'₮';b.disabled=s.m<price(i)});
 $('auto').disabled=left>0||s.m<2000;
 $('auto').textContent=left>0?Math.ceil(left/10)+' сек':'2,000₮';
 $('bag').textContent=F.map((f,i)=>s.n[i]?f[0]+'×'+s.n[i]:'').filter(Boolean).join(' ')||'—';
}
$('cookie').onclick=()=>{s.m+=1+per(3);draw()};
let sure=false,left=0,end=0;
$('auto').onclick=()=>{if(left>0||s.m<2000)return;s.m-=2000;left=100;end=Date.now()+10000;draw();save()};
$('reset').onclick=e=>{if(!sure){sure=true;e.target.textContent='Бүгдийг устгах уу? Дахин дар';setTimeout(()=>{sure=false;e.target.textContent='Шинээр эхлэх'},3000);return}s={...fresh(),pt:s.pt};left=0;sure=false;e.target.textContent='Шинээр эхлэх';save();draw()};
setInterval(()=>{if(left>0){left=Math.max(0,Math.min(left-1,Math.ceil((end-Date.now())/100)));s.m+=1+per(3)}s.m+=per(4)/10;draw()},100);
setInterval(save,2000);
addEventListener('pagehide',save);
