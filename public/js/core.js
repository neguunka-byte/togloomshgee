// Нийтлэг: мөнгө, оноо, хадгалалт
const F=[['🥛','Сүү',20,1,0],['🍩','Донат',100,2,0],['🥟','Бууз',300,5,0],['🍔','Бургер',1000,15,0],['🍕','Пицца',5000,50,0],['🎂','Бялуу',20000,200,0]];
const fresh=()=>({m:0,n:F.map(()=>0)});
let s=fresh(),uid='';
const $=id=>document.getElementById(id);
const price=i=>Math.ceil(F[i][2]*1.15**s.n[i]);
const per=k=>F.reduce((a,f,i)=>a+f[k]*s.n[i],0);
const save=()=>{if(!uid)return;try{localStorage.setItem('ck:'+uid,JSON.stringify(s))}catch(e){}};
function load(name,move){uid=name.toLowerCase();s=fresh();try{const old=move&&localStorage.getItem('ck'),v=JSON.parse(localStorage.getItem('ck:'+uid)||old);if(v&&v.n)s=v;if(old){localStorage.removeItem('ck');save()}}catch(e){}}
function win(p){s.pt=(s.pt||0)+p;save();draw();if(window.sync)sync()}
let time=0,timer;
