/**
 * Procedural neoclassical world dressing. Original geometry, no textures or DOM.
 * Units = meters. Y-up, origin ground/center, faces +Z; node names support editing.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const P = Math.PI, T = 2*P;
const M = (name,color,roughness=.62,metalness=0,extra={}) => new THREE.MeshStandardMaterial({name,color,roughness,metalness,...extra});
const stone = M('Honed Calacatta marble',0xffffff,.40,0,{vertexColors:true});
const stoneDetail = M('Carved warm ivory',0xe6e0cf,.56);
const stoneShadow = M('Weathered marble shadow',0xc5c0ae,.63);
const bronze = M('Antique dark bronze',0x4a4433,.43,.69);
const gold = M('Patinated brass edges',0xbc9a52,.34,.68);
const glass = M('Warm milk-glass luminous panels',0xffdf9f,.32,0,{emissive:0xffc982,emissiveIntensity:.38});
const iron = M('Graphite cast iron',0x202827,.48,.72);

function group(name){const g=new THREE.Group();g.name=name;return g;}
function mesh(parent,geo,mat,name,x=0,y=0,z=0){
  const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function marble(g,seed=0){
  const pos=g.attributes.position, out=new Float32Array(pos.count*3), ivory=new THREE.Color(0xece6d9), vein=new THREE.Color(0xb8b6ad), shadow=new THREE.Color(0xdad7cc);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const warp=.43*Math.sin(x*4.4+y*3.8+z*3.1+seed)+.23*Math.sin(z*11-y*7);
    const flow=(x*1.7+y*.73+z*.9+warp+seed)*6.6;
    const wide=Math.pow(.5+.5*Math.sin(flow),18), fine=Math.pow(.5+.5*Math.sin(flow*1.92+Math.sin(y*17)*.6),22);
    const n=.5+.5*Math.sin(x*16+y*8+z*14+seed);
    const c=ivory.clone().lerp(shadow,n*.12).lerp(vein,wide*.37+fine*.09);
    out.set([c.r,c.g,c.b],i*3);
  }
  g.setAttribute('color',new THREE.BufferAttribute(out,3));return g;
}
function box(a,w,h,d,x,y,z,name,material=stone,detail=.028,seed=0){
  const geo=new RoundedBoxGeometry(w,h,d,3,Math.min(detail,w/4,h/4,d/4));
  return mesh(a,material===stone?marble(geo,seed):geo,material,name,x,y,z);
}
function lathe(a,profile,name,x=0,y=0,z=0,material=stone,segments=48,seed=0){
  const geo=new THREE.LatheGeometry(profile.map(q=>new THREE.Vector2(...q)),segments);
  return mesh(a,material===stone?marble(geo,seed):geo,material,name,x,y,z);
}
function segments(rings,radials,radiusFn,centerFn,bendFn){
  const pos=[],idx=[],uv=[];
  for(let i=0;i<=rings;i++){
    const t=i/rings, c=centerFn(t);
    for(let j=0;j<=radials;j++){
      const u=j/radials, ang=u*T, r=radiusFn(t,ang);
      const v=bendFn?bendFn(t,ang,r,c):[c[0]+Math.cos(ang)*r[0],c[1],c[2]+Math.sin(ang)*r[1]];
      pos.push(...v);uv.push(u,t);
      if(i<rings&&j<radials){
        const k=i*(radials+1)+j;idx.push(k,k+radials+1,k+1,k+1,k+radials+1,k+radials+2);
      }
    }
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  // Close the UV seam for uninterrupted highlights across curved stone.
  const n=geo.attributes.normal;
  for(let i=0;i<=rings;i++){
    const a=i*(radials+1),b=a+radials;
    const v=new THREE.Vector3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z);
  }
  return geo;
}
function tube(a,pts,rad,name,material=stoneDetail,rings=24,sides=8){
 const curve=new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v)));
 const geo=new THREE.TubeGeometry(curve,rings,rad,sides,false);
 return mesh(a,material===stone?marble(geo):geo,material,name);
}
function leaf(a,x,y,z,rotation=0){
 const path=new THREE.Shape();path.moveTo(0,0);path.bezierCurveTo(-.06,.04,-.09,.15,0,.23);path.bezierCurveTo(.09,.15,.06,.04,0,0);
 const l=mesh(a,new THREE.ExtrudeGeometry(path,{depth:.033,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.008,bevelThickness:.008}),stoneDetail,'Carved acanthus',x,y,z);
 l.rotation.y=rotation;return l;
}
export function createMarbleColumn({height=4.35,seed=1}={}){
 const a=group('Fluted Corinthian marble column');
 const lower=group('Molded base and stylobate');a.add(lower);
 box(lower,1.16,.15,1.16,0,.075,0,'Beveled square plinth',stone,.035,seed);
 box(lower,1.02,.10,1.02,0,.20,0,'Second marble course',stone,.025,seed+1);
 lathe(lower,[[.46,0],[.49,.04],[.49,.08],[.42,.145],[.39,.17],[.40,.21],[.46,.25],[.47,.30],[.43,.35],[.40,.37]],'Attic torus and scotia',0,.24,0,stone,64,seed);
 const shaft=segments(42,144,(t,p)=>{
   const taper=.413-.072*t+.015*Math.sin(t*P);
   const flute=(.5+.5*Math.cos(p*24))**1.5 * .041;
   const endFade=Math.min(1,t*9,(1-t)*9);
   const r=taper-flute*endFade;return[r,r];
 },t=>[0,.6+t*3.04,0]);
 mesh(a,marble(shaft,seed),stone,'24 concave flutes with entasis');
 const cap=group('Carved capital');a.add(cap);
 lathe(cap,[[.34,0],[.4,.03],[.4,.09],[.35,.13],[.35,.19],[.41,.25],[.43,.32],[.48,.45],[.51,.53],[.50,.59]],'Bell and astragal',0,3.56,0,stone,64,seed+2);
 for(let j=0;j<12;j++){const ang=j*T/12;const l=leaf(cap,.38*Math.sin(ang),3.79,.38*Math.cos(ang),ang);l.scale.set(1.2,1.25,1.1);}
 for(let j=0;j<4;j++){
   const ang=(j+.5)*T/4;
   const vol=group('Ionic corner volute');vol.position.set(.37*Math.sin(ang),4.02,.37*Math.cos(ang));vol.rotation.y=ang;a.add(vol);
   const spiral=[];
   for(let k=0;k<=37;k++){const t=k/37,theta=t*T*1.4,rad=.14*(1-t)+.015;spiral.push([Math.cos(theta)*rad,Math.sin(theta)*rad,0]);}
   tube(vol,spiral,.028,'Spiral volute relief',stoneDetail,30,7);
 }
 box(cap,1.04,.135,1.04,0,4.245,0,'Abacus and chamfered cornice',stone,.04,seed+2);
 a.scale.setScalar(height/4.3125);return a;
}
function stoneLimb(a,points,name,radii){
 // Tube cross sections follow a smoothed center line and slightly taper at each join.
 const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));
 const frames=curve.computeFrenetFrames(22,false);
 const geo=segments(22,18,(t)=>{
   const i=Math.min(radii.length-2,Math.floor(t*(radii.length-1)));
   const q=t*(radii.length-1)-i,r=radii[i]*(1-q)+radii[i+1]*q;return [r,r*.84];
 },t=>curve.getPointAt(t).toArray(),(t,p,r,c)=>{
   const i=Math.round(t*22),v=frames.normals[i],w=frames.binormals[i];
   return[c[0]+v.x*Math.cos(p)*r[0]-w.x*Math.sin(p)*r[1],c[1]+v.y*Math.cos(p)*r[0]-w.y*Math.sin(p)*r[1],c[2]+v.z*Math.cos(p)*r[0]-w.z*Math.sin(p)*r[1]];
 });
 return mesh(a,marble(geo,3),stone,name);
}
function sculpt(a,profile,name,options={}){
 const n=profile.length-1;
 const curve=i=>{
  const j=Math.min(n-1,Math.floor(i*n)),q=i*n-j;
  return profile[j].map((v,k)=>THREE.MathUtils.lerp(v,profile[j+1][k],q));
 };
 const {fold=.0,seed=0}=options;
 const geo=segments(72,80,(t,p)=>{
   const [,rx,rz]=curve(t);const fl=fold*(.42*Math.cos(p*10+t*6)+.22*Math.cos(p*19-t*7)+.12*Math.sin(p*27+t*11))*(Math.sin(t*P)*.78+.22);
   return[rx+fl,rz+fl];
 },t=>{const [y,, ,x=0,z=0]=curve(t);return[x,y,z]});
 return mesh(a,marble(geo,seed),stone,name);
}
function ellipsoid(a,name,x,y,z,sx,sy,sz,material=stone,rot=0){
 const geo=new THREE.SphereGeometry(1,28,18);geo.scale(sx,sy,sz);
 const m=mesh(a,material===stone?marble(geo,5):geo,material,name,x,y,z);m.rotation.z=rot;return m;
}
export function createMarbleStatue(){
 const a=group('Muse statue - draped marble on plinth');
 box(a,1.45,.17,1.36,0,.085,0,'Plinth lowest base',stone,.045,3);
 box(a,1.24,.12,1.17,0,.23,0,'Plinth stepped molding',stone,.035,4);
 box(a,1.06,.64,.98,0,.61,0,'Marble pedestal',stone,.035,7);
 box(a,1.30,.11,1.22,0,.98,0,'Projecting pedestal cap',stone,.028,2);
 box(a,.63,.31,.045,0,.62,.51,'Recessed dedication plate',stoneShadow,.014);
 box(a,.56,.235,.045,0,.62,.535,'Dedication relief panel',stoneDetail,.014);
 for(let j=0;j<3;j++)box(a,.33-j*.045,.018,.02,0,.67-j*.075,.565,'Engraved line',stoneShadow,.004);
 const f=group('Sculpted muse figure');a.add(f);
 // Drapery is one connected shaped profile, with continuous directional folds.
 sculpt(f,[[1.035,.04,.03,.01,.00],[1.065,.31,.22,.015,0],[1.2,.31,.18,.02,0],[1.48,.24,.16,.04,-.025],[1.78,.22,.16,.07,-.01],[2.04,.28,.20,.06,0],[2.26,.20,.135,.01,0],[2.47,.225,.13,-.035,0],[2.61,.20,.105,-.055,-.005],[2.67,.08,.08,-.07,-.008]],'Continuous carved peplos robe',{fold:.042,seed:6});
 // Additional draped sash follows the torso and falls down hip.
 for(let j=0;j<4;j++)tube(f,[[-.225,2.57,.03+j*.02],[-.11+j*.012,2.46,.15], [.07+j*.025,2.26,.17],[.19+j*.012,2.08,.16],[.235,1.78,.11+j*.015],[.16,1.4,.13]],.018,'Raised diagonal drapery ridge',stone,40,7);
 ellipsoid(f,'Sandaled left foot',-.105,1.10,.18,.105,.06,.18);
 ellipsoid(f,'Sandaled right foot', .13,1.10,.15,.095,.06,.16);
 for(let x of[-.11,.13])tube(f,[[x-.055,1.14,.25],[x,1.145,.30],[x+.055,1.14,.26]],.013,'Sandal strap',stoneShadow,12,7);
 // Shoulder / arms are thick continuous sculpted surfaces with articulated curve.
 stoneLimb(f,[[-.20,2.57,-.01],[-.29,2.49,.0],[-.34,2.29,.035],[-.37,2.10,.10],[-.365,1.99,.15]],'Relaxed right arm',[.09,.076,.061,.048,.047]);
 ellipsoid(f,'Relaxed closed hand',-.36,1.98,.16,.055,.084,.037);
 stoneLimb(f,[[.13,2.57,-.01],[.27,2.47,0],[.35,2.28,.045],[.40,2.35,.16],[.48,2.49,.19]],'Bent left arm',[.088,.079,.06,.05,.042]);
 ellipsoid(f,'Hand cradling book',.49,2.49,.19,.045,.065,.05);
 const tablet=box(f,.25,.35,.075,.51,2.63,.19,'Marble tablet / scroll',stone,.025);tablet.rotation.z=-.20;
 for(let i=0;i<4;i++)box(f,.13,.014,.01,.50-.013*i,2.73-.052*i,.237,'Tablet inscription',stoneShadow,.002);
 sculpt(f,[[2.60,.08,.076,-.065,0],[2.71,.072,.07,-.07,0],[2.75,.11,.09,-.07,.01],[2.80,.13,.11,-.08,.012],[2.89,.145,.12,-.08,.01],[2.99,.135,.118,-.075,0],[3.04,.085,.09,-.075,-.012],[3.06,.008,.008,-.075,-.012]],'Modeled head with jaw and neck',{fold:0,seed:5});
 // Small simplified relief features deliberately stay nearly monochrome as stone.
 for(let s of[-1,1]){
   ellipsoid(f,'Eyelid relief',-.08+s*.052,2.928,.114,.045,.012,.015);
   tube(f,[[-.08+s*.02,2.946,.122],[-.08+s*.055,2.957,.125],[-.08+s*.083,2.945,.108]],.011,'Carved brow',stoneDetail,12,6);
   ellipsoid(f,'Ear silhouette',-.08+s*.134,2.91,.002,.022,.045,.019);
 }
 ellipsoid(f,'Nasal bridge and profile',-.08,2.9,.135,.025,.048,.027);
 ellipsoid(f,'Lower lip relief',-.08,2.858,.119,.045,.011,.013);
 ellipsoid(f,'Crown hair volume',-.08,3.00,-.022,.15,.089,.13);
 ellipsoid(f,'Hair chignon',-.07,2.99,-.145,.089,.075,.073);
 for(let j=0;j<12;j++){
   const ang=(j-5.5)*.22;
   tube(f,[[-.08+Math.sin(ang)*.1,3.05,.015],[-.08+Math.sin(ang)*.135,3.03,.08],[-.08+Math.sin(ang)*.145,2.985,.09]],.014,'Carved hair waves',stone,16,7);
 }
 return a;
}
function archSegment(a,r1,r2,start,end,y,z,mat,name,seed){
 const s=new THREE.Shape(),steps=12;s.moveTo(Math.cos(start)*r1,Math.sin(start)*r1);
 for(let i=1;i<=steps;i++){let t=start+(end-start)*i/steps;s.lineTo(Math.cos(t)*r1,Math.sin(t)*r1);}
 for(let i=steps;i>=0;i--){let t=start+(end-start)*i/steps;s.lineTo(Math.cos(t)*r2,Math.sin(t)*r2);}
 s.closePath();
 const geo=new THREE.ExtrudeGeometry(s,{depth:.58,bevelEnabled:true,bevelThickness:.015,bevelSize:.014,bevelSegments:2,steps:1});
 return mesh(a,mat===stone?marble(geo,seed):geo,mat,name,0,y,z);
}
export function createMarbleArch(){
 const a=group('Monumental classical colonnade arch');
 box(a,5.4,.17,1.85,0,.085,0,'First approach step',stone,.038,7);
 box(a,5.05,.17,1.54,0,.255,0,'Second approach step',stone,.038,6);
 for(let s of[-1,1]){
   const c=createMarbleColumn({height:3.25,seed:s+2});c.position.set(s*1.8,.34,0);a.add(c);
   box(a,.90,.22,.95,s*1.8,3.70,0,'Projecting impost block',stone,.025,2);
 }
 // Open passage, assembled from separate individually beveled radial voussoirs.
 const axis=3.67;
 for(let i=0;i<15;i++){
   const lo=i*P/15+.012,hi=(i+1)*P/15-.012;const key=i===7;
   archSegment(a,1.32,key?2.12:2.01,lo,hi,axis,-.29,stone,key?'Raised central keystone':'Radial arch voussoir '+(i+1),i);
 }
 for(let sides of[-1,1]){
   const arc=[];for(let i=0;i<=24;i++){let u=i*P/24;arc.push([Math.cos(u)*1.34,axis+Math.sin(u)*1.34,sides*.31]);}
   tube(a,arc,.045,'Carved arch inner cornice',stoneDetail,44,9);
 }
 box(a,.30,.16,.78,0,5.76,0,'Keystone crown marker',stoneDetail,.025);
 return a;
}
export function createOrnateLamp(){
 const a=group('Historic ornate bronze street lamp');
 box(a,.61,.12,.61,0,.06,0,'Square paving shoe',stone,.025);
 lathe(a,[[.28,0],[.28,.038],[.22,.08],[.19,.15],[.15,.21],[.14,.31],[.105,.42],[.12,.49]],'Cast-iron shaped socle',0,.11,0,iron,32);
 lathe(a,[[.105,0],[.105,.03],[.075,.08],[.06,1.92],[.082,2.03],[.12,2.10]],'Tapered street post',0,.59,0,iron,32);
 for(let y of [.27,.52,2.47,2.67])lathe(a,[[.105,0],[.13,.025],[.13,.05],[.105,.07]],'Brass collar',0,y,0,gold,24);
 const cap=2.74;
 lathe(a,[[.09,0],[.18,.03],[.22,.10],[.18,.15],[.14,.18]],'Lantern bowl',0,cap,0,bronze,32);
 const body = mesh(a,new THREE.CylinderGeometry(.28,.18,.53,6,1),glass,'Six warm frosted-glass panes',0,cap+.405,0);
 for(let i=0;i<6;i++){
   const ang=i*T/6;const s=Math.sin(ang),c=Math.cos(ang);
   tube(a,[[s*.17,cap+.14,c*.17],[s*.23,cap+.4,c*.23],[s*.28,cap+.67,c*.28]],.018,'Bronze lantern mullion',bronze,10,7);
   const cusp=[ [s*.08,cap-.26,c*.08],[s*.26,cap-.19,c*.26],[s*.31,cap+.01,c*.31],[s*.17,cap+.085,c*.17] ];
   tube(a,cusp,.022,'Scrolled lamp support',iron,14,7);
 }
 lathe(a,[[.32,0],[.32,.04],[.28,.055],[.25,.11],[.16,.165],[.11,.21],[.07,.26],[.035,.33],[.004,.34]],'Hipped lantern roof and crown',0,cap+.67,0,bronze,36);
 ellipsoid(a,'Finial',0,cap+1.035,0,.045,.066,.045,gold);
 return a;
}
export function createCeremonialFlag({color=0x9a2d3c}={}){
 const a=group('Ceremonial flag pole and flowing banner');
 box(a,.56,.11,.56,0,.055,0,'Ground mounting base',stone,.025);
 lathe(a,[[.19,0],[.18,.06],[.12,.14],[.09,.24],[.055,.28],[.045,2.89],[.06,2.96]],'Cast bronze tapered mast',0,.11,0,bronze,32);
 ellipsoid(a,'Gilded mast sphere',0,3.12,0,.08,.08,.08,gold);
 // Real folded cloth mesh with a reinforced edge, vertex shades and asymmetric tip.
 const clothMat=M('Velvet ceremonial fabric',0xffffff,.92,0,{side:THREE.DoubleSide,vertexColors:true}), fabricColor=new THREE.Color(color);
 const pos=[],uv=[],idx=[],colors=[],w=1.62,h=.94,cols=64,rows=30;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,v=j/rows;
   const x=.075+u*w;
   const y=2.96-v*h-.12*u*u+.07*Math.sin(u*P)*Math.sin(v*P);
   const z=.14*Math.sin(u*T*1.42+.65*v)*Math.sin(u*P*.5)+.09*Math.sin(u*12-v*3)*u;
   pos.push(x,y,z);uv.push(u,v);
   const shade=.78+.22*Math.sin(u*P)*Math.cos(v*P*.5);
   let c=fabricColor.clone().multiplyScalar(shade);
   // Gold double band at free, lower and upper hems, with a central diamond.
   if(v<.034||v>.965||u>.979||(v>.072&&v<.082)||(v>.915&&v<.925))c.setRGB(1.0,.67,.29);
   const diamond=Math.abs(u-.48)*1.75+Math.abs(v-.5);
   if(diamond>.13&&diamond<.16)c.setRGB(1.0,.70,.31);
   colors.push(c.r,c.g,c.b);
   if(i<cols&&j<rows){let k=j*(cols+1)+i;idx.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
 mesh(a,geo,clothMat,'Editable flowing fabric mesh');
 for(let y of[2.12,2.93])lathe(a,[[.052,0],[.064,.016],[.064,.047],[.052,.064]],'Bronze flag swivel',0,y,0,gold,20);
 tube(a,[[.02,2.97,-.06],[.03,2.15,-.10],[.06,1.63,-.07],[.09,1.49,-.045]],.009,'Halyard rope',stoneShadow,18,6);
 return a;
}

