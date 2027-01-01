// 🦸 Жимсний Арлын дүрүүд: 5 баатар, дээрэмчид, хаадууд (бүгд кодоор угсарсан, өөрсдийн загвар)
const FR_HERO={
 fire:{name:'Галт баатар',skin:'#f2b98c',top:'#c9352b',trim:'#ffc64a',metal:'#ffbf45',pants:'#7a2320',boots:'#6b3a1e',glove:'#8a4a22',eye:'#d9661a',brow:'#5a2a14',hair:['short','#6b2f16'],hat:['helm','#ffbf45','#e0362a'],pads:1,plate:1,cape:'#d6352a',gem:'#ff6a1a'},
 ice:{name:'Мөсөн гүнж',skin:'#ffd9c4',top:'#3f86d6',trim:'#e8f4ff',metal:'#cfe4f7',pants:'#2f5fa8',boots:'#e8eef7',glove:'#eef4fb',eye:'#2f9be8',brow:'#b9cfe6',hair:['long','#eaf3ff'],hat:['tiara','#dff1ff','#58d4ff'],pads:1,plate:1,cape:'#8fd0ff',gem:'#4fd2ff',lash:1},
 bolt:{name:'Аянгын хүү',skin:'#e8a877',top:'#5b3fc4',trim:'#ffd23a',metal:'#ffd23a',pants:'#2e2760',boots:'#ffc32e',glove:'#3a2f80',eye:'#7a4bff',brow:'#c98a10',hair:['spike','#ffcf2e'],hat:['goggle','#4a3a2c','#7ce8ff'],pads:1,cape:'#ffd23a',gem:'#ffe23a'},
 wind:{name:'Салхин анч',skin:'#f6c9a0',top:'#3f9a56',trim:'#e9c46a',metal:'#e9c46a',pants:'#6b4a2c',boots:'#7a4f28',glove:'#7a4f28',eye:'#2fae62',brow:'#a8651e',hair:['bob','#d98a2c'],hat:['leaf','#e9c46a','#7dffb0'],pads:0,elf:1,cape:'#4fc27a',gem:'#7dffb0'},
 grav:{name:'Оддын шидтэн',skin:'#e9bfa6',top:'#2c1f5e',trim:'#d9c2ff',metal:'#b9a2ff',pants:'#1d1540',boots:'#4a2f8a',glove:'#5a3aa0',eye:'#9a4cff',brow:'#8f7fc0',hair:['spike','#e8e2ff'],hat:['orbit','#b9a2ff','#b56cff'],pads:1,plate:1,cape:'#6a2fc0',gem:'#c98aff'}};
