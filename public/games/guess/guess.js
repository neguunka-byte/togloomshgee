// 🔢 Тоо таах
let secret,tries,gw=false;
$('gn').onclick=()=>{view('num');secret=1+Math.floor(Math.random()*100);tries=0;gw=false;$('gr').textContent='';$('g').value=''};
$('gf').onsubmit=e=>{e.preventDefault();const v=+$('g').value;tries++;$('gr').textContent=v<secret?'Үүнээс их ⬆️':v>secret?'Үүнээс бага ⬇️':`Зөв! ${tries} оролдлогоор таалаа 🎉`;$('g').value='';if(v===secret&&!gw){gw=true;win(10)}};
