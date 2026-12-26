import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Geometry-only, original toy figures. Front is +Z; ground is Y=0.
// Every part is a child of a specifically named pivot so the character can
// be posed from Three.js or edited as separately named nodes after GLB export.
const materials=new Map(), geometries=new Map();
function material(color, roughness=.57, metalness=0) {
  const key=[color,roughness,metalness].join('|');
  if(!materials.has(key)) materials.set(key,new THREE.MeshStandardMaterial({color,roughness,metalness,name:'PBR '+color}));
  return materials.get(key);
}
function group(parent,name,p=[0,0,0]) {
  const g=new THREE.Group();g.name=name;g.position.set(...p);if(parent)parent.add(g);return g;
}
function add(parent,name,geo,mat,p=[0,0,0],rot=[0,0,0],scale=[1,1,1]) {
  const m=new THREE.Mesh(geo,mat);m.name=name;m.position.set(...p);m.rotation.set(...rot);m.scale.set(...scale);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
function box(parent,name,size,p,color,bevel=.025,rot=[0,0,0],rough=.57,metal=0) {
  const r=Math.min(bevel,...size.map(v=>v*.21));
  const key=['box',...size,r].join('|');
  if(!geometries.has(key))geometries.set(key,r>0?new RoundedBoxGeometry(...size,2,r):new THREE.BoxGeometry(...size));
  return add(parent,name,geometries.get(key),material(color,rough,metal),p,rot);
}
function ball(parent,name,p,size,color,rough=.48) {
  if(!geometries.has('ball'))geometries.set('ball',new THREE.SphereGeometry(1,18,12));
  return add(parent,name,geometries.get('ball'),material(color,rough),p,[0,0,0],size);
}
function cyl(parent,name,r1,r2,h,p,color,rot=[0,0,0],rough=.56,metal=0,segments=16) {
  const key=['cyl',r1,r2,h,segments].join('|');
  if(!geometries.has(key))geometries.set(key,new THREE.CylinderGeometry(r1,r2,h,segments));
  return add(parent,name,geometries.get(key),material(color,rough,metal),p,rot);
}
function tube(parent,name,pts,r,color,rough=.62) {
  const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
  return add(parent,name,new THREE.TubeGeometry(curve,16,r,8,false),material(color,rough));
}
function ring(parent,name,p,r,thick,color,scale=[1,1,1],metal=.15) {
  return add(parent,name,new THREE.TorusGeometry(r,thick,8,24),material(color,.38,metal),p,[0,0,0],scale);
}
// Bake repeated trim into one mesh per pivot/material. Unlike separate bolts,
// this preserves draw-call budget and exports as pure glTF triangles.
function trimBatch(parent,name,parts,color,rough=.72,metal=0) {
  const geos=parts.map(({size,p,rot=[0,0,0]})=>{const g=new THREE.BoxGeometry(...size);g.rotateX(rot[0]);g.rotateY(rot[1]);g.rotateZ(rot[2]);g.translate(...p);return g;});
  const mesh=add(parent,name,mergeGeometries(geos),material(color,rough,metal));
  geos.forEach(g=>g.dispose());return mesh;
}
const shade=(color,k)=>new THREE.Color(color).multiplyScalar(k).getHexString();
function toned(color,k){return '#'+shade(color,k);}
function eye(head,x,y,skin,iris,brows,expr) {
  // Spheres create the curved, polished toy-face details without decals.
  const widen=expr==='curious'||expr==='delighted'?1.07:expr==='confident'?.85:1;
  ball(head,'Eye white',[x,y,.302],[.080,.094*widen,.029],'#fffaf3',.34);
  ball(head,'Iris rim',[x+.006,y-.004,.326],[.048,.066*widen,.015],'#382a29',.4);
  ball(head,'Iris',[x+.006,y-.004,.330],[.041,.059*widen,.015],iris,.32);
  ball(head,'Pupil',[x+.006,y-.004,.340],[.026,.045,.010],'#17222a',.29);
  ball(head,'Eye catchlight',[x-.007,y+.019,.350],[.013,.014,.006],'#ffffff',.25);
  const angle=expr==='confident'?(x<0?.20:.12):expr==='curious'?(x<0?.33:-.13):expr==='resolute'?(x<0?-.13:.16):(x<0?.12:-.12);
  tube(head,'Upper lash rim',[[x-.071,y+.026,.314],[x-.043,y+.075*widen,.326],[x+.012,y+.09*widen,.324],[x+.062,y+.044,.319]],.0065,brows,.53);
  box(head,'Eyebrow',[.128,.029,.018],[x,y+.128+(expr==='curious'&&x<0?.012:0),.323],brows,.010,[0,0,angle]);
  // A recessed warm cheek accent follows the surface.
  ball(head,'Cheek',[x*1.38,y-.104,.305],[.053,.021,.009],skin,.78);
}
function face(head,c) {
  eye(head,-.146,.046,c.blush,c.iris,c.brow,c.expression);eye(head,.146,.046,c.blush,c.iris,c.brow,c.expression);
  box(head,'Nose',[.070,.079,.068],[0,-.043,.318],c.skin,.024,[0,0,0],.59);
  const ends=c.expression==='confident'?[-.135,-.101]:c.expression==='resolute'?[-.135,-.12]:[-.119,-.112];
  const depth=c.expression==='delighted'?.194:c.expression==='curious'?.181:.156;
  if(c.expression==='delighted'||c.expression==='curious'){
    ball(head,'Open smile cavity',[.003,-.15,.318],[.091,.050,.011],c.mouth,.59);
    box(head,'Smile tooth band',[.105,.017,.012],[.003,-.128,.329],'#fff2df',.003);
    ball(head,'Tongue accent',[.005,-.176,.329],[.038,.009,.004],toned(c.blush,1.19),.74);
  } else {
    tube(head,'Smile',[[-.102,ends[0],.320],[-.045,-depth,.324],[.01,-depth-.006,.326],[.067,-depth+.012,.323],[.104,ends[1],.319]],.011,c.mouth);
    tube(head,'Lower lip edge',[[-.043,-depth-.014,.322],[0,-depth-.018,.323],[.048,-depth-.011,.322]],.005,c.blush,.66);
  }
  if(c.freckles)for(const s of [-1,1])trimBatch(head,'Warm cheek freckles',Array.from({length:3},(_,i)=>({size:[.011,.009,.004],p:[s*(.18+i*.025),-.055-.012*(i%2),.314]})),toned(c.blush,.7),.78);
  if(c.glasses)for(const s of [-1,1])tube(head,'Gentle smile crease',[[s*.119,-.121,.314],[s*.144,-.147,.314],[s*.151,-.169,.313]],.0045,c.blush,.78);
  if(c.glasses) {
    for(const x of [-.146,.146]) ring(head,'Glasses frame',[x,.038,.354],.113,.010,c.glasses,[1.05,.83,1],.25);
    tube(head,'Glasses bridge',[[-.033,.047,.365],[0,.064,.365],[.033,.047,.365]],.008,c.glasses);
    for(const s of [-1,1]) tube(head,'Glasses arm',[[s*.246,.060,.344],[s*.330,.060,.250],[s*.345,.048,.045]],.009,c.glasses);
  }
}
function hair(head,c) {
  const h=c.hair,hi=c.hairHi??h;
  // Fitted cap follows the scalp; added overlapping locks avoid floating cubes.
  box(head,'Hair crown',[.711,.185,.625],[0,.280,-.018],h,.068);
  box(head,'Hair back',[.706,.35,.150],[0,.080,-.268],h,.055);
  if(c.hairStyle==='quiff') {
    for(const s of [-1,1])box(head,'Side taper',[.116,.255,.46],[s*.301,.154,-.022],h,.035);
    const locks=[[-.238,.281,.235,-.20,.17],[-.117,.314,.273,-.27,.21],[.018,.340,.280,-.30,.25],[.152,.358,.236,-.35,.23],[.257,.312,.180,-.28,.18]];
    locks.forEach(([x,y,z,rz,w],i)=>box(head,'Quiff lock '+(i+1),[w,.185,.157],[x,y,z],i%2?hi:h,.038,[.11,0,rz]));
    box(head,'Crown swept highlight',[.265,.107,.255],[.077,.379,.036],hi,.037,[0,.18,-.15]);
  } else if(c.hairStyle==='buns'||c.hairStyle==='braid') {
    for(const s of [-1,1]) {
      box(head,'Side hair',[.13,.46,.47],[s*.298,.055,-.020],h,.046);
      box(head,'Fringe sweep',[.29,.13,.12],[s*.15,.215,.290],s===1?hi:h,.041,[0,0,s*.21]);
      if(c.hairStyle==='buns') {
        ball(head,'Side bun',[s*.375,.235,-.102],[.165,.176,.161],h,.72);
        ring(head,'Bun ribbon',[s*.371,.226,.015],.137,.019,c.accent,[1,1,1],0);
        box(head,'Ribbon tail',[.068,.13,.025],[s*.386,.074,.036],c.accent,.014,[0,0,s*.28]);
      } else {
        for(let j=0;j<5;j++)ball(head,'Braid', [s*(.235+.028*j),-.092-.104*j,-.155+.018*Math.sin(j)], [.075,.083,.085],j%2?hi:h,.72);
        box(head,'Braid band',[.16,.038,.12],[s*.347,-.535,-.16],c.accent,.012);
      }
    }
  } else if(c.hairStyle==='bun') {
    // Soft grey swept hair with a high back knot.
    box(head,'Swept front',[.62,.125,.14],[-.013,.231,.283],hi,.044,[0,0,-.09]);
    for(const s of [-1,1])box(head,'Temple hair',[.12,.31,.405],[s*.301,.109,-.045],h,.04);
    ball(head,'Bun',[0,.322,-.307],[.215,.187,.177],h,.68);
    ring(head,'Bun tie',[0,.322,-.183],.146,.021,'#d9be97',[1,1,1],0);
    for(let i=0;i<4;i++)tube(head,'Silver hair sweep',[[-.24+i*.14,.245,.286],[-.18+i*.12,.342,.107],[-.10+i*.10,.349,-.115]],.008,hi);
  } else {
    for(const s of [-1,1])box(head,'Short side hair',[.115,.25,.47],[s*.304,.153,-.021],h,.034);
    for(let i=0;i<5;i++)box(head,'Fringe lock',[.16,.15,.12],[-.267+i*.127,.245+.018*Math.cos(i),.265],i%2?hi:h,.035,[0,0,.14*(i-2)]);
  }
  // Fine, low-poly silhouette details along the fitted crown; no loose hair floating above it.
  if(c.hairStyle==='quiff'){
    for(let i=0;i<3;i++)tube(head,'Swept sculpted hair ridge', [[-.14+i*.09,.36,.29],[-.11+i*.09,.40,.18],[-.04+i*.08,.414,.04]],.009,toned(hi,.9),.85);
  } else if(c.hairStyle==='buns'){
    for(const s of [-1,1])tube(head,'Bun curled ridge',[[s*.35,.34,.003],[s*.45,.30,.005],[s*.47,.22,.009],[s*.41,.16,.006]],.008,hi,.86);
  } else if(c.hairStyle==='braid'){
    for(const s of [-1,1])tube(head,'Braided hair ribbon',[[s*.27,.13,.245],[s*.29,.07,.242],[s*.294,-.025,.220]],.009,hi,.86);
  }
  if(c.cap) {
    box(head,'Cap crown',[.733,.176,.650],[0,.334,-.014],c.cap,.074);
    box(head,'Cap peak',[.43,.066,.32],[0,.275,.348],c.cap,.027,[.07,0,0]);
    box(head,'Cap badge',[.15,.073,.018],[0,.337,.318],c.accent,.012);
    ball(head,'Cap button',[0,.431,-.02],[.037,.022,.037],c.accent);
  }
}
function shoes(foot,c,side) {
  box(foot,'Sneaker rubber outsole',[.271,.101,.435],[0,-.150,.073],c.sole,.030,[0,0,0],.79);
  box(foot,'Sneaker upper',[.256,.135,.379],[0,-.059,.052],c.shoe,.042,[0,0,0],.82);
  box(foot,'Toe bumper',[.244,.054,.100],[0,-.074,.214],c.sole,.017);
  box(foot,'Heel tab',[.12,.102,.045],[0,-.027,-.123],c.trim,.012);
  box(foot,'Tongue',[.156,.044,.145],[0,.024,.075],c.trim,.011,[.08,0,0]);
  for(let i=0;i<3;i++)box(foot,'Lace stripe '+(i+1),[.147,.018,.021],[0,.052-.015*i,.021+.039*i],c.sole,.005,[0,0,(i%2?1:-1)*.09]);
  box(foot,'Side sneaker stripe',[.013,.037,.18],[side*.124,-.043,.032],c.accent,.004,[.04,0,0]);
  box(foot,'Collar',[.249,.057,.21],[0,.002,-.069],c.shoeDark??c.shoe,.013);
  trimBatch(foot,'Outsole sidewall traction grooves',[-1,1].flatMap(s=>Array.from({length:7},(_,i)=>({size:[.008,.029,.018],p:[s*.135,-.158,-.087+i*.046],rot:[.13,0,0]}))),toned(c.sole,.64),.91);
  trimBatch(foot,'Lace eyelets',[-1,1].flatMap(s=>Array.from({length:3},(_,i)=>({size:[.023,.012,.025],p:[s*.074,.049-.015*i,.021+i*.039]}))),toned(c.shoeDark??c.shoe,.65),.56);
  for(const s of [-1,1])tube(foot,'Double stitched quarter panel',[[s*.127,-.025,-.103],[s*.130,-.058,-.031],[s*.130,-.047,.077],[s*.124,-.063,.17]],.0045,toned(c.shoe,1.2),.9);
  tube(foot,'Toe cap seam',[[-.092,-.029,.202],[0,-.02,.224],[.092,-.029,.202]],.0045,c.shoeDark??c.shoe,.8);
}
function torso(upper,lower,c) {
  box(lower,'Lower torso',[.500,.280,.331],[0,.14,0],c.top,.045,[0,0,0],.88);
  box(lower,'Waistband',[.520,.067,.350],[0,.045,0],c.hem,.016);
  box(upper,'Upper torso',[.535,.602,.365],[0,.304,0],c.top,.055,[0,0,0],.87);
  // Shared tailoring language: stitched underarm seams and torso hem.
  trimBatch(upper,'Tailoring side seams',[-1,1].flatMap(s=>Array.from({length:10},(_,i)=>({size:[.014,.018,.006],p:[s*.244,.099+i*.039,.163]}))),toned(c.top,1.28),.91);
  trimBatch(lower,'Ribbed garment hem',Array.from({length:13},(_,i)=>({size:[.012,.039,.006],p:[-.221+i*.034,.047,.176]})),toned(c.hem,1.26),.95);
  box(upper,'Collar panel',[.250,.132,.027],[0,.557,.187],c.shirt,.025);
  if(c.style==='hoodie') {
    box(upper,'Hood back',[.427,.235,.170],[0,.489,-.195],c.hood,.050);
    // Raised opening, drawcords and stitched kangaroo pocket.
    tube(upper,'Hood opening',[[-.184,.552,.162],[-.135,.438,.199],[0,.423,.201],[.135,.438,.199],[.184,.552,.162]],.018,c.hem);
    for(const s of [-1,1]) {
      tube(upper,'Hood drawcord',[[s*.069,.482,.210],[s*.091,.354,.216],[s*.067,.281,.216]],.0085,c.trim);
      box(upper,'Drawcord tip',[.018,.046,.022],[s*.067,.257,.216],c.sole,.007);
    }
    box(upper,'Kangaroo pocket',[.354,.143,.039],[0,.169,.190],c.hood,.023);
    for(const s of [-1,1])box(upper,'Pocket opening',[.113,.021,.014],[s*.116,.213,.218],c.hem,.005,[0,0,s*.46]);
    trimBatch(upper,'Pocket double-thread hem',Array.from({length:12},(_,i)=>({size:[.016,.006,.005],p:[-.144+i*.026,.111,.211]})),toned(c.hood,1.37),.93);
  } else if(c.style==='overalls') {
    box(upper,'Bib chest',[.368,.319,.043],[0,.290,.195],c.pants,.032);
    for(const s of [-1,1]) {
      box(upper,'Overall strap',[.071,.399,.041],[s*.159,.407,.189],c.pants,.011,[0,0,s*.055]);
      ball(upper,'Brass strap button',[s*.157,.39,.220],[.027,.027,.014],c.accent,.35);
    }
    box(upper,'Bib front pocket',[.167,.099,.027],[0,.279,.226],c.hem,.018);
    box(upper,'Pocket stitch',[.124,.009,.007],[0,.310,.243],c.trim,.002);
    trimBatch(upper,'Denim contrast top stitch',[-1,1].flatMap(s=>Array.from({length:9},(_,i)=>({size:[.008,.014,.006],p:[s*.179,.153+i*.027,.220]}))),'#bda084',.9);
  } else if(c.style==='cardigan') {
    box(upper,'Cream blouse',[.210,.446,.033],[0,.330,.185],c.shirt,.021);
    for(const s of [-1,1]) {
      box(upper,'Cardigan placket',[.059,.467,.031],[s*.109,.332,.204],c.hem,.009);
      box(upper,'Ribbed pocket',[.112,.118,.033],[s*.179,.171,.202],c.hood,.016);
      box(upper,'Pocket cuff',[.107,.025,.012],[s*.179,.229,.222],c.hem,.005);
    }
    for(let i=0;i<4;i++)ball(upper,'Cardigan button',[.105,.456-i*.092,.23],[.018,.019,.012],c.accent,.42);
    tube(upper,'Necklace',[[-.105,.535,.219],[-.056,.455,.223],[0,.437,.225],[.056,.455,.223],[.105,.535,.219]],.007,'#dfc197',.38);
    ball(upper,'Pendant',[0,.429,.233],[.025,.032,.013],'#e7bc83',.33);
  } else {
    box(upper,'Chest panel',[.414,.220,.027],[0,.424,.185],c.hood,.013);
    box(upper,'Chest stripe',[.413,.036,.031],[0,.390,.199],c.accent,.009);
    box(upper,'Zipper track',[.015,.452,.031],[0,.316,.205],c.hem,.004);
    box(upper,'Zipper pull',[.028,.054,.018],[0,.483,.227],c.trim,.006,[0,0,0],.34,.55);
    trimBatch(upper,'Interlocking zipper teeth',Array.from({length:20},(_,i)=>({size:[.016,.008,.006],p:[(i%2?.004:-.004),.10+i*.018,.224]})),toned(c.trim,.78),.40,.45);
    for(const s of [-1,1])box(upper,'Jacket pocket',[.13,.072,.018],[s*.156,.171,.191],c.hem,.012,[0,0,s*.12]);
  }
}
function legs(hip,c) {
  for(const [side,label] of [[-1,'Left'],[1,'Right']]) {
    const upper=group(hip,label+'UpperLeg',[side*.143,0,0]);
    box(upper,'Thigh',[.252,.462,.314],[0,-.223,0],c.pants,.039,[0,0,0],.88);
    trimBatch(upper,'Trouser side topstitch',Array.from({length:9},(_,i)=>({size:[.008,.021,.005],p:[side*.10,-.075-i*.038,.156]})),toned(c.pantsHi,1.18),.92);
    box(upper,'Upper trouser seam',[.018,.292,.017],[side*.109,-.228,.156],c.pantsHi,.005);
    if(c.style==='overalls')box(upper,'Overall knee patch',[.169,.102,.025],[0,-.348,.159],c.pantsHi,.018);
    const lower=group(upper,label+'LowerLeg',[0,-.47,0]);
    box(lower,'Shin',[.237,.360,.279],[0,-.176,0],c.pants,.029);
    box(lower,'Trouser cuff',[.244,.063,.286],[0,-.322,0],c.pantsHi,.014);
    trimBatch(lower,'Cuff ribbing',Array.from({length:7},(_,i)=>({size:[.009,.035,.005],p:[-.094+i*.031,-.32,.145]})),toned(c.pantsHi,1.27),.92);
    const foot=group(lower,label+'Foot',[0,-.349,0]);shoes(foot,c,side);
  }
}
function arms(upper,c) {
  for(const [side,label] of [[-1,'Left'],[1,'Right']]) {
    const arm=group(upper,label+'UpperArm',[side*.303,.549,0]);
    // Mild neutral A-pose, with separate shoulder/elbow/wrist pivots.
    arm.rotation.z=side*.055;
    box(arm,'Upper sleeve',[.218,.359,.288],[0,-.141,0],c.top,.037,[0,0,0],.86);
    if(c.style==='jacket')box(arm,'Sleeve racing stripe',[.026,.239,.022],[side*.096,-.138,.142],c.accent,.005);
    if(c.style==='overalls')box(arm,'Short-sleeve hem',[.220,.049,.29],[0,-.276,0],c.trim,.010);
    const fore=group(arm,label+'LowerArm',[0,-.326,0]);
    box(fore,'Forearm',[.208,.257,.265],[0,-.125,0],c.style==='overalls'?c.skin:c.top,.032);
    if(c.style!=='overalls'){
      box(fore,'Ribbed cuff',[.218,.064,.275],[0,-.228,0],c.hem,.010,[0,0,0],.94);
      trimBatch(fore,'Cuff knit ribs',Array.from({length:6},(_,i)=>({size:[.009,.041,.005],p:[-.078+i*.031,-.227,.14]})),toned(c.hem,1.24),.94);
    }
    const hand=group(fore,label+'Hand',[0,-.257,0]);
    box(hand,'Hand palm',[.178,.188,.214],[0,-.083,0],c.skin,.034);
    box(hand,'Thumb',[.064,.104,.133],[-side*.072,-.064,.069],c.skin,.020,[0,0,side*.22]);
    box(hand,'Finger bevel line',[.117,.013,.012],[0,-.118,.108],c.blush,.004);
  }
}
function makeCharacter(c) {
  const root=group(null,c.name);root.userData={type:'modular-humanoid',style:'stylized toy',rig:'R15-inspired articulated pivots',front:'+Z',portrait:c.name};
  const hip=group(root,'HumanoidRoot',[0,1.02,0]);
  const lower=group(hip,'LowerTorso');const upper=group(lower,'UpperTorso',[0,.28,0]);
  torso(upper,lower,c);arms(upper,c);legs(hip,c);
  if(c.skirt) {
    // A separate skirt shell; the legs can remain independently posed.
    cyl(hip,'Skirt silhouette',.260,.401,.414,[0,-.124,0],c.skirt,[0,0,0],.76,0,16);
    cyl(hip,'Skirt lower hem',.398,.405,.051,[0,-.333,0],c.hem,[0,0,0],.72,0,16);
    for(let i=0;i<6;i++){const a=i*Math.PI/3;box(hip,'Skirt pleat',[.023,.285,.022],[.35*Math.sin(a),-.152,.35*Math.cos(a)],c.hem,.006,[0,a,0]);}
  }
  const neck=group(upper,'Neck',[0,.65,0]);
  cyl(neck,'Neck',.126,.139,.113,[0,.029,0],c.skin);
  const head=group(neck,'Head',[0,.332,0]);
  box(head,'Sculpted block head',[.700,.659,.620],[0,0,0],c.skin,.083,[0,0,0],.63);
  for(const s of [-1,1]) {
    box(head,'Ear',[.120,.162,.164],[s*.339,-.034,.006],c.skin,.047);
    if(c.earring)ball(head,'Stud earring',[s*.371,-.075,.081],[.027,.027,.021],c.earring,.32);
  }
  face(head,c);hair(head,c);
  if(c.hairClip)box(head,'Hair clip',[.118,.024,.030],[.247,.188,.308],c.accent,.008,[0,0,-.23]);
  if(c.backpack) {
    const bag=group(upper,'Backpack',[0,.286,-.245]);box(bag,'Backpack body',[.373,.424,.190],[0,0,-.025],c.backpack,.047);
    box(bag,'Backpack outer pocket',[.258,.168,.046],[0,-.108,-.130],c.hem,.025);
    box(bag,'Backpack zipper',[.191,.016,.020],[0,-.04,-.160],c.trim,.005);
    for(const s of [-1,1]) {
      tube(upper,'Backpack shoulder strap',[[s*.153,.513,.200],[s*.173,.603,.043],[s*.164,.500,-.238]],.025,c.backpack);
    }
  }
  root.scale.setScalar(c.scale??1);root.updateMatrixWorld(true);
  // Keep feet precisely planted despite scaling and bevel tolerances.
  const bounds=new THREE.Box3().setFromObject(root);
  if(Math.abs(bounds.min.y)>1e-4){hip.position.y-=bounds.min.y/(c.scale??1);root.updateMatrixWorld(true);}
  return root;
}
const BASE={skin:'#c68e62',blush:'#ae6f54',iris:'#514031',brow:'#302924',mouth:'#663e29',hair:'#332b26',hairHi:'#514336',style:'hoodie',top:'#324660',hood:'#273a50',hem:'#243248',shirt:'#ede5d6',trim:'#e5dfd1',accent:'#e7b84b',pants:'#34485d',pantsHi:'#576a80',shoe:'#e9b947',shoeDark:'#c29631',sole:'#f2e9d3',hairStyle:'short',scale:1};
export function createHero(overrides={}){return makeCharacter({...BASE,name:'Milo — Hero',hair:'#29232a',hairHi:'#403642',hairStyle:'quiff',expression:'hopeful',top:'#283c54',hood:'#3f586e',pants:'#3a475e',pantsHi:'#6b7b87',shoe:'#e9b73c',shoeDark:'#c69424',...overrides});}
export function createIvy(overrides={}){return makeCharacter({...BASE,name:'Ivy — Little cousin',skin:'#deaa83',blush:'#c98270',hair:'#62412d',hairHi:'#885638',brow:'#64412d',hairStyle:'buns',expression:'delighted',freckles:true,style:'overalls',top:'#e79aaf',hood:'#da778f',pants:'#4d8399',pantsHi:'#77a7b4',hem:'#325d75',shirt:'#f6ede3',trim:'#f8d6da',accent:'#efcb7f',shoe:'#cf6c96',shoeDark:'#b75076',sole:'#fff4ed',hairClip:true,scale:.84,...overrides});}
export function createNico(overrides={}){return makeCharacter({...BASE,name:'Nico — Racer',skin:'#b87c50',blush:'#996145',iris:'#403b34',hair:'#251e20',hairHi:'#3f3231',hairStyle:'quiff',expression:'confident',style:'jacket',top:'#285790',hood:'#408fc1',hem:'#163c6a',shirt:'#e5eef5',trim:'#e7d4d1',accent:'#d86d54',pants:'#3a4960',pantsHi:'#536477',shoe:'#2d8aba',shoeDark:'#24688a',sole:'#f6eee5',scale:1.02,...overrides});}
export function createGrandma(overrides={}){return makeCharacter({...BASE,name:'Grandma — The guide',skin:'#d5a27b',blush:'#bd8a72',iris:'#5c564a',brow:'#655e5b',hair:'#a4a3a2',hairHi:'#d0c9c2',hairStyle:'bun',expression:'warm',style:'cardigan',top:'#75937a',hood:'#627f68',hem:'#4d6b58',pants:'#3b424b',pantsHi:'#54606a',shirt:'#efe2c4',trim:'#ded8bf',accent:'#d9b67d',shoe:'#735849',shoeDark:'#583f35',sole:'#d4c6b2',skirt:'#736c8c',glasses:'#7a5e47',earring:'#e2bf80',scale:1.02,...overrides});}
export function createLila(overrides={}){return makeCharacter({...BASE,name:'Lila — Wall walker',skin:'#9b6144',blush:'#85523b',iris:'#493044',hair:'#74382b',hairHi:'#a35337',brow:'#5d302a',hairStyle:'braid',expression:'resolute',style:'jacket',top:'#b06481',hood:'#d18ba0',hem:'#854761',shirt:'#f7d9bb',trim:'#f6d7c9',accent:'#e0a04f',pants:'#525978',pantsHi:'#747f99',shoe:'#be6688',shoeDark:'#984761',sole:'#f7e8df',backpack:'#b8834d',scale:.98,...overrides});}
export function createJoss(overrides={}){return makeCharacter({...BASE,name:'Joss — Leaf walker',skin:'#e4b88a',blush:'#ce956f',iris:'#534b37',hair:'#87603f',hairHi:'#ab8153',hairStyle:'short',expression:'curious',freckles:true,style:'jacket',cap:'#628b57',top:'#ca9055',hood:'#e7b375',hem:'#986b45',shirt:'#e8dbc9',trim:'#f1d6af',accent:'#82ac6c',pants:'#526e63',pantsHi:'#7b9381',shoe:'#9eaa61',shoeDark:'#758c4d',sole:'#ede4ce',backpack:'#6b8055',scale:.98,...overrides});}
