/**
 * Blackthorn Estate — original fictional gothic mystery production backlot.
 * All external-looking props resolve through the local Tevy catalog; the
 * manor, chapel and modular hall pieces are real Tevy assets. No audio,
 * no graphic content, no newly generated avatars.
 */
import {createRockyCliff,createHangingIvy} from '../terrain-aaa.js';
const TAU=Math.PI*2,PI=Math.PI,NX=160,NZ=152,X0=-84,Z0=-88,W=168,D=168;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{let s=clamp((x-a)/(b-a),0,1);return s*s*(3-2*s)};
const gauss=(x,c,r)=>Math.exp(-Math.pow((x-c)/r,2));
const pad=(x,z,cx,cz,rx,rz,f=2.5)=>(1-smooth(rx,rx+f,Math.abs(x-cx)))*(1-smooth(rz,rz+f,Math.abs(z-cz)));
const ripple=(x,z)=>.46*Math.sin(x*.21+z*.18)+.28*Math.cos(z*.29-x*.14)+.16*Math.sin(x*.77+z*.53)+.1*Math.sin(x*2.25-z*1.13);
function height(x,z){
 let h=.16+1.1*ripple(x,z);
 h+=5.8*gauss(x,0,25)*gauss(z,-36,22)+3.6*gauss(x,-53,20)*gauss(z,-13,35)+3.2*gauss(x,51,20)*gauss(z,-27,26);
 // Level foundations and sculpted approach: deliberate, film-ready staging.
 const drive=(1-smooth(3.8,6.4,Math.abs(x)))*smooth(-27,-20,z)*(1-smooth(49,65,z));
 h=mix(h,.34+4.0*(1-smooth(-23,-4,z)),drive);
 h=mix(h,1.25,pad(x,z,0,-8.8,7.4,6.5,2.8));
 h=mix(h,4.65,pad(x,z,0,-34.0,17.2,14.0,3.9));
 h=mix(h,.62,pad(x,z,27.3,-9.0,7.4,8.6,2.9));
 h=mix(h,.38,pad(x,z,27.3,10.8,12.3,12.2,2.1));
 h=mix(h,.48,pad(x,z,-35.0,-21.2,7.0,12.8,3.2));
 // A grounded forest trail curls between two gentle hills.
 const trailX=-15.4+2.3*Math.sin((z-12)*.105);
 const t=(1-smooth(1.3,3.3,Math.abs(x-trailX)))*smooth(-17,-9,z)*(1-smooth(39,51,z));
 h=mix(h,.36+.90*(1-smooth(-6,34,z)),t*.83);
 return h;
}
function ground(x,z){
 if(x<X0||x>X0+W||z<Z0||z>Z0+D)return -.35;
 const sx=W/NX,sz=D/NZ,f=clamp((x-X0)/sx,0,NX-1e-6),g=clamp((z-Z0)/sz,0,NZ-1e-6),ix=Math.floor(f),iz=Math.floor(g),u=f-ix,v=g-iz,xx=X0+ix*sx,zz=Z0+iz*sz;
 const a=height(xx,zz),b=height(xx+sx,zz),c=height(xx,zz+sz),d=height(xx+sx,zz+sz);
 return u+v<=1?a+u*(b-a)+v*(c-a):d+(1-u)*(c-d)+(1-v)*(b-d);
}
function std(T,c,rough=.84,extra={}){return new T.MeshStandardMaterial({color:c,roughness:rough,...extra});}
function mesh(ctx,g,m,name,x,y,z,zone='common',shadow=true){const o=new ctx.THREE.Mesh(g,m);o.name=name;o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;ctx.add(o,zone);return o}
function box(ctx,name,x,y,z,w,h,d,mat,zone='common',yaw=0,shadow=true){let o=mesh(ctx,new ctx.THREE.BoxGeometry(w,h,d),typeof mat==='string'?std(ctx.THREE,mat):mat,name,x,y,z,zone,shadow);o.rotation.y=yaw;return o}
function place(ctx,slug,x,z,size,opt={}){let {y=ground(x,z),fit='height',yaw=0,lod='lod1',zone='common',shadow=true,name}=opt;ctx.asset(slug,x,y,z,{size,fit,yaw,lod,zone,shadow,name:name||slug.replaceAll('-',' ')});}
function cylinder(ctx,name,x,y,z,r1,r2,h,mat,zone='common',seg=10,shadow=true){return mesh(ctx,new ctx.THREE.CylinderGeometry(r1,r2,h,seg),mat,name,x,y,z,zone,shadow)}
function stick(T,g,a,b,r,mat,n='Timber or iron detail'){const q=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r,r,q.length(),8),mat);m.name=n;m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.normalize());m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function v(T,x,y,z){return new T.Vector3(x,y,z)}
function terrainMat(T){
 const m=std(T,'#fff',.97,{vertexColors:true});m.name='Blackthorn | world-space soil, verdigris, and damp leaf litter';
 m.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vEstate;').replace('#include <project_vertex>','vEstate=(modelMatrix*vec4(transformed,1.0)).xyz;\n#include <project_vertex>');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vEstate;
 float btHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float btNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(btHash(i),btHash(i+vec2(1.,0.)),f.x),mix(btHash(i+vec2(0.,1.)),btHash(i+vec2(1.)),f.x),f.y);}
 `).replace('#include <color_fragment>',`#include <color_fragment>
 vec2 c=vEstate.xz+vec2(vEstate.y*.21,-vEstate.y*.32);
 float big=btNoise(c*.39),med=btNoise(c*2.53+vec2(5.7,7.1)),small=btNoise(c*13.);
 diffuseColor.rgb*=.82+big*.24+med*.12+small*.07;
 `);
 };
 m.customProgramCacheKey=()=> 'blackthorn-ground-v1';return m;
}
function terrain(ctx){
 const T=ctx.THREE,g=new T.PlaneGeometry(W,D,NX,NZ);g.rotateX(-PI/2);g.translate(X0+W/2,0,Z0+D/2);const a=g.attributes.position,col=new Float32Array(a.count*3),leaf=new T.Color('#253c30'),moss=new T.Color('#4a5339'),mud=new T.Color('#3d362b'),stone=new T.Color('#68645b'),c=new T.Color();
 for(let i=0;i<a.count;i++){
  let x=a.getX(i),z=a.getZ(i),y=height(x,z);a.setY(i,y);let n=ripple(x,z);
  c.copy(leaf).lerp(moss,.32+.28*n).lerp(mud,smooth(.17,.70,n)*.34);
  let s=Math.hypot(height(x+.3,z)-height(x-.3,z),height(x,z+.3)-height(x,z-.3))/.6;
  c.lerp(stone,smooth(.45,1.5,s)*.59).multiplyScalar(.94+n*.18);col.set([c.r,c.g,c.b],i*3);
 }
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();mesh(ctx,g,terrainMat(T),'Blackthorn sculpted estate landscape',0,0,0,'common',false);
 // Dark distant ground under the surveyed terrain prevents exposed panorama.
 const far=new T.PlaneGeometry(1100,1100,8,8);far.rotateX(-PI/2);mesh(ctx,far,std(T,'#34483b',.98),'Continuous woodland horizon',0,-1.05,0,'common',false);
}
function ribbon(ctx,pts,width,color,zone='common'){
 const T=ctx.THREE,curve=new T.CatmullRomCurve3(pts.map(p=>v(T,p[0],0,p[1]))),P=[],C=[],idx=[],N=180,M=9;
 const base=new T.Color(color),edge=new T.Color('#43382c');
 for(let i=0;i<=N;i++){let p=curve.getPointAt(i/N),t=curve.getTangentAt(i/N);for(let j=0;j<M;j++){
  let u=(j/(M-1)-.5)*width,x=p.x-t.z*u,z=p.z+t.x*u;P.push(x,ground(x,z)+.085,z);const c=base.clone().lerp(edge,(j===0||j===M-1)?.65:.06).multiplyScalar(.90+.14*ripple(x,z));C.push(c.r,c.g,c.b)
 }}
 for(let i=0;i<N;i++)for(let j=0;j<M-1;j++){let a=i*M+j,b=a+M;idx.push(a,b,a+1,b,b+1,a+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(idx);g.computeVertexNormals();
 mesh(ctx,g,terrainMat(T),'Worn estate gravel track',0,0,0,zone,false);
 const list=ctx.scene.userData.blackthornTrails||[];list.push({curve,width});ctx.scene.userData.blackthornTrails=list;return curve;
}
function steppingStones(ctx,curve,zone,N=60){
 const T=ctx.THREE,geo=new T.BoxGeometry(.62,.095,.63),mat=std(T,'#6e7067',.71),d=new T.Object3D(),col=new T.Color();
 let seed=834219;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const m=new T.InstancedMesh(geo,mat,N*2);let k=0;
 for(let i=0;i<N;i++){
  let t=(i+.35)/N,p=curve.getPointAt(t),q=curve.getTangentAt(t);
  for(let j of [-1,1]){const off=j*(.34+rand()*.12),x=p.x-q.z*off,z=p.z+q.x*off;
   d.position.set(x,ground(x,z)+.099,z);d.rotation.y=Math.atan2(q.x,q.z)+(rand()-.5)*.25;d.scale.set(.83+rand()*.20,.88+rand()*.17,.74+rand()*.24);d.updateMatrix();m.setMatrixAt(k,d.matrix);col.set('#72796e').lerp(new T.Color('#464d46'),rand()*.5);m.setColorAt(k++,col);}
 }
 m.name='Mossy irregular slate stepping stones';m.receiveShadow=true;ctx.add(m,zone);
}
function courtyardPaving(ctx){
 const T=ctx.THREE,zone='approach',geo=new T.BoxGeometry(.47,.105,.48),mat=std(T,'#777b70',.71),num=105*10,dummy=new T.Object3D(),stone=new T.Color(),m=new T.InstancedMesh(geo,mat,num);let k=0;
 for(let i=0;i<105;i++)for(let j=0;j<10;j++){
  let z=-3.5+i*.49,x=-2.32+j*.49+(.043*Math.sin(i*4+j));let a=(ctx.rand()-.5)*.065;
  dummy.position.set(x,ground(x,z)+.055,z);dummy.rotation.set((ctx.rand()-.5)*.05,a,(ctx.rand()-.5)*.05);dummy.scale.set(.93+ctx.rand()*.12,1,.94+ctx.rand()*.1);dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);
  stone.set('#626963').lerp(new T.Color('#929187'),ctx.rand()*.7).lerp(new T.Color('#465942'),ctx.rand()*.2);m.setColorAt(k++,stone);
 }
 m.name='1,050 individually weathered entrance cobbles';m.receiveShadow=true;ctx.add(m,zone);
}
function stoneMat(T,col='#646055'){
 const m=std(T,col,.88);m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStone;').replace('#include <project_vertex>','vStone=(modelMatrix*vec4(transformed,1.0)).xyz;\n#include <project_vertex>');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vStone;
 float stH(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 `).replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q=vStone*8.;float n=stH(floor(q));float micro=stH(floor(q*5.));
 float band=.56+.44*stH(floor(vec3(vStone.x*.91,vStone.y*1.1,vStone.z*.91)));
 diffuseColor.rgb*=.83+n*.14+micro*.055+band*.12;
 `);};m.customProgramCacheKey=()=> 'blackthorn-stone-weathering-v1';return m;
}
function lamp(ctx,x,z,y,zone,{height=2.6,light=true}={}){
 const T=ctx.THREE,h=height,iron=std(T,'#292c32',.52,{metalness:.66}),baseMat=stoneMat(T,'#595950'),glass=std(T,'#ffcd7e',.38,{emissive:'#ffa64a',emissiveIntensity:1.06});
 const g=new T.Group();g.name='Wrought iron blackthorn lantern';g.position.set(x,y,z);
 const add=(geo,mat,px,py,pz)=>{let o=new T.Mesh(geo,mat);o.position.set(px,py,pz);o.castShadow=true;o.receiveShadow=true;g.add(o);return o};
 add(new T.CylinderGeometry(.21,.26,.18,8),baseMat,0,.10,0);
 add(new T.CylinderGeometry(.055,.082,h-.57,12),iron,0,(h-.57)/2+.17,0);
 add(new T.CylinderGeometry(.23,.19,.10,6),iron,0,h-.44,0);
 add(new T.CylinderGeometry(.17,.23,.48,6),glass,0,h-.15,0).castShadow=false;
 add(new T.ConeGeometry(.29,.25,6),iron,0,h+.22,0);
 add(new T.SphereGeometry(.055,10,8),iron,0,h+.39,0);
 for(let j=0;j<6;j++){let a=j*TAU/6;stick(T,g,v(T,.22*Math.cos(a),h-.4,.22*Math.sin(a)),v(T,.165*Math.cos(a),h+.1,.165*Math.sin(a)),.018,iron,'Lantern glazing frame');}
 if(light){const point=new T.PointLight('#ffc17a',13.5,8.5,2);point.position.set(0,h-.14,0);g.add(point)}
 ctx.add(g,zone);
}
function flag(ctx,x,y,z,zone,side=1){
 const T=ctx.THREE,black=std(T,'#302722',.75),mat=std(T,'#542835',.93,{side:T.DoubleSide});
 if(typeof document!=='undefined'){
  const cv=document.createElement('canvas');cv.width=256;cv.height=512;const c=cv.getContext('2d');
  const grd=c.createLinearGradient(0,0,256,512);grd.addColorStop(0,'#623646');grd.addColorStop(.58,'#421c2b');grd.addColorStop(1,'#321621');c.fillStyle=grd;c.fillRect(0,0,256,512);
  c.strokeStyle='#c6a66c';c.lineWidth=3;c.strokeRect(14,15,228,477);
  c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(128,123);c.bezierCurveTo(103,190,145,250,93,333);c.moveTo(129,213);c.quadraticCurveTo(160,190,193,157);c.moveTo(115,247);c.quadraticCurveTo(83,217,57,191);c.moveTo(108,286);c.quadraticCurveTo(147,271,179,239);c.stroke();
  c.lineWidth=3.4;for(const [x,y,dx,dy] of [[128,173,20,-18],[103,262,-15,-23],[152,208,2,-20],[88,219,-12,12],[146,270,18,0],[105,311,-10,14]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();}
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;mat.map=tex;mat.color.set('#ffffff');
 }
 const g=new T.Group();g.name='Original Blackthorn pennant';g.position.set(x,y,z);
 stick(T,g,v(T,-.94,0,0),v(T,.94,0,0),.036,black,'Banner crossbar');
 const geo=new T.PlaneGeometry(1.44,2.77,19,27);geo.translate(0,-1.39,0);const p=geo.attributes.position;
 for(let i=0;i<p.count;i++){let xx=p.getX(i),yy=p.getY(i);const lower=smooth(-1.42,-2.75,yy);p.setY(i,yy+.24*lower*Math.abs(xx)/.72);}
 p.needsUpdate=true;geo.computeVertexNormals();const o=new T.Mesh(geo,mat);o.name='Weathered burgundy cloth';o.castShadow=true;g.add(o);
 g.rotation.y=side*0.02;ctx.add(g,zone);return {object:o,base:p.array.slice(),phase:side*1.4};
}
function gate(ctx,flags){
 const T=ctx.THREE,zone='approach',iron=std(T,'#22262a',.5,{metalness:.67}),stone=stoneMat(T,'#625e55'),z=35.5;
 const g=new T.Group();g.name='Blackthorn estate open wrought iron gates';
 // Deliberately open gate wings form a cinematic entrance, not a blocked wall.
 for(const side of [-1,1]){
  const px=side*3.45,py=ground(px,z);const pillar=new T.Group();pillar.position.set(px,py,z);
  let base=new T.Mesh(new T.BoxGeometry(1.54,.32,1.5),stone);base.position.y=.15;pillar.add(base);
  for(let j=0;j<8;j++){const b=new T.Mesh(new T.BoxGeometry(1.22,.43-(j%2)*.015,1.18),stone);b.position.y=.48+j*.437;b.scale.x=j%2?1.015:1;b.castShadow=true;b.receiveShadow=true;pillar.add(b)}
  let cap=new T.Mesh(new T.BoxGeometry(1.51,.28,1.5),stone);cap.position.y=3.94;pillar.add(cap);
  let fin=new T.Mesh(new T.ConeGeometry(.49,.88,5),iron);fin.position.y=4.44;pillar.add(fin);
  const wing=new T.Group();wing.position.set(px-side*.58,py+.15,z);wing.rotation.y=side*1.02;
  for(let j=0;j<9;j++){let x=-side*j*.31,h=2.40+.57*Math.sin((j/8)*PI);stick(T,wing,v(T,x,.12,0),v(T,x,h,0),.022,iron,'Wrought-iron upright');let tip=new T.Mesh(new T.ConeGeometry(.060,.22,5),iron);tip.position.set(x,h+.09,0);wing.add(tip)}
  for(const hh of [.26,1.13,2.14])stick(T,wing,v(T,0,hh,0),v(T,-side*2.49,hh,0),.039,iron,'Wrought iron cross rail');
  g.add(pillar,wing);
  const ivy=createHangingIvy({seed:side<0?81:93,width:.65,height:1.55,strands:9});ivy.position.set(px+side*.17,py+1.92,z+.64);g.add(ivy);
 }
 ctx.add(g,zone);
 flags.push(flag(ctx,-3.46,ground(-3.46,z)+3.58,z+.78,zone,-1),flag(ctx,3.46,ground(3.46,z)+3.58,z+.78,zone,1));
}
function exterior(ctx,flags){
 const zone='approach',T=ctx.THREE;
 place(ctx,'castle-keep',0,-34,31.2,{fit:'span',y:4.64,lod:'lod0',zone:'common',name:'Blackthorn castle keep'});
 place(ctx,'gatehouse',0,-9.2,13.6,{fit:'span',y:1.20,lod:'lod1',zone:'common'});
 // Layered retaining stone and actual Tevy curtain walls frame the gatehouse.
 for(let j=0;j<4;j++)for(let side of [-1,1]){
  place(ctx,'castle-curtain-wall-straight',side*(8.7+3.47*j),-12.0,5.65,{zone:'common',y:1.1+Math.max(0,j-1)*.33,fit:'height',lod:'lod2'});
 }
 for(const side of [-1,1]){
  place(ctx,'castle-curtain-wall-corner-turret',side*20.7,-12.1,7.1,{zone:'common',fit:'height',y:2.05,lod:'lod1',yaw:side*PI/2});
 }
 ribbon(ctx,[[0,62],[0,35],[0,14],[0,-1],[0,-8.8],[0,-22]],5.2,'#595b52','common');
 courtyardPaving(ctx);gate(ctx,flags);
 for(const [x,z,l] of [[-3.1,27,true],[3.1,18,true],[-3.3,7,true],[3.3,-3,true],[-3.9,-18,false],[3.9,-18,false]])lamp(ctx,x,z,ground(x,z),zone,{light:l});
 for(const [x,z] of [[-5.2,29],[5.4,21],[-5.8,10],[5.2,2]])place(ctx,'mossy-rocks',x,z,1.22,{fit:'span',lod:'lod2',zone});
 // Terraced rock buttresses blend the keep foundations into the estate hill.
 const cliff=createRockyCliff({seed:2842,cell:.175});
 for(const [x,y,z,sx,sy,sz,yaw] of [[-21.2,1.0,-22.5,1.9,1.75,1.6,.28],[21.1,1.0,-22.8,1.65,1.64,1.4,-.34],[-40.3,.12,-36,1.36,1.38,1.1,.61],[39.8,.05,-25,1.48,1.46,1.18,-.7]]){
  const rock=cliff.clone(true);rock.name='Polygonized Blackthorn rocky rampart';rock.position.set(x,y,z);rock.scale.set(sx,sy,sz);rock.rotation.y=yaw;ctx.add(rock,'common');
 }
 ctx.actor?.('rstyle-bacon-npc',-2.1,ground(-2.1,18)+.15,18,{zone,clip:'Idle',yaw:PI});
}
function cemetery(ctx){
 const T=ctx.THREE,zone='chapel',cx=27.2;
 place(ctx,'stone-chapel',cx,-9.8,11.6,{fit:'height',zone:'common',y:.58,lod:'lod0'});
 // Front gate and a believable weathered iron boundary. Low, not opaque.
 place(ctx,'cemetery-gate',cx,23,3.6,{zone,y:ground(cx,23),fit:'span',lod:'lod1'});
 for(const side of [-1,1]){
  for(let i=0;i<7;i++){let z=20.7-i*2.55;place(ctx,'cemetery-fence',cx+side*9.45,z,2.55,{zone,yaw:PI/2,fit:'span',lod:'lod2',shadow:false});}
  for(let j=0;j<3;j++)place(ctx,'cemetery-fence',cx+side*(3.10+j*2.55),23,2.55,{zone,fit:'span',lod:'lod2',shadow:false});
 }
 const chapelPath=ribbon(ctx,[[cx,23],[cx,17],[cx+.16,8],[cx,2],[cx,-2.1]],1.65,'#656457','common');steppingStones(ctx,chapelPath,zone,31);
 const names=['weathered-round-top-gravestone','weathered-pointed-top-gravestone','weathered-stone-cross-gravestone','weathered-ledger-gravestone'];
 // Deliberate rows and separated plots; all are fictional anonymous stones.
 for(let side of [-1,1])for(let row=0;row<5;row++)for(let lane=0;lane<2;lane++){
  let x=cx+side*(2.8+lane*3.5)+.17*(ctx.rand()-.5),z=17.2-row*3.55+.4*(ctx.rand()-.5),id=names[(row+lane+(side+1))%4];
  place(ctx,id,x,z,id===names[3]?1.36:1.01+ctx.rand()*.31,{zone,fit:id===names[3]?'span':'height',yaw:side*PI*.47+(ctx.rand()-.5)*.1,lod:'lod1',shadow:true});
 }
 for(const [x,z] of [[23,21.2],[31.5,21.3],[20,10],[34,0]])place(ctx,'juniper-shrub',x,z,1.05,{zone,lod:'lod2'});
 place(ctx,'broken-statue-plinth',cx+4.8,-2.7,.97,{zone,fit:'span',lod:'lod1'});
 place(ctx,'park-bench',cx-3.6,-1.4,1.7,{zone,fit:'span',yaw:-PI/2,lod:'lod2'});
 for(const [x,z] of [[cx-1.8,19],[cx+1.8,6.1]])lamp(ctx,x,z,ground(x,z),zone,{height:2.25,light:true});
 ctx.actor?.('rstyle-plaid-npc',cx-.64,ground(cx-.64,10.2)+.09,10.2,{zone,clip:'Idle',yaw:PI-.12});
}
function hall(ctx){
 const T=ctx.THREE,zone='hall',cx=-35.0,base=.48,front=-9.4,back=-31.6;
 const stone=stoneMat(T,'#5f5c55'),dark=std(T,'#403e3b',.91),oak=std(T,'#3f3126',.86),brass=std(T,'#655644',.57,{metalness:.5}),gold=std(T,'#ffba5f',.58,{emissive:'#ff9a35',emissiveIntensity:1.15});
 box(ctx,'Foundation slab for the vaulted ruin',cx,base-.20,-20.3,11.8,.38,23.3,stone,zone);
 // Individual flagstone floor laid in offset rows, damp grout and aged stone.
 let floor=new T.InstancedMesh(new T.BoxGeometry(.95,.10,.87),std(T,'#696964',.76),23*11),k=0,dummy=new T.Object3D(),c=new T.Color();
 for(let iz=0;iz<23;iz++)for(let ix=0;ix<11;ix++){
  dummy.position.set(cx-4.98+ix*.99+(iz%2?.08:0),base+.055,front-.44-iz*.936);dummy.rotation.y=.033*(ctx.rand()-.5);dummy.updateMatrix();floor.setMatrixAt(k,dummy.matrix);c.set('#777970').lerp(new T.Color('#444844'),ctx.rand()*.62);floor.setColorAt(k++,c)}
 floor.name='253 individual stone floor flags';floor.receiveShadow=true;ctx.add(floor,zone);
 // Actual Tevy great-hall stone bays wrap a coherent room, with the interior
 // face of the meshes turned towards the camera. Several windows/door arches.
 for(let j=0;j<5;j++)for(const side of [-1,1]){
  let z=-11.6-j*4.0,slug=j===2&&side<0?'great-hall-arched-doorway':(j===1||j===3?'great-hall-lancet-window-wall':'great-hall-stone-wall');
  place(ctx,slug,cx+side*5.47,z,4.0,{zone,y:base,fit:'span',yaw:side<0?PI/2:-PI/2,lod:'lod1'});
 }
 place(ctx,'great-hall-fireplace',cx,-31.3,4.05,{zone,y:base,fit:'span',yaw:0,lod:'lod1'});
 for(const side of [-1,1]){
  place(ctx,'great-hall-lancet-window-wall',cx+side*3.94,-31.3,4.0,{zone,y:base,fit:'span',yaw:0,lod:'lod1'});
  for(let i=0;i<4;i++)place(ctx,'great-hall-round-pier',cx+side*4.82,-11.35-i*5.95,5.65,{zone,y:base,lod:'lod1'});
 }
 // Gothic pointed roof structure. Paired curved ribs rise to a narrow apex,
 // with shattered roof panels and readable moonlit gaps.
 const ribs=new T.Group();ribs.name='Pointed gothic vault ribs and aged oak rafters';
 for(let i=0;i<5;i++){
  const z=-11.25-i*4.85,lx=cx-4.95,rx=cx+4.95,y=base+5.24,top=base+8.48;
  const a=new T.CatmullRomCurve3([v(T,lx,y,z),v(T,lx+1.0,y+1.05,z),v(T,cx-2.1,y+2.60,z),v(T,cx,top,z)]);
  const b=new T.CatmullRomCurve3([v(T,cx,top,z),v(T,cx+2.1,y+2.60,z),v(T,rx-1.0,y+1.05,z),v(T,rx,y,z)]);
  for(const curve of [a,b]){const m=new T.Mesh(new T.TubeGeometry(curve,23,.135,7,false),stone);m.castShadow=true;m.receiveShadow=true;ribs.add(m);}
 }
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){if(i===1&&side<0||i===2&&side>0)continue;
   let z=-13.7-i*4.85;
   const panel=new T.Mesh(new T.BoxGeometry(5.6,.12,4.7),dark);panel.position.set(cx+side*2.48,base+6.72,z);panel.rotation.z=-side*.55;panel.castShadow=true;panel.receiveShadow=true;ribs.add(panel);
   for(let j=0;j<5;j++){let zz=z-2.03+j*1.02;stick(T,ribs,v(T,cx+side*4.97,base+5.28,zz),v(T,cx,base+8.42,zz),.10,oak,'Oak vault roof rafter');}
  }
 }
 stick(T,ribs,v(T,cx,base+8.4,-11.2),v(T,cx,base+8.4,-30.7),.18,oak,'Oak ridge beam');
 ctx.add(ribs,zone);
 // Stone altar and benches support storytelling rather than a flat ruin.
 place(ctx,'crypt-altar-with-candles',cx-1.8,-25.5,1.8,{zone,y:base+.12,fit:'span',lod:'lod1'});
 place(ctx,'candle-cluster',cx+1.8,-27.1,.52,{zone,y:base+.12,lod:'lod1'});
 place(ctx,'candle-cluster',cx-3.6,-18.7,.42,{zone,y:base+.12,lod:'lod1'});
 place(ctx,'fallen-doric-column',cx+2.5,-18.5,2.9,{zone,y:base+.12,fit:'span',yaw:.64,lod:'lod2'});
 for(const [x,z,h] of [[cx-3.8,-14.8,1.5],[cx+3.8,-17.5,1.55],[cx-3.3,-23.1,1.3],[cx+3.3,-27.0,1.4]]){
  cylinder(ctx,'Iron floor candelabrum base',x,base+.23,z,.27,.31,.22,brass,zone,8);
  cylinder(ctx,'Aged brass candle stand',x,base+.32+h*.5,z,.037,.048,h,brass,zone,9);
  cylinder(ctx,'Candelabrum candle tray',x,base+.34+h,z,.20,.16,.08,brass,zone,12);
  for(let j=0;j<3;j++){let a=j*TAU/3,px=x+.12*Math.cos(a),pz=z+.12*Math.sin(a);cylinder(ctx,'Beeswax candle',px,base+h+.48,pz,.035,.041,.29,std(T,'#dfd0ab',.88),zone,8);let f=mesh(ctx,new T.SphereGeometry(.055,8,8),gold,'Warm candle flame',px,base+h+.67,pz,zone,false);f.scale.y=1.62;}
 }
 const benchMat=std(T,'#3d312a',.86);
 for(const side of [-1,1])for(const z of [-22.0,-26.4]){
  const x=cx+side*3.65;
  box(ctx,'Worn oak bench seat',x,base+.53,z,.49,.11,2.35,benchMat,zone);
  box(ctx,'Worn oak bench back',x+side*.22,base+.87,z,.12,.46,2.35,benchMat,zone);
  for(const oz of [-.87,.87])for(const ox of [-.17,.17])box(ctx,'Oak bench leg',x+ox,base+.29,z+oz,.11,.5,.11,benchMat,zone);
 }
 const warm=(x,y,z,inten=23)=>{let l=new T.PointLight('#ffb76f',inten,10,2);l.position.set(x,y,z);ctx.add(l,zone)};
 warm(cx-3.8,base+2.4,-14.8,7.2);warm(cx+3.8,base+2.3,-17.5,8.6);warm(cx-1.6,base+1.8,-25.5,18);
 const cool=new T.SpotLight('#afc5f1',70,22,PI/3,.8,2);cool.position.set(cx-2.7,base+9.8,-18.7);cool.target.position.set(cx+.8,base+.15,-18.5);ctx.add(cool,zone);ctx.add(cool.target,zone);
 // A soft opening on the front illuminates the floor and preserves silhouettes.
 const fill=new T.PointLight('#9aaed6',13,13,2);fill.position.set(cx,base+4.0,-9.0);ctx.add(fill,zone);
}
function forest(ctx){
 // Filmable negative space along the road and church; broad planted groups
 // provide enclosure without placing trees inside the actors' staging lanes.
 const groups=[[-26,24,8,9,18],[16,35,9,8,14],[-47,6,10,10,20],[48,18,9,9,18],[-25,-50,12,16,8],[28,-48,10,17,9],[-58,-39,6,9,12],[58,-41,7,9,10]];
 const ids=['norway-spruce','norway-spruce','dead-spruce','spooky-tree','plane-tree','silver-birch'];
 for(const [cx,cz,count,rx,rz] of groups)for(let i=0;i<count;i++){let a=ctx.rand()*TAU,r=Math.sqrt(ctx.rand()),x=cx+Math.cos(a)*rx*r,z=cz+Math.sin(a)*rz*r;
  if(Math.abs(x)<7||Math.abs(x-27)<11&&z>-23&&z<25||Math.abs(x+35)<8&&z>-34&&z<-6)continue;
  let id=ids[Math.floor(ctx.rand()*ids.length)],h=id==='spooky-tree'?5.4+ctx.rand()*3.1:7.2+ctx.rand()*7.0;
  place(ctx,id,x,z,h,{lod:'lod2',yaw:ctx.rand()*TAU,shadow:false});
 }
 // Intentional near gnarled silhouettes framing each close-up.
 for(const [x,z,id,h,zone] of [[-8.1,41,'spooky-tree',6.4,'approach'],[8.8,32,'spooky-tree',7.5,'approach'],[-11.7,21,'dead-spruce',9.8,'forest'],[-21.8,17,'spooky-tree',7.3,'forest'],[-9.8,4,'spooky-tree',7.2,'forest'],[-24.5,0,'norway-spruce',10.6,'forest'],[38.7,20.7,'spooky-tree',6.5,'chapel'],[16.8,6.0,'spooky-tree',6.1,'chapel'],[37.9,-13.5,'norway-spruce',11.5,'chapel'],[-42,-3,'dead-spruce',10.9,'hall'],[-27,-3,'spooky-tree',6.3,'hall']]){
  place(ctx,id,x,z,h,{zone,lod:'lod1',yaw:(x+z)*.17});
 }
 const forestPath=ribbon(ctx,[[-11.8,44],[-15,33],[-13.8,26],[-13.5,19],[-17,12],[-17.4,3],[-16,-4],[-13.5,-8]],2.05,'#5f5343','common');steppingStones(ctx,forestPath,'forest',68);
 for(const [x,z,size,id] of [[-19,25,1.8,'mossy-rocks'],[-10.5,30,1.8,'mossy-rocks'],[-17.4,19,1.1,'bracken-fern'],[-19.2,7.0,1.1,'fallen-log'],[-12.1,15,1.1,'juniper-shrub'],[-10.9,1,1.6,'mossy-rocks'],[-24.1,10,2.2,'fallen-log'],[11,22,1.15,'juniper-shrub'],[17,25,1.1,'bracken-fern'],[39,13,1.4,'mossy-rocks'],[-6.7,10,1.5,'juniper-shrub']])
  place(ctx,id,x,z,size,{zone:'forest',fit:id==='fallen-log'||id==='mossy-rocks'?'span':'height',yaw:.4+z*.8,lod:'lod2'});
 lamp(ctx,-17.7,29,ground(-17.7,29),'forest',{height:2.5,light:true});
 lamp(ctx,-20.0,7.2,ground(-20.0,7.2),'forest',{height:2.4,light:true});
 for(const [x,z,h] of [[-49,-75,55],[10,-80,66],[60,-76,52]])place(ctx,'mountain-ridge',x,z,h,{fit:'span',y:3.4,lod:'lod2',shadow:false,yaw:.15+x*.019});
}
function groundcover(ctx){
 const T=ctx.THREE,p=[],ix=[],c=[];
 // Procedural bent tapering blades, compact meshes instanced across damp
 // ground. Exclude all cinematic trails and grave/path staging space.
 for(let j=0;j<8;j++){let a=j*2.399,l=.20+.13*Math.sin(j*2.89),rad=.055+j*.024,x=rad*Math.cos(a),z=rad*Math.sin(a),dx=Math.cos(a+PI*.5)*.027,dz=Math.sin(a+PI*.5)*.027,k=p.length/3;
 p.push(x-dx,0,z-dz,x+dx,0,z+dz,x+dx*.5+Math.cos(a)*.072,l*.64,z+dz*.5+Math.sin(a)*.072,x-dx*.5+Math.cos(a)*.072,l*.64,z-dz*.5+Math.sin(a)*.072,x+Math.cos(a)*.15,l,z+Math.sin(a)*.15);
 c.push(.30,.49,.25,.31,.51,.26,.39,.59,.30,.39,.59,.30,.58,.65,.40);ix.push(k,k+1,k+2,k,k+2,k+3,k+2,k+3,k+4)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setIndex(ix);geo.computeVertexNormals();
 const patches=[[-21,33,6,6],[-8.7,24,3.2,7],[-22,13,5.5,6],[-11,1,4,5],[8,12,4.6,8],[15,22,4.2,5],[39,14,4.2,6],[15,-5,3.4,5],[-47,-23,4,9],[-27,-25,3.5,8]];
 const paths=(ctx.scene.userData.blackthornTrails||[]).map(({curve,width})=>({points:curve.getPoints(30),width}));
 const samples=[];for(const [x0,z0,rx,rz] of patches)for(let j=0;j<160;j++){
  let a=ctx.rand()*TAU,r=Math.sqrt(ctx.rand()),x=x0+Math.cos(a)*rx*r,z=z0+Math.sin(a)*rz*r;
  if(Math.abs(x)<3.25||Math.abs(x-27)<10&&z>-16&&z<24||Math.abs(x+35)<6&&z>-31&&z<-8)continue;
  if(paths.some(path=>path.points.some(q=>Math.hypot(q.x-x,q.z-z)<path.width*.68)))continue;
  samples.push({x,z,s:.68+ctx.rand()*.9,a:ctx.rand()*TAU})
 }
 const m=new T.InstancedMesh(geo,std(T,'#c0c78a',.93,{vertexColors:true,side:T.DoubleSide}),samples.length),dummy=new T.Object3D(),col=new T.Color();
 for(let i=0;i<samples.length;i++){let q=samples[i];dummy.position.set(q.x,ground(q.x,q.z)-.01,q.z);dummy.rotation.y=q.a;dummy.scale.setScalar(q.s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);col.set('#9cac68').lerp(new T.Color('#69814a'),ctx.rand());m.setColorAt(i,col);}
 m.name='Blackthorn natural instanced bent grass tufts';m.receiveShadow=true;ctx.add(m,'common');
}
function mist(ctx){
 const T=ctx.THREE,p=[],phase=[],size=[];let st=879;const r=()=>((st=(Math.imul(st,1664525)+1013904223)>>>0)/4294967296);
 for(const [cx,cz,rx,rz,n] of [[-17,22,8,14,64],[27,10,11,12,80],[0,5,6,20,45]])for(let i=0;i<n;i++){let a=r()*TAU,k=Math.sqrt(r()),x=cx+Math.cos(a)*rx*k,z=cz+Math.sin(a)*rz*k,y=ground(x,z);p.push(x,y+.16+r()*.45,z);phase.push(r());size.push(.7+r()*.8)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('aPhase',new T.Float32BufferAttribute(phase,1));geo.setAttribute('aSize',new T.Float32BufferAttribute(size,1));
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:{value:0}},vertexShader:`uniform float uTime;attribute float aPhase;attribute float aSize;varying float vAlpha;
 void main(){float life=fract(aPhase+uTime*.044);vec3 p=position;p.x+=life*2.1-1.0;p.y+=sin(life*3.14)*.36;p.z+=sin(aPhase*35.+life*1.2)*.8;
 vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((45.+life*31.)*aSize*(15./max(7.,-m.z)),5.,75.);vAlpha=sin(life*3.14159)*.026;}
 `,fragmentShader:`varying float vAlpha;
 void main(){float r=length(gl_PointCoord*2.-1.);float a=exp(-4.4*r*r)*(1.-smoothstep(.55,1.,r))*vAlpha;gl_FragColor=vec4(.56,.67,.72,a);
 #include <colorspace_fragment>
 }`});
 const o=new T.Points(geo,mat);o.name='Low drifting mist | woodland and graveyard';o.frustumCulled=false;o.renderOrder=3;ctx.add(o,'common');return mat.uniforms.uTime;
}
function build(ctx){
 terrain(ctx);const flags=[];
 exterior(ctx,flags);cemetery(ctx);hall(ctx);forest(ctx);groundcover(ctx);
 ctx.scene.userData.blackthorn={flags,mistTime:mist(ctx)};
}
function update(ctx,t,dt){const a=ctx.scene?.userData?.blackthorn;if(!a)return;a.mistTime.value=t;for(const f of a.flags){const p=f.object.geometry.attributes.position,base=f.base;for(let j=0;j<p.count;j++){const x=base[j*3],y=base[j*3+1],q=Math.min(1,Math.abs(y)/2.7);p.setXYZ(j,x+.035*q*Math.sin(y*4.0-t*.9+f.phase),y,.075*q*Math.sin(y*7.2+x*2.3-t*2.1+f.phase));}p.needsUpdate=true;f.object.geometry.computeVertexNormals()}}
export default {
 id:'blackthorn',title:'Blackthorn Estate',
 description:'An original rain-worn castle, lantern-lined iron gate, mossy forest and quiet stone chapel; a vaulted ruined great hall for mystery and gothic drama.',
 genre:'Gothic horror & mystery',sky:'dusk',
 lighting:{sunColor:'#cabbdc',sunIntensity:1.5,hemiColor:'#9fb5d2',hemiIntensity:1.36,groundColor:'#5b5054',exposure:1.13,fogColor:'#66788e',fogNear:94,fogFar:295,sunPosition:[-37,38,19]},
 bounds:[-67,67,-77,66],
 zones:[
  {id:'approach',title:'Blackthorn carriage approach',center:[0,4,18]},
  {id:'chapel',title:'Stone chapel and cemetery',center:[27,2,7]},
  {id:'forest',title:'The silent woodland trail',center:[-16,2,18]},
  {id:'hall',title:'Ruined vaulted great hall',center:[-35,3,-20]}
 ],
 shots:[
  {id:'estate-master',title:'Blackthorn at dusk',description:'The secluded castle, ruined hall and chapel emerge from a forest-wrapped estate.',position:[48,62,55],target:[0,5,-15],fov:45,zone:'approach'},
  {id:'iron-gate',title:'Gate of thorns',description:'Open wrought-iron gates, lantern reflections and the castle rising beyond.',position:[-.6,ground(-.6,48)+2.75,48],target:[0,6,-16],fov:52,zone:'approach'},
  {id:'chapel',title:'Quiet cemetery',description:'Weathered anonymous gravestones lead toward the old chapel and warm lanterns.',position:[28.4,ground(28.4,20.8)+2.5,20.8],target:[27.2,4.1,-8.7],fov:53,zone:'chapel'},
  {id:'woodland',title:'The disappearing path',description:'Fog clings to the winding forest trail, gnarled trees and distant manor walls.',position:[-13.9,ground(-13.9,35.7)+2.35,35.7],target:[-16.1,2.8,4.3],fov:55,zone:'forest'},
  {id:'great-hall',title:'The ruined great hall',description:'A moonlit vaulted interior, broken oak rafters and amber candle stands.',position:[-35,2.35,-10.05],target:[-35.1,3.3,-29.2],fov:64,zone:'hall'}
 ],
 groundHeight:ground,build,update
};
