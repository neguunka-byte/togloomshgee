// 🎨 3D тоглоомуудын нийтлэг график: бөөрөнхий хэлбэр, металл гялбаа, гэрэлтэлт (bloom), дүр угсрагч
const FX3=(()=>{
 const cache={};
 // ирмэг нь бөөрөнхий хайрцаг
 function rbox(w,h,d,r,lo){const T=THREE,H=[w/2,h/2,d/2];r=Math.min(r??Math.min(w,h,d)*.22,...H);const n6=lo?3:6,key=[w,h,d,r,n6].join();if(cache[key])return cache[key];
  const g=new T.BoxGeometry(w,h,d,n6,n6,n6),p=g.attributes.position.array,n=g.attributes.normal.array;
  for(let i=0;i<p.length;i+=3){let q=[0,0,0],c=[0,0,0],l=0;for(let a=0;a<3;a++){const k=H[a],u=Math.round((p[i+a]+k)/(2*k)*n6);q[a]=(lo?[-k,-k+r,k-r,k]:[-k,-k+.3*r,-k+r,0,k-r,k-.3*r,k])[u];c[a]=Math.max(-k+r,Math.min(k-r,q[a]));l+=(q[a]-c[a])**2}
   l=Math.sqrt(l)||1;for(let a=0;a<3;a++){n[i+a]=(q[a]-c[a])/l;p[i+a]=c[a]+n[i+a]*r}}
  return cache[key]=g}
 // олон хэлбэрийг НЭГ mesh болгож нийлүүлнэ: өнгө, металл, гэрэлтэлт нь цэг бүрт хадгалагдана (зурах ажил цөөрнө)
 // мөр: [хэлбэр, өнгө, [x,y,z], {r:[эргэлт], s:[томруулалт], m:металл, g:барзгар, e:гэрэл, ao:сүүдэр}]
 function merge(list){const T=THREE,P=[],N=[],C=[],M=[],I=[],m4=new T.Matrix4(),n3=new T.Matrix3(),q=new T.Quaternion(),v=new T.Vector3(),col=new T.Color();let base=0;
  for(const[geo,c,pos=[0,0,0],o={}]of list){const s=o.s||[1,1,1];m4.compose(new T.Vector3(...pos),q.setFromEuler(new T.Euler(...(o.r||[0,0,0]))),new T.Vector3(...s));n3.getNormalMatrix(m4);col.set(c);const p=geo.attributes.position,n=geo.attributes.normal,ao=o.ao??.3;
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);const k=1-ao*(.5-v.y*.5);C.push(col.r*k,col.g*k,col.b*k);M.push(o.m||0,o.g??.65,o.e||0)}
   if(geo.index)for(const i of geo.index.array)I.push(i+base);else for(let i=0;i<p.count;i++)I.push(i+base);base+=p.count}
  const g=new T.BufferGeometry(),f=(a,k=3)=>new T.Float32BufferAttribute(a,k);g.setAttribute('position',f(P));g.setAttribute('normal',f(N));g.setAttribute('color',f(C));g.setAttribute('aM',f(M));g.setIndex(I);return g}
 // merge-ийн материал: ирмэгийн гэрэлтэй (rim)
 function skin(env,rim='#ffe2b0',power=.55){const T=THREE,m=new T.MeshStandardMaterial({vertexColors:true,envMap:env||null,envMapIntensity:.75}),c=new T.Color(rim).multiplyScalar(power);
  m.onBeforeCompile=s=>{s.uniforms.uRim={value:c};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aM;varying vec3 vM;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vM;uniform vec3 uRim;').replace('#include <roughnessmap_fragment>','float roughnessFactor=vM.y;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.x;')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vM.z;{float k=1.-saturate(dot(normal,normalize(vViewPosition)));totalEmissiveRadiance+=uRim*k*k*k*(.45+.55*saturate(normal.y+.3))*(.35+diffuseColor.rgb);}')};
  m.customProgramCacheKey=()=>'fx3skin';return m}
 // металл юманд тусах орчин: дээрээс дулаан гэрэл, хажуугаас хөх, доороос бор
 function env(ren,sky='#9fd4ff',ground='#7a5a3a'){const T=THREE,s=new T.Scene(),geo=new T.SphereGeometry(10,24,16),p=geo.attributes.position,c=new Float32Array(p.count*3),a=new T.Color(sky),b=new T.Color('#fff0d0'),d=new T.Color(ground),x=new T.Color();
  for(let i=0;i<p.count;i++){const y=p.getY(i)/10;x.copy(y>0?b:d).lerp(y>0?a:b,y>0?Math.min(1,y*1.6):Math.max(0,1+y*5));x.toArray(c,i*3)}geo.setAttribute('color',new T.BufferAttribute(c,3));s.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
  for(const[col,k,w,h,px,py,pz]of[['#ffe6b0',14,5,3,4,7,5],['#bfe0ff',7,2,7,-8,2,2],['#ffffff',9,7,1.2,0,8,-4],['#ffd9a0',6,1.5,5,8,1,-3]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(k),side:T.DoubleSide}));m.position.set(px,py,pz);m.lookAt(0,0,0);s.add(m)}
  const g=new T.PMREMGenerator(ren),t=g.fromScene(s,.03).texture;g.dispose();return t}
 // ── bloom: тод газар зөөлөн гэрэлтэнэ. Утас удаашрвал чанарыг өөрөө бууруулна ──
 function post(ren,{power=.38,sat=1.12,vig=.28,maxPr=2}={}){const T=THREE,cam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2)),sc=new T.Scene();quad.frustumCulled=false;sc.add(quad);
  const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  const bright=mk('varying vec2 v;uniform sampler2D t;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(6.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.7,3.6,l),1.);}',{t:{value:null}});
  const blur=mk('varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
  const mix=mk('varying vec2 v;uniform sampler2D t,a,b;uniform float p,s,g;void main(){gl_FragColor=vec4(texture2D(t,v).rgb+(texture2D(a,v).rgb+texture2D(b,v).rgb*1.3)*p,1.);\n#include <tonemapping_fragment>\nvec3 c=gl_FragColor.rgb;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,s),0.);vec2 q=v-.5;c*=1.-g*smoothstep(.15,.75,dot(q,q)*1.9);gl_FragColor.rgb=c;\n#include <colorspace_fragment>\n}',{t:{value:null},a:{value:null},b:{value:null},p:{value:power},s:{value:sat},g:{value:vig}});
  let W=2,H=2,rts=null,q=window.FX_Q??2,acc=0,cnt=0;
  const free=()=>{rts?.forEach(r=>r.dispose());rts=null};
  const pr=()=>Math.min([1,1.25,maxPr][q],devicePixelRatio||1);
  function size(w,h){W=w;H=h;ren.setPixelRatio(pr());ren.setSize(w,h,false);free();if(!q)return;const x=Math.floor(w*pr()),y=Math.floor(h*pr()),o={type:T.HalfFloatType,depthBuffer:false};rts=[new T.WebGLRenderTarget(x,y,{type:T.HalfFloatType,samples:q>1?4:2})];for(const k of[4,4,10,10])rts.push(new T.WebGLRenderTarget(Math.max(1,x/k|0),Math.max(1,y/k|0),o))}
  const pass=(m,to)=>{quad.material=m;ren.setRenderTarget(to);ren.render(sc,cam)};
  function render(scene,c){if(!q||!rts){ren.setRenderTarget(null);return ren.render(scene,c)}const[a,b1,b2,s1,s2]=rts;ren.setRenderTarget(a);ren.render(scene,c);
   const sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;bright.uniforms.t.value=a.texture;pass(bright,b1);const B=(from,to,x,y)=>{blur.uniforms.t.value=from.texture;blur.uniforms.d.value.set(x/to.width,y/to.height);pass(blur,to)};B(b1,b2,1,0);B(b2,b1,0,1);B(b1,s2,1,0);B(s2,s1,0,1);B(s1,s2,1.6,0);B(s2,s1,0,1.6);
   Object.assign(mix.uniforms.t,{value:a.texture});mix.uniforms.a.value=b1.texture;mix.uniforms.b.value=s1.texture;pass(mix,null);ren.shadowMap.autoUpdate=sh}
  // 60 кадр тутамд хурдыг шалгана (ms)
  const pace=ms=>{if(window.FX_Q!=null||ms>200)return;acc+=ms;if(++cnt<60)return;const a=acc/cnt;acc=cnt=0;if(a>27&&q){q--;size(W,H)}};
  return{size,render,pace,dispose(){free();bright.dispose();blur.dispose();mix.dispose();quad.geometry.dispose()},get q(){return q}}}
 // толботой, амьд харагдах гадарга (өвс, элс)
 const tiles={};
 function grain(kind='turf'){if(tiles[kind])return tiles[kind];const T=THREE,c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#e9e9e9';g.fillRect(0,0,512,512);const wrap=(x,y,f)=>{for(const a of[0,-512,512])for(const b of[0,-512,512])f(x+a,y+b)};
  for(let i=0;i<46;i++){const r=30+Math.random()*80,l=Math.random()<.5;wrap(Math.random()*512,Math.random()*512,(x,y)=>{if(x<-r||y<-r||x>512+r||y>512+r)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,l?'#ffffff66':'#9a9a9a4d');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)})}
  if(kind==='turf')for(let i=0;i<2600;i++){g.strokeStyle=i%2?'#ffffff70':'#70707050';g.lineWidth=1.4;const x=Math.random()*512,y=Math.random()*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*5-2.5,y-4-Math.random()*6);g.stroke()}
  else for(let i=0;i<5200;i++){g.fillStyle=i%2?'#ffffff80':'#80808048';g.fillRect(Math.random()*512,Math.random()*512,1.6,1.6)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.repeat.set(5,5);return tiles[kind]=t}
 // бөмбөгөр навчис, үүл: дээрээ цайвар, доороо бараан
 function puff(r,col,seed=1,top='#fff3b0',k=.35){const T=THREE,g=new T.IcosahedronGeometry(r,3),p=g.attributes.position,c=new Float32Array(p.count*3),a=new T.Color(col),b=new T.Color(top),x=new T.Color(),v=new T.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const n=1+.09*Math.sin(v.x*7+seed)*Math.cos(v.y*6+seed*2)+.06*Math.sin(v.z*11+seed*3);const y=v.y*.5+.5;x.copy(a).lerp(b,k*y*y).multiplyScalar(.55+.5*y);x.toArray(c,i*3);p.setXYZ(i,v.x*r*n,v.y*r*n,v.z*r*n)}
  // icosahedron нь салангид гурвалжинтай тул нормалийг чиглэлээр нь өгч гөлгөр болгоно
  const n=g.attributes.normal;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();n.setXYZ(i,v.x,v.y,v.z)}g.setAttribute('color',new T.BufferAttribute(c,3));return g}
 return{rbox,merge,skin,env,post,grain,puff}})();
