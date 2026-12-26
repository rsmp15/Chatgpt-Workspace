import * as THREE from 'three';

// Procedural Nature Kit • all models use Y-up / ground Y=0. No files, image fetches or canvas.
const TAU=Math.PI*2;
const seedR=(seed=29)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const lerp=(a,b,t)=>a+(b-a)*t;
const choose=(r,a)=>a[Math.floor(r()*a.length)];
const color=(v)=>new THREE.Color(v);
const mats=new Map();
function mat(c,roughness=.82,metalness=0,props={}){const key=JSON.stringify([c,roughness,metalness,props]);if(!mats.has(key))mats.set(key,new THREE.MeshStandardMaterial({color:c,roughness,metalness,...props}));return mats.get(key);}
function group(name){let g=new THREE.Group();g.name=name;return g;}
function mesh(name,g,m,p=[0,0,0],s=[1,1,1]){let o=new THREE.Mesh(g,m);o.name=name;o.position.set(...p);o.scale.set(...s);o.castShadow=true;o.receiveShadow=true;return o;}
const ellipsoid=new THREE.IcosahedronGeometry(1,2), coarse=new THREE.IcosahedronGeometry(1,1), fine=new THREE.SphereGeometry(1,12,8);
function ell(name,p,s,c,rough=.88,detail=2){return mesh(name,detail===1?coarse:ellipsoid,mat(c,rough),p,s);}
function cylBetween(name,a,b,r0,r1,c,sides=8){const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),d=q.clone().sub(p);const m=mesh(name,new THREE.CylinderGeometry(r1,r0,d.length(),sides,1),mat(c,.92));m.position.copy(p.add(q).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;}
function disk(name,radius,depth,p,c,rough=.9,segments=48){return mesh(name,new THREE.CylinderGeometry(radius,radius,depth,segments),mat(c,rough),p);}
function polyStone(r){const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);let a=.85+.13*Math.sin(x*8+y*5+z*4)+.075*Math.cos(y*9-z*7);p.setXYZ(i,x*a,y*a,z*a);}p.needsUpdate=true;g.computeVertexNormals();return g;}
const ROCK=polyStone();
function stone(name,p,s,c,r=0){let o=mesh(name,ROCK,mat(c,.94),p,s);o.rotation.set(.08,r,.10);return o;}
const barkPal=['#71513b','#806044','#61432f','#947153'];
const leafPal=['#326045','#4f814b','#608c53','#3d7149','#83a665','#5e8d4e','#8ca95f'];
const pinePal=['#294d3d','#3b684a','#48774c','#5b8454','#6b945b'];
function roots(g,height,scale,r){for(let i=0;i<7;i++){let a=i*TAU/7+r()*.3,rad=.30+r()*.05;let root=cylBetween('Tapered surface root',[Math.cos(a)*rad,.036,Math.sin(a)*rad],[Math.cos(a)*.06,height*.12,Math.sin(a)*.06],.018,.105,choose(r,barkPal));g.add(root);}}
function crownClump(g,p,s,pal,r,name='Foliage canopy'){let o=ell(name,p,s,choose(r,pal),.94,r()>.25?2:1);o.rotation.set(r()*1.6,r()*TAU,r()*1.4);g.add(o);return o;}
// Leaf / grass geometry is folded around its midrib, not an image card.
// All repeats are GPU instances; palette batches preserve the material on GLB export.
function bladeShape(leaf=false){const v=leaf?[0,0,0,-.31,.24,.035,-.46,.54,.01,-.30,.79,.05,0,1,.08,.30,.79,.05,.46,.54,.01,.31,.24,.035,0,.48,.16]:[-.5,0,0,.5,0,0,-.31,.38,.07,.29,.38,.07,-.17,.73,.22,.12,.73,.22,.02,1,.48];const ix=leaf?[0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]:[0,1,2,1,3,2,2,3,4,3,5,4,4,5,6];const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();return geo;}
const LEAF_GEOMETRY=bladeShape(true),GRASS_GEOMETRY=bladeShape(),dummy=new THREE.Object3D();
function instanced(g,name,geo,palette,matrices,shadow=true){for(let i=0;i<palette.length;i++){const list=matrices[i];if(!list.length)continue;const im=new THREE.InstancedMesh(geo,mat(palette[i],.91,0,{side:THREE.DoubleSide}),list.length);im.name=name+' '+(i+1);list.forEach((m,j)=>im.setMatrixAt(j,m));im.instanceMatrix.needsUpdate=true;im.castShadow=shadow;im.receiveShadow=true;im.computeBoundingBox();im.computeBoundingSphere();g.add(im);}}
function leafSprays(g,clumps,palette,r,{density=1,needle=false,scale=1}={}){const lists=palette.map(()=>[]);for(const [x,y,z,sx,sy,sz] of clumps){const count=Math.max(15,Math.round((needle?250:340)*Math.pow((sx+sy+sz)/3,1.2)*density));for(let j=0;j<count;j++){let az=r()*TAU,v=r()*2-1,c=Math.sqrt(1-v*v),u=.82+r()*.29;dummy.position.set(x+Math.cos(az)*c*sx*u,y+v*sy*u,z+Math.sin(az)*c*sz*u);dummy.rotation.set((r()-.5)*1.8,r()*TAU,r()*TAU);let size=(needle?.15+r()*.11:.105+r()*.15)*scale;dummy.scale.set(needle?size*.31:size*.83,size,needle?size*.32:size);dummy.updateMatrix();lists[Math.floor(r()*lists.length)].push(dummy.matrix.clone());}}instanced(g,needle?'Needles':'Individual leaf sprays',LEAF_GEOMETRY,palette,lists);}

