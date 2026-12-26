/** Original botanical catalogue for Three.js stage and cinematic worlds.
 * Deterministic individual leaf placement, branch topology and breeze motion.
 * No textures, images or runtime asset downloads. */
import * as T from 'three';
const PI=Math.PI,TAU=PI*2,V=(...a)=>new T.Vector3(...a);
const M=(color,roughness=.9,o={})=>new T.MeshStandardMaterial({color,roughness,...o});
function rng(seed){return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
const ACTIONS=Object.freeze(['Still','Breeze']);
const CATALOGUE=[
 ['botany-white-oak','White Oak','oak',701],['botany-red-maple','Red Maple','maple',703],['botany-weeping-willow','Weeping Willow','willow',705],['botany-blue-cedar','Blue Cedar','cedar',707],
 ['botany-date-palm','Date Palm','palm',709],['botany-plum-blossom','Plum Blossom Tree','blossom',711],['botany-golden-bamboo','Golden Bamboo','bamboo',713],['botany-sword-fern','Sword Fern','fern',715],
 ['botany-split-leaf-philodendron','Split-leaf Philodendron','houseplant',717],['botany-feather-grass','Feather Grass','grass',719],['botany-climbing-ivy','Climbing Ivy','ivy',721],['botany-wild-rose','Wild Rose Shrub','shrub',723],
 ['botany-water-reed','Water Reed & Cattail','reed',725]
];
export const ORIGINAL_PLANTS=Object.freeze(CATALOGUE.map(([id,name])=>Object.freeze({id,name,actions:ACTIONS})));
function leafGeometry(type){
 // A curved individual lamina, along local +Y with a central ridge. The
 // silhouette varies by morphology, with incised lobes and serrated margins.
 const vertices=[],idx=[],colors=[],rows=type==='needle'?3:['fern','lance','round','petal'].includes(type)?6:10,cols=3;
 const width=t=>{
  let wave=Math.sin(PI*t);
  if(type==='oak')return wave*(.53+.18*Math.sin(t*PI*5.0)+.08*Math.sin(t*PI*10));
  if(type==='maple')return wave*(.35+.55*Math.pow(Math.max(0,Math.sin(t*PI*3.25)),.42))*(1.03-t*.22);
  if(type==='ivy')return Math.pow(wave,.60)*(.73+.24*Math.sin(t*PI*3.0));
  if(type==='split')return wave*(.78+.20*Math.sin(t*PI*7.0))*(1.05-.50*t);
  if(type==='fern')return Math.pow(wave,.81)*.38;
  if(type==='needle')return wave*.09;
  if(type==='lance')return Math.pow(wave,.75)*.25;
  if(type==='petal')return Math.pow(wave,.55)*.49;
  if(type==='round')return Math.pow(wave,.66)*.49;
  return wave*.36;
 };
 for(let i=0;i<=rows;i++){
  const t=i/rows,w=width(t),serr=type==='round'||type==='lance'?1:.95+.06*Math.sin(i*3.14);
  for(let j=0;j<cols;j++){const u=j/(cols-1)*2-1,tuck=1-Math.abs(u),x=u*w*serr,y=t,z=.10*Math.sin(t*PI)+.14*w*tuck-.035*t*t;vertices.push(x,y,z);
   const central=Math.exp(-Math.abs(u)*10),edge=Math.abs(u),vein=.86+.11*central-.08*edge+(j%2?.025*Math.sin(t*37):0);colors.push(vein,vein*1.02,vein*.98)}
  if(i<rows)for(let j=0;j<cols-1;j++){let k=i*cols+j;idx.push(k,k+1,k+cols,k+1,k+cols+1,k+cols)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
const GEO=new Map();const leafG=t=>{if(!GEO.has(t))GEO.set(t,leafGeometry(t));return GEO.get(t)};
const branchG=new T.CylinderGeometry(.68,1,1,8,1),ringG=new T.CylinderGeometry(1,1,1,10),fruitG=new T.IcosahedronGeometry(1,1),budG=new T.IcosahedronGeometry(1,0);
const temp=new T.Object3D(),UP=V(0,1,0),FORWARD=V(0,0,1);
function makeBuilder(name,seed,palette,options={}){
 const rand=rng(seed),object=new T.Group();object.name=name;object.userData.originalPlant=true;const batches=new Map(),sway=[];
 const bark=M(palette.bark||0x6e4f35,.97),leafs=(palette.leaf||[0x4e7d3f,0x6a954e,0x3c6340]).map(c=>M(c,.86,{side:T.DoubleSide,vertexColors:true})),fruit=M(palette.fruit||0xd6a65e,.8),flower=(palette.flower||[0xe7b7b1,0xf7d6c2,0xc87b89]).map(c=>M(c,.87,{side:T.DoubleSide,vertexColors:true})),vein=M(palette.vein||0x809660,.9,{side:T.DoubleSide});
 function pivot(name,origin,amp=.018,phase=rand()*TAU){const g=new T.Group();g.name=name;g.position.copy(origin);object.add(g);sway.push({g,amp,phase});return g}
 function put(parent,geom,mat,name,pos,scale,quat,color){let key=parent.uuid+'|'+geom.uuid+'|'+mat.uuid;let q=batches.get(key);if(!q){q={parent,geom,mat,name,items:[],colors:[]};batches.set(key,q)}temp.position.copy(pos);temp.quaternion.copy(quat||new T.Quaternion());temp.scale.set(...scale);temp.updateMatrix();q.items.push(temp.matrix.clone());q.colors.push(color||null)}
 function branch(parent,a,b,radius,mat=bark,name='Tapered bark branch'){let d=b.clone().sub(a),length=d.length();if(length<.00001)return;const q=new T.Quaternion().setFromUnitVectors(UP,d.normalize());put(parent,branchG,mat,name,a.clone().lerp(b,.5),[radius,length,radius],q)}
 function stalk(parent,a,b,radius,mat=bark,name='Node and stem'){branch(parent,a,b,radius,mat,name)}
 function node(parent,p,rad,h,mat=bark){put(parent,ringG,mat,'Stem node band',p,[rad,h,rad],null)}
 function leaf(parent,pos,dir,size,type='lance',i=0,roll=0,tint=1){let q=new T.Quaternion().setFromUnitVectors(UP,dir.clone().normalize());q.multiply(new T.Quaternion().setFromAxisAngle(UP,roll));const color=new T.Color().setScalar(tint);put(parent,leafG(type),leafs[i%leafs.length],'Individual curved leaf blades',pos,[size,size,size],q,color)}
 function petal(parent,pos,dir,size,i=0,roll=0){const q=new T.Quaternion().setFromUnitVectors(UP,dir.clone().normalize()).multiply(new T.Quaternion().setFromAxisAngle(UP,roll));put(parent,leafG('petal'),flower[i%flower.length],'Individual flower petals',pos,[size,size,size],q)}
 function blossom(parent,p,size,petals=5){let normal=V((rand()-.5)*.45,.8,(rand()-.5)*.45).normalize(),u=V(1,0,0).cross(normal).normalize(),v=normal.clone().cross(u).normalize();for(let i=0;i<petals;i++){const a=i*TAU/petals,d=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a)).addScaledVector(normal,.22).normalize();petal(parent,p,d,size,i,rand()*.7-.35)}put(parent,budG,fruit,'Flower stamens and center',p.clone().addScaledVector(normal,.012),[size*.21,size*.13,size*.21],null)}
 function fruitAt(parent,p,size){put(parent,fruitG,fruit,'Fruit / seed pod',p,[size,size*.86,size],null)}
 function finish(){for(const b of batches.values()){let inst=new T.InstancedMesh(b.geom,b.mat,b.items.length);inst.name=b.name+' ('+b.items.length+')';inst.castShadow=inst.receiveShadow=true;for(let i=0;i<b.items.length;i++){inst.setMatrixAt(i,b.items[i]);if(b.colors[i])inst.setColorAt(i,b.colors[i])}inst.instanceMatrix.needsUpdate=true;if(inst.instanceColor)inst.instanceColor.needsUpdate=true;inst.computeBoundingSphere();b.parent.add(inst)}object.updateMatrixWorld(true);return {object,update(t,dt,action='Still',wind=1){let w=typeof wind==='number'?T.MathUtils.clamp(wind,0,2):1,active=String(action).toLowerCase()==='breeze';for(const s of sway){s.g.rotation.x=active?s.amp*w*Math.sin(t*1.13+s.phase):0;s.g.rotation.z=active?s.amp*w*.73*Math.cos(t*.94+s.phase*.83):0}}}}
 return {rand,object,pivot,branch,stalk,node,leaf,petal,blossom,fruitAt,finish,bark,leafs,flower,fruit,vein,put}
}
function tree(name,kind,seed){
 const palette={oak:{bark:0x664e3b,leaf:[0x42652e,0x688645,0x7c9853]},maple:{bark:0x716250,leaf:[0x9c4938,0xc76b43,0xe5a351]},willow:{bark:0x756345,leaf:[0x738b44,0x9aab5b,0x567443]},cedar:{bark:0x684a39,leaf:[0x2c5854,0x41706b,0x618c82]},blossom:{bark:0x68443a,leaf:[0x638950,0x809b62,0x50814b],flower:[0xf3c1d2,0xe5a2bd,0xf5d7db],fruit:0xd7aa68}}[kind];
 const b=makeBuilder(name,seed,palette),r=b.rand,H=kind==='cedar'?7.1:kind==='willow'?5.5:kind==='oak'?6.4:kind==='maple'?6:4.6;
 let prev=V(0,0,0);for(let i=1;i<=11;i++){const t=i/11,p=V(.24*Math.sin(t*3.5),H*t,.20*Math.sin(t*4.2));b.branch(b.object,prev,p,.38*(1-t)*.87+.035,b.bark,'Tapered bark trunk');if(i<5)for(let j=0;j<4;j++){const a=j*TAU/4+i*.21,d=V(Math.cos(a)*.22,.15,Math.sin(a)*.22);b.branch(b.object,p.clone().add(d),p.clone().add(d).add(V(.05,.25,-.04)),.026,b.bark,'Raised bark fissures')}prev=p}
 for(let i=0;i<6;i++){let a=i*TAU/6+.28*r(),d=V(Math.cos(a),0,Math.sin(a));b.branch(b.object,V(0,.25,0),d.multiplyScalar(.60),.15,b.bark,'Root buttresses')}
 if(kind==='cedar'){
  for(let layer=0;layer<8;layer++){const y=1.32+layer*.70,rad=(1-layer/9.2)*2.6,o=V(.10,y,0),pivot=b.pivot('Wind-responsive cedar tier',o,.011+layer*.002);for(let spoke=0;spoke<6;spoke++){const a=spoke*TAU/6+layer*.80+r()*.28;const tip=V(Math.cos(a)*rad,.13+r()*.38,Math.sin(a)*rad);b.branch(pivot,V(0,0,0),tip,.085*(1-layer/10)+.02);for(let j=1;j<=9;j++){const f=j/9,pos=tip.clone().multiplyScalar(f);for(const side of [-1,1]){const k=V(Math.cos(a+side*1.04),.25+r()*.35,Math.sin(a+side*1.04)),len=(1-f*.61)*.60;const p=pos.clone().addScaledVector(k,len);b.branch(pivot,pos,p,.018);for(let n=0;n<3;n++)b.leaf(pivot,pos.clone().lerp(p,(n+.5)/3),k.clone().add(V((r()-.5)*.8,(r()-.5)*.5,(r()-.5)*.8)),.48+r()*.28,'needle',(j+n)%3,r()*TAU,.90+r()*.18)}}}}
 }else{
  const count=kind==='willow'?11:kind==='oak'?10:9;
  for(let i=0;i<count;i++){let a=i*TAU/count+r()*.52,y=H*(.39+.42*i/count),L=(kind==='willow'?2.65:kind==='oak'?2.45:kind==='maple'?2.25:1.65)*(.87+r()*.27)*(1-.32*i/count),p0=V(.17*Math.sin(y*.5),y,.15*Math.cos(y*.4)),piv=b.pivot('Independent crown scaffold branch',p0,kind==='willow'?.03:.017+i*.001);const A=V(0,0,0),B=V(Math.cos(a)*L*.52,L*.37,Math.sin(a)*L*.52),C=V(Math.cos(a)*L,L*.44,Math.sin(a)*L);b.branch(piv,A,B,.10);b.branch(piv,B,C,.060);
   for(let j=0;j<7;j++){let f=(j+1)/7,p=B.clone().lerp(C,f),theta=a+(j%2?-1:1)*(.65+r()*.57),ext=(.59+r()*.44)*(1-.27*f);const q=p.clone().add(V(Math.cos(theta)*ext,kind==='willow'?-.2:.40+r()*.5,Math.sin(theta)*ext));b.branch(piv,p,q,.027);
    if(kind==='willow'){let last=q;for(let k=1;k<=10;k++){const u=k/10,next=q.clone().add(V(Math.cos(theta)*u*.40,-u*(1.3+r()*.30),Math.sin(theta)*u*.40));b.branch(piv,last,next,.009);for(const sd of [-1,1])b.leaf(piv,last.clone().lerp(next,.6),V(Math.cos(theta+sd*.8),-.9,Math.sin(theta+sd*.8)),.31+r()*.17,'lance',(j+k)%3,r()*TAU,.9+r()*.18);last=next}}
    else for(let k=0;k<13;k++){const t=k/13,dir=V((r()-.5)*1.6,.20+r()*.85,(r()-.5)*1.6).normalize(),pos=p.clone().lerp(q,t).addScaledVector(dir,.10+r()*.32),leafType=kind==='oak'?'oak':kind==='maple'?'maple':'round';b.leaf(piv,pos,dir,.45+r()*.22,leafType,(j+k)%3,r()*TAU,.85+r()*.25);if(kind==='blossom'&&k%3===0)b.blossom(piv,pos,.16+r()*.08,5);}
   }
  }
 }
 return b.finish()
}
function palm(name,seed){
 const b=makeBuilder(name,seed,{bark:0x856543,leaf:[0x4f7c39,0x6f9245,0x8fa553],fruit:0xa87540}),r=b.rand,H=5.8;let prev=V(0,.02,0);
 for(let j=1;j<=20;j++){const t=j/20,p=V(.62*t*t,H*t,.24*t*t);b.branch(b.object,prev,p,.24+.10*(1-t),b.bark,'Tapered ringed palm trunk');b.node(b.object,prev,.26+.10*(1-t),.045,b.bark);prev=p}
 const crown=b.pivot('Date-palm crown',prev,.035);for(let i=0;i<13;i++){const a=i*TAU/13+.18*r(),L=2.3+r()*.79;let last=V(0,0,0);for(let j=1;j<=14;j++){const t=j/14,p=V(Math.cos(a)*L*t,.75*Math.sin(t*PI)-.95*t*t,Math.sin(a)*L*t);b.branch(crown,last,p,.032*(1-t)+.009,b.vein,'Curved palm rachis');for(const s of [-1,1]){const az=a+s*(.90-.22*t),d=V(Math.cos(az),-.28-.40*t,Math.sin(az));b.leaf(crown,p,d,.74*(1-t*.75)+.12,'lance',(i+j)%3,s*.22,.90+r()*.2)}last=p}}
 for(let i=0;i<14;i++){let a=i*TAU/14;b.fruitAt(crown,V(.40*Math.cos(a),-.22-r()*.18,.40*Math.sin(a)),.092+r()*.040)}return b.finish()
}
function bamboo(name,seed){
 const b=makeBuilder(name,seed,{bark:0x91844c,leaf:[0x52743c,0x7b9950,0x9aac63],vein:0xa99b5e}),r=b.rand;
 for(let i=0;i<10;i++){let a=i*TAU/10+r()*.32,rad=.14+r()*.35,x=Math.cos(a)*rad,z=Math.sin(a)*rad,H=3.4+r()*2.3;const g=b.pivot('Independent flexing bamboo culm',V(x,0,z),.023+r()*.014);let last=V(0,0,0),lean=V(Math.cos(a)*.35,0,Math.sin(a)*.35);for(let j=1;j<=12;j++){let t=j/12,p=lean.clone().multiplyScalar(t*t);p.y=H*t;b.branch(g,last,p,.092*(1-t*.55),b.bark,'Hollow segmented bamboo culm');b.node(g,last,.11*(1-t*.49),.042,b.vein);last=p;if(j>4&&j%2===0){for(const s of [-1,1]){let theta=a+s*.95,tip=p.clone().add(V(Math.cos(theta)*(.45+r()*.43),.17+r()*.43,Math.sin(theta)*(.45+r()*.43)));b.branch(g,p,tip,.027,b.bark,'Slender bamboo twig');for(let k=0;k<6;k++){const pos=p.clone().lerp(tip,(k+1)/6),az=theta+(k%2?-.75:.75),d=V(Math.cos(az),.28+r()*.35,Math.sin(az));b.leaf(g,pos,d,.31+r()*.21,'lance',k%3,r()*TAU)}}}}
 }return b.finish()
}
function fern(name,seed){
 const b=makeBuilder(name,seed,{leaf:[0x47753d,0x669b4a,0x84ac57],vein:0x839654,bark:0x506938}),r=b.rand;
 for(let i=0;i<12;i++){let a=i*TAU/12+r()*.24,L=.96+r()*.63,H=.45+r()*.47;const g=b.pivot('Flexible pinnate fern frond',V((r()-.5)*.05,0,(r()-.5)*.05),.045+r()*.024);let last=V(0,0,0);
  for(let j=1;j<=15;j++){let t=j/15,p=V(Math.cos(a)*L*t,H*Math.sin(t*PI*.83),Math.sin(a)*L*t);b.branch(g,last,p,.023*(1-t)+.004,b.vein,'Fern central rachis');
   for(const s of [-1,1]){const th=a+s*1.0,d=V(Math.cos(th),.09-.21*t,Math.sin(th));b.leaf(g,p,d,(.33*Math.sin(t*PI)+.08)*(1-.25*t),'fern',(i+j)%3,s*.36,.86+r()*.21)}last=p}
 }return b.finish()
}
function houseplant(name,seed){
 const b=makeBuilder(name,seed,{leaf:[0x2f6549,0x477d4c,0x669756],vein:0x91b067,bark:0x4f6a3d}),r=b.rand;
 for(let i=0;i<9;i++){let a=i*TAU/9+r()*.3,rad=.38+r()*.36,H=.48+r()*.80,pivot=b.pivot('Broadleaf flexible petiole',V((r()-.5)*.10,0,(r()-.5)*.10),.036+r()*.020);let p=V(Math.cos(a)*rad*.4,H*.67,Math.sin(a)*rad*.4),q=V(Math.cos(a)*rad,H,Math.sin(a)*rad);b.branch(pivot,V(0,0,0),p,.035,b.bark,'Arched broadleaf petiole');b.branch(pivot,p,q,.021,b.vein,'Petiole tip');const d=V(Math.cos(a),.05+r()*.53,Math.sin(a));b.leaf(pivot,q,d,.79+r()*.46,'split',i%3,.18-r()*.36);b.branch(pivot,q,q.clone().addScaledVector(d,.59),.008,b.vein,'Visible broadleaf midrib')}
 return b.finish()
}
function grass(name,seed,reed=false){
 const b=makeBuilder(name,seed,{leaf:reed?[0x83934f,0x6d8948,0xa4aa55]:[0x879d52,0xb6ad69,0x7e994b],vein:0x9a9b5d,bark:0x948357,fruit:0x735135}),r=b.rand;
 for(let i=0;i<(reed?28:35);i++){let a=i*TAU/28+r()*.45,rr=.05+r()*(reed?.30:.22),p=V(Math.cos(a)*rr,0,Math.sin(a)*rr),H=reed?1.10+r()*1.0:.57+r()*.73;const g=b.pivot('Independent wind-flexed blade or reed',p,.07+r()*.09),lean=.40+r()*.55;
  b.leaf(g,V(0,0,0),V(Math.cos(a)*lean,1,Math.sin(a)*lean),H,'needle',i%3,r()*.5);
  if(i%3===0){const tip=V(Math.cos(a)*.20,H*.90,Math.sin(a)*.20);b.branch(g,V(0,0,0),tip,.013,b.vein,'Seed-head stem');if(reed){b.put(g,branchG,b.fruit,'Velvety cattail seed head',tip.clone().add(V(0,.10,0)),[.055,.26,.052],new T.Quaternion());}else{for(let j=0;j<8;j++){let q=tip.clone().add(V(Math.cos(a)*.021*j,j*.026,Math.sin(a)*.021*j));b.fruitAt(g,q,.022+r()*.012)}}}
 }
 return b.finish()
}
function ivy(name,seed){
 const b=makeBuilder(name,seed,{bark:0x6c6240,leaf:[0x335c38,0x477c42,0x70945a],vein:0x82955a}),r=b.rand;
 for(let i=0;i<8;i++){const x=(i-3.5)*.19,g=b.pivot('Independent trailing ivy vine',V(x,0,0),.025+r()*.017);let last=V(0,0,0);const len=1.6+r()*.90;for(let j=1;j<=22;j++){const t=j/22,p=V(.24*Math.sin(t*4+i),len*t,.09*Math.sin(t*7+i));b.branch(g,last,p,.014*(1-t*.7)+.004,b.bark,'Twining vine stem');for(const s of [-1,1]){const d=V(s*(.50+r()*.58),.15+r()*.65,.47+r()*.40),q=p.clone().addScaledVector(d,.065);b.leaf(g,q,d,.19+r()*.15,'ivy',(i+j)%3,r()*.85-.42)}last=p}}
 return b.finish()
}
function shrub(name,seed){
 const b=makeBuilder(name,seed,{bark:0x67473e,leaf:[0x48713f,0x6f9650,0x87a85b],flower:[0xd86a86,0xe995a9,0xf2c0bd],fruit:0xe9be67}),r=b.rand;
 for(let i=0;i<11;i++){const a=i*TAU/11+r()*.40,g=b.pivot('Flexible flowering shrub branch',V(0,0,0),.035+r()*.02),H=.6+r()*.70,L=.54+r()*.44,mid=V(Math.cos(a)*L*.4,H*.5,Math.sin(a)*L*.4),tip=V(Math.cos(a)*L,H,Math.sin(a)*L);b.branch(g,V(0,0,0),mid,.042);b.branch(g,mid,tip,.025);
  for(let j=0;j<8;j++){const t=j/8,p=mid.clone().lerp(tip,t),az=a+(j%2?-.81:.81),d=V(Math.cos(az),.35+r()*.35,Math.sin(az));const q=p.clone().addScaledVector(d,.14+r()*.19);b.branch(g,p,q,.012);b.leaf(g,q,d,.22+r()*.17,'round',(i+j)%3,r()*TAU);if(j%2===0)b.blossom(g,q,.11+r()*.07,5)}
  b.blossom(g,tip,.15+r()*.07,6)
 }
 return b.finish()
}
export function createOriginalPlant(id,variant=0){
 const item=CATALOGUE.find(x=>x[0]===id);if(!item)throw new RangeError('Unknown original botanical species: '+id);const [,name,kind,base]=item,seed=(base+Math.imul(Math.trunc(Number(variant)||0),127))>>>0;
 let plant;
 if(['oak','maple','willow','cedar','blossom'].includes(kind))plant=tree(name,kind,seed);
 else if(kind==='palm')plant=palm(name,seed);else if(kind==='bamboo')plant=bamboo(name,seed);else if(kind==='fern')plant=fern(name,seed);else if(kind==='houseplant')plant=houseplant(name,seed);else if(kind==='ivy')plant=ivy(name,seed);else if(kind==='shrub')plant=shrub(name,seed);else if(kind==='grass')plant=grass(name,seed,false);else if(kind==='reed')plant=grass(name,seed,true);
 plant.object.userData.originalPlantId=id;plant.object.userData.actions=[...ACTIONS];plant.object.userData.variant=variant;return plant;
}