// дайснууд: fruits.js-ийн KINDS-ийн дарааллаар
const FR_FOE=[
 {top:'#f2f2ee',stripe:'#3b6fae',pants:'#5a4634',boots:'#3a2a20',hat:['bandana','#d6293a'],skin:'#e5a57a',patch:1},
 {top:'#6c8f3f',pants:'#5a4028',boots:'#3a2a20',hat:['bandana','#2c3a24'],skin:'#c98a5c',leaf:1,beard:['short','#2a1c12']},
 {top:'#3c2c5a',trim:'#ffc64a',metal:'#ffbf45',pants:'#2a2230',boots:'#1f1712',hat:['tricorn','#1d1a26','#ffc64a'],skin:'#dca07a',beard:['big','#15121a'],pads:1,patch:1,gem:'#ff4d5e',cape:'#8a1f2e'},
 {top:'#b5452a',pants:'#3a2622',boots:'#241814',hat:['horns','#3a2622','#ffb020'],skin:'#c9744e',plateC:'#5a4a4c',pads:1,metal:'#6a5658',gem:'#ff7a1a'},
 {top:'#7a1420',trim:'#ffb020',metal:'#ffae35',pants:'#2e1214',boots:'#1f0e0e',hat:['crown','#ffbf3a','#ff5a1a'],skin:'#c25a3c',beard:['big','#ff6a1a',.5],pads:2,plate:1,gem:'#ff7a1a',cape:'#a81a1a',glowEye:'#ffb020'},
 {top:'#4a86c8',pants:'#3a4a68',boots:'#e9eef5',hat:['fur','#ffffff','#5b93cf'],skin:'#f0bfa0',beard:['short','#d9e2ee']},
 {top:'#6fb7dc',trim:'#ffffff',metal:'#bfe6ff',pants:'#3f6f9a',boots:'#dbeaf7',hat:['ice','#a8ecff','#4fd2ff'],skin:'#a9d6ee',beard:['big','#f4fbff'],pads:2,gem:'#4fd2ff',cape:'#dff3ff',glowEye:'#4fd2ff'},
 {top:'#d8a24c',pants:'#f0e4c8',boots:'#7a4f28',hat:['turban','#f6efdf','#c9452e'],skin:'#b87a4c',beard:['short','#1f1610']},
 {top:'#c08a1c',trim:'#fff0c0',metal:'#ffc64a',pants:'#1c5a8a',boots:'#7a4f28',hat:['turban','#1f74b8','#ffcf3a'],skin:'#a86c40',beard:['big','#1f1610'],pads:2,plate:1,gem:'#2fd0c0',cape:'#1f74b8'},
 {top:'#7d5cd6',metal:'#b9a2ff',trim:'#6ae8ff',pants:'#3f2f78',boots:'#2f2560',hat:['ice','#8ff0ff','#ff6ad5'],skin:'#d9c2f2',pads:1,plate:1,gem:'#6ae8ff',glowEye:'#6ae8ff'},
 {top:'#b8379e',metal:'#e0b8ff',trim:'#6ae8ff',pants:'#4a2070',boots:'#2f1850',hat:['ice','#ff8ae2','#6ae8ff'],skin:'#e0c8f6',beard:['big','#8a5cff'],pads:2,plate:1,gem:'#ff6ad5',cape:'#6a2fb8',glowEye:'#ff8ae2'},
 {top:'#35264a',pants:'#1c1428',boots:'#120c1a',hat:['hood','#2a1c3e'],skin:'#4a3a60',gem:'#a04bff',glowEye:'#c87bff',metal:'#4a4060',pads:1},
 {top:'#1d1030',trim:'#a04bff',metal:'#4a3d68',pants:'#120a1e',boots:'#0c0714',hat:['horns','#2a1c40','#c87bff'],skin:'#3a2a52',pads:2,plate:1,gem:'#b45cff',cape:'#3a1260',glowEye:'#e0a0ff'}];