function bladeGeometry(points){const arr=[];for(const [x,y,z,w,h,a,k] of points){let cx=Math.cos(a),sz=Math.sin(a),dx=-sz,dz=cx;let v0=[x+cx*w*.5,y,z+sz*w*.5],v1=[x-cx*w*.5,y,z-sz*w*.5],v2=[x+cx*w*.28+dx*k*.35,y+h*.53,z+sz*w*.28+dz*k*.35],v3=[x-cx*w*.28+dx*k*.35,y+h*.53,z-sz*w*.28+dz*k*.35],v4=[x+dx*k,y+h,z+dz*k];for(let v of [v0,v1,v2,v1,v3,v2,v2,v3,v4])arr.push(...v);}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));g.computeVertexNormals();return g;}
function grass(g,{cx=0,cz=0,w=1,d=1,count=150,seed=50,height=.16,y=.01}={}){const r=seedR(seed),pal=['#38572f','#5c813b','#789449','#a0ae65'],groups=pal.map(()=>[]);for(let i=0;i<count;i++){let x=cx+(r()-.5)*w,z=cz+(r()-.5)*d;let h=height*(.38+r()*.9);for(let j=0;j<3;j++){dummy.position.set(x+(r()-.5)*.065,y,z+(r()-.5)*.065);dummy.rotation.set((r()-.5)*.22,r()*TAU,(r()-.5)*.25);dummy.scale.set(.025+r()*.019,h*(.65+r()*.5),h*(.35+r()*.5));dummy.updateMatrix();groups[Math.floor(r()*groups.length)].push(dummy.matrix.clone());}}instanced(g,'Curved grass blades',GRASS_GEOMETRY,pal,groups,false);}
function flowers(g,{cx=0,cz=0,w=1,d=1,count=12,seed=61,y=.01,colors=['#f4d59a','#eaa5a2','#d4a9e9','#fff7d6']}={}){let r=seedR(seed);for(let i=0;i<count;i++){let x=cx+(r()-.5)*w,z=cz+(r()-.5)*d,h=.18+r()*.22,lean=(r()-.5)*.055,center=[x+lean,y+h,z];const a=group('Wildflower '+(i+1));a.add(cylBetween('Stem',[x,y,z],center,.011,.009,'#4e7946',6));for(let j=0;j<2;j++){let l=ell('Leaf', [x+(j?-.06:.07),y+h*(.41+j*.13),z], [.085,.012,.028],j?'#769450':'#547d45',.95,1);l.rotation.z=(j?-.45:.45);l.rotation.y=i*.46;a.add(l);}let c=choose(r,colors);for(let j=0;j<5;j++){let t=j*TAU/5;let p=mesh('Petal',fine,mat(c,.83),[center[0]+Math.cos(t)*.042,center[1],center[2]+Math.sin(t)*.042],[.050,.015,.025]);p.rotation.y=-t;a.add(p);}a.add(mesh('Flower center',fine,mat('#d9a747',.8),[center[0],center[1]+.014,center[2]],[.027,.017,.027]));g.add(a);}}
function earthPatch(name,w,d,c='#668845',r=8){let o=mesh(name,new THREE.BoxGeometry(w,.09,d,1,1,1),mat(c,.96),[0,-.045,0]);return o;}
// Combine export-friendly static geometry into named material/role batches. This keeps a
// composed park lightweight; GPU instance batches remain shared and are exported in glTF.
function compact(g){
 g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),batches=new Map(),instances=new Map();
 g.traverse(o=>{if(o.isInstancedMesh){const k=[o.geometry.uuid,o.material.uuid,o.name.replace(/\s+\d+$/,''),o.castShadow,o.receiveShadow].join('|');if(!instances.has(k))instances.set(k,{prototype:o,matrices:[]});const b=instances.get(k),world=inv.clone().multiply(o.matrixWorld),m=new THREE.Matrix4();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);b.matrices.push(world.clone().multiply(m));}return;}if(!o.isMesh||Array.isArray(o.material))return;
  const role=o.name.replace(/\s+\d+$/,'').replace(/Outer leaf spray|Foliage canopy|Dense shrub leaves|Needle skirt/,'Canopy foliage').replace(/Trunk base|Curved trunk|Pine bark|Bark groove|Tapered surface root|Main branch|Lower twig|Shrub branch/,'Roots and woody branches').replace(/Trail edge pebble|Weathered shoreline stone|Weathered boulder|Pebble|Stone garden edging/,'Rock and stone');
  const key=[role,o.material.uuid,!!o.castShadow,!!o.receiveShadow].join('|');
  if(!batches.has(key))batches.set(key,{role,material:o.material,cast:o.castShadow,receive:o.receiveShadow,positions:[],normals:[],indices:[]});
  const b=batches.get(key),geom=o.geometry,p=geom.attributes.position,n=geom.attributes.normal,idx=geom.index;
  if(!p)return;if(!n)geom.computeVertexNormals();let normals=geom.attributes.normal;
  const m=inv.clone().multiply(o.matrixWorld),nm=new THREE.Matrix3().getNormalMatrix(m),v=new THREE.Vector3(),vn=new THREE.Vector3(),off=b.positions.length/3;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);vn.fromBufferAttribute(normals,i).applyMatrix3(nm).normalize();b.positions.push(v.x,v.y,v.z);b.normals.push(vn.x,vn.y,vn.z);}
  for(let i=0;i<(idx?idx.count:p.count);i++)b.indices.push(off+(idx?idx.getX(i):i));
 });
 g.clear();for(const {prototype:o,matrices} of instances.values()){const im=new THREE.InstancedMesh(o.geometry,o.material,matrices.length);im.name=o.name;im.castShadow=o.castShadow;im.receiveShadow=o.receiveShadow;matrices.forEach((m,i)=>im.setMatrixAt(i,m));im.instanceMatrix.needsUpdate=true;im.computeBoundingBox();im.computeBoundingSphere();g.add(im);}for(const b of batches.values()){let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(b.positions,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(b.normals,3));geo.setIndex(b.indices);geo.computeBoundingSphere();const m=mesh(b.role,geo,b.material);m.castShadow=b.cast;m.receiveShadow=b.receive;g.add(m);}return g;
}


