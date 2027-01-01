// ➕ Тоо бодох
function sums(){let n=0,ok=0;const ask=()=>{if(n===10){if(ok>=8)win(10);say(`Дууслаа! 10-аас ${ok} зөв.`);$('mb').innerHTML='';return}const a=2+rnd(8),b=2+rnd(8),ans=a*b;say(`${++n}/10: ${a} × ${b} = ?`);tiles(3,[ans,ans+a,ans-b].sort(()=>Math.random()-.5)).forEach(x=>x.onclick=()=>{if(+x.textContent===ans)ok++;ask()})};ask()}
$('g4').onclick=()=>mini(sums);