const FR_CAP={top:'#f4f4f0',trim:'#ffc64a',metal:'#ffbf45',pants:'#2f3f66',boots:'#3a2a20',hat:['tricorn','#1f2c52','#ffc64a'],skin:'#eab48c',beard:['big','#e9e4da'],gem:'#3f9bf0',cape:'#2f4a8a'};
const frGeo=new Map();
function fruitParts(L,sword){const T=THREE,key=L;if(frGeo.has(key))return frGeo.get(key);
 const lo=!L.hair, // дайсан олон тул цөөн гурвалжинтай
  S=new T.SphereGeometry(1,lo?10:20,lo?7:14),s8=new T.SphereGeometry(1,lo?7:10,lo?5:8),B=(w,h,d,r)=>FX3.rbox(w,h,d,r,lo),cyl=(a,b,h,n=lo?12:18)=>new T.CylinderGeometry(a,b,h,n),cap=(r,h)=>new T.CapsuleGeometry(r,h,lo?2:5,lo?8:14),cone=(r,h,n=lo?8:14)=>new T.ConeGeometry(r,h,n),tor=(r,t,a=6.2832)=>new T.TorusGeometry(r,t,lo?5:8,lo?14:24,a);
 const metal={m:.92,g:.27,ao:.35},gold=L.trim||'#c9a25a',met=L.metal||'#a8adb8',gl=L.glove||'#5a3b26',leather={g:.5},G={e:1.6,g:.2,ao:0};
 const torso=[[B(.62,.28,.44,.12),L.pants,[0,.03,0]],[B(.78,.66,.5,.22),L.top,[0,.42,0]],[cyl(.17,.19,.2),L.skin,[0,.8,0]],
  [B(.8,.13,.53,.06),'#6b4022',[0,.14,0],leather],[B(.2,.18,.08,.04),gold,[0,.14,.27],metal]];
 if(L.stripe)for(const y of[.28,.42,.56])torso.push([B(.795,.065,.515,.03),L.stripe,[0,y,0]]);else if(!L.plate)torso.push([B(.09,.5,.03,.014),gold,[0,.45,.25],{g:.5}]);
 if(L.leaf)for(let i=0;i<7;i++)torso.push([S,i%2?'#3f8f3a':'#5cae48',[Math.sin(i*.9)*.42,.68+i%2*.03,Math.cos(i*.9)*.27],{s:[.14,.05,.1],r:[.3,i*.9,0]}]);
 if(L.plate){torso.push([S,met,[0,.5,.03],{...metal,s:[.42,.33,.29]}],[S,met,[0,.27,.04],{...metal,s:[.36,.16,.26]}],[tor(.27,.045),gold,[0,.72,.02],{...metal,r:[1.45,0,0]}],[B(.3,.05,.06,.02),gold,[-.15,.5,.3],{...metal,r:[0,-.3,.5]}],[B(.3,.05,.06,.02),gold,[.15,.5,.3],{...metal,r:[0,.3,-.5]}])}
 if(L.gem)torso.push([tor(.095,.028),gold,[0,.45,.32],metal],[S,L.gem,[0,.45,.32],{...G,s:[.08,.08,.045]}]);
 // урд хормой, хажуугийн хавтаснууд
 torso.push([B(.3,.32,.05,.024),L.cape||L.top,[0,-.1,.25],{r:[-.1,0,0]}],[B(.32,.05,.06,.02),gold,[0,-.25,.266],{...metal,r:[-.1,0,0]}]);
 for(const k of[-1,1])torso.push([B(.06,.3,.34,.03),L.plate?met:L.top,[k*.37,-.05,0],{...(L.plate?metal:{}),r:[0,0,k*.16]}]);
 if(!L.plate)torso.push([B(.1,.86,.56,.03),'#6b4022',[0,.44,0],{...leather,r:[0,0,.72],s:[1,.86,1]}]);
 const c=.36,head=[[S,L.skin,[0,c,0],{s:[.43,.41,.395],g:.5,ao:.22}],[s8,L.skin,[0,c-.045,.395],{s:[.055,.05,.05],g:.45}]];
 const dark=L.hat[0]==='hood';
 for(const k of[-1,1]){head.push(L.elf?[cone(.09,.38,8),L.skin,[k*.5,c+.06,-.02],{r:[0,0,-k*1.15],s:[1,1,.55],g:.5}]:[s8,L.skin,[k*.41,c-.03,0],{s:[.07,.1,.08],g:.5}]);
  if(L.patch&&k>0){head.push([S,'#1a1410',[k*.155,c+.03,.345],{s:[.11,.115,.055],g:.5}],[tor(.405,.016),'#1a1410',[0,c+.08,0],{r:[1.5,0,0],s:[1,.93,1]}]);continue}
  if(L.glowEye)head.push([S,L.glowEye,[k*.155,c+.03,.348],{s:[.095,.07,.045],r:[0,0,k*.25],e:2.4,ao:0}]);
  else head.push([S,'#ffffff',[k*.152,c+.03,.325],{s:[.108,.128,.07],g:.25,ao:.12}],[S,L.eye||'#4a3320',[k*.145,c+.022,.372],{s:[.07,.088,.032],g:.2,ao:.4}],[s8,'#14100e',[k*.143,c+.02,.392],{s:[.038,.05,.018],g:.15,ao:0}],[s8,'#ffffff',[k*.143+.026,c+.055,.404],{s:[.02,.022,.012],e:.9,ao:0}],[s8,'#ffffff',[k*.143-.02,c-.012,.404],{s:[.01,.011,.008],e:.6,ao:0}],[S,L.skin,[k*.155,c+.125,.318],{s:[.122,.06,.092],r:[0,0,L.eye?-k*.1:k*.22],g:.5,ao:.45}]);
  if(L.lash)head.push([cap(.014,.14),'#3a4a68',[k*.16,c+.142,.37],{r:[0,0,1.57-k*.25]}]);
  if(!dark)head.push([cap(.032,.13),L.brow||(L.beard?L.beard[1]:'#3a2414'),[k*.17,c+.185,.372],{r:[.2,0,1.57+(L.lash?-k*.1:k*.24)],g:.8}]);
  if(L.eye)head.push([s8,'#ff8a70',[k*.25,c-.1,.292],{s:[.06,.032,.02],g:.8,ao:0}])}
 // ам
 if(!L.beard&&!dark)head.push(L.eye?[tor(.075,.014,3.14),'#8a3326',[0,c-.145,.362],{r:[.25,0,3.14]}]:[B(.17,.045,.03,.014),'#6b241c',[0,c-.18,.345],{r:[.2,0,.08]}]);
 if(L.beard){const[t,bc,be]=L.beard,bo={g:.85,e:be||0};if(t==='short')head.push([S,bc,[0,c-.2,.08],{...bo,s:[.34,.21,.3]}],[B(.15,.04,.03,.014),'#7a2b20',[0,c-.14,.385]]);else{head.push([S,bc,[0,c-.24,.1],{...bo,s:[.37,.25,.31]}]);for(let i=-2;i<3;i++)head.push([cone(.105,.42-Math.abs(i)*.05,9),bc,[i*.125,c-.5+Math.abs(i)*.05,.2-Math.abs(i)*.04],{...bo,r:[3.0,0,i*.1]}]);for(const k of[-1,1])head.push([cap(.05,.15),bc,[k*.1,c-.1,.375],{...bo,r:[0,0,1.57+k*.5]}])}}
 // үс
 if(L.hair){const[t,hc]=L.hair,h={g:.55,ao:.45};head.push([S,hc,[0,c+.07,-.05],{...h,s:[.445,.39,.4]}]);
  for(let i=-2;i<3;i++)head.push([S,hc,[i*.145,c+.315-Math.abs(i)*.05,.24-Math.abs(i)*.03],{...h,s:[.115,.15,.1],r:[-.5,0,i*.22+.15]}]);
  if(t==='spike')for(let i=0;i<17;i++){const a=i*2.4,r=.1+i*.019;head.push([cone(.15,.62-i*.008,8),hc,[Math.cos(a)*r*1.1,c+.47-i*.019,Math.sin(a)*r*.95-.06],{...h,r:[Math.sin(a)*r*2.5,0,-Math.cos(a)*r*2.5]}])}
  if(t==='long'){for(let i=0;i<9;i++){const a=3.14+(i-4)*.36;head.push([cap(.12,.55),hc,[Math.sin(a)*.34,c-.24,Math.cos(a)*.3-.05],{...h,r:[.12*-Math.cos(a),0,Math.sin(a)*.14]}])}for(const k of[-1,1])head.push([cap(.075,.34),hc,[k*.37,c-.15,.16],{...h,r:[0,0,k*.08]}],[tor(.075,.024),L.trim,[k*.385,c-.33,.16],{r:[1.57,0,0],...metal}])}
  if(t==='bob'){for(let i=0;i<8;i++){const a=3.14+(i-3.5)*.44;head.push([S,hc,[Math.sin(a)*.37,c-.1,Math.cos(a)*.32-.03],{...h,s:[.14,.25,.13],r:[0,0,Math.sin(a)*.25]}])}for(let i=0;i<5;i++)head.push([S,hc,[.33+i*.03,c-.2-i*.12,-.16+i*.02],{...h,s:[.1-i*.008,.095,.1-i*.008]}])}
  if(t==='short')for(const k of[-1,1])head.push([S,hc,[k*.37,c-.03,.06],{...h,s:[.07,.19,.14]}])}
 // малгай
 {const[t,a,b]=L.hat,y=c+.14;
  if(t==='helm'){const dome=new T.SphereGeometry(1,24,12,0,6.2832,0,1.57);head.push([dome,a,[0,y,-.03],{...metal,s:[.5,.5,.47]}],[tor(.48,.052),L.trim,[0,y+.01,-.03],{...metal,r:[1.57,0,0],s:[1,.95,1]}],[cone(.085,.2),L.trim,[0,y+.55,-.03],metal],[s8,a,[0,y+.67,-.03],{...metal,s:[.06,.06,.06]}],[B(.13,.34,.06,.025),L.trim,[0,y+.17,.43],{...metal,r:[-.5,0,0]}],[S,L.gem,[0,y+.13,.475],{...G,s:[.055,.07,.035]}]);
   for(const k of[-1,1])head.push([B(.07,.36,.27,.035),a,[k*.455,c-.06,-.04],{...metal,r:[0,0,-k*.08]}],[B(.085,.05,.28,.02),L.trim,[k*.447,c-.23,-.04],metal]);head.push([S,a,[0,c-.08,-.3],{...metal,s:[.42,.24,.2]}]);
   for(let i=0;i<7;i++)head.push([S,b,[0,y+.76-i*.055-i*i*.008,-.08-i*.085],{s:[.1+.012*i*(6-i)/2,.13,.12],g:.85}])}
  if(t==='tiara'){head.push([tor(.44,.03),a,[0,y+.07,.0],{...metal,r:[1.35,0,0]}]);for(let i=-2;i<3;i++)head.push([new T.OctahedronGeometry(1),b,[i*.11,y+.25-Math.abs(i)*.05,.4-Math.abs(i)*.03],{...G,e:.8,s:[.045,.14-Math.abs(i)*.03,.035]}]);for(let i=0;i<14;i++){const q=i*.449;head.push([s8,'#ffffff',[Math.sin(q)*.27,-.03,Math.cos(q)*.24],{s:[.1,.095,.1],g:.95}])}}
  if(t==='goggle'){head.push([tor(.44,.045),a,[0,y+.1,-.01],{r:[1.4,0,0],g:.5}]);for(const k of[-1,1])head.push([cyl(.13,.13,.1),L.trim,[k*.14,y+.19,.4],{...metal,r:[1.2,0,0]}],[S,b,[k*.14,y+.215,.44],{s:[.1,.05,.1],r:[1.2,0,0],e:.35,g:.05,m:.4}])}
  if(t==='leaf'){head.push([tor(.44,.028),a,[0,y+.07,0],{...metal,r:[1.4,0,0]}],[S,b,[0,y+.13,.42],{...G,s:[.05,.06,.03]}]);for(const k of[-1,1])for(let i=0;i<4;i++)head.push([S,i%2?'#4fae52':'#7ccf62',[k*(.43-i*.01),y+.1+i*.075,.1-i*.1],{s:[.035,.14,.07],r:[-.7,0,-k*.35]}]);head.push([S,'#ffffff',[.43,y+.34,-.16],{s:[.02,.28,.075],r:[-.5,0,-.3],g:.8}])}
  if(t==='orbit'){head.push([tor(.68,.022),a,[0,c+.5,-.05],{...metal,r:[1.8,.22,0]}]);for(let i=0;i<5;i++){const q=i*1.2566+.5,s=.1-i%2*.035;head.push([s8,i%2?'#ffe9a8':b,[Math.sin(q)*.68,c+.5-Math.cos(q)*.15,-.05+Math.cos(q)*.66],{s:[s,s,s],e:1.5,ao:0}])}head.push([new T.OctahedronGeometry(1),b,[0,y+.2,.42],{e:1.4,s:[.06,.12,.04]}])}
  if(t==='bandana'){head.push([new T.SphereGeometry(1,20,10,0,6.2832,0,1.57),a,[0,y-.02,-.02],{s:[.45,.36,.42]}],[tor(.43,.045),a,[0,y,-.01],{r:[1.5,0,0],ao:.5}],[S,a,[.1,y-.02,-.45],{s:[.09,.08,.08]}]);for(const k of[-1,1])head.push([cone(.07,.32,8),a,[.1+k*.09,y-.2,-.5],{r:[.3,0,k*.35],s:[1,1,.4]}]);for(let i=0;i<5;i++)head.push([s8,'#ffffff',[(i-2)*.15,y+.14+i%2*.1,.35-Math.abs(i-2)*.05],{s:[.032,.032,.014],ao:0}])}
  if(t==='tricorn'){head.push([S,a,[0,y+.17,-.02],{s:[.42,.28,.4]}],[cyl(.62,.56,.05,24),a,[0,y+.05,0],{s:[1,1,.95]}]);for(const[k,z,w]of[[0,.5,0],[2.1,0,0],[-2.1,0,0]])head.push([B(.95,.34,.06,.03),a,[Math.sin(k)*.44,y+.2,Math.cos(k)*.44],{r:[-.28,k,0]}],[B(.97,.05,.075,.02),b,[Math.sin(k)*.49,y+.36,Math.cos(k)*.49],{...metal,r:[-.28,k,0]}]);head.push([S,'#f6f2e8',[0,y+.24,.54],{s:[.1,.09,.045]}],[B(.1,.06,.05,.015),'#f6f2e8',[0,y+.15,.535]]);for(const k of[-1,1])head.push([s8,'#14100e',[k*.038,y+.245,.58],{s:[.026,.028,.014],ao:0}]);head.push([S,'#ffffff',[-.42,y+.42,-.18],{s:[.05,.3,.11],r:[-.4,0,.5],g:.9}])}
  if(t==='crown'){head.push([cyl(.44,.41,.2,24),a,[0,y+.1,-.01],metal],[tor(.435,.03),a,[0,y+.02,-.01],{...metal,r:[1.57,0,0]}]);for(let i=0;i<8;i++){const q=i*.785;head.push([cone(.1,.28,4),a,[Math.sin(q)*.41,y+.3,Math.cos(q)*.41-.01],metal],[s8,b,[Math.sin(q)*.44,y+.12,Math.cos(q)*.44-.01],{...G,s:[.05,.05,.05]}])}head.push([S,b,[0,y+.17,0],{s:[.36,.22,.36],e:.7}])}
  if(t==='fur'||t==='hood'){head.push([S,t==='fur'?b:a,[0,c+.06,-.08],{s:[.49,.47,.45]}]);if(t==='fur'){for(let i=0;i<16;i++){const q=i*.3927;head.push([s8,a,[Math.sin(q)*.4,c+.04+Math.cos(q)*.4,.2],{s:[.11,.11,.1],g:.95}])}head.push([S,a,[0,y+.42,-.1],{s:[.12,.12,.12],g:.95}])}else head.push([tor(.4,.06),a,[0,c+.03,.2],{s:[1,1.08,1],ao:.5}],[cone(.3,.5),a,[0,y+.3,-.25],{r:[-.9,0,0]}])}
  if(t==='ice'){head.push([tor(.43,.045),L.metal||a,[0,y+.06,0],{...metal,r:[1.45,0,0]}]);for(let i=0;i<9;i++){const q=(i-4)*.5,z=Math.cos(q),h=.24+.14*z+i%2*.1;head.push([new T.OctahedronGeometry(1),i%2?b:a,[Math.sin(q)*.41,y+.1+h*.8,z*.39],{s:[.085,h,.085],r:[z*.2,0,-Math.sin(q)*.35],e:.55,g:.1}])}}
  if(t==='turban'){for(let i=0;i<4;i++)head.push([tor(.37-i*.065,.13),a,[0,y+.06+i*.1,-.02],{r:[1.45+i%2*.24,0,i],ao:.5}]);head.push([S,a,[0,y+.4,-.02],{s:[.2,.15,.2]}],[S,b,[0,y+.17,.46],{s:[.08,.1,.05],e:.6,g:.15}],[S,'#ffffff',[0,y+.42,.4],{s:[.045,.24,.09],r:[-.25,0,0],g:.9}])}
  if(t==='horns'){head.push([new T.SphereGeometry(1,20,10,0,6.2832,0,1.57),a,[0,y-.02,-.02],{m:.7,g:.4,s:[.47,.42,.45]}],[tor(.45,.045),b,[0,y,-.01],{...metal,r:[1.5,0,0]}]);for(const k of[-1,1])for(let i=0;i<6;i++){const q=i*.27;head.push([s8,i>3?b:'#efe2c8',[k*(.42+Math.sin(q)*.3),y+.12+i*.085,-.02+Math.sin(q)*.08],{s:[.115-i*.017,.115-i*.013,.115-i*.017],e:i>3?.9:0,g:.35}])}}}
 const arm=k=>{const a=[[cap(.125,.2),L.top,[k*.03,-.14,0]],[cap(.1,.16),L.plate?met:L.skin,[k*.04,-.34,0],L.plate?metal:{g:.5}],[cyl(.19,.135,.25),L.glove||L.metal?gl:L.skin,[k*.04,-.44,0],leather],[tor(.185,.036),gold,[k*.04,-.32,0],{...metal,r:[1.57,0,0]}],[S,L.glove?gl:L.skin,[k*.04,-.63,.02],{s:[.185,.175,.19],g:.5}]];
  for(let i=0;i<4;i++)a.push([cap(.05,.07),L.glove?gl:L.skin,[k*.04-.12+i*.08,-.7,.12],{r:[.5,0,0],g:.5}]);a.push([cap(.045,.07),L.glove?gl:L.skin,[k*.04-k*.13,-.6,.1],{r:[1,0,k*.5],g:.5}]);
  if(L.glove)a.push([B(.2,.17,.05,.022),met,[k*.04,-.45,.15],metal],[S,L.gem,[k*.04,-.45,.185],{...G,s:[.045,.055,.025]}]);
  if(L.pads)for(let i=0;i<L.pads;i++)a.push([S,met,[k*(.05+i*.07),.06+i*.13,0],{...metal,s:[.25,.19-i*.02,.27],r:[0,0,-k*.35]}],[tor(.235,.034),gold,[k*(.08+i*.07),-.02+i*.13,0],{...metal,r:[1.57,-k*.35,0],s:[1,1.08,1]}]);if(L.pads>1)for(const z of[-.12,.12])a.push([cone(.065,.3,8),L.gem||gold,[k*.2,.3,z],{r:[0,0,-k*.55],e:.5}]);
  if(sword&&k<0){const x=k*.04;a.push([cap(.035,.2),'#4a2a16',[x,-.64,.08],{r:[1.57,0,0]}],[B(.26,.3,.055,.025),'#ffc64a',[x,-.63,.22],metal],[s8,'#ffc64a',[x,-.64,-.1],{...metal,s:[.055,.055,.055]}]);for(let i=0;i<6;i++)a.push([B(.045,.2-i*.012,.23,.018),'#dfe6f2',[x,-.62+i*i*.014,.34+i*.19],{m:.95,g:.2,r:[-i*.14,0,0]}]);a.push([cone(.085,.24,4),'#dfe6f2',[x,-.62+.53,1.5],{m:.95,g:.2,r:[.72,0,0],s:[.3,1,1]}])}
  return a};
 const leg=k=>[[cap(.155,.2),L.pants,[0,-.18,0]],[cyl(.16,.18,.28),L.boots,[0,-.52,0],leather],[tor(.165,.045),L.plate||L.glove?gold:L.boots,[0,-.4,0],{...(L.plate||L.glove?metal:leather),r:[1.57,0,0]}],[S,L.boots,[0,-.66,.07],{...leather,s:[.175,.13,.27]}],[B(.33,.06,.52,.03),'#2a1c14',[0,-.75,.06]],...(L.plate?[[S,met,[0,-.3,.13],{...metal,s:[.12,.13,.07]}],[B(.19,.24,.06,.03),met,[0,-.5,.155],metal],[S,met,[0,-.64,.2],{...metal,s:[.16,.11,.15]}]]:[])];
 const M=FX3.merge,out={torso:M(torso),head:M(head),arms:[M(arm(-1)),M(arm(1))],legs:[M(leg(-1)),M(leg(1))]};frGeo.set(key,out);return out}
