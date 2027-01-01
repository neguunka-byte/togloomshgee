// ✂️ Хайч чулуу даавуу
function rps(){const h=['✊','✋','✂️'];let w=0,l=0;say('Нэгийг сонго.');tiles(3,h).forEach((b,i)=>b.onclick=()=>{const k=rnd(3),r=(i-k+3)%3;if(r===1){w++;win(2)}if(r===2)l++;say(`Компьютер ${h[k]}: ${['Тэнцлээ','Чи хожлоо','Чи хожигдлоо'][r]}. ${w} - ${l}`)})}
$('g2').onclick=()=>mini(rps);
