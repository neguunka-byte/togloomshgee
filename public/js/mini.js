// Жижиг тоглоомуудын нийтлэг хэсэг
const rnd=n=>Math.floor(Math.random()*n),say=t=>$('mt').textContent=t;
function tiles(cols,list){$('mb').style.gridTemplateColumns=`repeat(${cols},1fr)`;$('mb').innerHTML='';return list.map((t,i)=>{const b=document.createElement('button');b.className='buy';b.style.cssText='min-width:0;min-height:64px;font-size:24px';b.textContent=t;$('mb').append(b);return b})}
const mini=f=>{const run=()=>{view('mini');f()};$('mr').onclick=run;run()};
