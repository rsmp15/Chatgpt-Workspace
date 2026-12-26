import * as T from 'three';
import {createRockyCliff,createHangingIvy} from '../terrain-aaa.js';
import {createMarbleStatue} from '../architecture-aaa.js';
import {createWaterfall,createGodRays,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';

const TAU=Math.PI*2;
const academy='academy', glade='glade', forest='forest';
const A=(ctx,slug,x,y,z,size,zone,options={})=>ctx.asset('tevy:models:'+slug,x,y,z,{size,fit:'height',zone,lod:'lod1',...options});
const mat=(color,roughness=.87, extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
const stone=mat('#959a82'), trim=mat('#bac5a6'), darkStone=mat('#535c51'), bronze=mat('#8e7947',.42,{metalness:.65});
const roof=mat('#3b625a',.66), wood=mat('#594b36'), warm=mat('#ffc67f',.32,{emissive:'#ffb451',emissiveIntensity:1.4});
const grassMat=mat('#fff',.95,{vertexColors:true});
function surfaceTexture(mode,repeat=1){
 const n=96,data=new Uint8Array(n*n*4);
 let seed=1234;
 const rr=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,grain=rr(),s=Math.sin(u*TAU*3+2*Math.sin(v*TAU*2));let a=.85+.09*s+.10*(grain-.5);
  if(mode==='roof'){const row=Math.floor(y/12),offset=(row%2)*12;const mortar=y%12===0||y%12===1||(x+offset)%24===0;a=mortar?.55:.77+.11*s+.15*grain;}
  if(mode==='stone')a=.83+.09*Math.sin(u*TAU+v*TAU*3+.3*Math.sin(u*TAU*4))+.10*(grain-.5);
  if(mode==='ground')a=.77+.12*Math.sin(u*TAU*4+v*TAU*3)+.20*grain;
  const i=(y*n+x)*4; data[i]=data[i+1]=data[i+2]=Math.round(Math.min(1,Math.max(.4,a))*255);data[i+3]=255;
 }
 const tex=new T.DataTexture(data,n,n,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;return tex;
}
stone.map=surfaceTexture('stone');trim.map=surfaceTexture('stone');darkStone.map=surfaceTexture('stone');roof.map=surfaceTexture('roof',.35);grassMat.map=surfaceTexture('ground',95);
const poolMat=new T.MeshPhysicalMaterial({color:'#326c64',metalness:.14,roughness:.15,clearcoat:1,clearcoatRoughness:.13,transparent:true,opacity:.93,side:T.DoubleSide});
const geoBox=new T.BoxGeometry();
function mesh(p,name,geo,m,x=0,y=0,z=0,sx=1,sy=1,sz=1){let o=new T.Mesh(geo,m);o.name=name;o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o;}
function box(p,name,m,x,y,z,sx,sy,sz){return mesh(p,name,geoBox,m,x,y,z,sx,sy,sz);}
function group(name,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);g.name=name;return g;}
function h(x,z){const edge=Math.max(0,Math.abs(x)-47,Math.abs(z)-40);return -.12+Math.min(19,edge*.18)*(0.58+.25*Math.sin(x*.045+z*.015)+.17*Math.cos(z*.063));}
function groundHeight(x,z) {return h(x,z);}
function terrain(ctx){
 const g=new T.PlaneGeometry(430,410,150,144);g.rotateX(-Math.PI/2);
 const p=g.attributes.position,colors=[];
 const shade1=new T.Color('#526b39'), shade2=new T.Color('#758550'), mul=new T.Color('#443f2d');
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,h(x,z));let a=.5+.25*Math.sin(x*.23+z*.1)+.15*Math.cos(z*.39-x*.12)+.08*Math.sin(x*.77+z*.62);let c=shade1.clone().lerp(shade2,a); if(Math.abs(x)<35&&z>4&&Math.abs(x-7*Math.sin(z*.071))<4.2)c.lerp(mul,.6);colors.push(c.r,c.g,c.b);}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 let m=new T.Mesh(g,grassMat);m.name='Heath terrain with continuous forest floor';m.receiveShadow=true;ctx.add(m,forest);
}
function path(ctx,points,width,zone){
 const p=[],idx=[],cols=[],uv=[],tone=new T.Color('#9d9776');
 for(let i=0;i<points.length;i++){let cur=points[i],prev=points[Math.max(i-1,0)],next=points[Math.min(i+1,points.length-1)],dx=next[0]-prev[0],dz=next[1]-prev[1],len=Math.hypot(dx,dz)||1;
 for(let k=-2;k<=2;k++){let u=k/2,w=(width/2)*(1+.05*Math.cos(i*1.37));let x=cur[0]-dz/len*w*u,z=cur[1]+dx/len*w*u;p.push(x,h(x,z)+.027,z);uv.push(k/4,i*.45);let c=tone.clone().multiplyScalar(1-.11*Math.abs(u)+.045*Math.cos(i*.9+k));cols.push(c.r,c.g,c.b);}
 for(let k=0;i>0&&k<4;k++){let a=(i-1)*5+k,b=i*5+k;idx.push(a,b,a+1,a+1,b,b+1);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 let m=new T.Mesh(g,mat('#fff',1,{vertexColors:true,side:T.DoubleSide,map:surfaceTexture('ground',2)}));m.receiveShadow=true;ctx.add(m,zone);
}
function arch(g,w,H,depth,t,stoneMat=stone){
 const radius=w/2, rise=H-radius;
 for(let i=0;i<5;i++){let y=(i+.5)*rise/5;for(const s of [-1,1])box(g,'Dressed limestone jamb',i%2?stoneMat:trim,s*(radius+t/2),y,0,t-.025,rise/5-.025,depth);}
 const n=14;
 for(let i=0;i<n;i++){let a=i*Math.PI/n+.012,b=(i+1)*Math.PI/n-.012;let S=new T.Shape();S.moveTo(Math.cos(a)*radius,Math.sin(a)*radius+rise);S.lineTo(Math.cos(a)*(radius+t),Math.sin(a)*(radius+t)+rise);S.absarc(0,rise,radius+t,a,b,false);S.lineTo(Math.cos(b)*radius,Math.sin(b)*radius+rise);S.absarc(0,rise,radius,b,a,true);S.closePath();let geo=new T.ExtrudeGeometry(S,{depth,bevelEnabled:false,curveSegments:4});mesh(g,'Separate arch voussoir',geo,i%4===0?trim:stoneMat,0,0,-depth/2);}
 for(let s of [-1,1]){box(g,'Carved masonry plinth',trim,s*(radius+t/2),.16,0,t*1.35,.32,depth*1.3);box(g,'Arch spring cornice',trim,s*(radius+t/2),rise,0,t*1.45,.16,depth*1.4);}
}
function pointedRoof(g,x,y,z,w,depth){
 let shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,w*.43);shape.lineTo(w/2,0);shape.lineTo(0,.34);shape.closePath();
 let ge=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false});mesh(g,'Copper pinnacle roof',ge,roof,x,y,z-depth/2);
}
function lamp(g,x,z,y=.0,s=1){
 const q=group('Caged amber lantern',x,y,z);q.scale.setScalar(s);g.add(q);
 mesh(q,'Stone lamp base',new T.CylinderGeometry(.29,.40,.15,8),stone,0,.075,0);
 mesh(q,'Bronze staff',new T.CylinderGeometry(.055,.09,2.3,8),bronze,0,1.25,0);
 mesh(q,'Lantern core',new T.CylinderGeometry(.21,.24,.42,6),warm,0,2.64,0);
 for(let i=0;i<6;i++){let a=i*TAU/6;mesh(q,'Lamp cage',new T.CylinderGeometry(.018,.018,.50,5),bronze,Math.cos(a)*.25,2.65,Math.sin(a)*.25);}
 mesh(q,'Patinated lantern cap',new T.ConeGeometry(.37,.34,6),bronze,0,2.99,0);
}
function banner(g,x,y,z,color,wind){
 let pole=mesh(g,'Standard bracket',new T.CylinderGeometry(.034,.034,1.65,8),bronze,x,y,z);pole.rotation.z=Math.PI/2;
 let pg=new T.PlaneGeometry(1.35,2.55,12,16), p=pg.attributes.position;
 const o=mesh(g,'Verdant heraldic banner',pg,mat(color,.93,{side:T.DoubleSide}),x,y-1.35,z);
 for(let i=0;i<p.count;i++){let xx=p.getX(i),yy=p.getY(i);p.setY(i,yy-Math.abs(xx)*.28*(1-yy/1.275));p.setZ(i,.14*Math.cos(xx*3.4+yy*.7));}
 pg.computeVertexNormals();wind.push({o,base:Array.from(p.array)});
 let ring=mesh(g,'Sun-and-leaf crest',new T.TorusGeometry(.26,.025,7,22),bronze,x,y-1.24,z+.19); ring.scale.y=1.35;
}
function crystal(g,x,y,z,s,c,phase){
 const q=group('Faceted luminous prism',x,y,z);q.rotation.set(.09*Math.sin(phase),phase,.12*Math.cos(phase));q.scale.setScalar(s);g.add(q);
 const m=new T.MeshPhysicalMaterial({color:c,roughness:.19,metalness:.24,clearcoat:1,emissive:c,emissiveIntensity:.34});
 mesh(q,'Hexagonal crystal shaft',new T.CylinderGeometry(.33,.42,1.55,6),m,0,.8,0);mesh(q,'Prism crown',new T.ConeGeometry(.33,.72,6),m,0,1.93,0);
}
function acad(ctx,r,wind){
 const g=group('The Academy of First Light'), x=-28,z=-22;ctx.add(g,academy);
 // Modular hall with open arcades and unobstructed central nave; each facade is articulated.
 box(g,'Raised stone podium',darkStone,x,.19,z,24,.5,21);box(g,'Marble courtyard slab',stone,x,.49,z,23.8,.1,20.8);
 for(let i=0;i<4;i++)box(g,'Academy stair tread',trim,x,.06+i*.073,z+11.8-i*.58,9.7,.15+i*.15,.9);
 for(let ix=0;ix<11;ix++)for(let iz=0;iz<9;iz++){box(g,'Inset stone floor tile',(ix+iz)%5===0?trim:stone,x-10.6+ix*2.12,.558,z-8.7+iz*2.15,2.08,.036,2.10);}
 for(let i=0;i<5;i++){
 let a=group('Front arched academy bay',x+(i-2)*4.4,.57,z+9);arch(a,3.2,5.6,.8,.46);g.add(a);
 let b=group('Back arched abbey bay',x+(i-2)*4.4,.57,z-9);arch(b,3.2,5.6,.8,.46);g.add(b);
 if(i%2===0){let iv=createHangingIvy({seed:22+i,width:1.4,height:2.5,strands:9});iv.position.set(x+(i-2)*4.4+1.8,5.8,z+9.48);g.add(iv);}
 }
 for(let side of [-1,1]){
 for(let i=0;i<4;i++){let a=group('Side arched nave bay',x+side*11,.57,z+(i-1.5)*4.5);a.rotation.y=Math.PI/2;arch(a,3.3,5.65,.8,.45);g.add(a);}
 box(g,'Continuous side lintel',trim,x+side*11,6.65,z,1.16,.42,18.8);
 for(let i=0;i<4;i++){const qx=x+side*7.7,qz=z+(i-1.5)*4.5;A(ctx,'great-hall-round-pier',qx,.57,qz,5.8,academy,{lod:'lod1'});}
 for(let i=0;i<3;i++)banner(g,x+side*8.7,5.9,z-7+i*6,side<0?'#376d5b':'#8d7350',wind);
 }
 box(g,'Continuous facade cornice',trim,x,6.65,z+9,22.7,.47,1.18);box(g,'Continuous rear cornice',trim,x,6.65,z-9,22.7,.47,1.18);
 // An elevated roof runs over the aisles, leaving the nave open to shafts of sunlight.
 for(const side of [-1,1]){pointedRoof(g,x+side*8.8,6.8,z,5.2,19.4);}
 for(const [tx,tz] of [[x-13,z-10],[x+13,z-10]]){
   A(ctx,'wizard-tower',tx,0,tz,17,academy,{yaw:sideYaw(tx),lod:'lod1'});
 }
 for(const xx of [x-9,x+9]){lamp(g,xx,z+12.8);lamp(g,xx,z-5,.55);const statue=createMarbleStatue();statue.position.set(xx,.57,z+5);statue.scale.setScalar(1.25);statue.rotation.y=xx<x?.2:-.2;g.add(statue);}
 A(ctx,'great-hall-fireplace',x,.57,z-8.15,3.85,academy,{yaw:0});
 A(ctx,'jungle-temple-altar',x,.57,z-5,1.4,academy);
 A(ctx,'weathered-ionic-column',x-12,0,z+15,3.8,academy);A(ctx,'weathered-ionic-column',x+12,0,z+15,3.8,academy);
 A(ctx,'jungle-temple-ruin-column-broken',x-12,0,z+17,1.3,academy);A(ctx,'jungle-temple-ruin-rubble-pile',x+12,0,z+17.5,.65,academy);
 for(let side of [-1,1]){for(let i=0;i<3;i++){const qx=x+side*(13+i*.75),qz=z+9-i*7;A(ctx,'mossy-rocks',qx,0,qz,.75+r()*.6,academy,{lod:'lod2'});A(ctx,'bracken-fern',qx+side*.6,0,qz+.6,1+r()*.45,academy,{lod:'lod2'});}}
 // Sculptural, original sun medallion at central approach.
 const emblem=group('The Dawn Seal',x,5.9,z+9.53);g.add(emblem);mesh(emblem,'Bronze seal ring',new T.TorusGeometry(.53,.065,8,32),bronze);
 for(let i=0;i<12;i++){let a=TAU*i/12;let p=mesh(emblem,'Sun seal rays',geoBox,bronze,.68*Math.sin(a),.68*Math.cos(a),0,.05,.19,.065);p.rotation.z=-a;}
}
function sideYaw(x){return x<0?.22:-.22;}
function falls(ctx,r,water){
 const g=group('Jade crystal cascade');ctx.add(g,glade);
 // Deep layered cliff crown. The polygonized rock is used at three offsets; falling sheet
 // sits beyond the foremost rock face, not inside its field.
 [[26,-25,3.15,2.65,2.25],[15,-27,2.5,2.15,2.5],[38,-28,2.8,2,2.4]].forEach(([x,z,sx,sy,sz],i)=>{
 const c=createRockyCliff({seed:513+i*31,cell:.20});c.position.set(x,-.15,z);c.scale.set(sx,sy,sz);g.add(c);
 });
 const pool=mesh(g,'Large jade plunge pool',new T.CircleGeometry(1,96),poolMat,26,.04,-13,10.2,8.3,1);pool.rotation.x=-Math.PI/2;pool.castShadow=false;
 pool.userData.atmosphereKind='pool';enableAtmosphere(pool);water.push(pool);
 const f=createWaterfall({width:7.6,height:9.45,seed:616,includeBasin:false});f.position.set(26,.02,-20.5);g.add(f);enableAtmosphere(f);water.push(f);
 const foamMat=new T.MeshBasicMaterial({color:'#cfebe0',transparent:true,opacity:.4,depthWrite:false,side:T.DoubleSide});
 for(let i=0;i<6;i++){const ripple=mesh(g,'Broken plunge foam ripple',new T.RingGeometry(.97,1,80,1,.2+i*.1,Math.PI*1.55-i*.10),foamMat,26,.061+i*.001,-19.6,1.4+i*.68,.55+i*.37,1);ripple.rotation.x=-Math.PI/2;ripple.castShadow=false;}
 for(let i=0;i<12;i++){let a=(i/12)*TAU,xx=26+Math.cos(a)*11.1,zz=-13+Math.sin(a)*9.4;
  A(ctx,i%2?'granite-boulder':'mossy-rocks',xx,0,zz,.7+r()*1.4,glade,{lod:'lod2',yaw:r()*TAU});
  A(ctx,i%3?'tree-fern':'common-reed',xx+Math.cos(a)*.8,0,zz+Math.sin(a)*.8,.9+r()*1.7,glade,{lod:'lod2'});
 }
 // Original crystal grove: hero clusters at shore, little prisms around larger silhouettes.
 for(let i=0;i<8;i++){let a=.20+i*.58,xx=26+Math.cos(a)*12.7,zz=-13+Math.sin(a)*10.4;A(ctx,i%3?'cyan-crystal-shard':'violet-crystal-cluster',xx,0,zz,2.1+r()*2.15,glade,{yaw:r()*TAU});
  for(let j=0;j<3;j++)crystal(g,xx+.85*Math.cos(j*2.094),.02,zz+.85*Math.sin(j*2.094),.65+r()*.57,j===0?'#b096e8':'#65c3b1',r()*TAU);
 }
 for(let i=0;i<4;i++)A(ctx,'water-lily-pads',20+i*3,.055,-7.5,.12,glade,{fit:'span',size:1.6,shadow:false});
 // Raised footpath across the shallow outlet and custom bridge posts.
 A(ctx,'stone-arch-bridge',26,0,-3.5,8.4,glade,{fit:'span',yaw:Math.PI/2});
 for(const x of [19.2,33.4])lamp(g,x,-2.5,.1,.95);
 A(ctx,'jungle-temple-ruin-platform',38,0,-7.8,5.8,glade,{fit:'span'});
 A(ctx,'jungle-temple-altar',38,.4,-7.8,1.5,glade);
}
function greenery(ctx,r){
 // Four shared instance buffers for dense blades, fern fans and flowering ground cover.
 const g=group('Dense instanced forest undergrowth');ctx.add(g,forest);
 function allowed(x,z){return !(x>-42&&x<-14&&z>-34&&z<-8)&& !((x-26)**2/160+(z+13)**2/106<1.1)&& !(Math.abs(x-7*Math.sin(z*.071))<5.0&&z>4)&& !(z>-6&&z<4&&x>-40&&x<41)&&!(x>-17&&x<10&&z>15&&z<30);}
 const blades=new T.BufferGeometry(),bp=[];for(let i=0;i<5;i++){let a=i*TAU/5,dx=Math.cos(a),dz=Math.sin(a),sx=-dz*.055,sz=dx*.055,l=.16+.065*(i%3),hy=.27+.05*(i%3);bp.push(-sx,0,-sz,sx,0,sz,dx*l*.46+sx*.6,hy*.58,dz*l*.46+sz*.6,-sx,0,-sz,dx*l*.46+sx*.6,hy*.58,dz*l*.46+sz*.6,dx*l*.46-sx*.6,hy*.58,dz*l*.46-sz*.6,dx*l*.46-sx*.6,hy*.58,dz*l*.46-sz*.6,dx*l*.46+sx*.6,hy*.58,dz*l*.46+sz*.6,dx*l,hy,dz*l);}blades.setAttribute('position',new T.Float32BufferAttribute(bp,3));blades.computeVertexNormals();
 const fernGeo=new T.ConeGeometry(.16,.47,3), flowerGeo=new T.IcosahedronGeometry(.105,0);
 const bands=[{geo:blades,count:11000,c:'#839549'},{geo:fernGeo,count:2400,c:'#507c40'},{geo:flowerGeo,count:560,c:'#d8b36a'}];
 let dummy=new T.Object3D();
 for(const [k,b] of bands.entries()){let ins=new T.InstancedMesh(b.geo,mat(b.c,.9,{side:T.DoubleSide,emissive:k===2?'#946139':'#000',emissiveIntensity:k===2?.16:0}),b.count);ins.name=k===0?'11,000 five-blade grass tufts':k===1?'Instanced ground fern leaf forms':'Lantern blossoms';ins.receiveShadow=true;let n=0;
  for(let i=0;n<b.count&&i<b.count*5;i++){let x=(r()-.5)*112,z=(r()-.5)*97;if(!allowed(x,z))continue;let s=.60+r()*1.28;dummy.position.set(x,h(x,z)+(k===2?.19:0),z);dummy.rotation.set(k===1?.35*(r()-.5):0,r()*TAU,k===1?.45*(r()-.5):0);dummy.scale.set(s,s*(k===2?.65:1),s);dummy.updateMatrix();ins.setMatrixAt(n,dummy.matrix);ins.setColorAt(n,new T.Color(k===2?(n%3?'#fef1c0':'#b0acde'):n%3?'#c5d2a7':'#8fba73').multiplyScalar(.79+r()*.28));n++;}
 ins.count=n;ins.computeBoundingSphere();g.add(ins);}
 const treeKinds=['scots-pine','silver-birch','sugar-maple','ginkgo-tree','plane-tree'];
 let points=[[-44,2],[-38,7],[-19,9],[-9,4],[8,9],[14,13],[20,16],[42,9],[45,-6],[-44,-10],[-46,-25],[-13,-33],[-7,-17],[7,-14],[44,-23],[8,-37],[-2,-35],[-43,25],[-28,31],[-13,39],[11,41],[29,38],[45,31]];
 for(let i=0;i<points.length;i++){let[x,z]=points[i];A(ctx,treeKinds[i%5],x,h(x,z),z,10+r()*7,forest,{yaw:r()*TAU,lod:i%4?'lod2':'lod1'});}
 for(let i=0;i<23;i++){let a=TAU*i/23,xx=Math.cos(a)*(51+r()*11),zz=Math.sin(a)*(42+r()*7);A(ctx,treeKinds[i%5],xx,h(xx,zz),zz,12+r()*7,forest,{yaw:r()*TAU,lod:'lod2'});}
 for(let i=0;i<14;i++){let x=(r()-.5)*85,z=5+r()*30;if(!allowed(x,z))continue;A(ctx,i%3?'wildflower-patch':'lady-fern',x,h(x,z),z,.6+r()*.65,forest,{yaw:r()*TAU,lod:'lod2'});}
}
function distantForest(ctx,r){
 const g=group('Layered distant woodland canopy'); ctx.add(g,forest);
 const count=150,canopies=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat('#48653f',.98),count*3),trunks=new T.InstancedMesh(new T.CylinderGeometry(.3,.7,1,6),wood,count),d=new T.Object3D();
 for(let i=0;i<count;i++){let a=TAU*i/count+(.04*r()),rad=63+34*r(),x=Math.cos(a)*rad*1.1,z=Math.sin(a)*rad,y=h(x,z),height=7+8*r();d.position.set(x,y+height*.38,z);d.scale.set(.6,height*.75,.6);d.rotation.set(0,a,0);d.updateMatrix();trunks.setMatrixAt(i,d.matrix);
  for(let k=0;k<3;k++){const ang=a+k*TAU/3;d.position.set(x+Math.cos(ang)*height*.17,y+height*(.72+.14*(k%2)),z+Math.sin(ang)*height*.17);d.scale.set(height*.29,height*.35,height*.29);d.rotation.set(ang*.15,ang,.13);d.updateMatrix();const j=i*3+k;canopies.setMatrixAt(j,d.matrix);canopies.setColorAt(j,new T.Color(k===1?'#a1ad78':'#748952').multiplyScalar(.72+r()*.28));}
 }
 trunks.computeBoundingSphere();canopies.computeBoundingSphere();canopies.name='450 distant woodland crown volumes';g.add(trunks,canopies);
}
function village(ctx,r,wind){
 const g=group('The Lantern Walk');ctx.add(g,forest);
 for(let i=0;i<4;i++){let side=i%2?-1:1,x=side*(9+(i>1?7:0)),z=19+(i>1?9:0);
  A(ctx,i%2?'timber-frame-house':'village-house',x,0,z,6.8+r()*.85,forest,{yaw:side>0?-Math.PI*.46:Math.PI*.46,lod:'lod1'});
  lamp(g,x-side*3.5,z-4,.02,.94);A(ctx,'tall-hexagonal-stone-lantern',x-side*3,0,z+3,1.55,forest);
 }
 const gate=group('Forest ceremonial portal',0,0,35);arch(gate,6.5,7.8,1.1,.75);g.add(gate);
 for(const s of [-1,1]){banner(g,s*3.95,5.8,36.12,s<0?'#477b60':'#95734a',wind);lamp(g,s*5.2,34);const ivy=createHangingIvy({seed:150+s,width:1.6,height:3.25,strands:10});ivy.position.set(s*3.7,6.05,35.65);g.add(ivy);}
 for(let i=0;i<4;i++)A(ctx,'jungle-temple-ruin-column',i%2?-6:6,0,11+Math.floor(i/2)*10,2.4,forest,{yaw:r()*TAU,lod:'lod2'});
 // Sparse character blocking, only approved existing avatar IDs.
 if(ctx.actor){ctx.actor('rstyle-crown-npc',-23,.59,-25,{zone:academy,clip:'idle',yaw:-.8});ctx.actor('rstyle-classic-green',3,0,16,{zone:forest,clip:'idle',yaw:Math.PI});}
}
const states=new WeakMap();
function build(ctx){
 const r=ctx.rand??Math.random,wind=[],water=[];states.set(ctx,{wind,water});terrain(ctx);
 let pathPts=[];for(let i=0;i<=40;i++){let z=4+i;pathPts.push([7*Math.sin(z*.071),z]);}path(ctx,pathPts,4.2,forest);
 let branch=[];for(let i=0;i<=35;i++){let x=-38+i*2.1;branch.push([x,1.4*Math.cos(x*.085)]);}path(ctx,branch,3.6,forest);
 let entry=[];for(let i=0;i<16;i++){let z=1-i*.75;entry.push([-28+.25*Math.sin(i*.35),z]);}path(ctx,entry,4.4,academy);
 acad(ctx,r,wind);falls(ctx,r,water);greenery(ctx,r);village(ctx,r,wind);distantForest(ctx,r);
 const shafts=createGodRays({origin:[-36,9,-21],target:[-21,.75,-18],count:3,spread:1.45,radius:.16,strength:.14});enableAtmosphere(shafts);ctx.add(shafts,academy);water.push(shafts);
}
function update(ctx,t){const st=states.get(ctx);if(!st)return;for(const o of st.water)animateAtmosphere(o,t);for(const b of st.wind){let p=b.o.geometry.attributes.position;for(let i=0;i<p.count;i++){let x=b.base[i*3],y=b.base[i*3+1];p.setZ(i,b.base[i*3+2]+.13*Math.sin(t*1.6+x*4.4+y*.8)*(1-y/1.6));}p.needsUpdate=true;b.o.geometry.computeVertexNormals();}}
export default{
 id:'verdant-kingdom',title:'Verdant Kingdom',description:'A hidden forest kingdom of carved academy arcades, emerald waterfalls, luminous crystals and the Lantern Walk.',genre:'Fantasy & enchanted nature',sky:'golden',
 lighting:{sunColor:'#fff0c7',sunIntensity:3.0,hemiColor:'#d4e8d2',hemiIntensity:1.34,groundColor:'#667947',exposure:1.02,fogColor:'#a6bd9c',fogNear:87,fogFar:235,sunPosition:[-40,62,30]},
 bounds:[-64,64,-54,54], zones:[{id:academy,title:'Academy of First Light',center:[-28,3,-21]},{id:glade,title:'Jade Crystal Falls',center:[26,2,-13]},{id:forest,title:'The Lantern Walk',center:[0,2,24]}],
 shots:[
 {id:'verdant-master',title:'A kingdom beneath the canopy',description:'A high panoramic view reveals academy rooftops, lantern street and crystal basin together.',position:[43,63,45],target:[-4,1,-9],fov:47,zone:forest},
 {id:'verdant-gate',title:'The Lantern Walk',description:'Low approach beneath the carved forest arch toward the amber lanterns and village houses.',position:[0,2.8,43],target:[0,3.1,18],fov:55,zone:forest},
 {id:'verdant-academy',title:'Courtyard of First Light',description:'The sun seal, flags and individually dressed limestone arches dominate the ceremonial approach.',position:[-21,3.3,2.8],target:[-28,3.7,-18.2],fov:53,zone:academy},
 {id:'verdant-nave',title:'Sunlit academy nave',description:'A quiet interior between the arcades, carved pillars and raised altar.',position:[-28,2.6,-14.4],target:[-28,3.4,-28.5],fov:63,zone:academy},
 {id:'verdant-falls',title:'The Jade Crystal Cascade',description:'Low lens above the stone bridge, facing water ribbons, prism gardens and densely foliated cliffs.',position:[17.2,3.8,-1.2],target:[26,5.0,-20.7],fov:57,zone:glade}
 ],groundHeight,build,update
};
