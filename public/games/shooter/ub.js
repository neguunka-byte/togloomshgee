// 🏙 Улаанбаатарын төв: барилгуудыг энгийн хэлбэрээр дүрсэлж нэрийг нь бичсэн (өөрсдөө зурсан)
function ubCity({T,scene,add,box,cyl,ball,mat,lit,canvasTex}){
 const rects=[],meshes=[];
 // цонхтой нүүр: суурь өнгө, шилний өнгө, багана × давхар
 const facade=(base,glass,cols,rows)=>new T.MeshStandardMaterial({roughness:.6,map:canvasTex(256,256,g=>{g.fillStyle=base;g.fillRect(0,0,256,256);const w=256/cols,h=256/rows;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){g.fillStyle=(i*7+j*3)%11===0?'#ffe08a':glass;g.fillRect(i*w+w*.18,j*h+h*.18,w*.64,h*.62)}})});
 const label=(text,x,y,z)=>{const t=canvasTex(640,96,g=>{g.fillStyle='#14123acc';g.beginPath();g.roundRect?g.roundRect(4,4,632,88,24):g.rect(4,4,632,88);g.fill();g.fillStyle='#fff';g.font='800 44px Rubik,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,320,50,610)});
  const s=new T.Sprite(new T.SpriteMaterial({map:t,fog:false,depthWrite:false}));s.scale.set(13,1.95,1);s.position.set(x,y,z);scene.add(s)};
 // үндсэн биет: мөргөлдөх, сум хаах талбайтай
 const block=(x,z,w,h,d,m)=>{const b=box(w,h,d,m,x,h/2,z);rects.push([x,z,w,d]);meshes.push(b);return b};
 const columns=(x,z,n,gap,h,alongX,col='#fbf7ee')=>{for(let i=0;i<n;i++){const o=(i-(n-1)/2)*gap;cyl(.38,.42,h,col,x+(alongX?o:0),h/2,z+(alongX?0:o))}};
 // ── Төрийн ордон (хойд талд), Чингис хааны суудаг хөшөө ──
 block(0,-49,46,8,8,facade('#d8d4cc','#46618c',18,3));box(47,.6,9,'#b7b1a6',0,8.3,-49);
 box(16,10.5,3,'#e9e5dc',0,5.25,-44);columns(0,-42,8,2.1,8.6,true);box(17,1,4,'#cfc9bd',0,9.2,-43);box(17,.5,6,'#9d978c',0,.25,-42);rects.push([0,-43,17,5]);
 const bronze=mat('#7a5a32',{m:.6});box(3,1.4,2,'#8d877d',0,1.2,-40.6);box(2.4,2.2,1,bronze,0,3,-41.2);box(1.6,1.8,1,bronze,0,3.1,-40.6);ball(.62,bronze,0,4.5,-40.5);box(1.9,.7,1.3,bronze,0,2.2,-40.1);for(const k of[-1,1]){box(.5,1,.5,bronze,k*.6,1.9,-39.5);box(.45,1.2,.5,bronze,k*1.1,3,-40.4)}rects.push([0,-40.4,3.4,2.4]);
 label('Төрийн ордон',0,14.5,-43);
 for(const k of[-1,1]){const x=k*13;cyl(.12,.12,11,'#d7dbe6',x,5.5,-38);box(3,1.8,.08,'#d6293a',x+1.6,10,-38);box(1,1.82,.1,'#1857b8',x+1.6,10,-38);ball(.18,lit('#ffd43a'),x+.6,10.2,-37.9)}
 // ── Сүхбаатарын морьт хөшөө (талбайн төвд) ──
 block(0,-10,5,3.4,5,'#9c6f64');box(5.8,.4,5.8,'#7f5a51',0,.2,-10);box(4.2,.5,4.2,'#b88a7d',0,3.6,-10);
 {const h=bronze;box(1.1,1.2,3,h,0,5.4,-10);for(const a of[-.35,.35]){box(.3,1.5,.3,h,a,4.5,-11.1);box(.3,1.5,.3,h,a,4.5,-8.9)}box(.6,1.5,.7,h,0,6.4,-11.5).rotation.x=-.5;box(.55,.6,1.1,h,0,7.1,-12.1);box(.25,1.1,.25,h,0,5.4,-8.3).rotation.x=.5;
  box(.9,1.3,.7,h,0,6.7,-9.9);ball(.4,h,0,7.75,-9.9);box(.24,1.4,.24,h,.55,7.5,-10.2).rotation.z=-.5;box(.24,.9,.24,h,-.55,6.7,-10.2).rotation.z=.4}
 label('Сүхбаатарын хөшөө',0,9.6,-10);
 // ── Соёлын төв өргөө (зүүн) ──
 block(45,-18,12,10,26,facade('#e6e0d2','#3f7fae',10,4));box(13,.7,27,'#b9b2a2',45,10.3,-18);columns(38.4,-18,9,2.8,7,false);box(2.2,.8,26,'#d3ccbc',38.6,7.3,-18);label('Соёлын төв өргөө',39,13.4,-18);
 // ── Дуурь бүжгийн эрдмийн театр (ягаан, цагаан баганатай) ──
 block(43,18,14,8,16,facade('#e79aa4','#7c3a52',5,3));box(15,.6,17,'#fbf7ee',43,8.3,18);columns(35,18,6,2.4,6.6,false);box(2,.9,15,'#fbf7ee',35.2,7,18);
 {const s=new T.Shape([new T.Vector2(-7.5,0),new T.Vector2(7.5,0),new T.Vector2(0,3)]),m=add(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false}),'#fbf7ee',34.4,7.45,18);m.rotation.y=Math.PI/2}
 label('Дуурь бүжгийн театр',35,12.4,18);
 // ── Төв шуудан (баруун урд) ──
 block(-44,18,13,7,16,facade('#e3c891','#5a4a6a',6,3));box(14,.6,17,'#a98a58',-44,7.3,18);box(4,3,5,'#e3c891',-40,8.8,18);{const c=cyl(1.1,1.1,.2,'#ffffff',-37.9,8.9,18);c.rotation.z=Math.PI/2;box(.08,.8,.1,'#222',-37.75,9.2,18);box(.08,.1,.6,'#222',-37.75,8.9,18.25)}label('Төв шуудан',-37,12.4,18);
 // ── Хөрөнгийн бирж (баруун) ──
 block(-46,-17,10,8,22,facade('#f0d3c4','#6a4a63',8,3));box(11,.7,23,'#fbf7ee',-46,8.3,-17);columns(-40.3,-17,8,2.6,7,false);box(1.8,.8,21,'#fbf7ee',-40.4,7.3,-17);label('Хөрөнгийн бирж',-40,11.6,-17);
 // ── Энхтайваны өргөн чөлөө, машинууд ──
 const road=add(new T.PlaneGeometry(118,8),'#3a3d4a',0,.02,33,scene,false);road.rotation.x=-Math.PI/2;road.receiveShadow=true;
 for(let x=-54;x<=54;x+=7){const l=add(new T.PlaneGeometry(3,.25),lit('#ffe9a8'),x,.035,33,scene,false);l.rotation.x=-Math.PI/2}
 for(const[x,z,c]of[[-34,31,'#e8456b'],[-16,35,'#ffffff'],[14,31,'#2f8cff'],[30,35,'#ffd43a'],[46,31,'#3ec46d']]){const b=block(x,z,3.8,1,1.9,c);box(2,.8,1.75,'#28344f',-.2,.85,0,b);for(const a of[-1.25,1.25])for(const k of[-1,1])cyl(.4,.4,.25,'#14141c',a,-.35,k*.95,b,10).rotation.x=Math.PI/2}
 // ── Хотын захиргаа ──
 block(-29,49,18,9,9,facade('#c9c1b4','#3d5878',10,4));box(19,.6,10,'#968d7f',-29,9.3,49);box(6,2.4,6,'#c9c1b4',-29,10.5,49);label('Хотын захиргаа',-29,13.8,45);
 // ── Blue Sky цамхаг (дарвуулт хөлөг шиг муруй цэнхэр шил) ──
 {const s=new T.Shape();s.moveTo(-7.5,0);s.lineTo(7.5,0);s.lineTo(7.5,14);s.quadraticCurveTo(5,30,-6,38);s.quadraticCurveTo(-4,24,-7.5,0);
  const glass=new T.MeshStandardMaterial({color:'#2f86d8',metalness:.35,roughness:.25,emissive:'#0d3a6b',emissiveIntensity:.5}),m=add(new T.ExtrudeGeometry(s,{depth:5,bevelEnabled:false}),glass,2,0,47.5);meshes.push(m);rects.push([2,50,15,5]);
  for(let y=3;y<32;y+=2.6){const w=y<14?14.4:14.4-(y-14)*.5;box(w,.12,5.1,lit('#a9dcff'),-7.2+w/2,y,2.5,m,false)}}
 label('Blue Sky цамхаг',2,40,49);
 // ── Central Tower (шилэн өндөр барилга) ──
 block(30,49,11,27,10,facade('#2c5f66','#8fe0d8',8,14));box(11.6,.8,10.6,'#d9e7e6',30,27.4,49);box(12,4,11,'#d9d2c4',30,2,49);label('Central Tower',30,30.5,45);
 // талбайн сүлжээ шугам, зүлэг
 for(const x of[-22,22]){const g=add(new T.PlaneGeometry(9,30),'#4fa75a',x,.015,2,scene,false);g.rotation.x=-Math.PI/2;g.receiveShadow=true;for(let z=-10;z<=14;z+=6){cyl(.2,.28,1.6,'#6e4428',x,.8,z);ball(1.15,'#2f9e63',x,2.4,z)}}
 label('Сүхбаатарын талбай',0,5.2,24);
 return{rects,meshes}}