/** Broadleaf tree; branch structure, trunk grooves, root flare and rounded canopy clusters. */
export function createDeciduousTree(opts={}){let {seed=211,autumn=false,detail=1}=typeof opts==='number'?{seed:opts}:opts;let r=seedR(seed),g=group(autumn?'Autumn Broadleaf Tree':'Broadleaf Tree');const p=autumn?['#987145','#c28a4c','#d2a85f','#b7753e','#ad8246','#e1b76b']:leafPal;
 g.add(cylBetween('Trunk base',[0,.06,0],[.075,1.12,.025],.19,.143,'#7b573c',10));g.add(cylBetween('Curved trunk',[.075,1.12,.025],[-.035,2.46,.01],.143,.08,'#79553c',10));roots(g,1,1,r);
 for(let i=0;i<11;i++){let a=i*TAU/11+r()*.11,x=Math.cos(a),z=Math.sin(a),h=.45+r()*.39;g.add(cylBetween('Bark groove '+i,[x*.17,.14+r()*.06,z*.17],[.06+x*.12,h+.61,.02+z*.12],.014,.011,choose(r,barkPal),5));}
 for(let i=0;i<7;i++){let a=i*TAU/7+.38,lo=[.02,1.15+.1*(i%3),.02],hi=[Math.cos(a)*(.60+r()*.17),2.20+r()*.45,Math.sin(a)*(.60+r()*.17)];g.add(cylBetween('Main branch '+i,lo,hi,.080,.035,choose(r,barkPal),7));}
 let clusters=[[0,2.65,0,.96,.91,.86],[-.65,2.5,.1,.68,.67,.64],[.66,2.49,.14,.69,.71,.60],[.18,2.46,-.60,.64,.71,.65],[-.15,2.45,.65,.68,.63,.60],[-.3,3.0,-.28,.69,.70,.62],[.35,3.06,.27,.65,.73,.59],[.03,3.60,0,.52,.55,.49]];for(let [x,y,z,sx,sy,sz] of clusters)crownClump(g,[x,y,z],[sx*.82,sy*.79,sz*.78],p,r);leafSprays(g,clusters,p,r,{density:detail});
 const sprays=[];for(let i=0;i<25;i++){let a=r()*TAU,band=.62+r()*.59,hy=2.30+r()*1.08,sx=.20+r()*.22,sy=.18+r()*.17,sz=.18+r()*.19;sprays.push([Math.cos(a)*band,hy,Math.sin(a)*band,sx,sy,sz]);crownClump(g,[Math.cos(a)*band,hy,Math.sin(a)*band],[sx*.48,sy*.50,sz*.48],p,r,'Outer leaf spray '+i);}leafSprays(g,sprays,p,r,{density:1.25*detail});
 return compact(g);}

