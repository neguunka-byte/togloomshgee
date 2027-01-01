// Тоглоом сонгох цэс
function view(id){clearInterval(timer);time=0;['menu','num','star','obby','mini','pvp'].forEach(k=>$(k).hidden=k!==id);$('back').hidden=id==='menu'}
// Жагсаалт цэсгүй: буцахад картуудтай нүүр хуудас руу
$('homebtn').onclick=$('back').onclick=()=>{view('menu');$('home').hidden=true;$('intro').style.display='flex';showName()};
$('gc').onclick=()=>$('home').hidden=true;
