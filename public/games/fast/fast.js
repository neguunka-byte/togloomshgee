// ⚡ Хурдан дар
function fast(){clearTimeout(timer);let t=0,ready=false,done=false;say('Ногоон болмогц дар.');const[b]=tiles(1,['Хүлээ...']);b.classList.add('fa');timer=setTimeout(()=>{ready=true;t=performance.now();b.classList.add('go');b.textContent='ДАР!';snd.play('horn')},1500+rnd(3000));b.onclick=()=>{if(done)return;done=true;clearTimeout(timer);snd.play(ready?'put':'no');if(ready&&performance.now()-t<400)win(5);say(ready?`${Math.round(performance.now()-t)} мс`:'Эрт дарлаа! «Дахин» дар.')}}
$('g5').onclick=()=>mini(fast);