/** Conifer with handmade overlapping skirt geometry, bark and twig silhouettes. */
export function createPineTree(opts={}){const seed=typeof opts==='number'?opts:opts.seed??777,detail=typeof opts==='number'?1:opts.detail??1,r=seedR(seed),g=group('Evergreen Pine Tree');g.add(cylBetween('Pine bark',[0,.02,0],[0,3.40,0],.17,.06,'#6e513f',9));roots(g,.75,1,r);
 const needles=[];for(let tier=0;tier<4;tier++){const y=.90+tier*.62,rad=1.02-tier*.19,ht=1.18-tier*.12;const geo=new THREE.CylinderGeometry(.09,rad,ht,17,3,true);let a=geo.attributes.position;for(let j=0;j<a.count;j++){let x=a.getX(j),z=a.getZ(j),yy=a.getY(j),ang=Math.atan2(z,x),k=1+.065*Math.sin(ang*7+tier)+.036*Math.cos(ang*4-tier);a.setXYZ(j,x*k,yy+.045*Math.sin(ang*8+tier)*(1-(yy/ht+.5)),z*k);}geo.computeVertexNormals();let m=mesh('Evergreen tier '+(tier+1),geo,mat(pinePal[tier],.90,0,{side:THREE.DoubleSide}),[0,y+ht*.5,0]);m.rotation.y=tier*.23;g.add(m);for(let j=0;j<8;j++){let a=j*TAU/8+r()*.23,rr=rad*(.70+r()*.19);const py=y+.18+r()*.10;crownClump(g,[Math.cos(a)*rr,py,Math.sin(a)*rr],[.11,.08,.14],pinePal,r,'Needle skirt');needles.push([Math.cos(a)*rr,py,Math.sin(a)*rr,.25,.18,.25]);}}
 leafSprays(g,needles,pinePal,r,{needle:true,density:1.7*detail});for(let i=0;i<5;i++){let a=i*TAU/5;g.add(cylBetween('Lower twig',[0,.71,0],[Math.cos(a)*.33,1.07,Math.sin(a)*.33],.036,.010,'#674933',5));}return compact(g);}

export function createShrub(opts={}){let r=seedR(opts.seed??44),g=group('Layered Garden Shrub');for(let i=0;i<6;i++){let a=i*TAU/6;g.add(cylBetween('Shrub branch',[0,.06,0],[Math.cos(a)*.26,.40,Math.sin(a)*.26],.026,.012,'#70563e',6));}
 const clumps=[];for(let i=0;i<15;i++){let a=r()*TAU,rr=.10+r()*.39,sx=.21+r()*.16,sy=.21+r()*.15,sz=.20+r()*.15,py=.24+r()*.33;clumps.push([Math.cos(a)*rr,py,Math.sin(a)*rr,sx,sy,sz]);crownClump(g,[Math.cos(a)*rr,py,Math.sin(a)*rr],[sx*.65,sy*.65,sz*.65],leafPal,r,'Dense shrub leaves');}leafSprays(g,clumps,leafPal,r,{density:.65,scale:.65});return compact(g);}

