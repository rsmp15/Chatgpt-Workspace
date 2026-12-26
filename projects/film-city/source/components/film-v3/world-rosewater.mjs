/** Rosewater Gardens: an original, reusable three-zone romantic production set. */
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {createHangingIvy,createRockyCliff} from '../terrain-aaa.js';
import {createMarbleColumn,createMarbleStatue,createOrnateLamp} from '../architecture-aaa.js';
import {createGodRays,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';
const PI=Math.PI,TAU=2*PI;
const v=(x,y,z)=>new T.Vector3(x,y,z);
const m=(color,roughness=.66,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
function mesh(geo,material,p=[0,0,0],r=[0,0,0],shadow=true){const o=new T.Mesh(geo,material);o.position.set(...p);o.rotation.set(r[0]||0,r[1]||0,r[2]||0);o.castShadow=shadow;o.receiveShadow=true;return o}
function groupAt(x,y,z,name){const o=new T.Group();o.position.set(x,y,z);o.name=name;return o}
function stoneMap(){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#d8c9ae';g.fillRect(0,0,256,256);let s=4701;const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);for(let i=0;i<6500;i++){const x=rand()*256,y=rand()*256;g.fillStyle=rand()<.55?'rgba(94,80,62,0.045)':'rgba(255,246,224,.09)';g.fillRect(x,y,rand()*3+1,rand()*2+1)}for(let i=0;i<19;i++){g.beginPath();g.strokeStyle='rgba(108,93,73,.08)';g.moveTo(rand()*256,rand()*256);g.bezierCurveTo(rand()*256,rand()*256,rand()*256,rand()*256,rand()*256,rand()*256);g.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function waterMaterial(){return new T.ShaderMaterial({uniforms:{time:{value:0}},side:T.DoubleSide,vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:`
varying vec3 wp;uniform float time;
void main(){vec2 p=wp.xz;float waves=sin(p.x*3.2+p.y*1.7-time*1.4)*sin(p.y*4.5-p.x*1.4+time*.9);float fine=sin(p.x*7.-p.y*8.+time)*.18;vec3 n=normalize(vec3((waves+fine)*.09,1.,cos(p.y*3.9+p.x*1.1+time*.65)*.12));vec3 eye=normalize(cameraPosition-wp);float fr=pow(1.-max(0.,dot(n,eye)),3.);float radial=distance(p,vec2(21.8,-3.5));float ripple=pow(max(0.,sin(radial*13.-time*3.)),14.)*exp(-radial*.32);vec3 c=mix(vec3(.025,.13,.105),vec3(.42,.50,.43),fr*.49+.04);c+=ripple*vec3(.08,.19,.14);vec3 L=normalize(vec3(-.5,.30,.65));float spec=pow(max(0.,dot(reflect(-L,n),eye)),52.);c+=spec*vec3(.48,.35,.16)+waves*.009;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}
function batch(parent,geo,material,items,colors,shadows=true){if(!items.length)return;const inst=new T.InstancedMesh(geo,material,items.length),o=new T.Object3D();for(let i=0;i<items.length;i++){let a=items[i];o.position.set(a[0],a[1],a[2]);o.scale.set(a[3]??1,a[4]??a[3]??1,a[5]??a[3]??1);o.rotation.set(a[6]||0,a[7]||0,a[8]||0);o.updateMatrix();inst.setMatrixAt(i,o.matrix);if(colors)inst.setColorAt(i,new T.Color(colors[i]))}inst.castShadow=shadows;inst.receiveShadow=true;parent.add(inst);return inst}
function gardenBed(parent,x,z,w,d,height,stone,soil){parent.add(mesh(new T.BoxGeometry(w,height,d),stone,[x,height/2,z]));parent.add(mesh(new T.BoxGeometry(w-.22,.07,d-.22),soil,[x,height+.01,z]))}
function roseField(parent,rand,areas,flowers=110){const leaf=[],pet=[],center=[],stems=[],leafColors=[],petColors=[];const stemMat=m('#416746'),leafMat=m('#ffffff',.88,0,{side:T.DoubleSide}),petMat=m('#ffffff',.8),coreMat=m('#d19a4e');
 for(const [x,z,w,d,h,count=flowers] of areas){for(let i=0;i<count;i++){const px=x+(rand()-.5)*w,pz=z+(rand()-.5)*d,ht=.22+rand()*.4,bloom=.07+rand()*.07,y=h+ht;stems.push([px,h+ht*.46,pz,.012,ht,.012,0,0,(rand()-.5)*.18]);let tone=['#a8304d','#da7181','#e7a0ac','#fff0d7','#bf4a65','#eeceb5'][Math.floor(rand()*6)];for(let k=0;k<2;k++){let a=rand()*TAU;leaf.push([px+Math.cos(a)*.07,h+ht*(.32+k*.22),pz+Math.sin(a)*.07,.11,.033,.055,.25,a,.1]);leafColors.push(['#446c3e','#63874b','#2b593b'][Math.floor(rand()*3)])}
 for(let k=0;k<5;k++){const a=k*TAU/5+rand()*.3;pet.push([px+Math.cos(a)*bloom*.44,y,pz+Math.sin(a)*bloom*.44,bloom*.69,bloom*.45,bloom*.60,.3,a,.3]);petColors.push(tone)}center.push([px,y+.018,pz,bloom*.28,bloom*.23,bloom*.28])}}
 batch(parent,new T.CylinderGeometry(.7,1,1,5),stemMat,stems,null,false);
 batch(parent,new T.SphereGeometry(1,5,3),leafMat,leaf,leafColors,false);
 batch(parent,new T.SphereGeometry(1,6,4),petMat,pet,petColors,false);
 batch(parent,new T.SphereGeometry(1,6,4),coreMat,center,null,false)
}
function floralArbor(parent,rand,x,y,z,width,height,stone,bloom,leafMat){const arc=[];for(let i=0;i<=32;i++){let a=PI*i/32;arc.push(v(x+Math.cos(a)*width/2,y+height*.72+Math.sin(a)*height*.28,z))}const curve=new T.CatmullRomCurve3(arc);
 for(let side of [-1,1]){parent.add(mesh(new T.CylinderGeometry(.095,.135,height*.72,10),stone,[x+side*width/2,y+height*.36,z]));parent.add(mesh(new T.CylinderGeometry(.26,.3,.18,12),stone,[x+side*width/2,y+.09,z]))}
 parent.add(mesh(new T.TubeGeometry(curve,36,.085,8,false),stone));
 const leaves=[],petals=[],cols=[];for(let i=0;i<96;i++){const a=rand()*PI,s=Math.sin(a),c=Math.cos(a),cx=x+c*width/2,cy=y+height*.72+s*height*.28,cz=z;let ox=(rand()-.5)*.42,oy=(rand()-.5)*.42,oz=(rand()-.5)*.55;leaves.push([cx+ox,cy+oy,cz+oz,.16,.065,.11,(rand()-.5)*1.8,rand()*TAU,rand()*TAU]);if(i%3!==0){for(let k=0;k<4;k++){const b=k*PI/2;petals.push([cx+ox+Math.cos(b)*.055,cy+oy+Math.sin(b)*.055,cz+oz+.07,.08,.06,.06,0,0,b]);cols.push(['#c33860','#efb0bc','#fff0dc','#db728e'][Math.floor(rand()*4)])}}}
 for(let side of [-1,1])for(let i=0;i<35;i++){const y0=y+rand()*height*.72,x0=x+side*width/2;leaves.push([x0+(rand()-.5)*.3,y0,z+(rand()-.5)*.35,.15,.06,.11,rand()*TAU,rand()*TAU,0]);if(i%4===0){petals.push([x0+(rand()-.5)*.28,y0,z+.17,.14,.1,.12]);cols.push('#df8da3')}}
 batch(parent,new T.SphereGeometry(1,7,4),leafMat,leaves,null,false);batch(parent,new T.SphereGeometry(1,7,5),bloom,petals,cols,false)
}
function compactStatic(root){root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert(),groups=new Map();root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial||o.material.transparent||o.material.emissiveIntensity>1||Object.keys(o.geometry.morphAttributes).length)return;let attrs=Object.keys(o.geometry.attributes).sort().join(','),key=[o.material.uuid,attrs,o.geometry.index?'indexed':'nonindexed',o.castShadow,o.receiveShadow].join('|');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o)});for(const objects of groups.values()){if(objects.length<3)continue;const copies=objects.map(o=>{let g=o.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));return g});const geom=mergeGeometries(copies,false);copies.forEach(g=>g.dispose());if(!geom)continue;const result=new T.Mesh(geom,objects[0].material);result.name='Merged static set dressing';result.castShadow=objects[0].castShadow;result.receiveShadow=objects[0].receiveShadow;geom.computeBoundingSphere();objects.forEach(o=>o.removeFromParent());root.add(result)}}
function estateTerrain(parent,rand){
 // Flat production forecourt fades into continuously shaped wooded meadows. The
 // mesh reaches beyond the camera's far clip and has no authored square seam.
 function h(x,z){const radius=Math.max(Math.abs(x)*.87,Math.abs(z)),edge=T.MathUtils.smoothstep(radius,36,76);const layer=7+5.4*Math.sin(x*.033+z*.009)*Math.sin(z*.035-x*.007)+3.5*Math.cos(x*.056+z*.026);return -.035+edge*layer}
 const g=new T.PlaneGeometry(920,920,184,184);g.rotateX(-PI/2);const p=g.attributes.position,colors=new Float32Array(p.count*3),c=new T.Color(),a=new T.Color('#78985e'),b=new T.Color('#496b44'),d=new T.Color('#88a078');
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=h(x,z),edge=T.MathUtils.smoothstep(Math.max(Math.abs(x),Math.abs(z)),29,75),patch=.45+.27*Math.sin(x*.073+z*.031)+.13*Math.cos(z*.19-x*.062);p.setY(i,y);c.copy(a).lerp(b,edge*.75).lerp(d,patch*.25);colors.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();parent.add(mesh(g,m('#ffffff',1,0,{vertexColors:true}),[0,0,0],[0,0,0],false));
 const trunks=[],canopies=[],leafColors=[];for(let i=0;i<410;i++){const angle=rand()*TAU,radius=49+rand()*91,x=Math.cos(angle)*radius,z=Math.sin(angle)*radius;if(Math.abs(x)<45&&Math.abs(z)<43)continue;const base=h(x,z),ht=3.4+rand()*5.3,width=1.6+rand()*1.35;trunks.push([x,base+ht*.25,z,.15,ht*.5,.15,0,0,0]);const palette=['#244a33','#376044','#567b44','#65864d','#3b654d'];const leaf=palette[Math.floor(rand()*palette.length)];for(let j=0;j<3;j++){let ang=rand()*TAU,dx=j===0?0:Math.cos(ang)*width*.46,dz=j===0?0:Math.sin(ang)*width*.46;canopies.push([x+dx,base+ht*(.68+j*.09),z+dz,width*(1-j*.12),ht*(.32-j*.038),width*(1-j*.12),0,rand()*TAU,0]);leafColors.push(leaf)}}
 batch(parent,new T.CylinderGeometry(.65,1,1,5),m('#564934'),trunks,null,false);batch(parent,new T.IcosahedronGeometry(1,1),m('#ffffff',.99),canopies,leafColors,false)
}
function build(ctx){
 const r=ctx.rand||Math.random,common='common',court='ceremony',cafe='veranda',lake='lake';
 const ground=groupAt(0,0,0,'Rosewater estate landscape'),ceremony=groupAt(0,0,0,'Wedding courtyard'),veranda=groupAt(0,0,0,'Maison Rose pavilion'),promenade=groupAt(0,0,0,'Reflecting gardens');
 ctx.add(ground,common);ctx.add(ceremony,court);ctx.add(veranda,cafe);ctx.add(promenade,lake);
 const stone=m('#dfd2b8',.9,0,{map:stoneMap()}),white=m('#fff1d9',.64),trim=m('#e0c3a5',.72),wood=m('#846843',.61),bronze=m('#75562e',.43,.7),roof=m('#8e6258',.74),soil=m('#594939',1),grass=m('#557446',.99),grass2=m('#78955c',.97),pink=m('#ffffff',.8),green=m('#386649',.85),gold=m('#b18c52',.39,.62),glass=m('#8ead9e',.21,.1,{transparent:true,opacity:.36}),glow=m('#ffe0a9',.31,0,{emissive:'#fbb969',emissiveIntensity:1.9}),dark=m('#56463c'),plaster=m('#efded0',.76);
 const add=(slug,x,y,z,size,zone=common,opts={})=>ctx.asset(slug,x,y,z,{size,fit:opts.fit||'height',yaw:opts.yaw||0,lod:opts.lod||'lod1',zone,shadow:opts.shadow!==false});
 estateTerrain(ground,r);
 // Rounded park loop, paved central axis, terracotta-edged connecting ways.
 const pavers=[],pcolors=[];
 function path(x,z,w,d){ground.add(mesh(new T.BoxGeometry(w,.11,d),stone,[x,.005,z]));for(let xx=-w/2+.43;xx<w/2;xx+=.86)for(let zz=-d/2+.43;zz<d/2;zz+=.86){pavers.push([x+xx,.072,z+zz,.82,.052,.82]);pcolors.push(['#d7c7b0','#e1d1bc','#d1c4af','#e7d8c5'][Math.floor(r()*4)])}}
 path(0,17,7,28);path(-17,14,28,3.4);path(17,14,28,3.4);path(0,-24,60,3.3);path(-31,-3,3.2,42);path(31,-3,3.2,42);batch(ground,new T.BoxGeometry(1,1,1),m('#ffffff',.94),pavers,pcolors,false);
 for(const x of [-40,40])for(let i=0;i<7;i++){let z=-30+i*10;add(i%2?'ginkgo-tree':'cherry-blossom-tree',x,0,z,6.4+r()*2,common,{lod:'lod2',yaw:r()*TAU})}
 for(let i=0;i<11;i++){let x=-40+i*8;add(i%2?'pruned-garden-pine':'apple-tree-in-blossom',x,0,-34,5.4+r()*2,common,{lod:'lod2',yaw:r()*TAU})}
 const wild=[],wcols=[];for(let i=0;i<2200;i++){let x=(r()-.5)*92,z=(r()-.5)*75;if(Math.abs(x)<6||Math.abs(z-14)<3||Math.abs(z+24)<2||Math.abs(x)>29&&Math.abs(x)<34||Math.abs(x)<13&&z>-20&&z<8||x<-13&&x>-30&&z>-12&&z<10||x>12&&x<30&&z>-15&&z<12)continue;wild.push([x,.12,z,.05,.18+r()*.22,.04,0,r()*TAU,(r()-.5)*.25]);wcols.push(['#6b9250','#87a45b','#547e43'][Math.floor(r()*3)])}batch(ground,new T.ConeGeometry(1,1,3),m('#ffffff',1),wild,wcols,false);
 const stones=[];for(let i=0;i<7;i++){let x=-34+r()*68,z=-41-r()*4;const cliff=createRockyCliff({seed:125+i,cell:.2});cliff.position.set(x,-.05,z);cliff.scale.set(2.25,1.5,2);cliff.rotation.y=r()*TAU;ground.add(cliff);stones.push(x)}for(const x of [-37,36])for(let i=0;i<3;i++)add('limestone-boulder-medium',x+r()*3,0,-30+i*4,1.25,common,{lod:'lod2',yaw:r()*TAU});
 // Ceremony court. The raised aisle and pergola make an uninterrupted actor/camera corridor.
 ceremony.add(mesh(new T.BoxGeometry(24,.17,23),stone,[0,.04,-7.5]));
 ceremony.add(mesh(new T.BoxGeometry(9,.06,22),white,[0,.155,-7.5]));
 const courtTiles=[],courtColors=[];for(let x=-11.5;x<12;x+=1)for(let z=-18.5;z<4;z+=1){courtTiles.push([x,.15,z,.96,.04,.96]);courtColors.push(Math.abs(x)<3.1?'#f1ddca':['#c6b39b','#dac8b2','#e1cfb8'][Math.floor(r()*3)])}batch(ceremony,new T.BoxGeometry(1,1,1),m('#ffffff',.93),courtTiles,courtColors,false);
 ceremony.add(mesh(new T.BoxGeometry(10,.22,4.3),white,[0,.24,-15.7]));
 ceremony.add(mesh(new T.BoxGeometry(12,.13,.8),trim,[0,.17,-13.25]));
 ceremony.add(mesh(new T.BoxGeometry(7,.24,2.9),white,[0,.40,-16.2]));
 for(let x of [-6.4,-3.2,3.2,6.4]){let col=createMarbleColumn({height:4,seed:Math.round(30+x*3)});col.position.set(x,.22,-18);ceremony.add(col)}
 ceremony.add(mesh(new T.BoxGeometry(15,.35,.66),white,[0,4.34,-18]));ceremony.add(mesh(new T.BoxGeometry(15.4,.11,.88),trim,[0,4.58,-18]));
 floralArbor(ceremony,r,0,.5,-16.2,5.6,3.8,white,pink,green);
 for(let z of [-12,-6,0])for(let x of [-10.8,10.8]){floralArbor(ceremony,r,x,.16,z,1.75,3.05,white,pink,green)}
 // Authored timber wedding chairs: narrow crossed backs, taper, fabric cushions, repeated as instances.
 const seats=[],legs=[],backs=[],bars=[],seatColors=[];for(let row=0;row<6;row++){let z=-10.1+row*2.1;for(let side of [-1,1])for(let j=0;j<4;j++){let x=side*(3.55+j*1.55);seats.push([x,.67,z,.68,.10,.69]);seatColors.push('#eee3d3');for(let dx of [-.265,.265])for(let dz of [-.265,.265])legs.push([x+dx,.415,z+dz,.055,.52,.055]);for(let dx of [-.28,.28])backs.push([x+dx,.92,z+.31,.057,.68,.055]);bars.push([x,1.24,z+.31,.68,.062,.06],[x,.89,z+.31,.54,.055,.055,0,0,.55],[x,.89,z+.31,.54,.055,.055,0,0,-.55])}}
 batch(ceremony,new T.BoxGeometry(1,1,1),white,legs);batch(ceremony,new T.BoxGeometry(1,1,1),white,backs);batch(ceremony,new T.BoxGeometry(1,1,1),white,bars);batch(ceremony,new T.BoxGeometry(1,1,1),m('#ffffff',.95),seats,seatColors);
 const beds=[];for(let x of [-13.25,13.25])for(let z of [-12.5,-5,2.5]){gardenBed(ceremony,x,z,2.15,5.5,.34,stone,soil);beds.push([x,z,1.85,5.15,.37,75]);add('red-rose-bush',x,.38,z+1.3,.76,court,{lod:'lod2',yaw:r()*TAU})}roseField(ceremony,r,beds);
 for(let x of [-7.6,7.6]){const statue=createMarbleStatue();statue.position.set(x,.19,-16.5);statue.scale.setScalar(.88);ceremony.add(statue)}
 for(let x of [-8,8])for(let z of [4,-17]){let lamp=createOrnateLamp();lamp.position.set(x,.15,z);lamp.scale.setScalar(.85);ceremony.add(lamp)}
 ctx.actor?.('rstyle-classic-red',-2.2,.17,-10.4,{zone:court,clip:'Idle',yaw:.55});
 ctx.actor?.('rstyle-silver-dancer',1.8,.51,-16,{zone:court,clip:'Idle',yaw:.3});
 // Maison Rose: a full-sized open pavilion with real café seating, an interior bar,
 // carved columns and lanterns. Its open facade gives clear dialogue framing.
 const ox=-21,oz=-3;
 veranda.add(mesh(new T.BoxGeometry(17.4,.25,15),stone,[ox,.07,oz]));
 const floor=[],fcols=[];for(let x=-8;x<8;x+=.9)for(let z=-7;z<7;z+=.9){floor.push([ox+x,.23,oz+z,.86,.043,.86]);fcols.push((Math.round((x+9)/.9)+Math.round((z+9)/.9))%2?'#d0a997':'#e8d5c0')}batch(veranda,new T.BoxGeometry(1,1,1),m('#ffffff',.83),floor,fcols,false);
 veranda.add(mesh(new T.BoxGeometry(15.6,4.4,.26),plaster,[ox,2.4,oz-6.6]));
 veranda.add(mesh(new T.BoxGeometry(.26,4.4,12.8),plaster,[ox-7.7,2.4,oz-.3]));
 veranda.add(mesh(new T.BoxGeometry(.26,4.4,12.8),plaster,[ox+7.7,2.4,oz-.3]));
 // Tall false glazed sash walls flank the fully accessible front of the set.
 for(let side of [-1,1])for(let z of [-4.6,-1.5,1.6]){let x=ox+side*7.54;veranda.add(mesh(new T.BoxGeometry(.045,2.5,1.75),dark,[x,2.4,oz+z]));veranda.add(mesh(new T.BoxGeometry(.06,2.28,1.52),glass,[x-side*.05,2.4,oz+z]));veranda.add(mesh(new T.BoxGeometry(.08,.045,1.62),white,[x-side*.1,2.4,oz+z]));veranda.add(mesh(new T.BoxGeometry(.08,2.4,.055),white,[x-side*.1,2.4,oz+z]))}
 for(let x of [-7,-3.5,0,3.5,7]){const col=createMarbleColumn({height:4.3,seed:90+Math.round(x+7)});col.position.set(ox+x,.2,oz+6.1);veranda.add(col)}
 veranda.add(mesh(new T.BoxGeometry(16.6,.34,13.8),white,[ox,4.62,oz]));
 veranda.add(mesh(new T.BoxGeometry(17.3,.16,14.5),trim,[ox,4.87,oz]));
 veranda.add(mesh(new T.CylinderGeometry(0,1,2.25,4,1),roof,[ox,6.06,oz],[0,PI/4,0]));const rf=veranda.children[veranda.children.length-1];rf.scale.set(12.2,1,10.25);
 veranda.add(mesh(new T.BoxGeometry(17.5,.125,.65),gold,[ox,4.63,oz+6.75])); 
 veranda.add(mesh(new T.BoxGeometry(4.6,.70,.10),dark,[ox,3.55,oz+6.43]));veranda.add(mesh(new T.BoxGeometry(4.75,.075,.13),gold,[ox,3.93,oz+6.43]));veranda.add(mesh(new T.BoxGeometry(4.75,.075,.13),gold,[ox,3.17,oz+6.43]));
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.clearRect(0,0,512,96);g.fillStyle='#f5dfac';g.textAlign='center';g.font='52px Georgia';g.fillText('MAISON ROSE',256,61);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;veranda.add(mesh(new T.PlaneGeometry(4.4,.69),new T.MeshBasicMaterial({map:t,transparent:true}),[ox,3.55,oz+6.5]))}
 // Furnished intimate interior and coffee counter.
 veranda.add(mesh(new T.BoxGeometry(7.6,1.05,1.12),wood,[ox,.77,oz-5.7]));
 veranda.add(mesh(new T.BoxGeometry(7.85,.11,1.38),white,[ox,1.35,oz-5.7]));
 for(let x=-3.1;x<3.3;x+=.6)veranda.add(mesh(new T.BoxGeometry(.035,.86,.055),gold,[ox+x,.75,oz-5.09]));
 for(let y of [2,2.78,3.5])veranda.add(mesh(new T.BoxGeometry(6.8,.1,.43),wood,[ox,y,oz-6.25]));
 for(let i=0;i<6;i++){add(i%2?'ribbed-white-vase':'celadon-bud-vase',ox-2.9+i*1.15,2.04,oz-6.15,.32,cafe,{lod:'lod2'});}
 add('pastry-display-case',ox-2.75,1.4,oz-5.6,.63,cafe);add('dried-flowers-in-jug',ox+2.8,1.4,oz-5.6,.55,cafe);
 const tables=[[-4,-.1], [4,-.1],[-4,3.2],[4,3.2],[0,1.5],[-5.4,-3.5],[5.4,-3.5]];
 for(let [x,z] of tables){add('marble-bistro-table',ox+x,.24,oz+z,.82,cafe);for(let side of [-1,1])add('bentwood-cafe-chair',ox+x+side*.86,.24,oz+z,.90,cafe,{yaw:side*PI/2,lod:'lod2'});add('cappuccino-cup-and-saucer',ox+x-.15,1.06,oz+z,.12,cafe,{lod:'lod2'});add('croissant',ox+x+.18,1.06,oz+z+.12,.10,cafe,{lod:'lod2'});add('celadon-bud-vase',ox+x,1.06,oz+z-.22,.21,cafe,{lod:'lod2'})}
 for(let x of [-5,0,5])for(let z of [-3.8,3.7]){
  veranda.add(mesh(new T.CylinderGeometry(.012,.012,.55,6),bronze,[ox+x,4.3,oz+z]));
  veranda.add(mesh(new T.CylinderGeometry(.17,.26,.22,9,1,true),bronze,[ox+x,3.94,oz+z]));
  veranda.add(mesh(new T.SphereGeometry(.10,10,8),glow,[ox+x,3.89,oz+z],[],false));
 }
 for(let x of [-7,7]){const ivy=createHangingIvy({seed:29+x,width:1.4,height:2.4,strands:9});ivy.position.set(ox+x,4.54,oz+6.34);veranda.add(ivy);add('stacked-terracotta-pots',ox+x,.23,oz+4.9,.72,cafe,{lod:'lod2'});add('red-rose-bush',ox+x,.24,oz+6.9,1.05,cafe)}
 for(let x of [-26,-16]){add('park-bench',x,0,7,1.02,cafe,{yaw:PI});add('wildflower-patch',x-1.6,0,6.5,.57,cafe,{lod:'lod2'})}
 ctx.actor?.('rstyle-bacon-npc',ox-4.8,.24,oz+1.3,{zone:cafe,clip:'Idle',yaw:1.2});ctx.actor?.('rstyle-varsity-npc',ox-3.2,.24,oz+1.3,{zone:cafe,clip:'Idle',yaw:-1.2});
 // The reflecting gardens: oval pond edged with limestone and a walkable open promenade.
 const lx=21.8,lz=-3.5,wm=waterMaterial();ground.userData.water=wm;
 promenade.add(mesh(new T.CylinderGeometry(1,1,.15,96),stone,[lx,.01,lz]));let disk=promenade.children[promenade.children.length-1];disk.scale.set(9.2,1,10.25);
 const water=mesh(new T.CircleGeometry(1,96),wm,[lx,.18,lz],[-PI/2,0,0],false);water.scale.set(8.65,9.62,1);promenade.add(water);
 const edge=[];for(let i=0;i<120;i++){let a=i*TAU/120;edge.push([lx+9.0*Math.cos(a),.235,lz+10.02*Math.sin(a),.45,.18,.45,0,-a,0])}batch(promenade,new T.BoxGeometry(1,1,1),white,edge);
 // Three-tier ornamental central fountain, water ribbons and shimmering spray.
 const fountain=groupAt(lx,.18,lz,'Citron marble fountain');promenade.add(fountain);
 fountain.add(mesh(new T.CylinderGeometry(1.55,1.8,.32,40),white,[0,.16,0]));
 fountain.add(mesh(new T.CylinderGeometry(.52,.72,1.26,32),white,[0,.87,0]));
 fountain.add(mesh(new T.CylinderGeometry(1.2,.42,.22,40),trim,[0,1.43,0]));
 fountain.add(mesh(new T.CylinderGeometry(1.28,1.13,.12,40),white,[0,1.57,0]));
 fountain.add(mesh(new T.CylinderGeometry(.34,.52,1.02,24),white,[0,2.08,0]));
 fountain.add(mesh(new T.CylinderGeometry(.78,.34,.18,32),trim,[0,2.52,0]));
 fountain.add(mesh(new T.CylinderGeometry(.83,.74,.09,32),white,[0,2.66,0]));
 fountain.add(mesh(new T.SphereGeometry(.24,12,12),gold,[0,2.9,0]));
 const streamM=new T.MeshPhysicalMaterial({color:'#c9e7e0',metalness:.1,roughness:.11,transparent:true,opacity:.52,clearcoat:.85,depthWrite:false});
 for(let i=0;i<16;i++){let a=i*TAU/16;const c=new T.CatmullRomCurve3([v(Math.cos(a)*.13,3,Math.sin(a)*.13),v(Math.cos(a)*.7,2.93,Math.sin(a)*.7),v(Math.cos(a)*1.28,2.37,Math.sin(a)*1.28),v(Math.cos(a)*1.86,.16,Math.sin(a)*1.86)]);fountain.add(mesh(new T.TubeGeometry(c,18,.012,5,false),streamM,[0,0,0],[],false));}
 const dropletGeo=new T.SphereGeometry(.035,5,4),spray=new T.InstancedMesh(dropletGeo,new T.MeshBasicMaterial({color:'#d6f4ef',transparent:true,opacity:.55,depthWrite:false}),160);spray.instanceMatrix.setUsage(T.DynamicDrawUsage);fountain.add(spray);const drop=new T.Object3D(),spraySeed=[];for(let i=0;i<160;i++)spraySeed.push([r()*TAU,r(),.85+r()*.55]);ground.userData.spray={spray,drop,spraySeed};
 // Lily pads around the shallow edge, quiet lakeside casting, flowers and garden seats.
 for(let i=0;i<13;i++){let a=i*TAU/13+.2;add('water-lily-pads',lx+6.15*Math.cos(a),.19,lz+7.4*Math.sin(a),.80,lake,{fit:'span',lod:'lod2',yaw:a,shadow:false})}
 const flowerbeds=[];for(let i=0;i<7;i++){let a=(-.96+i*.32)*PI,x=lx+11.6*Math.cos(a),z=lz+12.1*Math.sin(a);if(Math.abs(x-31)<1&&z>9)continue;gardenBed(promenade,x,z,2.05,1.25,.28,stone,soil);flowerbeds.push([x,z,1.82,1.01,.32,38]);if(i%2===0)add('lupine-clump',x+.28,.34,z,.63,lake,{lod:'lod2'});}
 roseField(promenade,r,flowerbeds);
 for(let side of [-1,1])for(let i=0;i<3;i++){let z=lz+(-5+i*5),x=lx+side*10.7;const p=createOrnateLamp();p.position.set(x,0,z);p.scale.setScalar(.78);promenade.add(p);if(i!==1)add('park-bench',x+side*.5,0,z+2.25,1,lake,{yaw:side*PI/2,lod:'lod2'})}
 // South romantic promenade beneath flowering canopy, balustrade and arch.
 for(let x of [13.7,21.8,29.9]){floralArbor(promenade,r,x,.04,11.65,3.6,3.5,white,pink,green);add('cherry-blossom-tree',x,0,16.85,5.8,lake,{yaw:r()*TAU,lod:'lod1'})}
 const rails=[];for(let i=0;i<27;i++){const xx=12.7+i*.70;rails.push([xx,.46,8.1,.18,.77,.18,0,0,0])}batch(promenade,new T.CylinderGeometry(.60,.72,1,8),white,rails);promenade.add(mesh(new T.BoxGeometry(19,.15,.35),white,[21.8,.92,8.1]));promenade.add(mesh(new T.BoxGeometry(19,.13,.40),trim,[21.8,.08,8.1]));
 add('vermilion-arched-garden-bridge',29.2,0,-14.2,4.5,lake,{fit:'span',yaw:PI/2});
 add('short-stone-lantern-on-rock',28.1,0,-15.7,1.07,lake);ctx.actor?.('rstyle-classic-blue',21.4,0,11.05,{zone:lake,clip:'Idle',yaw:PI});
 // Practical lamplit path, low perimeter hedge, ivy-covered gate.
 for(let i=0;i<7;i++)for(let x of [-34,34]){add('clipped-hedge-straight',x,0,-28+i*7,2.8,common,{fit:'span',yaw:PI/2,lod:'lod2'});if(i%2===0)add('red-rose-bush',x-1.5,0,-28+i*7,1.0,common,{lod:'lod2'})}
 enableAtmosphere(ground);
 // Local beam geometry is intentionally omitted; shared camera-aware cinematic atmosphere supplies shafts.
 for(const root of [ground,ceremony,veranda,promenade])compactStatic(root); ctx.__rosewater={wm,spray,drop,spraySeed,ground};
}
function update(ctx,t,dt){const o=ctx.__rosewater;if(!o)return;o.wm.uniforms.time.value=t;for(let i=0;i<o.spraySeed.length;i++){const [a,phase,speed]=o.spraySeed[i],u=(t*.56*speed+phase)%1;const radius=.17+2.15*u;const y=3.01+Math.sin(u*PI)*.48-3.05*u*u;o.drop.position.set(Math.cos(a)*radius,Math.max(.08,y),Math.sin(a)*radius);o.drop.scale.setScalar(.65+.35*Math.sin(u*PI));o.drop.updateMatrix();o.spray.setMatrixAt(i,o.drop.matrix)}o.spray.instanceMatrix.needsUpdate=true;animateAtmosphere(o.ground,t)}
export default {
 id:'rosewater',title:'Rosewater Gardens',description:'A golden-hour botanical estate with a rose wedding court, an intimate classical café and a reflecting fountain promenade.',genre:'Romance / drama / everyday',sky:'golden',
 lighting:{sunColor:'#ffd39a',sunIntensity:3.0,hemiColor:'#e1edff',hemiIntensity:.69,groundColor:'#697d57',exposure:1.14,fogColor:'#e4c8ac',fogNear:71,fogFar:210,sunPosition:[-43,31,30]},
 bounds:[-47,47,-44,35],
 zones:[{id:'ceremony',title:'The rose wedding court',center:[0,0,-7]},{id:'veranda',title:'Maison Rose café',center:[-21,0,-3]},{id:'lake',title:'Reflecting gardens',center:[22,0,-3]}],
 shots:[
 {id:'estate-master',title:'Estate master / golden hour',description:'High establishing view of the ceremonial court, resort pavilion and fountain garden.',position:[42,53,45],target:[0,0,-7],fov:48,zone:'all'},
 {id:'wedding-aisle',title:'Vows in the rose arbor',description:'Symmetrical seated guest aisle with flower-draped arbor and wedding cast.',position:[0,2.2,4.5],target:[0,2.2,-16.1],fov:45,zone:'ceremony'},
 {id:'cafe-talk',title:'Maison Rose / conversation',description:'A low intimate two-shot across marble café tables and warm interior.',position:[-19.8,1.65,2.9],target:[-25,1.45,-2.2],fov:49,zone:'veranda'},
 {id:'lakeside-walk',title:'A walk after sunset',description:'Eye-level promenade looking through blossoms toward a fountain and reflected sun.',position:[28.6,2.4,15.75],target:[20.7,2.0,-3.6],fov:48,zone:'lake'},
 {id:'fountain-close',title:'The fountain / a quiet reveal',description:'Compressed portrait background of running water and warm evening greenery.',position:[29.2,2.1,3.45],target:[21.8,1.7,-3.5],fov:38,zone:'lake'}
 ],build,update,groundHeight:()=>0
};


