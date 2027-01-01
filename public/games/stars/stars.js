// ⭐ Од барих
let score=0;
function move(){$('st').style.left=Math.random()*80+'%';$('st').style.top=Math.random()*75+'%'}
function go(){clearInterval(timer);score=0;time=20;move();$('sr').textContent='Оноо: 0, хугацаа: 20';timer=setInterval(()=>{time--;$('sr').textContent=time>0?`Оноо: ${score}, хугацаа: ${time}`:`Дууслаа! Таны оноо: ${score}`;if(time<=0){clearInterval(timer);if(score>=10)win(10)}},1000)}
$('gs').onclick=()=>{view('star');go()};
$('again').onclick=go;
$('st').onclick=()=>{if(time>0){score++;move();$('sr').textContent=`Оноо: ${score}, хугацаа: ${time}`}};