export function createGrassPatch(opts={}){let g=group('Layered Grass Patch');grass(g,{w:1.7,d:1.45,count:180,seed:opts.seed??28,height:.18});flowers(g,{w:1.4,d:1.2,count:8,seed:47,colors:['#fff0b1','#f0e6c8','#e1b9d4']});return compact(g);}
export function createRockCluster(opts={}){let r=seedR(opts.seed??63),g=group('Weathered Rock Cluster');let specs=[[0,.3,0,.65,.34,.49],[-.59,.19,.17,.42,.21,.34],[.49,.19,.39,.32,.18,.27],[.55,.11,-.34,.28,.11,.26],[-.4,.07,-.49,.15,.08,.15]];let pal=['#8b9695','#707b7a','#a3a29c','#74796f'];for(let [x,y,z,sx,sy,sz] of specs){let a=stone('Weathered boulder',[x,y,z],[sx,sy,sz],choose(r,pal),r()*TAU);g.add(a);}for(let i=0;i<17;i++){let x=(r()-.5)*1.7,z=(r()-.5)*1.3;g.add(stone('Pebble',[x,.035+r()*.03,z],[.04+r()*.06,.035+r()*.04,.05+r()*.06],choose(r,pal),r()*TAU));}grass(g,{w:1.9,d:1.55,count:22,seed:93,height:.09});return compact(g);}
export function createFlowerBed(opts={}){const g=group('Garden Flower Bed'),r=seedR(opts.seed??100);let oval=disk('Rich garden soil',1,.07,[0,.035,0],'#5a493b',.96,40);oval.scale.set(1,1,.67);g.add(oval);for(let i=0;i<20;i++){let a=i*TAU/20,rr=.97+r()*.018;g.add(stone('Stone garden edging',[Math.cos(a)*rr,.067,Math.sin(a)*rr*.67],[.16,.085,.14],i%3?'#a3a297':'#818a82',a));}flowers(g,{w:1.6,d:.92,count:33,seed:18,y:.083});grass(g,{seed:712,w:1.6,d:.9,count:35,height:.11,y:.08});return compact(g);}

function irregularRadius(a){return 1+.090*Math.sin(3*a+.7)+.037*Math.sin(7*a-1.2);}
function profileRing(name,xr,zr,inner,outer,y,c,properties={}){let pts=[],idx=[],seg=72;
 if(inner===0){pts.push(0,y,0);for(let i=0;i<seg;i++){let a=i/seg*TAU,k=irregularRadius(a);pts.push(Math.cos(a)*xr*outer*k,y,Math.sin(a)*zr*outer*k);}for(let i=0;i<seg;i++)idx.push(0,1+(i+1)%seg,1+i);}
 else{for(let i=0;i<seg;i++){let a=i/seg*TAU,k=irregularRadius(a);for(let r of [inner,outer])pts.push(Math.cos(a)*xr*r*k,y,Math.sin(a)*zr*r*k);}for(let i=0;i<seg;i++){let j=i*2,next=((i+1)%seg)*2;idx.push(j,next+1,j+1,j,next,next+1);}}
 let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();let m=mesh(name,geo,mat(c,properties.roughness??.8,properties.metalness??0,{side:THREE.DoubleSide,...properties}));m.castShadow=false;return m;}