// дүр угсарна: {g,legs,arms,torso,head,body,cape}
function fruitRig(L,env,{sword=false,shadow=true}={}){const T=THREE,P=fruitParts(L,sword),body=FX3.skin(env,L.glowEye||'#ffe2b0'),g=new T.Group(),torso=new T.Group(),head=new T.Group();torso.position.y=.78;head.position.y=.74;g.add(torso);
 const put=(geo,to)=>{const m=new T.Mesh(geo,body);m.castShadow=m.receiveShadow=shadow;to.add(m);return m};put(P.torso,torso);put(P.head,head);torso.add(head);
 const arms=[-1,1].map((k,i)=>{const a=new T.Group();a.position.set(k*.46,.64,0);a.rotation.z=k*.2;put(P.arms[i],a);torso.add(a);return a}),legs=[-1,1].map((k,i)=>{const l=new T.Group();l.position.set(k*.19,.78,0);put(P.legs[i],l);g.add(l);return l});
 let cape=null;if(L.cape){const geo=new T.PlaneGeometry(1,1.25,8,9),m=new T.Mesh(geo,new T.MeshStandardMaterial({color:L.cape,side:T.DoubleSide,roughness:.75,emissive:L.cape,emissiveIntensity:.08}));m.castShadow=shadow;m.position.set(0,.74,-.27);torso.add(m);const p=geo.attributes.position,b=p.array.slice();
  // нөмрөг салхинд намирна: w=хүч
  cape=(t,w)=>{for(let i=0;i<p.count;i++){const x=b[i*3],d=.625-b[i*3+1],k=d/1.25;p.setXYZ(i,x*(.72+k*.42),-d*(1-w*.28*k),-Math.abs(x)*-.12-k*(.12+w*.75)-Math.sin(t*(5+w*5)+d*4+x*2)*.07*k*(1+w)-Math.cos(x*9)*.035*k)}p.needsUpdate=true;geo.computeVertexNormals()};cape(0,0)}
 return{g,legs,arms,torso,head,body,cape}}
