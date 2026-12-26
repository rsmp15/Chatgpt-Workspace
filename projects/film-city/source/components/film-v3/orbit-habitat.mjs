/** Altair Habitat Campus. Connected, practical rooms with true framed apertures. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const PI=Math.PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),mk=(color,roughness=.65,metalness=.12,ex={})=>new T.MeshStandardMaterial({color,roughness,metalness,...ex});
function mesh(g,m,n,x=0,y=0,z=0,shadow=true){const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);o.castShadow=o.receiveShadow=shadow;return o}
const b=(w,h,d,m,n,x=0,y=0,z=0)=>mesh(new T.BoxGeometry(w,h,d),m,n,x,y,z),
 rb=(w,h,d,r,m,n,x=0,y=0,z=0)=>mesh(new RoundedBoxGeometry(w,h,d,2,r),m,n,x,y,z),
 cy=(r,h,m,n,x=0,y=0,z=0,seg=16)=>mesh(new T.CylinderGeometry(r,r,h,seg),m,n,x,y,z),
 sphere=(r,m,n,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,12,8),m,n,x,y,z);
function group(n,x=0,y=0,z=0){const g=new T.Group();g.name=n;g.position.set(x,y,z);return g}
function batch(g,m,items,n,cast=true){const o=new T.InstancedMesh(g,m,items.length),q=new T.Object3D();o.name=n;items.forEach((v,i)=>{const [x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0]=v;q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(rx,ry,rz);q.updateMatrix();o.setMatrixAt(i,q.matrix)});o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=cast;o.receiveShadow=true;return o}
function bar(a,c,r,m,n){let o=cy(r,V(...a).distanceTo(V(...c)),m,n);o.position.copy(V(...a)).add(V(...c)).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),V(...c).sub(V(...a)).normalize());return o}
function sign(text,subtitle,res=512){if(typeof document==='undefined')return new T.MeshBasicMaterial({color:0x1a566a});const c=document.createElement('canvas');c.width=res;c.height=Math.round(res/2.8);const g=c.getContext('2d');g.fillStyle='#152e44';g.fillRect(0,0,c.width,c.height);g.fillStyle='#55d0d9';g.fillRect(0,8,12,c.height-16);g.fillStyle='#c7ebef';g.font='bold 41px sans-serif';g.fillText(text,30,65,c.width-48);g.fillStyle='#8abcc7';g.font='22px sans-serif';g.fillText(subtitle,30,104,c.width-45);g.strokeStyle='#507c91';g.strokeRect(10,6,c.width-16,c.height-12);let m=new T.MeshBasicMaterial({map:new T.CanvasTexture(c)});m.map.colorSpace=T.SRGBColorSpace;return m}
function label(w,h,m,n,x,y,z,ori=0){let o=mesh(new T.PlaneGeometry(w,h),m,n,x,y,z,false);o.rotation.y=ori;return o}
function textile(){let n=32,a=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let k=(x+y*n)*4,c=110+(x%4===0?43:0)+(y%4===0?40:0);a[k]=a[k+1]=a[k+2]=c;a[k+3]=255}let t=new T.DataTexture(a,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,6);t.needsUpdate=true;return t}
export function leafGeo(){const p=[],ix=[],uv=[];for(let j=0;j<=12;j++){let t=j/12,w=.5*Math.pow(Math.sin(t*PI),.74),z=.22*Math.sin(t*PI*.85);for(let s of [-1,0,1]){p.push(s*w,t,z+.06*(s===0?1:0));uv.push((s+1)*.5,t)}}for(let j=0;j<12;j++)for(let c=0;c<2;c++){let l=j*3+c;ix.push(l,l+1,l+3,l+1,l+4,l+3)}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
export function addHabitatCampus(ctx,{asset,a,fx,decorAlien}){
 const mats={panel:mk(0xcbd5d8,.58,.25),panel2:mk(0x9eb4bf,.62,.20),pale:mk(0xe2e8e6,.7,.13),base:mk(0x24394a,.67,.32),floor:mk(0x607783,.83,.15),edge:mk(0x3e5465,.57,.47),steel:mk(0x687f8b,.44,.60),blue:mk(0x2f6079,.55,.28),amber:mk(0xc79652,.52,.16),navy:mk(0x142833,.72,.16),light:mk(0x8fd7e4,.42,.09,{emissive:0x7dc8d4,emissiveIntensity:.22}),warm:mk(0xf0d6a8,.5,.03,{emissive:0xe3b679,emissiveIntensity:.19}),bed:mk(0xb2c7cc,.89,0,{bumpMap:textile(),bumpScale:.017}),soft:mk(0x416e80,.91,0,{bumpMap:textile(),bumpScale:.023}),soft2:mk(0xc0a87c,.91,0,{bumpMap:textile(),bumpScale:.02}),dark:mk(0x1c2429,.82,.08),plant:mk(0x45844d,.78,0,{side:T.DoubleSide}),plant2:mk(0x76a853,.76,0,{side:T.DoubleSide}),plant3:mk(0x716386,.76,0,{side:T.DoubleSide})};
 const rand=ctx.rand,rooms={};fx.habitatFans=[];
 function R(opts){const {id,title,x,z,w,d,h=4.3,y=.24,zone='habitat',doors=[],tone='blue',corridor=false}=opts,g=group(title,x,y,z);a(g,zone);rooms[id]={...opts,y,g,zone};const c=mats;
  g.add(b(w+.28,.38,d+.28,c.base,'Raised sealed pressure slab',0,-.19,0),b(w,.36,d,c.panel,'Pressure roof plate',0,h+.18,0));
  const tiles=[],roof=[],wallP=[],wallLow=[],ribs=[],bolts=[],guides=[],led=[];
  const nx=Math.ceil(w/1.75),nz=Math.ceil(d/1.75),ww=w/nx,dd=d/nz;
  for(let iz=0;iz<nz;iz++)for(let ix=0;ix<nx;ix++){tiles.push([-w/2+(ix+.5)*ww,.025,-d/2+(iz+.5)*dd,ww-.035,.05,dd-.035]);roof.push([-w/2+(ix+.5)*ww,h-.008,-d/2+(iz+.5)*dd,ww-.07,.055,dd-.07])}
  g.add(batch(new T.BoxGeometry(),c.floor,tiles,'Interlocking floor cassette plates'),batch(new T.BoxGeometry(),c.panel2,roof,'Raised acoustically insulated ceiling panels'));
  for(const side of ['N','S','E','W']){
   const alongX=side==='N'||side==='S',L=alongX?w:d,sgn=side==='N'||side==='W'?-1:1,door=doors.includes(side),gap=door?3.75:0,yaw=side==='N'?0:side==='S'?PI:side==='E'?-PI/2:PI/2;
   const at=(u,yy,inset=0)=>alongX?[u,yy,sgn*(d/2-inset)]:[sgn*(w/2-inset),yy,u];
   function wallSegment(u,len,yy,height,material,name,inset=0,depth=.22){if(len<=.02)return;const p=at(u,yy,inset),o=alongX?b(len,height,depth,material,name,...p):b(depth,height,len,material,name,...p);g.add(o)}
   if(door){const wid=(L-gap)/2;for(const si of [-1,1])wallSegment(si*(gap+wid)/2,wid,h/2,h,c.panel,'Pressure wall flanks with clear doorway');
    wallSegment(0,gap,h- .51,1.02,c.panel,'Overhead pressure header');for(const si of [-1,1]){let p=at(si*(gap/2+.09),1.60,.12),o=alongX?rb(.19,3.2,.35,.036,c.edge,'Chamfered doorway reinforced jamb',...p):rb(.35,3.2,.19,.036,c.edge,'Chamfered doorway reinforced jamb',...p);g.add(o);p=at(si*(gap/2+.23),1.72,.26);g.add(alongX?b(.035,2.7,.05,c.light,'Door status strip',...p):b(.05,2.7,.035,c.light,'Door status strip',...p))}
    const ph=at(0,3.20,.1);g.add(alongX?rb(gap+.36,.24,.42,.035,c.edge,'Reinforced pressure threshold top',...ph):rb(.42,.24,gap+.36,.035,c.edge,'Reinforced pressure threshold top',...ph));let pl=at(0,h-.32,.27);g.add(label(.9*gap,.68,sign(title,'PRESSURIZED ACCESS'),'Interior module identifier',...pl,yaw));
   }else wallSegment(0,L,h/2,h,c.panel,'Sealed structural exterior bulkhead');
   for(let i=-L/2+.85;i<L/2-.55;i+=1.65){if(door&&Math.abs(i)<gap/2+.68)continue;let p=at(i,2.25,.135);wallP.push(alongX?[...p,1.53,2.15,.073]:[...p,.073,2.15,1.53]);p=at(i,.54,.15);wallLow.push(alongX?[...p,1.53,.89,.10]:[...p,.10,.89,1.53]);p=at(i-.82,2.16,.18);ribs.push(alongX?[...p,.085,4.12,.135]:[...p,.135,4.12,.085]);for(let k=0;k<2;k++){p=at(i+(k?-.62:.62),3.18,.19);bolts.push([...p,.057,.057,.057])}}
   for(const yb of [.11,3.61]){if(door){const wid=(L-gap)/2;for(const si of [-1,1])wallSegment(si*(gap+wid)/2,wid,yb,.13,c.edge,'Bulkhead trim',.23,.12)}else wallSegment(0,L,yb,.13,c.edge,'Bulkhead trim',.23,.12)}
  }
  g.add(batch(new T.BoxGeometry(),c.panel2,wallP,'Recessed modular bulkhead service panels'),batch(new T.BoxGeometry(),corridor?c.base:c.blue,wallLow,'Color coded lower wall panels'),batch(new T.BoxGeometry(),c.edge,ribs,'Pressure shell strengthening ribs'),batch(new T.BoxGeometry(),c.steel,bolts,'Visible fixing bolts',false));
  for(let i=-d/2+1;i<d/2;i+=2.75){for(const s of [-1,1]){led.push([s*(w*.32),h-.12,i,.12,.065,2.39]);guides.push([s*(w*.37),.059,i,.09,.012,2.54])}}
  g.add(batch(new T.BoxGeometry(),c.light,led,'Low-glare continuous lighting channels',false),batch(new T.BoxGeometry(),tone==='amber'?c.amber:c.blue,guides,'Inset walkway guide bands',false));
  for(const s of [-1,1]){const p=cy(.08,d-.3,c.steel,'Upper utility pipe',s*(w/2-.38),h-.32,0);p.rotation.x=PI/2;g.add(p)}
  if(!corridor){const l=new T.PointLight(tone==='amber'?0xe8d6b8:0xc0dee8,8.0,15,2);l.position.set(0,h-.94,0);g.add(l)}
  else if(d>8)for(const zz of [-d*.29,d*.30]){const l=new T.PointLight(0xc3d6e1,5.2,11,2);l.position.set(0,h-.85,zz);g.add(l)}
  return rooms[id];
 }
 const add=(r,o)=>(r.g.add(o),o),prop=(r,slug,lx,lz,size,yaw=0,fit='height',lod='lod2',ly=0)=>asset(slug,r.x+lx,r.y+ly,r.z+lz,size,r.zone,yaw,fit,lod);
 function chair(r,x,z,ang=0,col=mats.soft){const g=group('Padded pressure lounge seat',x,.05,z);g.rotation.y=ang;g.add(rb(.75,.20,.72,.07,col,'Sculpted seat cushion',0,.48,0),rb(.74,.76,.19,.06,col,'Raised ergonomic chair back',0,.84,-.28),b(.58,.1,.56,mats.edge,'Seat frame substructure',0,.31,0));for(let s of [-1,1]){g.add(rb(.11,.22,.53,.02,mats.edge,'Padded armrest',s*.43,.68,0),bar([s*.275,.31,-.20],[s*.275,.08,-.20],.04,mats.steel,'Chair strut'),bar([s*.275,.31,.20],[s*.275,.08,.20],.04,mats.steel,'Chair strut'))}add(r,g)}
 function table(r,x,z,w=2.2,d=1.2,h=.85,material=mats.panel){let g=group('Pressure room table',x,0,z);g.add(rb(w,.12,d,.05,material,'Rounded table top',0,h,0));for(let s of [-1,1])for(let t of [-1,1])g.add(bar([s*(w*.40),.05,t*(d*.38)],[s*(w*.40),h-.06,t*(d*.38)],.06,mats.edge,'Table support leg'));add(r,g);return g}
 function planter(r,x,z,scale=1,kind='broad'){const g=group('Botanical interior planter',x,.04,z);g.scale.setScalar(scale);g.add(cy(.32,.50,mats.edge,'Ribbed planting pot',0,.25,0),cy(.29,.05,mk(0x403b2c,.97,0),'Dark bark growing medium',0,.505,0));for(let i=0;i<8;i++){const q=i*2.399,height=.32+rand()*.7,stem=bar([0,.52,0],[Math.sin(q)*.24,.55+height*.86,Math.cos(q)*.24],.016,mats.plant,'Living green stem');g.add(stem);const leaf=mesh(leafGeo(),i%3===0?mats.plant2:kind==='violet'?mats.plant3:mats.plant,'Articulated curved leafy plant',Math.sin(q)*.11,.55+height*.17,Math.cos(q)*.11);leaf.rotation.set(.40+rand()*.35,q,Math.sin(q)*.35);leaf.scale.set(kind==='fern'?.27:.48,height,.7);g.add(leaf)}add(r,g)}
 function alien(r,x,z,name,id,palette,yaw=0,activity='Idle'){const q=decorAlien(r.x+x,r.y+.057,r.z+z,yaw,name,palette);q.activity=activity;a(q.g,r.zone);fx.aliens.push(q)}
 // Actual connected ground habitation floor plan: central hub and seven adjoining rooms.
 const corridor=R({id:'corridor',title:'HABITAT / ACCESS',x:5,z:31.25,w:5.1,d:27.5,h:3.9,doors:['N','S'],corridor:true});
 const hub=R({id:'hub',title:'CREW COMMONS',x:5,z:51,w:16,d:12,doors:['N','S','E','W']});
 const bunks=R({id:'bunks',title:'CREW SLEEPING',x:-11,z:51,w:16,d:12,doors:['E'],tone:'amber'});
 const mess=R({id:'mess',title:'MESS / GALLEY',x:21,z:51,w:16,d:12,doors:['W','E','S'],tone:'amber'});
 const medical=R({id:'medical',title:'MEDICAL / TRIAGE',x:5,z:65,w:16,d:16,doors:['N','E'],zone:'hab-med'});
 const storage=R({id:'storage',title:'EQUIPMENT / STORES',x:21,z:65,w:16,d:16,doors:['N','W'],zone:'hab-med',tone:'amber'});
 const research=R({id:'research',title:'SAMPLE RESEARCH',x:37,z:51,w:16,d:12,doors:['W','E'],zone:'hab-research'});
 const hydro=R({id:'hydro',title:'HYDROPONICS / NURSERY',x:53,z:37,w:18,d:18,h:4.9,doors:['N','S'],zone:'hab-research'});
 R({id:'hydrolink-n',title:'GREENHOUSE CONNECTOR',x:53,z:25.8,w:4.8,d:4.4,h:3.7,doors:['N','S'],zone:'hab-research',corridor:true});
 R({id:'hydrolink-s',title:'GREENHOUSE TRANSFER',x:53,z:46.5,w:4.8,d:1,h:3.7,doors:['N','S'],zone:'hab-research',corridor:true});
 R({id:'hydroturn',title:'GREENHOUSE INTERCHANGE',x:53,z:51,w:8,d:8,h:3.7,doors:['N','W'],zone:'hab-research',corridor:true});
 R({id:'researchlink',title:'RESEARCH TRANSFER',x:47,z:51,w:4,d:4.8,h:3.7,doors:['W','E'],zone:'hab-research',corridor:true});
 // Corridor details: cabling, ventilation intake grids, cabinets, signage and
 // real overhead light strips in camera-visible connected module.
 for(let i=0;i<6;i++){const z=-10.5+i*4.2;for(const s of [-1,1]){add(corridor,b(.17,.43,1.34,mats.edge,'Corridor wall ventilation cassette',s*2.33,2.98,z));for(let k=0;k<5;k++)add(corridor,b(.21,.038,1.13,mats.steel,'Ventilation slatted grille',s*2.25,2.82+k*.07,z));if(i%2===0)prop(corridor,'locker-room-two-tier-lockers',s*1.9,z,1.9,s*-PI/2,'height','lod2')}}
 for(let z=-9;z<11;z+=5.5)add(corridor,label(1.45,.66,sign('CREW HABITAT','SECTOR C / ACCESS'), 'Corridor route direction sign',0,3.45,z));
 // Central social commons, wide crossroads remain clear.
 for(const [x,z,yaw] of [[-5.4,-3.7,0],[5.4,3.7,PI],[-5.4,3.7,PI]]){const g=group('Upholstered modular crew sofa',x,.05,z);g.rotation.y=yaw;g.add(rb(2.58,.24,.82,.09,mats.soft,'Two-seat lounge cushion',0,.49,0),rb(2.6,.68,.22,.08,mats.soft,'Padded lounge backrest',0,.81,-.37),rb(.23,.45,.83,.065,mats.soft2,'Cushioned side rest',-1.38,.71,0),rb(.23,.45,.83,.065,mats.soft2,'Cushioned side rest',1.38,.71,0),b(2.54,.12,.69,mats.edge,'Furniture base frame',0,.29,0));for(let s of [-1,1])g.add(rb(.48,.44,.17,.055,mats.soft2,'Fabric accent pillow',s*.82,.77,-.23));add(hub,g)}
 for(const [x,z] of [[-5.4,-2.1],[5.4,2.1],[-5.4,2.1]])table(hub,x,z,1.8,.65,.63);
 prop(hub,'tv-stand',5.65,-4.4,1.38,0,'height','lod2');prop(hub,'bookshelf',5.9,-3.35,1.88,-PI/2);prop(hub,'potted-houseplant',6.2,4.9,1.7,0);prop(hub,'table-lamp',-5.4,-2.1,.43,0,'height','lod2',.68);
 for(const [x,z,kind] of [[-6.5,-4.9,'broad'],[6.4,-4.8,'fern'],[-6.4,4.9,'violet']])planter(hub,x,z,.95,kind);
 add(hub,label(3.1,1.18,sign('EXPEDITION COMMONS','CREW LOUNGE / WATER / GALLEY'),'Crew commons wall sign',4.7,2.80,-5.85,0));
 alien(hub,2.2,4.2,'Thale / off-duty botanist','altair-thale',[0x76b9a9,0x375b82,0xc7a35e],-.65,'Talk');ctx.actor?.('rstyle-classic-green',1.2,hub.y+.06,hub.z+3.5,{zone:hub.zone,clip:'Idle',yaw:.8});
 // Bunk modules are open fronts with individually dressed mattresses, bedding,
 // reading lamps, lockers and privacy curtain folds. The central aisle is clear.
 function sleepingPod(r,x,z,yaw=0){const g=group('Crew capsule bunk stack',x,.05,z);g.rotation.y=yaw;
  g.add(rb(4.10,.18,1.45,.055,mats.edge,'Capsule plinth',0,.27,0),rb(4.15,.18,1.45,.055,mats.panel,'Upper bunk frame',0,1.9,0),rb(4.15,.17,1.44,.055,mats.panel,'Overhead capsule roof',0,3.42,0),rb(.20,3.12,1.44,.04,mats.panel,'Capsule left structural end',-1.99,1.86,0),rb(.20,3.12,1.44,.04,mats.panel,'Capsule right structural end',1.99,1.86,0),rb(4.03,3.1,.15,.03,mats.base,'Insulated capsule rear bulkhead',0,1.82,-.67));
  for(const yy of [.46,2.09]){g.add(rb(3.7,.24,1.08,.1,mats.bed,'Contoured crew mattress',0,yy,0),rb(.79,.18,.80,.065,mats.soft2,'Padded pillow',-1.34,yy+.17,0),rb(2.06,.12,1.09,.055,mats.soft,'Folded sleeping blanket',.52,yy+.175,0),rb(2.06,.09,.20,.044,mats.soft2,'Contrasting blanket edge',.52,yy+.13,.45),b(.56,.08,.11,mats.light,'Bunk reading lamp',-1.43,yy+1.04,-.51),rb(.35,.24,.10,.025,mats.edge,'Bedside personal terminal',1.62,yy+.60,-.56));for(let j=0;j<8;j++)g.add(b(.057,.72,.035,mats.soft2,'Partial fabric privacy curtain folds',-1.79+j*.045,yy+.83,.68+.03*Math.sin(j)))}
  for(const y of [.68,1.04,1.4,1.76,2.12])g.add(bar([1.40,y,.78],[1.84,y,.78],.035,mats.steel,'Ladder rung'));
  for(const s of [-1,1])g.add(bar([1.62+s*.24,.30,.78],[1.62+s*.24,2.45,.78],.043,mats.edge,'Capsule ladder rail'));
  add(r,g)}
 for(const x of [-4.7,0,4.7]){sleepingPod(bunks,x,-4.65,0);sleepingPod(bunks,x,4.65,PI)}
 for(const z of [-1.9,0,1.9])prop(bunks,'locker-room-tall-lockers',-7.15,z,2.08,PI/2,'height','lod2');
 prop(bunks,'canvas-backpack-bedroll',-5.7,2.8,.62,.23);prop(bunks,'canvas-backpack-bedroll',4.9,-2.9,.62,-.25);
 add(bunks,label(3,.82,sign('QUIET AREA','HAB / PERSONAL QUARTERS'),'Crew berth status sign',-7.76,3.12,-3.1,PI/2));
 // Galley counter and cafeteria. Local kitchen fixtures, real utensils and
 // fluid dispenser, with distinct dining bay and exterior pressure portals.
 for(let j=0;j<7;j++){const x=-6+j*1.70;prop(mess,j%3===0?'kitchen-base-unit-sink':j%3===1?'kitchen-base-unit-drawers':'kitchen-base-unit-door',x,-5.12,.94,0,'height','lod2');add(mess,rb(1.64,.085,.80,.015,mats.edge,'Galley continuous stone composite countertop',x,1.02,-5.1));if(j%2===0)prop(mess,'white-kitchen-wall-cabinet',x,-5.50,.66,0,'height','lod2',2.03)}
 prop(mess,'refrigerator',6.1,-5.1,1.88,0,'height','lod2');prop(mess,'black-microwave-oven',-.8,-5.10,.29,0,'height','lod2',1.08);prop(mess,'drip-coffee-maker',-3.0,-5.10,.36,0,'height','lod2',1.08);prop(mess,'drink-terminal',6.75,-3.2,2.0,-PI/2,'height','lod2');prop(mess,'restaurant-server-station',-6.7,3.3,1.6,PI/2,'height','lod2');
 for(const [x,z] of [[-4,-.4],[4,-.4],[-4,3.9],[4,3.9]]){table(mess,x,z,2.15,1.05,.85);for(const s of [-1,1])for(const t of [-1,1])chair(mess,x+s*.57,z+t*.92,t===1?PI:0,t===1?mats.soft2:mats.soft);for(const s of [-1,1]){add(mess,cy(.20,.04,mats.pale,'Individual meal tray plate',x+s*.58,.947,z));prop(mess,'takeaway-coffee-cup',x+s*.60,z+.23,.14,0,'height','lod2',.92)}}
 alien(mess,.78,-3.05,'Yarrow / crew meal break','altair-yarrow',[0xa5c99b,0x597a43,0xd3bb75],.22,'Talk');ctx.actor?.('rstyle-classic-builder',mess.x+1.1,mess.y+.06,mess.z+.95,{zone:mess.zone,clip:'Idle',yaw:-.35});
 // Clinical ward: reclinable-looking beds, vital dashboards, patient privacy
 // curtains and local instrument cabinets. Nonfunctional film scenery.
 function medicalBed(r,x,z,yaw=0){const g=group('Pressurized medical observation bed',x,.05,z);g.rotation.y=yaw;g.add(rb(1.35,.19,2.55,.075,mats.steel,'Rounded medical trolley frame',0,.64,0),rb(1.25,.21,2.37,.085,mats.bed,'Observation bed mattress',0,.80,0),rb(.88,.15,.57,.07,mats.pale,'Clean medical pillow',0,.97,-.77),rb(1.16,.11,1.27,.046,mats.soft,'Medical blanket ward blue',0,.96,.43),rb(.85,.42,.11,.05,mats.edge,'Head board',0,1.01,-1.24),rb(.85,.32,.11,.05,mats.edge,'Foot board',0,.98,1.24));
  for(const s of [-1,1])for(const z of [-.87,.87]){g.add(bar([s*.53,.12,z],[s*.53,.54,z],.065,mats.edge,'Bed lift leg'));const wheel=cy(.14,.10,mats.dark,'Medical trolley wheel',s*.53,.125,z);wheel.rotation.z=PI/2;g.add(wheel)}
  for(const s of [-1,1]){g.add(bar([s*.69,.92,-.69],[s*.69,.92,.62],.035,mats.steel,'Patient safety side rail'),bar([s*.69,.78,-.69],[s*.69,.92,-.69],.035,mats.steel,'Side rail support'))}
  const mon=group('Medical vital signs monitor',.91,0,-.80);mon.add(cy(.27,.08,mats.edge,'Monitor pedestal base',0,.06,0),cy(.055,1.30,mats.steel,'Monitor post',0,.74,0),rb(.58,.43,.14,.042,mats.dark,'Observation monitor enclosure',0,1.52,0),label(.5,.355,sign('VITALS','OBSERVATION'),'Non-specific vital signs display',0,1.52,.084));g.add(mon);add(r,g)}
 for(const [x,z,yaw] of [[-4.8,-4.3,0],[-4.8,2.35,0],[4.8,4.2,PI]])medicalBed(medical,x,z,yaw);
 for(const [x,z] of [[-7,-3.15],[-7,3.5],[7,5.15]]){const u=group('Medical privacy curtain',x,0,z);u.add(bar([0,2.75,-1.4],[0,2.75,1.4],.041,mats.steel,'Privacy track'));for(let j=0;j<18;j++)u.add(rb(.065,1.91,.155,.008,mats.bed,'Clean folded privacy curtain',.045*Math.sin(j*.83),1.61,-1.35+j*.15));add(medical,u)}
 for(let i=0;i<4;i++)prop(medical,i%2?'lab-sink-bench':'lab-drawer-bench',1.0+i*1.42,-7.2,1.12,0,'height','lod2');
 prop(medical,'benchtop-centrifuge',4.10,-7.05,.34,0,'height','lod2',1.12);prop(medical,'compound-microscope',2.1,-7.04,.48,0,'height','lod2',1.12);prop(medical,'lab-chest-freezer',6.5,-4.3,.91,-PI/2,'height','lod2');prop(medical,'stainless-wall-hand-sink',-7.08,-6.54,.78,PI/2,'height','lod2',.72);
 add(medical,label(3.2,1.14,sign('MEDICAL OBSERVATION','CREW CARE / BAY 03'),'Ward chart',3.95,2.86,-7.85,0));
 alien(medical,1.8,3.45,'Cress / medical checkup','altair-cress',[0x9cbcc7,0x416a88,0xbd9764],-.74,'Inspect');
 // Stores: visible stacked standardized boxes, tie-down rails and workbench.
 for(const x of [-5.55,5.55])for(const z of [-4.6,2.65]){prop(storage,'steel-pallet-rack',x,z,5.8,x>0?PI/2:-PI/2,'span','lod1');for(let i=0;i<2;i++)prop(storage,'wrapped-pallet-load',x+.35*(x<0?1:-1),z-1.55+i*2.15,1.18,0,'height','lod2')}
 prop(storage,'tool-chest-bench',-5.7,6.3,1.90,PI/2,'height','lod1');prop(storage,'industrial-exosuit-loader',4.80,-6.2,2.76,PI,'height','lod2');prop(storage,'quadruped-robot',2.2,5.12,.73,PI/2,'height','lod2');
 for(const [x,z] of [[-3.4,-6.5],[3.3,6.5],[-3.6,6.5],[3.2,-6.4]]){const stack=group('Stacked standardized sealed equipment bins',x,0,z);for(let j=0;j<2;j++){stack.add(rb(1.07,.47,.77,.045,mats.panel2,'Rugged pressure cargo case',0,.24+j*.49,0),rb(1.10,.09,.81,.025,mats.edge,'Recessed case lipped lid',0,.44+j*.49,0),rb(.143,.067,.05,.012,mats.amber,'High visibility case latch',-.26,.45+j*.49,.418),rb(.143,.067,.05,.012,mats.amber,'High visibility case latch',.26,.45+j*.49,.418))}add(storage,stack)}
 const work=table(storage,.6,5.5,2.25,1.25,1.0,mats.edge);for(let i=0;i<5;i++)work.add(rb(.24,.095,.4,.025,mats.amber,'Handled maintenance kit',-.7+i*.34,1.13,.10));
 alien(storage,-2.5,3.1,'Sere / engineering stores','altair-sere',[0x829eab,0x664b80,0x72c2cf],.55,'Inspect');
 // Sample research: mineral specimens, nonfunctional microscopy instruments and
 // living miniature extraterrestrial fauna inside transparent vivaria.
 for(const s of [-1,1])for(let j=0;j<3;j++){prop(research,j===1?'lab-sink-bench':'lab-drawer-bench',s*(3.1+j*1.48),s>0?4.98:-4.98,1.10,s>0?PI:0,'height','lod2');prop(research,'test-tube-rack',s*(3.1+j*1.48),s>0?4.92:-4.92,.165,s>0?PI:0,'height','lod2',1.15)}
 for(const [x,z] of [[-5.8,-2.8],[5.7,2.8]]){prop(research,'lab-island-bench',x,z,1.93,0,'height','lod1');prop(research,'compound-microscope',x,z,.5,0,'height','lod1',1.13)}
 prop(research,'specimen-jar-shelf',6.62,-4.8,1.83,-PI/2,'height','lod2');prop(research,'benchtop-centrifuge',-4.5,-4.95,.32,0,'height','lod2',1.13);
 function specimenTank(r,x,z,withAnimal=false){const g=group('Biology viewing specimen chamber',x,.05,z),glass=new T.MeshPhysicalMaterial({color:0x9ccee2,transparent:true,opacity:.112,roughness:.13,metalness:.06,depthWrite:false,side:T.DoubleSide});g.add(rb(1.62,.34,1.20,.065,mats.edge,'Chamber solid base',0,.18,0),rb(1.62,.19,1.20,.055,mats.steel,'Chamber sealed upper plate',0,1.69,0),mesh(new T.BoxGeometry(1.45,1.27,1.02),glass,'Clear sample habitat walls',0,.99,0,false),b(1.38,.07,.94,mk(0x3b5349,.92),'Natural substrate',0,.38,0));for(const s of [-1,1])for(const t of [-1,1])g.add(bar([s*.68,.37,t*.46],[s*.68,1.61,t*.46],.025,mats.steel,'Glass frame corner post'));
  if(!withAnimal){for(let i=0;i<8;i++){const q=i*2.399,h=.27+rand()*.66,o=mesh(new T.CylinderGeometry(0,.11,h,5),mk(i%2?0x7dd0dc:0x9b82ca,.34,.15,{emissive:i%2?0x276c86:0x463576,emissiveIntensity:.27}),'Mineral sample crystal',Math.sin(q)*.43,.40+h*.5,Math.cos(q)*.32);o.rotation.z=Math.sin(q)*.22;g.add(o)}}else{
   // Original Lumin fauna: rounded body, separate eye globes, articulated ears,
   // paw pads and soft dorsal patterning. Animated in place with real tail and limbs.
   const crit=group('Lumin / non-native small herbivore',0,.39,0),bodyMat=mk(0x72b4a3,.69,0),pale=mk(0xc0ddaf,.72,0),dark=mats.dark;
   const body=sphere(.23,bodyMat,'Rounded Lumin torso',0,.16,0);body.scale.set(1.38,.82,.87);crit.add(body);
   const hd=group('Lumin head',.23,.20,0);hd.add(sphere(.165,bodyMat,'Rounded Lumin head'),sphere(.10,pale,'Muzzle',.125,-.06,0));for(const s of [-1,1]){const eye=sphere(.044,dark,'Expressive Lumin eye',.08,.035,s*.135);hd.add(eye,sphere(.012,mats.light,'Tiny eye catchlight',.101,.05,s*.169));const ear=group('Lumin articulated ear',-.03,.12,s*.085);const e=sphere(.085,bodyMat,'Rounded ear');e.scale.set(.54,1.5,.45);ear.add(e);ear.rotation.x=s*.45;hd.add(ear)}crit.add(hd);
   const tail=group('Flexible Lumin curled tail',-.27,.18,0);for(let i=0;i<5;i++){const o=sphere(.06-i*.006,pale,'Tapered tail segment',-.06*i,.035*Math.sin(i*.52),0);tail.add(o)}crit.add(tail);
   const legs=[];for(const s of [-1,1])for(const z of [-1,1]){const p=group('Lumin leg joint',z*.145,.045,s*.12);p.add(rb(.105,.095,.115,.04,bodyMat,'Soft articulated paw',0,-.02,0),rb(.09,.03,.07,.013,pale,'Foot pad',.02,-.062,0));crit.add(p);legs.push(p)}
   for(let i=0;i<5;i++){const q=sphere(.028,pale,'Dorsal mottled spot',-.18+i*.075,.34,.035*Math.sin(i*2));q.scale.set(1.25,.45,1);crit.add(q)}
   g.add(crit);(fx.fauna??=[]).push({g:crit,body,head:hd,tail,legs,phase:rand()*5})
  }
  add(r,g)}
 specimenTank(research,-4.7,3.45,true);specimenTank(research,4.7,-3.45,false);
 alien(research,.9,2.7,'Thale / specimen analyst','altair-thale',[0x76b9a9,0x375b82,0xc7a35e],.3,'Point');
 // Garden nursery: richly varied indigenous and edible crop foliage, multilevel
 // illuminated shelves, irrigation manifolds, potted saplings and actual crops.
 const foliage=[[],[],[]],stems=[],collars=[],beds=[],soil=[],growBars=[],tanks=[];const matLeaf=[mats.plant,mats.plant2,mats.plant3];
 for(const s of [-1,1])for(let j=0;j<4;j++){const x=s*4.0,z=-6+j*4;for(let row=0;row<2;row++){const yy=.78+row*1.53;beds.push([x,yy-.17,z,3.4,.34,2.75]);soil.push([x,yy+.046,z,3.25,.12,2.6]);growBars.push([x,yy+1.38,z,3.43,.06,.115]);
 for(let ix=0;ix<5;ix++)for(let iz=0;iz<4;iz++){const px=x+(ix-2)*.56,pz=z+(iz-1.5)*.59,kind=(ix+j+row)%3,ht=.30+rand()*.38;collars.push([px,yy+.15,pz,.16,.20,.16]);stems.push([px,yy+.15+ht*.28,pz,.021,ht*.62,.021]);for(let k=0;k<6;k++){const q=k*PI/3+rand()*.4,l=ht*(.64+rand()*.48);foliage[kind].push([px+Math.sin(q)*.05,yy+.22+ht*.14,pz+Math.cos(q)*.05,kind===2?.20:.34+rand()*.11,l,.82,.35+rand()*.61,q,k%2?.25:-.25])}}}
 for(const z2 of [-1.45,1.45])for(const x2 of [-1.74,1.74])add(hydro,b(.10,3.28,.10,mats.steel,'Hydroponic cultivation frame upright',x+x2,1.64,z+z2));
 }
 add(hydro,batch(new T.BoxGeometry(),mats.panel,beds,'Multi-level nutrient solution shelves'),batch(new T.BoxGeometry(),mk(0x483c2c,.96,0),soil,'Moist growing media on raised trays'),batch(new T.BoxGeometry(),mats.light,growBars,'Low-glare grow light channels',false),batch(new T.CylinderGeometry(1,1,1,8),mats.edge,collars,'Individual seedling nutrition collars'),batch(new T.CylinderGeometry(1,1,1,6),mats.plant,stems,'Instanced vegetable stems',false));
 for(let i=0;i<3;i++)add(hydro,batch(leafGeo(),matLeaf[i],foliage[i],'Varied living crop species foliage '+i,false));
 for(const [x,z,k] of [[-7.65,-6.8,'fern'],[7.65,-6.8,'broad'],[-7.65,6.8,'violet'],[7.65,6.8,'fern']])planter(hydro,x,z,1.4,k);
 const plantModels=['caged-tomato-plant','young-tomato-plant','young-potato-plant','lady-fern','harts-tongue-fern','bird-of-paradise-plant','pitcher-plant-clump','elephant-ear-plant'];
 for(let i=0;i<plantModels.length;i++){const s=i%2?-1:1,z=-5.8+3.75*Math.floor(i/2);prop(hydro,plantModels[i],s*7.45,z,i===1?.68:i===2?.70:i===4?.56:1.16,s*.75,'height','lod2')}
 for(const s of [-1,1]){add(hydro,b(1.03,.24,12,mats.edge,'Nutrient circulation service duct',s*7.92,.27,0));const pipe=cy(.065,12,mats.steel,'Sealed irrigation return manifold',s*8.1,1.22,0);pipe.rotation.x=PI/2;add(hydro,pipe);for(let i=0;i<6;i++){add(hydro,bar([s*8.10,1.22,-5+i*2],[s*7.30,.94,-5+i*2],.027,mats.steel,'Individual drip return tube'))}}
 const tank=group('Transparent nutrient reservoir / horticulture station',6.7,0,7.35);tank.add(cy(.64,.35,mats.edge,'Reservoir lower casing',0,.17,0),cy(.64,.14,mats.edge,'Reservoir top seal',0,2.05,0),mesh(new T.CylinderGeometry(.58,.58,1.75,26,1,true),new T.MeshPhysicalMaterial({color:0x74b7d3,transparent:true,opacity:.14,roughness:.17,depthWrite:false,side:T.DoubleSide}),'Clear nutrient reservoir',0,1.18,0,false),cy(.52,.86,mk(0x438ba3,.21,.05,{transparent:true,opacity:.66}), 'Contained blue nutrient solution',0,.75,0));add(hydro,tank);
 add(hydro,label(3.5,1.16,sign('BOTANICAL NURSERY','CROP GROWTH / SECTOR B'),'Nursery crop status display',5.3,3.25,-8.86,0));alien(hydro,.2,-3.6,'Yarrow / cultivation specialist','altair-yarrow',[0xa5c99b,0x597a43,0xd3bb75],.56,'Inspect');
 // Lower orbital deck: two furnished pressurized compartments genuinely
 // connected via the open docking bulkhead, physically mounted below the observation deck.
 const orbLounge=R({id:'orbit-lounge',title:'ORBITAL CREW / LOUNGE',x:-43,z:-64,w:15,d:15,h:4.15,y:66.6,zone:'orbital-hab',doors:['S']});
 const orbBerth=R({id:'orbit-berth',title:'ORBITAL BERTHING',x:-43,z:-49,w:15,d:15,h:4.15,y:66.6,zone:'orbital-hab',doors:['N'],tone:'amber'});
 for(const [x,z] of [[-4.6,-3.5],[4.6,-3.5]]){table(orbLounge,x,z,2.6,1.28,.84);for(const s of [-1,1])for(const t of [-1,1])chair(orbLounge,x+s*.5,z+t*.99,t===1?PI:0,t===1?mats.soft2:mats.soft);planter(orbLounge,x,z+4.55,.85,'fern')}
 for(let j=0;j<4;j++)prop(orbLounge,j%2?'kitchen-base-unit-drawers':'kitchen-base-unit-door',-6+j*1.2,-6.62,.91,0,'height','lod2');prop(orbLounge,'drink-terminal',6.45,-5,1.80,-PI/2,'height','lod2');prop(orbLounge,'black-microwave-oven',-3.1,-6.6,.28,0,'height','lod2',.91);
 add(orbLounge,label(3.0,1.15,sign('ORBITAL CREW','REST / MESS / HABITATION'),'Orbital crew commons information panel',2.5,3.01,-7.34,0));
 for(const x of [-4.6,0,4.6]){sleepingPod(orbBerth,x,5.9,PI);if(x!==0)sleepingPod(orbBerth,x,-5.9,0)}
 prop(orbBerth,'locker-room-tall-lockers',-6.6,0,2.1,PI/2,'height','lod2');prop(orbBerth,'locker-room-tall-lockers',6.6,0,2.1,-PI/2,'height','lod2');planter(orbBerth,5.8,2.1,.8,'violet');
 alien(orbLounge,1.5,2.6,'Cress / orbital lounge','altair-cress',[0x9cbcc7,0x416a88,0xbd9764],.51,'Talk');ctx.actor?.('rstyle-street-avatar',-42.0,66.66,-46.2,{zone:'orbital-hab',clip:'Idle',yaw:2.4});
 // Lower-deck exterior is deliberately modular and tied to the upper habitat
 // with visible structural supports and a pressure transfer trunk.
 for(const s of [-1,1]){for(const z of [-69.4,-61,-52.2]){a(b(.32,1.15,.38,mats.edge,'Orbital lower-deck intermodule support',-43+s*6.8,71.15,z),'orbital-hab');a(b(.55,.28,.58,mats.steel,'Orbital module mounting plate',-43+s*6.8,71.68,z),'orbital-hab')}a(b(.40,.55,29.9,mats.blue,'Continuous orbital lower-deck hull rail',-43+s*7.68,67.1,-56.5),'orbital-hab')}
 const transfer=group('Pressure transfer trunk and inspection ladder',-34.9,66.8,-61);transfer.add(cy(.66,5.85,mats.panel2,'Sealed interdeck pressure transfer trunk',0,2.97,0));for(let i=0;i<6;i++){const q=mesh(new T.TorusGeometry(.68,.055,7,28),mats.edge,'Interdeck reinforced pressure collar',0,.9+i*.9,0);q.rotation.x=-PI/2;transfer.add(q)}for(let i=0;i<14;i++)transfer.add(bar([-.45,.45+i*.39,.79],[.45,.45+i*.39,.79],.035,mats.steel,'Inspection ladder external rung'));for(const s of [-1,1])transfer.add(bar([s*.45,.18,.79],[s*.45,5.75,.79],.043,mats.amber,'Inspection ladder rails'));a(transfer,'orbital-hab');
 // Batch non-interactive room furnishings, shell detail and sleepers by
 // actual material. GLBs remain individually staged in their original zone.
 // Articulated creatures, transparent panes, signs and practical lights remain separate.
 const dyn=new Set((fx.fauna||[]).map(q=>q.g));
 let mergedCount=0;
 for(const r of Object.values(rooms)){r.g.updateMatrixWorld(true);const inverse=r.g.matrixWorld.clone().invert(),groups=new Map();r.g.traverse(o=>{
   if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent||!o.geometry.attributes.normal||!o.geometry.attributes.uv)return;
   for(let p=o;p&&p!==r.g;p=p.parent)if(dyn.has(p))return;
   const key=o.material.uuid+':'+o.castShadow+':'+o.receiveShadow+':'+Object.keys(o.geometry.attributes).sort().join(',');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);
 });
 for(const list of groups.values()){if(list.length<3)continue;const geometries=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));return g});const geo=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!geo)continue;const o=mesh(geo,list[0].material,r.title+' merged decorative pressure-shell furnishings',0,0,0,list[0].castShadow);o.receiveShadow=list[0].receiveShadow;for(const old of list)old.removeFromParent();r.g.add(o);mergedCount+=list.length-1}
 }
 ctx.orbitHabitatBatched=mergedCount;
}
export const HABITAT_ZONES=[
 {id:'habitat',title:'Connected crew habitat / lounge, bunks, mess',center:[5,2,49]},
 {id:'hab-med',title:'Medical observation and equipment stores',center:[13,2,65]},
 {id:'hab-research',title:'Sample research institute and crop nursery',center:[45,2,45]},
 {id:'orbital-hab',title:'Orbital lower-deck connected crew quarters',center:[-43,69,-57]}
];
export const HABITAT_SHOTS=[
 {id:'habitat-corridor',title:'Habitat / pressure access corridor',description:'Continuous corridor from former mission module to crew commons, inset guidance lamps, sealed door frames and equipment lockers.',position:[5,2.52,19.8],target:[5,2.1,44.4],fov:57,zone:'habitat'},
 {id:'crew-commons',title:'Crew lounge / social commons',description:'Four real adjoining pressure portals, padded seating, indoor plants, recreation furniture and animated explorers.',position:[5.1,2.57,46.25],target:[7.25,1.72,55.1],fov:61,zone:'habitat'},
 {id:'crew-bunks',title:'Habitation / sleeping capsules',description:'Practical double-decker crew berth stacks, soft mattresses, privacy curtains, reading strips, ladder rungs and personal lockers.',position:[-4.25,2.55,50.8],target:[-15.75,1.7,50.9],fov:60,zone:'habitat'},
 {id:'crew-mess',title:'Habitation / galley and mess',description:'Detailed kitchen counter, refrigerated supplies, meal seating, beverage dispenser and alien crew meal break.',position:[14.25,2.61,50.9],target:[24,1.67,48.1],fov:63,zone:'habitat'},
 {id:'medical-bay',title:'Medical observation / crew care',description:'Actual pressure clinic with mattresses, medical trolleys, non-specific vital monitors, privacy drapery and instruments.',position:[5,2.70,58.3],target:[5.3,1.63,69.7],fov:60,zone:'hab-med'},
 {id:'equipment-stores',title:'Equipment stores / logistics',description:'Standardized cargo cases, industrial cargo frames, pallet shelving, maintenance kits, articulated robot and geologist.',position:[21,2.71,58.4],target:[20.8,1.55,70],fov:60,zone:'hab-med'},
 {id:'sample-research',title:'Research / mineral and Lumin biology',description:'Lit mineral chambers, laboratory instruments and original animated Lumin creature in its habitat vivarium.',position:[30.4,2.52,50.9],target:[39.1,1.52,52.5],fov:61,zone:'hab-research'},
 {id:'hydroponic-nursery',title:'Hydroponic nursery / cultivation shelves',description:'Two-level growth shelves with broad leaves, young vegetable plants, indigenous flora and illuminated nutrient trays.',position:[53,2.67,44.6],target:[53,1.87,29.8],fov:61,zone:'hab-research'},
 {id:'orbital-commons',title:'Orbital lower deck / crew lounge',description:'Physically mounted lower habitat with real docking passage, crew tables, galley, foliage and observer.',position:[-43,69.14,-70.05],target:[-42.8,68.0,-58.6],fov:63,zone:'orbital-hab'},
 {id:'orbital-berths',title:'Orbital lower deck / berthing cabins',description:'Connected orbital bunks and storage with upholstered sleeping surfaces, individual capsule lights and personal amenities.',position:[-43,69.10,-55.3],target:[-45.0,68.25,-44.2],fov:62,zone:'orbital-hab'}
];