function rippleArc(name,x,z,y,rad,angle,arcLen,c){let g=new THREE.RingGeometry(rad,rad+.011,54,1,angle,arcLen);g.rotateX(-Math.PI/2);let o=mesh(name,g,mat(c,.30,0,{transparent:true,opacity:.65,side:THREE.DoubleSide}),[x,y,z]);o.castShadow=false;return o;}
export function createLake(opts={}){let g=group('Shoreline Lake'),r=seedR(opts.seed??988);const xr=3.4,zr=2.45;
 g.add(profileRing('Deep green surrounding land',xr,zr,.98,1.21,.015,'#739053'));
 g.add(profileRing('Weathered sand shore',xr,zr,.89,1.04,.045,'#a99c6e'));
 g.add(profileRing('Shallow turquoise water',xr,zr,.76,.97,.055,'#72b9b5',{roughness:.35,metalness:.10}));
 g.add(profileRing('Deep polished water',xr,zr,0,.79,.06,'#438ca5',{roughness:.23,metalness:.15}));
 for(let i=0;i<44;i++){let a=r()*TAU,rr=.94+r()*.065,k=irregularRadius(a),x=Math.cos(a)*xr*rr*k,z=Math.sin(a)*zr*rr*k;if(i%4===0){g.add(stone('Weathered shoreline stone',[x,.10,z],[.14+r()*.10,.085+r()*.045,.11+r()*.11],choose(r,['#aaa797','#929187','#8b9389']),r()*TAU));}else{for(let j=0;j<3;j++){let h=.12+r()*.26,m=cylBetween('Lake reed',[x+(r()-.5)*.12,.04,z+(r()-.5)*.12],[x+(r()-.5)*.18,h,z+(r()-.5)*.14],.013,.006,choose(r,['#7c9360','#a1aa6c','#527954']),6);g.add(m);}}}
 for(let i=0;i<12;i++){let a=r()*TAU,rr=.55+r()*.25,x=Math.cos(a)*xr*rr,z=Math.sin(a)*zr*rr,rad=.08+r()*.11;let pad=mesh('Floating lily pad',new THREE.CircleGeometry(rad,24,.17,TAU-.34),mat(choose(r,['#668a50','#547d53','#90a85e']),.67,0,{side:THREE.DoubleSide}),[x,.076,z]);pad.rotation.x=-Math.PI/2;pad.rotation.z=r()*TAU;pad.castShadow=false;g.add(pad);if(i%3===0){let flower=group('Floating lily flower');for(let j=0;j<7;j++){let t=j*TAU/7;let pet=ell('Lily petal',[x+Math.cos(t)*.06,.103,z+Math.sin(t)*.06],[.062,.025,.025],j%2?'#f4d2e5':'#e5b8d5',.7,1);pet.rotation.y=-t;flower.add(pet);}flower.add(ell('Lily center',[x,.112,z],[.035,.025,.035],'#edc54d',.72,1));g.add(flower);}}
 for(let i=0;i<7;i++){let x=(r()-.5)*3.4,z=(r()-.5)*2;g.add(rippleArc('Water ripple highlight',x,z,.074,.16+r()*.28,r()*TAU,Math.PI*(.7+r()*.7),'#bde1da'));g.add(rippleArc('Water ripple echo',x,z,.072,.30+r()*.28,r()*TAU,Math.PI*.6,'#88c2c8'));}
 return compact(g);}

function trail(name,pts,width){let a=[],ix=[];for(let i=0;i<pts.length;i++){let [x,z]=pts[i],prev=pts[Math.max(0,i-1)],next=pts[Math.min(pts.length-1,i+1)],dx=next[0]-prev[0],dz=next[1]-prev[1],len=Math.hypot(dx,dz)||1;for(let s of [-1,1])a.push(x-s*dz/len*width,.015,z+s*dx/len*width);}for(let i=0;i<pts.length-1;i++){let k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);}let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(a,3));geo.setIndex(ix);geo.computeVertexNormals();let m=mesh(name,geo,mat('#b3a18c',.97,0,{side:THREE.DoubleSide}));m.castShadow=false;return m;}
export function createTerrain(opts={}){let g=group('Natural Park Environment'),r=seedR(opts.seed??118);g.add(earthPatch('Textured grass ground',11,8,'#729452'));let pts=[];for(let i=0;i<=36;i++){let z=-4+i/36*8;pts.push([.75*Math.sin(z*.73),z]);}g.add(trail('Winding walking trail',pts,.72));for(let i=0;i<25;i++){let z=-3.83+i*.31,x=.75*Math.sin(z*.73);for(let sg of [-1,1]){if(r()<.13)continue;g.add(stone('Trail edge pebble',[x+sg*(.76+r()*.055),.035,z],[.085+r()*.055,.052,.115+r()*.04],r()>.6?'#a4a99d':'#9c978b',r()*TAU));}}
 for(let i=0;i<8;i++){let side=i%2?1:-1,x=side*(2.2+r()*2.2),z=-3.25+Math.floor(i/2)*2.08+(r()-.5)*.55;let t=i%3===0?createPineTree({seed:11+i,detail:.78}):createDeciduousTree({seed:89+i,autumn:i%5===0,detail:.78});t.name='Park tree '+(i+1);t.position.set(x,0,z);t.scale.setScalar(.63+r()*.22);g.add(t);}
 for(let i=0;i<8;i++){let side=i%2===0?-1:1,z=-3.1+Math.floor(i/2)*2.1;grass(g,{cx:side*(1.75+r()*.63),cz:z,w:1.3,d:1.2,count:72,seed:52+i,height:.14});if(i%2===0)flowers(g,{cx:side*2.0,cz:z,w:.68,d:.52,count:9,seed:i+6});}
 for(let i=0;i<4;i++){let s=createShrub({seed:10+i}),x=(i%2?1:-1)*4.5,z=(i<2?-1:1)*1.4;s.position.set(x,0,z);s.scale.setScalar(.84);g.add(s);}
 return compact(g);}


