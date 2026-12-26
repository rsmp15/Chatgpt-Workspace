/**
 * Modular, original Roblox-inspired architecture and prop library.
 * Every factory returns an independent, named Three.Group. Y-up, base at 0;
 * architecture fronts face +Z. All details are geometry and portable PBR mats.
 * No DOM, external textures, renderer globals or application dependencies.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const materials = new Map(), geometries = new Map();
const v3 = a=>new THREE.Vector3(...a);
const palette = {
  cream:'#fff0d4', wood:'#a47248', darkWood:'#57402e',
  dark:'#283d4b', steel:'#515e6a', blue:'#6098b6',
  concrete:'#aaa89b', ivory:'#e7dbbc', gold:'#c99b53',
  glass:'#88b4ce', glassDark:'#526e91',
};
function mat(color, roughness=.67, metalness=0, emissiveIntensity=0, opacity=1){
  const k=[color,roughness,metalness,emissiveIntensity,opacity].join('|');
  if(!materials.has(k)) materials.set(k,new THREE.MeshStandardMaterial({
    name:'PBR '+color, color,roughness,metalness,
    ...(emissiveIntensity?{emissive:new THREE.Color(color),emissiveIntensity}:{}),
    ...(opacity<1?{transparent:true,opacity,depthWrite:false}:{}),
  }));
  return materials.get(k);
}
function group(name){const g=new THREE.Group();g.name=name;return g;}
function mesh(g,name,geometry,material,p=[0,0,0],r=[0,0,0],s=[1,1,1],shadow=true){
  const m=new THREE.Mesh(geometry,material);m.name=name;m.position.set(...p);m.rotation.set(...r);m.scale.set(...s);
  m.castShadow=shadow;m.receiveShadow=true;g.add(m);return m;
}
function boxgeo(s,b=.045){
  const b0=Math.max(0,Math.min(b,...s.map(x=>x*.30)));
  const k=['box',...s,b0].join('|');if(!geometries.has(k))geometries.set(k,b0?new RoundedBoxGeometry(...s,2,b0):new THREE.BoxGeometry(...s));return geometries.get(k);
}
function box(g,name,s,p,color,b=.045,r=[0,0,0],rough=.66,metal=0,em=0){
  return mesh(g,name,boxgeo(s,b),mat(color,rough,metal,em),p,r);
}
function cyl(g,name,rt,rb,h,p,color,r=[0,0,0],rough=.62,metal=0,em=0,seg=16){
  const key=['cyl',rt,rb,h,seg].join('|');if(!geometries.has(key))geometries.set(key,new THREE.CylinderGeometry(rt,rb,h,seg));
  return mesh(g,name,geometries.get(key),mat(color,rough,metal,em),p,r);
}
function ball(g,name,p,s,color,rough=.64,metal=0,em=0){
  let k='sphere';if(!geometries.has(k))geometries.set(k,new THREE.SphereGeometry(1,16,10));
  return mesh(g,name,geometries.get(k),mat(color,rough,metal,em),p,[0,0,0],s);
}
function torus(g,name,r,t,p,color,rot=[0,0,0],rough=.56,metal=.1,em=0,seg=36){
  const key=['torus',r,t,seg].join('|');if(!geometries.has(key))geometries.set(key,new THREE.TorusGeometry(r,t,8,seg));
  return mesh(g,name,geometries.get(key),mat(color,rough,metal,em),p,rot);
}
function beam(g,name,a,b,width,color,metal=0,rough=.58){
 const ap=v3(a),bp=v3(b),d=bp.clone().sub(ap);
 const m=box(g,name,[width,d.length(),width],ap.clone().add(bp).multiplyScalar(.5).toArray(),color,Math.min(.018,width*.25),[0,0,0],rough,metal);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;
}
function strut(g,name,a,b,width,color,metal=.45){
 const ap=v3(a),bp=v3(b),d=bp.clone().sub(ap);
 const m=cyl(g,name,width,width,d.length(),ap.clone().add(bp).multiplyScalar(.5).toArray(),color,[0,0,0],.43,metal,0,12);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;
}
// Flat geometric lettering: each glyph is an array of 5x7 rows. The whole sign
// is one ShapeGeometry with shaped letters rather than a bitmap, preserving GLB.
const glyphs={
 A:['01110','10001','10001','11111','10001','10001','10001'],
 B:['11110','10001','10001','11110','10001','10001','11110'],
 C:['01111','10000','10000','10000','10000','10000','01111'],
 D:['11110','10001','10001','10001','10001','10001','11110'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 F:['11111','10000','10000','11110','10000','10000','10000'],
 G:['01111','10000','10000','10111','10001','10001','01111'],
 H:['10001','10001','10001','11111','10001','10001','10001'],
 I:['11111','00100','00100','00100','00100','00100','11111'],
 K:['10001','10010','10100','11000','10100','10010','10001'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 M:['10001','11011','10101','10101','10001','10001','10001'],
 N:['10001','11001','10101','10011','10001','10001','10001'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 P:['11110','10001','10001','11110','10000','10000','10000'],
 R:['11110','10001','10001','11110','10100','10010','10001'],
 S:['01111','10000','10000','01110','00001','00001','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],
 U:['10001','10001','10001','10001','10001','10001','01110'],
 V:['10001','10001','10001','10001','10001','01010','00100'],
 W:['10001','10001','10001','10101','10101','10101','01010'],
 Y:['10001','10001','01010','00100','00100','00100','00100'],
};
function letters(g,text,width,height,p,color='#fff2cf'){
  const chars=text.toUpperCase().split(''),px=Math.min(width/(chars.length*6-1),height/7),ox=-(chars.length*6-1)*px/2;
  const shapes=[];
  for(let i=0;i<chars.length;i++){
    const rows=glyphs[chars[i]];if(!rows)continue;
    for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(rows[y][x]==='1'){
      const a=ox+(i*6+x)*px,b=(3-y)*px; const sh=new THREE.Shape();
      sh.moveTo(a,b);sh.lineTo(a+px*.96,b);sh.lineTo(a+px*.96,b+px*.94);sh.lineTo(a,b+px*.94);sh.closePath();shapes.push(sh);
    }
  }
  if(shapes.length)mesh(g,'Lettering '+text,new THREE.ShapeGeometry(shapes),mat(color,.58,0,.04),p,[0,0,0],[1,1,1],false);
}
function sign(g,text,w,h,p,back='#315167',letterColor='#fff0c8'){
 box(g,'Sign outer frame',[w,h,.12],p,'#bfa572',.035);
 box(g,'Sign panel',[w-.10,h-.1,.12],[p[0],p[1],p[2]+.035],back,.022);
 letters(g,text,w-.23,h-.20,[p[0],p[1]-.01,p[2]+.105],letterColor);
}
function windowFrame(g,name,p,w,h,trim=palette.cream,glass=palette.glass,split=true,night=false){
 const o=group(name);o.position.set(...p);g.add(o);
 box(o,'Stone sill',[w+.16,.10,.21],[0,-h/2-.02,.065],'#b8b2a1',.018);
 box(o,'Recess',[w+.04,h+.04,.085],[0,0,0],palette.dark,.026);
 box(o,'Frame',[w,h,.095],[0,0,.035],trim,.025);
 box(o,'Blue windowglass',[w-.11,h-.11,.04],[0,0,.106],night?'#ffd8a1':glass,.01,[0,0,0],.2,.18,night?.30:0);
 box(o,'Cool upper reflection',[w-.15,.095,.011],[0,h*.31,.132],night?'#ffe3b7':'#c5dcdf',.007,[0,0,0],.28,.05);
 if(split){
  box(o,'Mullion',[.045,h-.10,.06],[0,0,.128],trim,.005);
  box(o,'Crossbar',[w-.07,.045,.06],[0,0,.131],trim,.005);
 }
 return o;
}
function door(g,p,w=1.0,h=2.05,color='#405f73'){
 const o=group('Door and frame');o.position.set(...p);g.add(o);
 box(o,'Recess',[w+.14,h+.09,.13],[0,h/2-.02,0],palette.dark,.018);
 box(o,'Frame top',[w+.17,.105,.15],[0,h+.015,.067],palette.cream,.018);
 for(const x of [-w/2-.022,w/2+.022])box(o,'Frame side',[.105,h,.15],[x,h/2,.067],palette.cream,.016);
 box(o,'Door slab',[w-.06,h-.065,.10],[0,h/2,.08],color,.025);
 for(const y of [h*.22,h*.71])box(o,'Raised door panel',[w*.68,h*.30,.045],[0,y,.153],color,.024,[0,0,0],.50);
 box(o,'Handle plate',[.09,.19,.045],[w*.30,h*.46,.169],palette.gold,.012,[0,0,0],.33,.64);
 box(o,'Lever handle',[.17,.046,.055],[w*.25,h*.48,.202],palette.gold,.012,[0,0,0],.28,.72);
 return o;
}
function planter(g,p,w=.86,color='#9f6c4b'){
 const o=group('Flower box');o.position.set(...p);g.add(o);
 box(o,'Planter',[w,.22,.28],[0,.12,0],color,.035);
 box(o,'Rim',[w+.055,.052,.32],[0,.24,0],'#664b37',.013);
 box(o,'Soil',[w-.055,.018,.22],[0,.265,0],'#47372b',.006);
 for(let i=0;i<7;i++){
  const x=(i-3)*w*.115, y=.30+(i%3)*.035, cc=['#f2c76d','#eba6a0','#e6d9a2'][i%3];
  cyl(o,'Flower stem',.009,.014,.13,[x,.32,0],'#557b48', [0,0,0],.9,0,0,6);
  ball(o,'Flower bloom',[x,y+.09,0],[.04,.035,.04],cc);
  ball(o,'Leaf',[x+.025,.31,0],[.053,.018,.027],'#6c9c59');
 }
 return o;
}
function brickStrips(g,w,h,z,color='#b87762'){
 const colors=[color,'#a86e5a','#bd8069','#a66d59','#ca8d73'];
 for(let row=0;row<Math.floor(h/.34);row++)for(let col=0;col<Math.floor(w/.64);col++){
  const x=-w/2+.31+col*.64+(row%2?.16:0);if(x>w/2-.1)continue;
  // Decorative side/corner masonry only; avoid windows by caller using blank lower plinth.
  box(g,'Masonry course brick',[.49,.11,.032],[x,.135+row*.26,z],colors[(row+col)%colors.length],.008);
 }
}

export function createShop({color='#b98269',awning='#bd5d55',label='BAKERY'}={}){
 const g=group('Shop - '+label);
 box(g,'Foundation',[5.55,.17,3.72],[0,.085,0],palette.concrete,.045);
 box(g,'Main shop volume',[5.25,3.05,3.50],[0,1.69,0],color,.055);
 box(g,'Facade plinth',[5.3,.36,.11],[0,.28,1.785],'#8b8176',.024);
 for(const x of [-2.50,2.50])box(g,'Vertical ivory pilaster',[.24,2.74,.19],[x,1.63,1.79],palette.cream,.025);
 box(g,'Sill ledge',[5.46,.10,.18],[0,.54,1.80],palette.cream,.02);
 // Large display glazing and framed transoms.
 for(const x of [-1.59,1.59]){
   windowFrame(g,'Large display window',[x,1.48,1.79],1.43,1.64,palette.cream,'#8bafbd',true);
   box(g,'Window display ledge',[1.37,.08,.12],[x,.85,1.925],'#604938',.012);
   for(let i=0;i<3;i++)box(g,'Display product',[.19,.18+(i%2)*.09,.055],[x-.43+i*.38,1.00,1.975],['#dfbd7b','#c97f6a','#e7e1bd'][i],.022);
 }
 door(g,[0,.18,1.80],.94,2.11,'#457384');
 box(g,'Transom',[5.17,.35,.14],[0,2.72,1.79],palette.cream,.016);
 // Alternating fabric segments over a gently sloped storefront.
 const aw=5.14,n=14,sw=aw/n;
 for(let i=0;i<n;i++){
   const x=-aw/2+(i+.5)*sw,c=i%2?'#f3ddba':awning;
   box(g,'Striped awning canvas',[sw+.002,.07,.80],[x,2.54,2.22],c,.014,[.14,0,0],.84);
   box(g,'Awning scalloped valance',[sw+.002,.17,.045],[x,2.386,2.61],c,.03,[0,0,0],.84);
 }
 for(const x of [-2.45,2.45])strut(g,'Awning bracket',[x,2.23,1.89],[x,2.47,2.59],.025,palette.steel);
 sign(g,label,3.00,.55,[0,3.03,1.80],'#355b62');
 box(g,'Cornice',[5.57,.18,3.76],[0,3.26,0],'#79615c',.04);
 box(g,'Roof flashing',[5.49,.09,3.68],[0,3.37,0],'#495b61',.02);
 box(g,'HVAC housing',[.88,.46,.73],[1.43,3.60,-.85],'#8e9796',.035);
 for(let i=0;i<7;i++)box(g,'HVAC grille',[.025,.33,.035],[1.15+i*.09,3.60,-.47],'#687576',.005);
 // Use side-oriented windows, with their faces pointing outward.
 const side=group('Side facade glazing');side.position.set(2.65,.07,-.33);side.rotation.y=Math.PI/2;g.add(side);
 for(const x of [-.9,.65])windowFrame(side,'Side window',[x,1.47,0],1.0,1.13,palette.cream,'#90b1c0');
 planter(g,[-2.02,.16,2.10],.57);planter(g,[2.02,.16,2.10],.57);
 return g;
}
export function createHouse({wall='#bbc8ba',roof='#465d70',doorColor='#bc795e'}={}){
 const g=group('House');
 const w=4.5,d=3.4,h=2.7;
 box(g,'Foundation',[w+.30,.18,d+.22],[0,.09,0],'#aaa294',.046);
 box(g,'House walls',[w,h,d],[0,.18+h/2,0],wall,.047);
 // Siding seams physically modeled for shading and reusable house variants.
 for(let i=0;i<11;i++){
   const y=.30+i*.225;
   for(const x of [-1.89,1.89])box(g,'Edge siding seam',[.63,.025,.025],[x,y,d/2+.026],'#91a99e',.006);
   for(const x of [-w/2-.017,w/2+.017])box(g,'Side siding seam',[.024,.020,d-.05],[x,y,0],'#91a99e',.003);
 }
 const roofY=.18+h,roofRise=1.10,roofSpan=w/2+.22,angle=Math.atan2(roofRise,roofSpan);
 const shape=new THREE.Shape();shape.moveTo(-w/2,0);shape.lineTo(0,roofRise);shape.lineTo(w/2,0);shape.closePath();
 mesh(g,'Gable walls',new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),mat(wall),[0,roofY,-d/2]);
 for(const side of [-1,1]){
  const pos=[side*roofSpan*.5,roofY+roofRise*.53,-.02];
  box(g,'Gabled roof plane',[Math.hypot(roofRise,roofSpan)+.08,.145,d+.48],pos,roof,.025,[0,0,-side*angle],.83);
  for(let i=0;i<5;i++){
   const q=(i+.55)/5, x=side*roofSpan*q, y=roofY+roofRise*(1-q)+.10;
   box(g,'Raised shingle course',[.025,.018,d+.43],[x,y,-.02],'#617488',.003,[0,0,-side*angle],.9);
  }
  for(const z of [-d/2-.245,d/2+.215])box(g,'Fascia board',[Math.hypot(roofRise,roofSpan),.12,.075],[side*roofSpan*.5,roofY+roofRise*.5,z],palette.cream,.014,[0,0,-side*angle]);
 }
 cyl(g,'Ridge cap',.095,.095,d+.51,[0,roofY+roofRise+.07,-.02],roof,[Math.PI/2,0,0],.7,0,0,12);
 box(g,'Chimney',[.43,.96,.42],[1.12,roofY+roofRise*.62,-.71],'#a66c57',.026);
 box(g,'Chimney crown',[.57,.10,.54],[1.12,roofY+roofRise*.62+.51,-.71],'#b5aaa1',.026);
 door(g,[0,.17,d/2+.025],.91,2.02,doorColor);
 for(const x of [-1.42,1.42])windowFrame(g,'Sash window',[x,1.61,d/2+.025],.97,1.10,palette.ivory,'#88b6c7');
 box(g,'Front stoop',[1.45,.18,.70],[0,.09,d/2+.36],'#aaa89a',.04);
 box(g,'Porch canopy',[1.65,.11,.77],[0,2.41,d/2+.28],roof,.04,[.11,0,0]);
 for(const x of [-.68,.68])box(g,'Porch post',[.11,2.27,.11],[x,1.26,d/2+.56],palette.cream,.023);
 for(const x of [-1.42,1.42])planter(g,[x,1.00,d/2+.235],.78);
 for(const x of [-w/2,w/2]){
  const side=group('Side facade');side.position.set(x,0,0);side.rotation.y=x>0?Math.PI/2:-Math.PI/2;g.add(side);
  windowFrame(side,'Side window',[0,1.66,.026],1.18,1.12,palette.ivory,'#8bb2c2');
 }
 const porchLight=group('Porch lantern');porchLight.position.set(.66,2.04,d/2+.16);g.add(porchLight);
 box(porchLight,'Lantern mount',[.12,.25,.13],[0,0,0],palette.dark,.02);
 box(porchLight,'Warm glass',[.12,.18,.19],[0,-.1,.10],'#ffda9c',.019,[0,0,0],.3,.05,.35);
 box(porchLight,'Lantern hood',[.22,.055,.23],[0,.025,.1],palette.dark,.014);
 return g;
}
export function createSchool({label='SCHOOL'}={}){
 const g=group('School');
 box(g,'School foundation',[8.42,.19,4.25],[0,.095,0],'#a7a59c',.05);
 box(g,'Main brick school building',[8.10,3.25,4.02],[0,1.82,0],'#b37966',.06);
 box(g,'Frieze band',[8.25,.22,.16],[0,3.08,2.043],palette.ivory,.022);
 box(g,'Cornice',[8.45,.22,4.35],[0,3.52,0],palette.ivory,.035);
 box(g,'Flat roof',[8.39,.165,4.26],[0,3.70,0],'#52636b',.035);
 box(g,'Foundation trim',[8.21,.10,.16],[0,.48,2.035],palette.ivory,.018);
 for(const x of [-3.72,-1.28,1.28,3.72])box(g,'Masonry vertical pilaster',[.22,2.76,.20],[x,1.84,2.07],'#dbb397',.024);
 for(const x of [-2.74,2.74]){
   windowFrame(g,'Lower classroom glazing',[x,1.20,2.047],1.44,1.05,'#f2e8ce', '#8cb8c9');
   windowFrame(g,'Upper classroom glazing',[x,2.45,2.047],1.63,.92,'#f2e8ce','#78a6bc');
 }
 box(g,'Main entrance surround',[2.30,2.51,.12],[0,1.36,2.09],'#e4d6b9',.032);
 for(const x of [-.47,.47])door(g,[x,.18,2.18],.87,2.06,'#567a91');
 box(g,'Entrance canopy',[2.65,.16,.97],[0,2.78,2.49],'#607b88',.032,[.035,0,0],.6,.20);
 sign(g,label,2.55,.43,[0,3.23,2.11],'#344f65');
 box(g,'Top clock casing',[.66,.66,.075],[0,2.53,2.19],'#d7bf91',.06);
 cyl(g,'Clock face',.25,.25,.04,[0,2.53,2.255],'#f7edd4',[Math.PI/2,0,0],.68,0);
 box(g,'Clock minute hand',[.015,.20,.012],[0,2.62,2.284],palette.dark,.003,[0,0,-.6]);
 box(g,'Clock hour hand',[.015,.12,.012],[.025,2.56,2.285],palette.dark,.003,[0,0,-1.1]);
 // Pavement, steps, flagpole and two planters add a readable public entrance.
 box(g,'Entry landing',[2.76,.12,.74],[0,.06,2.55],'#bcb5a8',.018);
 box(g,'Walkway apron',[3.03,.065,1.60],[0,.0325,3.18],'#b1b4b0',.013);
 for(const x of [-3.37,3.37])planter(g,[x,.14,2.37],.82,'#8d6b54');
 cyl(g,'Flagpole',.032,.04,3.75,[-3.75,1.875,3.11],palette.steel,[0,0,0],.44,.55);
 ball(g,'Flag finial',[-3.75,3.78,3.11],[.065,.065,.065],palette.gold,.32,.70);
 box(g,'School flag',[.72,.40,.025],[-3.38,3.49,3.11],'#597e9a',.008,[0,0,0],.8);
 box(g,'Flag stripe',[.70,.065,.035],[-3.38,3.48,3.11],'#e4d8ad',.005);
 return g;
}
export function createRoad({length=10}={}){
 const g=group('Street road and pavement');
 const w=6.2;
 box(g,'Asphalt slab',[w,.065,length],[0,.0325,0],'#515860',.018,[0,0,0],.97);
 for(let i=0;i<Math.floor(length/1.25);i++)box(g,'Center line',[.12,.012,.50],[0,.073,-length/2+.63+i*1.25],'#ddc071',.002);
 for(const side of [-1,1]){
  box(g,'White lane border',[.075,.009,length-.08],[side*(w/2-.20),.070,0],'#e4dfcd',.002);
  box(g,'Raised curb',[.16,.18,length],[side*(w/2+.08),.09,0],'#b9b6a8',.025);
  box(g,'Pavement slab',[1.50,.12,length],[side*(w/2+.91),.06,0],'#c8c4b8',.016);
  for(let i=0;i<Math.floor(length/.82);i++)box(g,'Pavement control joint',[1.44,.008,.018],[side*(w/2+.91),.125,-length/2+.41+i*.82],'#9a9e95',.003);
  // Fine drainage grates in pairs below curb; understated physical texture.
  for(const z of [-length*.33,length*.33]){
   box(g,'Drain frame',[.38,.015,.28],[side*(w/2-.29),.07,z],'#485058',.012);
   for(let i=0;i<5;i++)box(g,'Grate slot',[.23,.01,.018],[side*(w/2-.29),.083,z-.10+i*.05],'#222c33',.002);
  }
 }
 return g;
}
export function createBench(){
 const g=group('Wood and steel park bench');
 const wood=['#a97b50','#9c6e47','#b48456','#9f744e'];
 for(let i=0;i<4;i++)box(g,'Seat plank',[1.50,.085,.108],[0,.48,-.17+i*.115],wood[i],.018);
 for(let i=0;i<3;i++)box(g,'Back plank',[1.50,.113,.075],[0,.66+i*.13,-.247+.025*i],wood[(i+1)%4],.016,[.10,0,0]);
 for(const x of [-.58,.58]){
  box(g,'Cast steel foot',[.15,.095,.53],[x,.0475,0],palette.steel,.025,[0,0,0],.47,.55);
  beam(g,'Leg',[x,.09,0],[x,.441,0],.095,palette.steel,.65);
  beam(g,'Back support',[x,.455,-.19],[x,.99,-.20],.068,palette.steel,.65);
  torus(g,'Armrest curve',.15,.025,[x,.65,.12],palette.steel,[0,Math.PI/2,0],.39,.68,0,18);
  for(let i=0;i<4;i++)cyl(g,'Seat fastener',.018,.018,.018,[x,.53,-.17+i*.115],'#5c5b56',[0,0,0],.49,.6);
 }
 return g;
}
export function createLamp({lit=true}={}){
 const g=group('Civic street lamp');
 cyl(g,'Base plinth',.20,.25,.14,[0,.07,0],'#66716e',[0,0,0],.6,.45);
 cyl(g,'Flared pedestal',.09,.155,.43,[0,.35,0],palette.dark,[0,0,0],.54,.55);
 cyl(g,'Tall lamp shaft',.047,.076,2.54,[0,1.79,0],palette.dark,[0,0,0],.45,.7);
 cyl(g,'Decorative collar',.09,.09,.055,[0,2.87,0],palette.gold,[0,0,0],.43,.63);
 box(g,'Lantern lower cap',[.32,.075,.32],[0,3.08,0],palette.dark,.027);
 const lumen=lit?'#ffdaa1':'#dce2ce';
 box(g,'Lantern light body',[.238,.36,.238],[0,3.29,0],lumen,.018,[0,0,0],.29,.03,lit?.55:0);
 for(const x of [-.145,.145])for(const z of [-.145,.145])box(g,'Lantern corner frame',[.042,.41,.042],[x,3.29,z],palette.dark,.006);
 box(g,'Lantern top frame',[.33,.066,.33],[0,3.51,0],palette.dark,.028);
 cyl(g,'Lantern roof',.06,.28,.17,[0,3.63,0],palette.dark,[0,0,0],.48,.52,0,4);
 ball(g,'Finial',[0,3.78,0],[.067,.088,.067],palette.gold,.43,.72);
 return g;
}
export function createCar({color='#dd705f'}={}){
 const g=group('Compact city car');
 // +Z front. Wheel axes along X.
 box(g,'Lower chassis',[1.65,.28,3.10],[0,.46,0],'#39414a',.12,[0,0,0],.72,.2);
 box(g,'Painted body',[1.72,.56,3.08],[0,.70,0],color,.16,[0,0,0],.34,.16);
 box(g,'Front hood',[1.66,.21,1.12],[0,1.02,.91],color,.12,[0,0,0],.32,.20);
 box(g,'Rear deck',[1.64,.19,.64],[0,1.02,-1.19],color,.10,[0,0,0],.34,.16);
 box(g,'Cabin greenhouse',[1.45,.65,1.66],[0,1.30,-.21],palette.glassDark,.18,[0,0,0],.18,.28);
 box(g,'Roof painted',[1.48,.15,1.71],[0,1.66,-.22],color,.10,[0,0,0],.34,.16);
 for(const side of [-1,1]){
  for(const z of [-.73,.36])box(g,'Window frame pillar',[.065,.47,.065],[side*.738,1.29,z],color,.014);
  box(g,'Window center pillar',[.064,.49,.075],[side*.741,1.29,-.19],'#49515b',.015);
  box(g,'Door seam',[.016,.42,.018],[side*.867,.74,-.19],'#854c43',.003);
  box(g,'Door handle',[.035,.05,.19],[side*.876,.93,-.40],palette.steel,.014,[0,0,0],.35,.55);
  box(g,'Mirror arm',[.16,.075,.10],[side*.83,1.18,.39],palette.dark,.026);
  box(g,'Side mirror',[.20,.125,.16],[side*.957,1.18,.40],color,.036);
  box(g,'Side mirror glass',[.14,.091,.016],[side*.955,1.18,.314],palette.glass,.012,[0,0,0],.15,.45);
 }
 for(const z of [-.92,.91])for(const side of [-1,1]){
   const o=group('Wheel '+side+' '+z);o.position.set(side*.83,.34,z);g.add(o);
   cyl(o,'Rubber tread',.34,.34,.22,[0,0,0],'#262c32',[0,0,Math.PI/2],.88,0,0,24);
   cyl(o,'Wheel hub',.19,.19,.235,[0,0,0],'#a0a7a9',[0,0,Math.PI/2],.43,.65,0,16);
   cyl(o,'Hub cap',.075,.075,.246,[0,0,0],'#4a5963',[0,0,Math.PI/2],.40,.63,0,12);
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3;ball(o,'Hub bolt',[side*.126,.12*Math.sin(a),.12*Math.cos(a)],[.018,.026,.026],'#4f5b61',.38,.64);
   }
 }
 box(g,'Front bumper',[1.67,.18,.15],[0,.50,1.58],'#454f57',.06);
 box(g,'Front grille',[.67,.24,.075],[0,.73,1.575],palette.dark,.04);
 for(let i=0;i<5;i++)box(g,'Front grille slot',[.55,.017,.02],[0,.65+i*.04,1.622],'#899292',.004,[0,0,0],.45,.55);
 for(const side of [-1,1]){
  box(g,'Headlamp glass',[.34,.18,.10],[side*.55,.87,1.555],'#f4ebc9',.047,[0,0,0],.21,.06,.18);
  box(g,'Tail lamp red',[.30,.17,.075],[side*.58,.82,-1.56],'#a73d3a',.038,[0,Math.PI,0],.28,.12,.15);
 }
 box(g,'Rear bumper',[1.63,.15,.12],[0,.52,-1.58],'#454f57',.05);
 box(g,'Plate',[.36,.14,.025],[0,.74,-1.646],'#dadbc6',.014);
 return g;
}
export function createFerrisWheel(){
 const g=group('Ferris wheel');
 const R=2.65,cy=3.52;
 box(g,'Ride foundation',[4.15,.16,2.46],[0,.08,0],'#889aa4',.045);
 for(const z of [-.77,.77])for(const side of [-1,1]){
   box(g,'Anchor footing',[.55,.15,.56],[side*1.67,.155,z],'#7e8f95',.05);
   beam(g,'Steel A-frame leg',[side*1.67,.24,z],[0,cy,z],.19,'#6b849b',.58);
 }
 strut(g,'Axle',[0,cy,-.96],[0,cy,.96],.16,'#d5aa70');
 const wheel=group('Wheel assembly - rotate around Z');wheel.position.set(0,cy,0);g.add(wheel);
 for(const z of [-.30,.30]){
   torus(wheel,'Main rim',R,.07,[0,0,z],'#bd9d6b',[0,0,0],.43,.45,0,72);
   torus(wheel,'Inner rim',R-.14,.04,[0,0,z],'#7a9baf',[0,0,0],.40,.55,0,72);
   for(let i=0;i<12;i++){
    const a=i*2*Math.PI/12, p=[Math.cos(a)*R,Math.sin(a)*R,z];
    strut(wheel,'Spoke',[0,0,z],p,.026,'#7d9caf',.50);
   }
 }
 cyl(wheel,'Hub cap',.33,.33,.87,[0,0,0],'#e5c28c',[Math.PI/2,0,0],.39,.58,0,24);
 for(let i=0;i<48;i++){
  const a=i*2*Math.PI/48;
  ball(wheel,'Decorative ride bulb',[Math.cos(a)*R,Math.sin(a)*R,.41],[.069,.069,.055],['#fff0a8','#ed9496','#97d9e6'][i%3],.38,.03,.34);
 }
 for(let i=0;i<8;i++){
  const a=(i+.25)*2*Math.PI/8, x=Math.cos(a)*R,y=Math.sin(a)*R;
  strut(wheel,'Gondola hinge',[x,y,-.38],[x,y,.38],.055,'#617789',.6);
  const cabin=group('Gondola '+(i+1)+' - pivot');cabin.position.set(x,y,0);wheel.add(cabin);
  for(const z of [-.30,.30])strut(cabin,'Cabin hanger',[0,0,z],[0,-.39,z],.018,'#84939d');
  const cc=['#bf736f','#d8b36f','#6c9bb2','#8ea979'][i%4];
  box(cabin,'Cabin rounded floor',[.84,.14,.69],[0,-.78,0],cc,.065);
  box(cabin,'Cabin back wall',[.80,.39,.085],[0,-.55,-.30],cc,.039);
  for(const sx of [-1,1])box(cabin,'Cabin side panel',[.085,.33,.62],[sx*.38,-.58,0],cc,.025);
  box(cabin,'Cabin safety rail',[.81,.045,.05],[0,-.42,.29],'#a7b2b7',.012,[0,0,0],.48,.55);
  box(cabin,'Cabin seat',[.71,.085,.22],[0,-.60,-.15],'#e0d5b9',.025);
  box(cabin,'Cabin canopy',[.92,.065,.74],[0,-.19,0],'#ddd0b0',.03);
  for(const x0 of [-.38,.38])for(const z0 of [-.28,.28])strut(cabin,'Canopy support',[x0,-.21,z0],[x0,-.5,z0],.020,'#758f9d');
 }
 return g;
}
export function createBoat({color='#b86762'}={}){
 const g=group('Lake boat');
 // Faceted round hull using three cross-section rings: widest near gunwale.
 const rings=[
  {y:.035,w:.24,d:.79},{y:.14,w:.48,d:1.16},{y:.39,w:.61,d:1.43},{y:.45,w:.58,d:1.38}
 ],N=18,vertices=[],idx=[];
 for(let k=0;k<rings.length;k++)for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2, rr=rings[k], ca=Math.cos(a),sa=Math.sin(a);
  vertices.push(rr.w*sa*(.77+.23*Math.abs(sa)),rr.y,rr.d*ca);
 }
 for(let k=0;k<rings.length-1;k++)for(let i=0;i<N;i++){
  const j=(i+1)%N,p=k*N+i,q=k*N+j,r=(k+1)*N+i,s=(k+1)*N+j;idx.push(p,q,r,q,s,r);
 }
 // Close original bottom and add top deck separately.
 vertices.push(0,.035,0);const bottom=vertices.length/3-1;for(let i=0;i<N;i++)idx.push(bottom,(i+1)%N,i);
 const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));h.setIndex(idx);h.computeVertexNormals();
 mesh(g,'Painted hull',h,mat(color,.50,.04));
 const deckShape=new THREE.Shape();for(let i=0;i<N;i++){
  const a=i/N*2*Math.PI, x=.56*Math.sin(a),z=1.37*Math.cos(a);if(i===0)deckShape.moveTo(x,z);else deckShape.lineTo(x,z);
 }deckShape.closePath();
 mesh(g,'Interior deck',new THREE.ShapeGeometry(deckShape), mat('#e3cfab',.78),[0,.445,0],[-Math.PI/2,0,0]);
 for(const z of [-.52,.45]){
  box(g,'Wood bench seat',[.90,.12,.27],[0,.59,z],'#9e7b54',.035);
  for(const x of [-.30,.30])box(g,'Seat support',[.08,.18,.12],[x,.51,z],'#715b44',.02);
 }
 const rimPoints=[];for(let i=0;i<=40;i++){let a=i/40*2*Math.PI;rimPoints.push(new THREE.Vector3(.59*Math.sin(a)*(.77+.23*Math.abs(Math.sin(a))),.455,1.40*Math.cos(a)));}
 mesh(g,'Laminated gunwale',new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPoints.slice(0,-1),true),40,.033,7,true),mat('#fbebcd',.59));
 box(g,'Forward console',[.59,.31,.53],[0,.63,-.62],color,.055);
 box(g,'Windshield',[.53,.24,.045],[0,.83,-.39],'#8db2c6',.017,[-.17,0,0],.18,.22);
 box(g,'Motor housing',[.31,.32,.29],[0,.39,1.36],'#3b535d',.055,[0,0,0],.53,.25);
 torus(g,'Bow tow eye',.06,.016,[0,.44,-1.37],palette.steel,[0,0,0],.44,.62);
 return g;
}
export function createGiftBox({color='#5b9ac6',ribbon='#e8bc70'}={}){
 const g=group('Ribbon birthday gift');
 box(g,'Gift body',[.71,.55,.70],[0,.275,0],color,.055);
 box(g,'Lid seam',[.745,.045,.745],[0,.555,0],'#446d93',.013);
 box(g,'Lid',[.77,.13,.76],[0,.625,0],'#7fb0d1',.036);
 for(const z of [-.354,.354])box(g,'Ribbon front',[.115,.55,.021],[0,.275,z],ribbon,.009);
 for(const x of [-.355,.355])box(g,'Ribbon side',[.021,.55,.115],[x,.275,0],ribbon,.009);
 box(g,'Ribbon top longitudinal',[.115,.023,.756],[0,.705,0],ribbon,.014);
 box(g,'Ribbon top crosswise',[.764,.021,.115],[0,.708,0],ribbon,.014);
 for(const dir of [-1,1]){
  let m=torus(g,'Ribbon bow loop',.18,.029,[dir*.14,.83,0],ribbon,[Math.PI/2,dir*.54,dir*.22],.44,.08,0,18);m.scale.set(1.18,.72,1);
  box(g,'Ribbon bow tail',[.105,.025,.22],[dir*.11,.74,.09],ribbon,.013,[0,dir*.25,dir*.22],.45);
 }
 ball(g,'Bow center',[0,.84,0],[.067,.053,.075],ribbon,.42,.05);
 return g;
}
export function createFence(){
 const g=group('White picket fence section');
 for(const x of [-1.35,1.35]){
  box(g,'Fence post',[.15,1.22,.15],[x,.61,0],'#f2e9d3',.025);
  box(g,'Post cap',[.20,.07,.20],[x,1.255,0],'#e1d9c8',.025);
 }
 for(const y of [.35,.80])box(g,'Cross rail',[2.66,.105,.085],[0,y,-.025],'#e8e0cf',.018);
 for(let i=0;i<9;i++){const x=-1.18+i*.295;box(g,'Picket',[.115,1.00,.085],[x,.515,.055],'#fff2dc',.022);box(g,'Picket cap',[.105,.08,.085],[x,1.055,.055],'#f2ebd9',.022,[0,0,Math.PI/4]);}
 return g;
}
export function createTrashBin(){
 const g=group('Park litter bin');
 cyl(g,'Bin foot',.19,.22,.075,[0,.038,0],'#657a80',[0,0,0],.65,.42);
 cyl(g,'Bin body',.21,.17,.52,[0,.335,0],'#54757a',[0,0,0],.72,.20,0,16);
 for(let i=0;i<12;i++){const a=i*2*Math.PI/12;box(g,'Bin vertical rib',[.025,.49,.032],[.192*Math.sin(a),.35,.192*Math.cos(a)],'#6b8c8e',.005,[0,a,0],.7,.25);}
 cyl(g,'Rim',.23,.23,.065,[0,.625,0],'#3d5960',[0,0,0],.6,.35);
 cyl(g,'Lid',.195,.22,.10,[0,.69,0],'#5f7e81',[0,0,0],.63,.3);
 box(g,'Lid handle',[.12,.045,.045],[0,.76,0],palette.dark,.012);
 return g;
}
export function createBubbleWand(){
 const g=group('Bubble wand');
 cyl(g,'Wand handle',.027,.030,.31,[0,.155,0],'#d85f97',[0,0,0],.47);
 cyl(g,'Wand grip',.032,.032,.11,[0,.076,0],'#b64f84',[0,0,0],.64);
 torus(g,'Wand ring',.087,.017,[0,.385,0],'#e78cac',[0,0,0],.42,0,0,32);
 return g;
}
export function createFountain(){
 const g=group('Town fountain');
 cyl(g,'Stone foot',1.15,1.23,.18,[0,.09,0],'#b4b3a8',[0,0,0],.85);
 cyl(g,'Basin lower wall',1.11,1.11,.20,[0,.27,0],'#c4c0b1',[0,0,0],.84);
 torus(g,'Basin broad rim',1.03,.11,[0,.40,0],'#d6ceb9',[Math.PI/2,0,0],.79);
 cyl(g,'Basin water',.95,.95,.035,[0,.37,0],'#779eaf',[0,0,0],.22,.14);
 cyl(g,'Central pedestal',.16,.28,.70,[0,.68,0],'#bab4a5',[0,0,0],.86);
 cyl(g,'Upper fountain cup',.33,.14,.16,[0,1.07,0],'#d5c7b0',[0,0,0],.84);
 ball(g,'Central decorative finial',[0,1.28,0],[.12,.16,.12],palette.gold,.42,.49);
 torus(g,'Pale water ripple 1',.50,.014,[0,.393,0],'#a4c7ca',[Math.PI/2,0,0],.35,.1);
 torus(g,'Pale water ripple 2',.77,.013,[0,.393,0],'#a4c7ca',[Math.PI/2,0,0],.35,.1);
 return g;
}
