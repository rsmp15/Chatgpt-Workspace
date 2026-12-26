import {dancerFace} from './components/dancer-face.mjs';
import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import * as T from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {speechMouthShapes} from './components/mouth-motion.mjs';import {applyShape,applyMaterialTints} from './components/character-fit-transform.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));const out=process.env.FRAME_CHARACTER_OUTPUT||path.join(root,'models','roblox-style');await fs.mkdir(out,{recursive:true});const refinementProfiles=process.env.FRAME_CHARACTER_SKIP_SHAPE==='1'?{}:JSON.parse(await fs.readFile(path.join(root,'components','character-refinement-profiles.json'),'utf8')).characters;
if(!globalThis.FileReader)globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(x=>{this.result=x;this.onloadend?.();this.onload?.()})}readAsDataURL(b){b.arrayBuffer().then(x=>{this.result='data:'+b.type+';base64,'+Buffer.from(x).toString('base64');this.onloadend?.();this.onload?.()})}};
const matCache=new Map();function M(c,r=.63,metal=0){const k=[c,r,metal].join(':');if(!matCache.has(k))matCache.set(k,new T.MeshStandardMaterial({color:c,roughness:r,metalness:metal}));return matCache.get(k)}
function mesh(p,n,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);p.add(o);return o}
function box(p,n,w,h,d,m,x=0,y=0,z=0,r=.025){return mesh(p,n,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,x,y,z)}
function ell(p,n,x,y,z,sx,sy,sz,m){const o=mesh(p,n,new T.SphereGeometry(1,16,10),m,x,y,z);o.scale.set(sx,sy,sz);return o}
function joint(p,n,x,y,z){const o=new T.Group();o.name=n;o.position.set(x,y,z);p.add(o);return o}
function tube(p,n,pts,r,m){return mesh(p,n,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),12,r,8,false),m)}
function taper(p,n,a,b,r1,r2,m){let v=new T.Vector3(...b).sub(new T.Vector3(...a));let o=mesh(p,n,new T.CylinderGeometry(r2,r1,v.length(),7),m,...new T.Vector3(...a).addScaledVector(v,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
const paintedIds=new Set(['varsity-npc','plaid-npc','bacon-npc','crown-npc','silver-dancer','battle-dummy','street-avatar','frost-boss','classic-builder']);
function paintFront(o,id,role){if(!o?.geometry?.groups||o.geometry.groups.length!==6)return;const base=o.material,paint=new T.MeshStandardMaterial({name:'paint-'+id+'-'+role,color:0xffffff,roughness:.73}),wrap=new T.MeshStandardMaterial({name:'paint-'+id+'-'+role+'-wrap',color:0xffffff,roughness:.76});o.material=[wrap,wrap,wrap,wrap,paint,wrap]}
function taperBox(o,topScale,bottomScale,h){const pos=o.geometry.attributes.position;for(let i=0;i<pos.count;i++){let f=T.MathUtils.lerp(bottomScale,topScale,T.MathUtils.clamp(pos.getY(i)/h+.5,0,1));pos.setX(i,pos.getX(i)*f)}pos.needsUpdate=true;o.geometry.computeVertexNormals()}
const cfgs=[
{id:'varsity-npc',name:'Varsity NPC',type:'r15',skin:'#e6ad71',top:'#114e38',pants:'#17261e',hair:'#382417',hairStyle:'quiff',outfit:'jersey',glasses:true,ref:'7315192066'},
{id:'plaid-npc',name:'Plaid Human NPC',type:'r6',skin:'#c5a17c',top:'#99948c',pants:'#927c5a',hair:'#31231c',hairStyle:'spikes',outfit:'plaid',ref:'2128423326'},
{id:'bacon-npc',name:'Brown Fringe NPC',type:'r15',skin:'#d3d5d7',top:'#252728',pants:'#26322c',hair:'#6a3619',hairStyle:'bacon',outfit:'jacket',ref:'7732869964'},
{id:'crown-npc',name:'Crowned Winter NPC',type:'r6',skin:'#d9d8d6',top:'#a41b26',pants:'#191718',hair:'#e8ddd2',hairStyle:'crown',outfit:'knit',ref:'18979845290'},
{id:'silver-dancer',name:'Silver-haired Dancer',type:'r15',skin:'#e2ddd9',top:'#16191d',pants:'#1d1f25',hair:'#e2e4e7',hairStyle:'long',outfit:'suit',ref:'15244528687'},
{id:'battle-dummy',name:'Silver-haired Fighter NPC',type:'r6',skin:'#b78456',top:'#344155',pants:'#263345',hair:'#a9adb6',hairStyle:'silver',outfit:'tactical',ref:'99366607079990'},
{id:'street-avatar',name:'Black Cap Street NPC',type:'r15',skin:'#a8a8a9',top:'#25262b',pants:'#242930',hair:'#212125',hairStyle:'cap',outfit:'street',ref:'11815461200'},
{id:'frost-boss',name:'Frost Guardian',type:'r6',skin:'#183348',top:'#274c77',pants:'#243a58',hair:'#1b3e60',hairStyle:'frost',outfit:'armor',ref:'12128443490'},
{id:'classic-builder',name:'Classic Yellow Builder',type:'r6',skin:'#f4cb28',top:'#eae9df',pants:'#235cc2',hair:'#54341d',hairStyle:'quiff',outfit:'builder',ref:'1188261229'},
{id:'classic-green',name:'Classic Green NPC',type:'r6',skin:'#f7d03e',top:'#247b3c',pants:'#2562b7',hair:'#1a1a1c',hairStyle:'none',outfit:'plain',ref:'18469360208'},
{id:'classic-red',name:'Classic Red NPC',type:'r6',skin:'#f1c531',top:'#b92e34',pants:'#282e48',hair:'#502b1e',hairStyle:'spikes',outfit:'plain',ref:'18469360208'},
{id:'classic-blue',name:'Classic Blue NPC',type:'r6',skin:'#e5dfd2',top:'#2472c7',pants:'#323c42',hair:'#22222a',hairStyle:'cap',outfit:'plain',ref:'18469360208'}];
function make(c){const R=new T.Group();R.name='Avatar';const body=joint(R,'Body',0,0,0),torso=joint(body,'Torso',0,1.55,0),head=joint(torso,'Head',0,c.id==='varsity-npc'?.47:.43,0);
const r15=c.type==='r15',skin=M(c.skin),top=M(c.top),pants=M(c.pants),hair=M(c.hair,.57),black=M('#202024'),white=M('#e7e8ed'),trim=M('#657078'),accent=M('#b2bcc6');
skin.name='skin-'+c.id;top.name='top-'+c.id;pants.name='pants-'+c.id;hair.name='hair-'+c.id;
const bacon=c.id==='bacon-npc',torsoW=bacon?.86:c.id==='varsity-npc'?.88:r15?.84:.9,torsoH=bacon?.99:.83,depth=r15?.48:.48;
const torsoShell=box(torso,'TorsoShell',torsoW,torsoH,depth,top,0,0,0,r15?.09:.035);if(r15){taperBox(torsoShell,bacon?1.11:c.id==='varsity-npc'?1.16:1.08,.86,torsoH);if(c.id==='varsity-npc'){const v=torsoShell.geometry.attributes.position;for(let i=0;i<v.count;i++){let y=v.getY(i),f=1+.12*Math.exp(-(((y-.13)/.22)**2))-.06*Math.exp(-(((y+.29)/.16)**2));v.setZ(i,v.getZ(i)*f);}v.needsUpdate=true;torsoShell.geometry.computeVertexNormals();}}mesh(torso,'Neck',new T.CylinderGeometry(.205,.225,.10,20),skin,0,.445,0);if(r15&&!bacon)box(body,'Waist',.64,.22,.43,pants,0,1.07,0,.035);
box(head,'HeadShell',c.id==='bacon-npc'?.57:r15?.70:.68,r15?.68:.69,c.id==='bacon-npc'?.60:r15?.65:.66,bacon?M('#aeb0b2'):skin,0,.37,0,r15?.15:.145);
const fz=.334,eyeY=.43;const face=joint(head,'Face',0,0,0),mouth=joint(face,'Mouth',0,.27,fz+.012);
if(c.id==='silver-dancer'){for(const s of [-1,1]){box(face,'Eye',.093,.105,.018,black,s*.135,eyeY,fz,.013);box(face,'UpperLash',.12,.022,.022,black,s*.135,eyeY+.05,fz,.008);box(face,'Brow',.11,.02,.01,M('#85868b'),s*.135,eyeY+.115,fz,.005)}tube(mouth,'SmallSmile',[[-.063,0,0],[0,-.015,0],[.063,.005,0]],.011,black);}
else if(c.outfit==='armor'){for(const s of [-1,1])box(face,'GlowingEye',.12,.049,.03,M('#9af4ff',.25),s*.145,eyeY,fz+.015,.01);}
else{for(const s of [-1,1]){ell(face,'Eye',s*.135,eyeY,fz,.034,.056,.015,black);if(c.id==='plaid-npc')tube(face,'Brow',[[s*.10,.54,fz],[s*.16,.548,fz],[s*.19,.535,fz]],.014,black)}tube(mouth,'Smile',[[-.105,.036,0],[-.07,-.015,0],[0,-.035,0],[.07,-.02,0],[.11,.035,0]],.015,black);}
if(c.id==='bacon-npc'){for(const o of [...face.children])if(o.name==='Eye')face.remove(o);mouth.clear();tube(mouth,'Classic smile',[[-.105,.045,0],[-.065,-.015,0],[0,-.032,0],[.065,-.01,0],[.11,.05,0]],.013,black);}
if(c.id==='battle-dummy'){for(const o of [...face.children])if(o.name==='Eye'||o.name==='Brow')face.remove(o);mouth.clear();for(const side of [-1,1]){box(face,'Narrowed eye',.111,.041,.017,M('#e2dfd5'),side*.14,.432,fz+.008,.006);box(face,'Narrow pupil',.022,.039,.021,black,side*.14,.43,fz+.015,.004);tube(face,'Stern lid',[[side*.20,.456,fz+.018],[side*.12,.473,fz+.02],[side*.08,.459,fz+.018]],.013,black);}tube(mouth,'Crooked smirk',[[-.115,.01,0],[-.025,.001,0],[.065,.02,0],[.133,.045,0]],.012,black);tube(face,'Cheek crease',[[.145,.26,fz],[.18,.30,fz],[.19,.36,fz]],.011,M('#5f472e'));}
if(c.id==='classic-builder'){for(const o of [...face.children])if(o.name==='Eye'||o.name==='Brow')face.remove(o);mouth.clear();for(const side of [-1,1]){ell(face,'White eye',side*.125,.44,fz+.012,.071,.055,.019,white);ell(face,'Upward pupil',side*.125+.020,.458,fz+.03,.031,.036,.012,black);tube(face,'Eye outline',[[side*.20,.403,fz+.015],[side*.07,.403,fz+.015],[side*.065,.45,fz+.015]],.01,black)}ell(mouth,'Open smile',0,-.025,.004,.188,.104,.018,M('#3b1b14'));ell(mouth,'Pink tongue',0,-.070,.016,.115,.045,.009,M('#d96b8c'));box(mouth,'Upper tooth',.25,.022,.017,M('#eee2dd'),0,.048,.011,.004);}
if(c.outfit==='knit'){for(const side of [-1,1]){const lens=mesh(face,'Round winter glasses',new T.TorusGeometry(.079,.013,8,18),M('#222426'),side*.135,.43,fz+.023);box(face,'White brow',.115,.03,.027,white,side*.135,.535,fz+.02,.006);}box(face,'GlassesBridge',.085,.02,.025,M('#232326'),0,.43,fz+.023,.004);ell(face,'White mustache',-.055,.295,fz+.016,.065,.026,.018,white);ell(face,'White mustache',.055,.295,fz+.016,.065,.026,.018,white);}
if(c.glasses){for(const s of [-1,1]){ell(face,'Sunglasses',s*.155,.43,fz+.018,.128,.095,.035,M('#3b2b5f',.18,.22));tube(face,'EyewearRim',[[s*.06,.43,fz+.04],[s*.075,.51,fz+.04],[s*.16,.53,fz+.04],[s*.25,.48,fz+.04],[s*.25,.4,fz+.04],[s*.15,.355,fz+.04],[s*.06,.43,fz+.04]],.014,M('#d9a568',.25,.4))}box(face,'Bridge',.12,.026,.032,M('#c6a070'),0,.44,fz+.035)}
const armWidth=bacon?.32:r15?.30:.39,armsX=torsoW/2+armWidth/2+(bacon?-.035:c.id==='varsity-npc'?-.058:c.id==='street-avatar'?-.015:.012);
for(const [side,sgn] of [['Left',1],['Right',-1]]){let a=joint(torso,side+'Arm',sgn*(armsX+.015)-(bacon&&sgn<0?-.046:0),bacon?(sgn<0?.38:.46):.32,0);if(r15){a.rotation.set(bacon&&sgn<0?.10:0,0,sgn*(bacon?(sgn<0?.3277:.23):.10));const sleeve=box(a,'UpperSleeve',armWidth,bacon?.48:.37,bacon?.38:.36,top,0,bacon?-.214:-.19,0,bacon?.043:.095);taperBox(sleeve,bacon?1.18:1.1,.88,bacon?.48:.37);let fore=joint(a,side+'Elbow',0,bacon?-.46:-.37,0);const lower=box(fore,'Forearm',armWidth-.03,bacon?.44:.34,bacon?.32:.30,skin,0,bacon?-.21:-.17,0,bacon?.055:.095);taperBox(lower,1.12,bacon?.86:.82,bacon?.44:.34);if(['suit','street'].includes(c.outfit))box(fore,'OuterSleeve',armWidth-.02,.26,.33,top,0,-.12,0,.072);let hand=joint(fore,side+'Hand',0,bacon?-.43:-.35,0);box(hand,'Palm',bacon?.25:.20,bacon?.17:.15,bacon?.24:.20,skin,0,-.025,-.018,.059);const grip=mesh(hand,'Classic C-shaped fingers',new T.TorusGeometry(bacon?.126:.087,bacon?.055:.044,10,24,Math.PI*1.62),skin,0,bacon?-.13:-.12,.045);grip.rotation.z=sgn*.6+Math.PI*.12;ell(hand,'Thumb',sgn*(bacon?.115:.09),-.065,.065,.043,.065,.043,skin);}
else{box(a,'BlockArm',armWidth,.78,.47,skin,0,-.36,0,.018);box(a,'BlockSleeve',armWidth+.01,c.outfit==='builder'?.63:.48,.48,top,0,-.17,0,.018);if(['armor','tactical','knit'].includes(c.outfit))box(a,'ArmCuff',armWidth+.018,.12,.49,trim,0,-.62,0,.014);}
let leg=joint(body,side+'Leg',sgn*(bacon?.19:r15?.203:.233),1.08,0);let lw=bacon?.335:r15?.36:.44;
if(r15){box(leg,'Thigh',lw,c.id==='bacon-npc'?.51:.48,.42,pants,0,-.24,0,c.id==='bacon-npc'?.035:.065);let shin=joint(leg,side+'Knee',0,-.46,0);box(shin,'Shin',lw-.02,c.id==='bacon-npc'?.44:.39,.38,pants,0,-.20,0,c.id==='bacon-npc'?.035:.065);let foot=joint(shin,side+'Foot',0,-.39,0);box(foot,'Sneaker',lw+.015,.17,c.id==='bacon-npc'?.47:.54,M('#24282b'),0,-.052,.06,.078);if(c.outfit==='jacket'||c.outfit==='jersey'||c.outfit==='street')ell(foot,'Rounded shoe toe',0,-.065,c.id==='bacon-npc'?.250:.235,lw*.49,bacon?.11:.085,bacon?.16:.14,c.outfit==='jacket'?M('#c7c8c9'):M('#dddcd8'));box(foot,'Sole',lw+.012,.034,c.id==='bacon-npc'?.49:.55,M('#e0dfd9'),0,-.14,.067,.016);if(c.outfit==='street')box(foot,'RedShoeAccent',lw+.024,.034,.541,M('#a63438'),0,-.115,.067,.012);}else{box(leg,'BlockLeg',lw,1.0,.47,pants,0,-.5,0,.012);if(c.outfit==='builder')box(leg,'YellowShoe',lw,.17,.48,skin,0,-.92,0,.018);if(c.outfit==='armor')box(leg,'IceShin',lw+.012,.37,.48,M('#345a84'),0,-.70,.01,.018);}
}
const front=depth/2+.015;
function stripe(y,h,col){box(torso,'ClothStripe',torsoW-.035,h,.019,M(col),0,y,front,.003)}
if(c.outfit==='jersey'){stripe(.28,.035,'#e5e7d8');for(const s of [-1,1]){box(torso,'ShoulderMark',.12,.12,.017,M('#e5e7d8'),s*.25,.29,front,.003);let a=torso.getObjectByName(s===1?'LeftArm':'RightArm');box(a,'SleeveStripe',.31,.027,.02,M('#dbddd4'),0,-.25,.187,.004);}const digit=M('#e8e7dc');for(const y of [.08,-.13]){tube(torso,'JerseyEight',[[0,y+.09,front],[.093,y+.055,front],[.11,y-.02,front],[.03,y-.085,front],[-.08,y-.06,front],[-.11,y+.01,front],[0,y+.09,front]],.027,digit);}}
if(c.outfit==='plaid'){for(let i=-2;i<=2;i++)box(torso,'PlaidVertical',.018,.80,.018,M(i%2?'#646362':'#bdb2a5'),i*.165,0,front,.002);for(let i=-2;i<=2;i++)stripe(i*.15,.018,i%2?'#696a67':'#bfb7a8');box(torso,'ShirtPlacket',.07,.8,.023,M('#817c70'),0,0,front+.016,.004);for(let i=0;i<4;i++)ell(torso,'Button',0,.28-i*.15,front+.032,.017,.017,.01,M('#dedbd0'));for(const s of [-1,1])box(torso,'Pocket',.22,.18,.018,M('#8a8a81'),s*.24,.07,front+.014,.007)}
if(['jacket','suit','street'].includes(c.outfit)){const undershirt=M(c.outfit==='jacket'?'#1c5f96':c.outfit==='suit'?'#e7e5e0':'#30343b');box(torso,'ShirtInset',.26,.75,.014,undershirt,0,0,front,.006);for(const s of [-1,1]){let l=box(torso,'Lapel',.065,.40,.021,M('#33363b'),s*.18,.17,front+.012,.004);l.rotation.z=s*-.15;}if(c.outfit==='suit')box(torso,'Tie',.075,.38,.027,black,0,.10,front+.025,.006);else box(torso,'Zipper',.016,.69,.013,trim,0,-.005,front+.016,.003)}
if(c.outfit==='knit'){for(const y of [-.26,-.13,0,.13,.26]){stripe(y,.025,'#eee2de');for(let i=-3;i<=3;i++){const x=i*.104;box(torso,'KnitDiamond',.056,.056,.024,M('#e1c7bd'),x,y+.063,front+.01,.002).rotation.z=Math.PI/4}}box(torso,'Scarf',torsoW,.12,.53,M('#e0e0d6'),0,.36,0,.01)}
if(c.outfit==='tactical'){for(const s of [-1,1]){box(torso,'ArmorPanel',.36,.54,.055,M('#202b3e'),s*.225,.01,front,.018);box(torso,'Strap',.08,.65,.025,M('#6c7481'),s*.29,.04,front+.038,.003).rotation.z=-s*.11;}box(torso,'ShirtPanel',.21,.67,.025,M('#b9b8b5'),0,-.02,front+.015,.003);box(torso,'RedTrim',.16,.055,.018,M('#8f3037'),0,-.21,front+.035,.004)}
if(c.outfit==='armor'){box(torso,'Breastplate',torsoW+.07,.50,.10,M('#35597d',.45,.15),0,.1,front,.015);ell(torso,'IceCore',0,.15,front+.081,.075,.075,.034,M('#d5f9ff',.2));for(const side of [-1,1]){const arm=torso.getObjectByName(side===1?'LeftArm':'RightArm');box(arm,'ShoulderArmor',.49,.25,.57,M('#395d83',.42,.17),0,.01,0,.025);taper(arm,'Cyan shoulder crystal',[0,.13,-.01],[.03,.66,-.05],.07,.006,M('#4bd3f8',.3));taper(arm,'Cyan shoulder crystal small',[side*.14,.10,.08],[side*.17,.43,.05],.055,.005,M('#a1edff',.25));const sh=new T.Shape();let poly=[[0,.02],[.25,.02],[.57,.13],[.88,.37],[1.05,.66],[1.22,1.02],[1.35,1.33],[1.31,.94],[1.21,.75],[1.30,.80],[1.17,.62],[1.26,.66],[1.11,.46],[1.19,.52],[.98,.29],[1.06,.33],[.81,.13],[.55,.00],[.25,-.06]];sh.moveTo(side*poly[0][0],poly[0][1]);for(const v of poly.slice(1))sh.lineTo(side*v[0],v[1]);sh.closePath();const wing=mesh(torso,'Swept feather wing',new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),M('#192b3a',.68),side*.12,.23,-.36);for(let i=0;i<8;i++){const q=[side*(.22+i*.035),.18+i*.05,-.30],e=[side*(.60+i*.095),.26+i*.128,-.30];taper(torso,'Wing feather ridge',q,e,.027,.004,M('#213745'));}}}
if(c.outfit==='builder'){for(let i=0;i<4;i++)box(torso,'GraphicBar',.32-i*.04,.040,.017,M(i%2?'#1b5b93':'#c24136'),0,.21-i*.095,front,.003);ell(torso,'GraphicBadge',-.12,-.22,front,.07,.07,.025,M('#d49b28'));}
function flowStrand(n,pts,width,thickness,main,highlight){const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));const geom=new T.BufferGeometry(),verts=[],colors=[],indices=[],A=new T.Color(main),B=new T.Color(highlight);const N=24,K=16;for(let i=0;i<=N;i++){const t=i/N,q=curve.getPoint(t),tg=curve.getTangent(t),u=new T.Vector3(0,0,1).cross(tg).normalize(),v=tg.clone().cross(u).normalize(),w=(.20+.80*Math.sin(Math.PI*(.08+t*.86)))*(1-.64*Math.pow(t,3));for(let k=0;k<K;k++){const a=k*2*Math.PI/K,ridge=1+.065*Math.cos(a*5)+.028*Math.cos(a*9),x=q.clone().addScaledVector(u,Math.cos(a)*width*w*ridge).addScaledVector(v,Math.sin(a)*thickness*w);verts.push(x.x,x.y,x.z);const col=A.clone().lerp(B,Math.pow(Math.max(0,Math.cos(a-.7)),4)*.62+.055*(Math.cos(a*5)+1)+.025*(Math.cos(a*9)+1)+.035*Math.sin(i*.6+a*.5));colors.push(col.r,col.g,col.b);if(i<N){let j=i*K+k,l=i*K+(k+1)%K;indices.push(j,l,j+K,l,l+K,j+K)}}}geom.setAttribute('position',new T.Float32BufferAttribute(verts,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.setIndex(indices);geom.computeVertexNormals();return mesh(head,n,geom,new T.MeshStandardMaterial({name:'hair-strands-'+c.id,vertexColors:true,roughness:.48}));}
function hairLock(n,a,b,r1,r2){tube(head,n,[a,[(a[0]+b[0])*.5,(a[1]+b[1])*.5+.05,(a[2]+b[2])*.5+.02],b],r1,hair);ell(head,n+'Tip',...b,r2,r2*1.8,r2,hair)}
if(c.hairStyle==='cap'){ell(head,'CapCrown',0,.67,-.02,.37,.145,.36,hair);box(head,'CapVisor',.56,.055,.32,hair,0,.64,.39,.04);box(head,'CapMark',.075,.045,.016,M('#bfc4c8'),0,.73,.33,.003)}
else if(c.hairStyle==='crown'){box(head,'CrownBand',.73,.13,.68,M('#e5b544',.32,.55),0,.73,0,.02);for(let i=0;i<6;i++){let a=i*Math.PI/3;let x=.30*Math.cos(a),z=.29*Math.sin(a);taper(head,'CrownSpike',[x,.77,z],[x*1.16,1.02,z*1.16],.10,.018,M('#e0b542',.3,.5));ell(head,'CrownTip',x*1.16,1.02,z*1.16,.035,.04,.035,M('#d6a638',.3,.5))}ell(head,'CrownVelvet',0,.79,0,.29,.15,.27,M('#8c2229'));const hat=mesh(head,'Santa hat',new T.ConeGeometry(.25,.53,20),M('#941b22'),.19,.93,-.09);hat.rotation.z=-.61;ell(head,'Santa hat pompom',.43,1.12,-.08,.076,.077,.074,white);const brim=ell(head,'Santa hat trim',.20,.74,-.08,.26,.045,.23,white);brim.rotation.z=-.11;}
else if(c.hairStyle==='frost'){box(head,'Helmet',.72,.29,.72,M('#26496c',.38,.24),0,.64,0,.035);for(const s of [-1,1])taper(head,'HelmetHorn',[s*.25,.67,.01],[s*.42,1.03,-.06],.12,.014,M('#204467'));taper(head,'CenterCrest',[0,.73,.02],[0,1.06,-.03],.09,.012,M('#3e7695'));}
else if(c.hairStyle!=='none'){box(head,'HairScalp',c.hairStyle==='bacon'?.70:.74,.22,c.hairStyle==='bacon'?.58:.70,hair,0,.68,c.hairStyle==='bacon'?-.07:-.035,.112);ell(head,'CrownVolume',0,.72,-.045,.365,.15,.30,hair);
if(c.hairStyle==='bacon'){const tones=['#38230e','#4a2b12','#593415','#6b3d13','#513214'];const gold='#ab7431';
const locks=[
[[-.16,.81,-.20],[-.27,.83,.02],[-.35,.73,.21],[-.34,.55,.32],[-.31,.41,.29]],
[[-.10,.83,-.12],[-.23,.86,.10],[-.31,.77,.28],[-.28,.59,.35],[-.25,.44,.34]],
[[-.03,.84,-.16],[-.13,.86,.04],[-.15,.79,.23],[-.13,.62,.36],[-.12,.48,.36]],
[[-.12,.86,-.11],[-.02,.88,.13],[.12,.76,.30],[.16,.59,.38],[.17,.40,.36]],
[[-.05,.84,-.14],[.10,.85,.03],[.23,.76,.19],[.29,.55,.30],[.29,.36,.28]],
[[.04,.83,-.18],[.22,.81,-.02],[.34,.70,.16],[.36,.51,.22],[.34,.34,.18]]];
for(let i=0;i<locks.length;i++)flowStrand('Swept layered brown hair',locks[i],i===2?.082:.092,.073,tones[i%5],gold);
for(const side of [-1,1])for(let i=0;i<4;i++){let z=-.25+i*.13;flowStrand('Chestnut temple lock',[[side*.19,.78,z-.06],[side*.34,.74,z],[side*.37,.54,z+.025],[side*.35,.32+(i%2)*.07,z+.04]],.075,.066,tones[i%5],gold);}
flowStrand('Signature crown tuft',[[-.22,.79,-.14],[-.28,.87,-.06],[-.26,.96,.02],[-.18,.93,.11]],.058,.045,'#4a2d12','#a66a2b');
}
else if(c.hairStyle==='long'){for(let i=0;i<8;i++){let x=-.285+i*.081;flowStrand('Silver curtain fringe',[[x,.83,-.09],[x-.035,.82,.14],[x,.73,.31],[x+(i<4?-.055:.055),.49+(i%2)*.055,.37]],.073,.057,'#c5c7cd','#fcfcff');}for(const side of [-1,1])for(let i=0;i<6;i++){let z=-.26+i*.092,xx=side*(.26+i*.012);flowStrand('Sculpted long flowing silver hair',[[xx,.80,z-.03],[side*.42,.61,z],[side*.37,.13,z+.02],[side*.45,-.38,z+.05],[side*(.32+i*.021),-.84+(i%3)*.09,z+.095]],.105,.079,i%2?'#bebfc7':'#e8e8ea','#ffffff');}for(const side of [-1,1])for(let i=0;i<3;i++){let z=-.31+i*.09;flowStrand('Back silver waves',[[side*.20,.74,z],[side*.28,.3,z-.07],[side*.28,-.22,z-.09],[side*.35,-.68,z]],.115,.09,'#d4d5db','#f4f4f7');}}
else if(['spikes','silver'].includes(c.hairStyle)){for(let i=0;i<13;i++){let a=i*2.399;let x=.27*Math.cos(a),z=.25*Math.sin(a);taper(head,'HairSpike',[x*.5,.63,z*.5],[x*1.5,.8+.14*(i%3)/2,z*1.55],.11,.008,hair);}for(let i=0;i<7;i++){let x=-.29+i*.095;flowStrand('Jagged fringe',[[x,.84,-.03],[x-.04,.80,.17],[x+.02,.69,.32],[x+(i>4?.08:-.02),.42+(i%3)*.02,.37]],.072,.046,c.hairStyle==='silver'&&i>=5?'#913332':c.hair,c.hairStyle==='silver'?(i>=5?'#c34e48':'#e4e6e9'):'#876039')}}
else{for(let i=0;i<8;i++){let x=-.26+i*.075;flowStrand('Swept raised hair',[[x,.70,-.24],[x-.08,.87,-.05],[x-.03,.90,.14],[x+.10,.72,.30],[x+.17,.58,.29]],.09,.074,c.hair,'#79533a');}for(let i=0;i<3;i++)flowStrand('Quiff layers',[[-.22+i*.11,.78,-.02],[-.18+i*.11,.95,.03],[.06+i*.12,.85,.22],[.27+i*.045,.61,.22]],.08,.07,c.hair,'#79533a');}}
if(c.hairStyle==='long'){for(const side of [-1,1]){for(let i=0;i<4;i++){const wave=ell(head,'Sculpted hair ribbon volume',side*(.28+.014*i),.68+.025*i,-.02+i*.045,.18,.12,.14,M(i%2?'#d2d4d7':'#eaebef',.5));wave.rotation.z=side*.34;}}tube(head,'Heart-shaped silver hairclip',[[.20,.59,.40],[.15,.65,.40],[.15,.70,.40],[.19,.71,.40],[.23,.67,.40],[.27,.70,.40],[.30,.66,.40],[.20,.59,.40]],.013,M('#f6f6fb',.22,.25));}
if(c.outfit==='armor'){const hand=torso.getObjectByName('RightArm'),prop=joint(hand,'Decorative ice accessory',-.04,-.65,.10);prop.rotation.z=-.72;const teal=M('#124f56',.34,.22);box(prop,'Ornamental ice core',.08,1.42,.055,teal,0,-.73,0,.012);taper(prop,'Ornamental ice tip',[0,-1.42,0],[0,-1.67,0],.055,.001,M('#2794a0',.32));for(const side of [-1,1]){taper(prop,'Fantastical hooked ornament',[side*.04,-.10,0],[side*.23,.13,0],.07,.008,teal);taper(prop,'Fantastical guard',[0,-.16,0],[side*.29,-.37,0],.055,.004,teal);}box(prop,'Decorative handle',.09,.24,.09,M('#162b30'),0,.02,0,.025);}
if(c.outfit==='knit'){const red=M('#b7292c'),cream=M('#e5e2d8');box(torso,'WrappedScarf',.86,.16,.55,red,0,.39,.005,.025);for(const sgn of [-1,1]){const scarf=box(torso,'Hanging scarf',.18,.51,.057,red,sgn*.12,.11,front+.038,.018);for(let k=0;k<4;k++)box(torso,'Scarf cream band',.184,.047,.015,cream,sgn*.12,.28-k*.12,front+.073,.005);for(let k=0;k<5;k++)box(torso,'Scarf fringe',.017,.043,.022,cream,sgn*.12-.07+k*.035,-.166,front+.056,.003);}}
if(paintedIds.has(c.id)){const keep=new Set(['TorsoShell','Neck','Swept feather wing','Wing feather ridge','Breastplate','IceCore','WrappedScarf','Hanging scarf','Scarf cream band','Scarf fringe']);for(const o of [...torso.children])if(o.isMesh&&!keep.has(o.name))torso.remove(o);paintFront(torsoShell,c.id,'torso');if(c.outfit==='armor')paintFront(torso.getObjectByName('Breastplate'),c.id,'torso');for(const side of ['Left','Right']){const a=torso.getObjectByName(side+'Arm');for(const n of ['UpperSleeve','OuterSleeve','BlockSleeve'])paintFront(a.getObjectByName(n),c.id,'arm');const leg=body.getObjectByName(side+'Leg');for(const n of ['BlockLeg','Thigh','Shin'])paintFront(leg.getObjectByName(n),c.id,side==='Left'?'legL':'legR')}}
// Reference-based component refinement: independently modeled hair, accessories, and garment forms.
const removeHead=(test)=>{for(const o of [...head.children])if(test(o.name))head.remove(o);};
const isOriginalHair=n=>/HairScalp|CrownVolume|HairSpike|Jagged fringe|Swept raised hair|Quiff layers/.test(n);
const scalp=(w=.72,h=.19,d=.67,col=c.hair)=>{box(head,'Sculpted scalp',w,h,d,M(col,.55),0,.665,-.018,.09);ell(head,'Rounded crown foundation',0,.72,-.045,w*.48,.115,d*.46,M(col,.54));};
if(c.id==='plaid-npc'){
 removeHead(isOriginalHair);scalp(.70,.18,.66,'#292419');let tones=['#30271a','#3f3323','#4f3f2a','#5a4832','#3b3021'];
 // Broad swept side-part, with staggered raised ridges and low temple strands.
 for(let i=0;i<6;i++){let t=i/5;flowStrand('Left swept layered quiff',[[.11+.03*t,.76,-.24+t*.035],[.025,.87,-.05+t*.05],[-.17-.06*t,.83,.13+t*.055],[-.32-.015*t,.73,.24+t*.035],[-.31,.60+.05*t,.30]],.095+.02*(1-t),.073,tones[i%tones.length],'#9b7d4d');}for(let i=0;i<5;i++){let t=i/4;flowStrand('Right side-part wave',[[.04,.78,-.20+t*.035],[.14,.88,-.06+t*.045],[.29+.035*t,.80,.10+t*.045],[.36,.73,.22+t*.035],[.32,.59+.055*t,.29]],.094,.071,tones[(i+2)%tones.length],'#8d7046');}for(let i=0;i<3;i++){let x=-.16+i*.10;flowStrand('Deep crown fold',[[x,.70,-.30],[x+.025,.85,-.16],[x+.09,.84,.03],[x+.06,.72,.20]],.09,.071,tones[i],'#8b704a');}
 for(const s of [-1,1])for(let i=0;i<3;i++)flowStrand('Tapered temple comb',[[s*.25,.76,-.17+i*.12],[s*.34,.72,-.11+i*.12],[s*.355,.60,-.10+i*.12],[s*.34,.46,-.07+i*.12]],.065,.060,'#34291a','#5a472e');
 for(const o of [...face.children])if(o.name==='Brow'||o.name==='Eye')face.remove(o);mouth.clear();
 for(const s of [-1,1]){ell(face,'Soft oval eye',s*.125,.456,fz,.032,.060,.014,black);tube(face,'Arched brow',[[s*.20,.53,fz+.005],[s*.14,.557,fz+.006],[s*.075,.53,fz+.005]],.011,M('#33291e'));}
 tube(mouth,'Quiet asymmetric mouth',[[-.13,.027,0],[-.08,.005,0],[-.025,.024,0],[.03,.007,0],[.09,-.008,0],[.13,.012,0]],.012,M('#30261c'));tube(mouth,'Subtle lower lip',[[-.045,-.036,0],[0,-.048,0],[.035,-.035,0]],.009,M('#785c40'));
 // Shorts cuffs expose a little skin at the bottom.
 for(const side of ['Left','Right']){const leg=body.getObjectByName(side+'Leg');box(leg,'Shorts exposed skin hem',.454,.16,.485,skin,0,-.915,0,.012);const a=torso.getObjectByName(side+'Arm');const sleeve=a.getObjectByName('BlockSleeve');if(sleeve){sleeve.scale.y*=.78;sleeve.position.y+=.055;}}
}
if(c.id==='varsity-npc'){
 removeHead(isOriginalHair);scalp(.70,.19,.64,'#352014');let tones=['#301b10','#3d2315','#502a17','#603821','#4b2817'];
 for(let i=0;i<8;i++){let x=-.29+i*.078,peak=.82+.19*Math.exp(-((i-1.7)**2)/3.3);flowStrand('Sculpted brushed quiff',[[x,.64,.31],[x-.07,.75,.32],[x-.10,peak,.11],[x+.025,peak-.055,-.08],[x+.02,.69,-.29]],.095,.069,tones[i%5],'#825537');}
 for(const s of [-1,1])for(let i=0;i<3;i++)flowStrand('Quiff side taper',[[s*.22,.74,-.15+i*.10],[s*.34,.71,-.11+i*.10],[s*.35,.59,-.11+i*.10],[s*.29,.51,-.10+i*.10]],.067,.056,tones[1+i],'#795136');
 for(const o of [...face.children])if(['Sunglasses','EyewearRim','Bridge','Eye'].includes(o.name))face.remove(o);
 for(const s of [-1,1]){
 const lens=ell(face,'Oversized purple lens',s*.157,.448,fz+.047,.146,.114,.044,M('#35214e',.18,.18));
 tube(face,'Fine warm metallic eyewear rim',Array.from({length:33},(_,i)=>{let a=i*Math.PI*2/32;return[s*.157+.148*Math.cos(a),.448+.115*Math.sin(a),fz+.074]}),.009,M('#b69b5f',.22,.52));
 box(face,'Eyewear temple',.105,.022,.065,M('#b39b65',.3,.35),s*.30,.462,fz-.01,.007);
 ell(face,'Lens upper reflection',s*.157,.49,fz+.086,.106,.021,.007,M('#766488',.26,.08));
 }
 box(face,'Eyewear bridge',.070,.019,.025,M('#bd9e64',.26,.5),0,.455,fz+.064,.006);
 // Rounded transitions for the jersey sleeve and bare upper arms.
 for(const side of ['Left','Right']){const a=torso.getObjectByName(side+'Arm'),e=a.getObjectByName(side+'Elbow');const upper=a.getObjectByName('UpperSleeve');upper.scale.x*=1.12;upper.scale.z*=1.07;ell(a,'Rounded shoulder fabric join',(side==='Left'?-.04:.04),-.045,0,.165,.12,.17,top);const skinEl=e.getObjectByName('Forearm');skinEl.scale.x*=1.13;skinEl.scale.z*=1.10;ell(e,'Soft forearm volume',0,-.14,0,.153,.165,.136,skin);}
}
if(c.id==='classic-builder'){
 removeHead(isOriginalHair);scalp(.68,.17,.64,'#3b2417');let tones=['#40291d','#513424','#66432b','#38241c'];
 for(let i=0;i<7;i++){let x=-.29+i*.088;let top=.76+.055*Math.sin(i*1.6);flowStrand('Loose brushed waves',[[x+.03,.73,-.23],[x-.035,top,-.08],[x+.03,top+.035,.12],[x+.075,.72,.30],[x+.04,.65,.32]],.103,.075,tones[i%4],'#765239');}
 for(let i=0;i<5;i++){let x=-.22+i*.11;ell(head,'Wavy crown lobe',x,.76+.034*Math.sin(i*1.9),.08+(i%2)*.08,.11,.094,.135,M(tones[i%4],.5));}
}
if(c.id==='battle-dummy'){
 removeHead(isOriginalHair);scalp(.69,.13,.64,'#96969b');
 // Airy tapered layered locks, distributed over a curved scalp rather than standing straight up.
 const sil=['#a7a9b0','#c9c9d0','#e1e0e2','#b6b6be'];
 for(let i=0;i<18;i++){let a=i*Math.PI*2/18,sx=Math.cos(a),sz=Math.sin(a),reach=.43+.13*((i*7)%5)/4;let high=.64+.26*((i*3)%7)/6;flowStrand('Layered airy silver spike',[[sx*.12,.76,sz*.11],[sx*.27,.83,sz*.25],[sx*.40,.77,sz*.35],[sx*reach,high,sz*(reach-.04)]],.072,.048,sil[i%4],'#f5f4f6');}
 for(let i=0;i<10;i++){let x=-.34+i*.073,red=i>=7;flowStrand('Side-swept angular fringe',[[x-.07,.79,-.12],[x-.045,.87,.055],[x+.045,.72,.30],[x+.065,.49+(i%3)*.035,.355]],.070,.049,red?'#8d393b':sil[i%4],red?'#c46561':'#ededf0');}
 for(const s of [-1,1])for(let i=0;i<3;i++)flowStrand('Airy side lock',[[s*.21,.73,-.10+i*.12],[s*.35,.68,-.03+i*.12],[s*.43,.53,-.015+i*.12]],.057,.039,sil[i%4],'#dddddf');
}
if(c.id==='silver-dancer'){
 const silver=['#aeb1b6','#d3d5d9','#ececee','#f5f5f7'];
 // Wide flowing side crown and thicker S-curved front ribbons.
 for(let i=0;i<8;i++){let x=-.29+i*.082;flowStrand('Lustrous crown wave',[[x*.6,.81,-.22],[x,.86,-.08],[x*1.22,.84,.13],[x*1.48,.73,.28],[x*1.40,.56,.32]],.112,.083,silver[i%4],'#ffffff');}
 for(const s of [-1,1]){for(let i=0;i<3;i++){flowStrand('Wide swept side wave',[[s*.15,.79,.06],[s*.39,.80,.17],[s*(.49+i*.019),.68,.23],[s*.39,.46,.23]],.105,.082,silver[(i+1)%4],'#ffffff');}
 flowStrand('Long silver front ribbon',[[s*.31,.6,.32],[s*.34,.13,.33],[s*.43,-.39,.33],[s*.49,-.72,.28],[s*.32,-.86,.26]],.125,.084,'#d8d9dc','#ffffff');
 flowStrand('Fine silver ribbon highlight',[[s*.29,.63,.37],[s*.32,.13,.42],[s*.42,-.33,.40],[s*.45,-.7,.35]],.054,.038,'#ececef','#ffffff');}
 mouth.clear();tube(mouth,'Small serene mouth',[[-.044,-.002,0],[0,-.011,0],[.043,0,0]],.009,M('#5f6165'));
}
if(c.id==='street-avatar'){
 removeHead(n=>/CapCrown|CapVisor|CapMark/.test(n));const capMat=M('#202022',.52);
 ell(head,'Curved cap shell',0,.71,-.03,.356,.174,.34,capMat);
 const brim=box(head,'Sculpted curved visor',.60,.043,.32,capMat,0,.64,.358,.022);const v=brim.geometry.attributes.position;for(let i=0;i<v.count;i++){let x=v.getX(i),z=v.getZ(i);v.setY(i,v.getY(i)-.035*(x/.30)**2*(.65+.35*(z/.17+1)/2));}v.needsUpdate=true;brim.geometry.computeVertexNormals();
 for(let j=0;j<6;j++)box(head,'Neutral cap stitching',-.0+.024,.018,.012,M('#ceced0',.65),-.075+j*.030,.755,.308,.002);
 const collar=mesh(torso,'Blue crew neckline',new T.TorusGeometry(.165,.028,10,32),M('#3b9dc7',.6),0,.422,.02);collar.rotation.x=Math.PI/2;
}
if(c.id==='crown-npc'){
 for(const o of head.children){if(o.name==='CrownSpike'){o.scale.y*=1.20;o.position.y+=.012;}if(o.name==='Santa hat'){o.scale.multiplyScalar(.74);o.position.x+=.10;o.position.z-=.12;}if(o.name==='Santa hat pompom'){o.position.x+=.06;o.position.z-=.12;}}
 for(const side of ['Left','Right']){const arm=torso.getObjectByName(side+'Arm');const cuff=arm.getObjectByName('ArmCuff');if(cuff)arm.remove(cuff);const sleeve=arm.getObjectByName('BlockSleeve');sleeve.scale.y=1.45;sleeve.position.y=-.31;}
}
if(c.id==='frost-boss'){
 for(const o of [...torso.children])if(/Swept feather wing|Wing feather ridge/.test(o.name))torso.remove(o);
 // Broad overlapping ornamental feather surfaces, with curved layered ridges.
 function feather(s,start,end,width,color){const a=new T.Vector3(...start),b=new T.Vector3(...end),d=b.clone().sub(a),u=new T.Vector3(-d.y,d.x,0).normalize(),mid=a.clone().lerp(b,.52).addScaledVector(u,s*.06);const curve=new T.QuadraticBezierCurve3(a,mid,b),verts=[],idx=[],N=13;for(let i=0;i<=N;i++){let t=i/N,pos=curve.getPoint(t),w=width*Math.pow(Math.sin(Math.PI*t),.68)*(1-.32*t),edge=u.clone().multiplyScalar(w);for(const j of [-1,0,1]){const p=pos.clone().addScaledVector(edge,j);p.z+=j===0?.025*Math.sin(Math.PI*t):0;verts.push(...p.toArray());}if(i<N){let k=i*3;idx.push(k,k+1,k+3,k+1,k+4,k+3,k+1,k+2,k+4,k+2,k+5,k+4)}}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();let m=new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.72});mesh(torso,'Sculpted overlapping dark feather',g,m);}
 for(const s of [-1,1]){
  for(let i=0;i<15;i++){let f=i/14,x=.66+.94*Math.sin(f*Math.PI*.58)+(i%2?.025:-.035),y=.29+1.36*Math.pow(f,.87)+(i%2?.04:-.025);let start=[s*(.26+.34*f),.20+.30*f,-.36-.055*f],end=[s*x,y,-.37-.05*f];feather(s,start,end,.095+.042*f,i%3?'#152633':'#344653');}
  for(let i=0;i<7;i++){let f=i/6;feather(s,[s*(.30+.15*f),.22+.13*f,-.35],[s*(1.04+.46*f),.47+.62*f+(i%2?.04:-.02),-.38],.090,i%2?'#172934':'#253846');}
  for(let i=0;i<8;i++){let f=i/7;feather(s,[s*(.24+.18*f),.2+.05*f,-.31],[s*(.52+.51*f),.35+.61*f,-.33],.125,'#1b2d3b');}
 }
 const prop=torso.getObjectByName('Decorative ice accessory');if(prop){prop.scale.y*=1.45;prop.rotation.z=-.91;}
}




// Additional cell-guided detail pass: distinctive crown/eyewear/scarf and armored face silhouette.
if(c.id==='crown-npc'){
 removeHead(n=>/CrownBand|CrownSpike|CrownTip|CrownVelvet/.test(n));
 const gold=M('#c5a03b',.31,.66),brightGold=M('#e3bc58',.24,.55);
 mesh(head,'Open crown circlet',new T.CylinderGeometry(.368,.335,.13,16,1,true),gold,0,.745,0);
 for(let i=0;i<7;i++){let a=i*2*Math.PI/7,x=Math.cos(a)*.34,z=Math.sin(a)*.34,h=.32+(i%3)*.032;const crest=mesh(head,'Tall golden crest',new T.ConeGeometry(.113,h,4),gold,x,.805+h*.36,z);crest.rotation.z=-Math.cos(a)*.21;crest.rotation.x=Math.sin(a)*.21;ell(head,'Golden spherical finial',x*1.09,.80+h,z*1.09,.035,.035,.035,brightGold);
 const diamond=box(head,'Crown dark diamond inlay',.058,.058,.012,M('#68501c',.5,.3),x*1.035,.749,z*1.035,.004);diamond.rotation.y=Math.PI/2-a;diamond.rotation.z=Math.PI/4;}
 for(const o of [...face.children])if(/Round winter glasses|White brow|GlassesBridge|White mustache|Eye/.test(o.name))face.remove(o);mouth.clear();tube(mouth,'Concealed smile',[[-.078,.005,0],[0,-.013,0],[.07,.008,0]],.009,M('#363535'));for(const sg of [-1,1]){let x=sg*.123;box(face,'Chunky dark eyewear frame',.242,.205,.086,M('#1b1b1b',.43),x,.449,fz+.038,.045);ell(face,'White protruding eyewear lens',x,.449,fz+.091,.111,.090,.052,M('#fafaf5',.36));ell(face,'Large dark pupil',x-sg*.019,.445,fz+.135,.043,.051,.018,M('#25252b',.2));}
 box(face,'Eyewear bridge',.068,.035,.036,M('#1c1c1e',.45),0,.449,fz+.055,.01);
 for(const o of [...torso.children])if(/WrappedScarf|Hanging scarf|Scarf cream band|Scarf fringe/.test(o.name))torso.remove(o);
 const red=M('#ad2b31',.78),cream=M('#e6ded1',.78);
 for(let i=0;i<14;i++){let a=i*Math.PI*2/14,b=(i+1)*Math.PI*2/14;let pts=Array.from({length:6},(_,j)=>{let t=a+(b-a)*j/5;return[.325*Math.cos(t),.655+.065*Math.sin(t),.305*Math.sin(t)];});tube(torso,'Striped wrapped scarf segment',pts,.101,i%2?cream:red);}
 for(const sg of [-1,1]){let x=sg*.13;const end=box(torso,'Broad hanging scarf tail',.228,.64,.065,red,x,.18,front+.065,.018);end.rotation.z=sg*.045;for(let j=0;j<4;j++){const band=box(torso,'Broad cream scarf stripe',.231,.059,.073,cream,x,.43-j*.15,front+.066,.009);band.rotation.z=sg*.045;}for(let j=0;j<7;j++)box(torso,'Scarf thread fringe',.017,.057,.018,cream,x-.099+j*.032,-.16,front+.069,.004);}
}
if(c.id==='frost-boss'){
 removeHead(n=>/Helmet|CenterCrest/.test(n));for(const o of [...face.children])if(o.name.startsWith('GlowingEye'))face.remove(o);
 const navy=M('#1b3045',.51,.12),panel=M('#2b455f',.45,.2),dark=M('#122333',.53),groove=M('#111f2b',.57);
 const helmet=mesh(head,'Sculpted faceted arctic helmet',new T.IcosahedronGeometry(.37,2),panel,0,.49,.0);helmet.scale.set(.91,1.10,.92);
 box(head,'Rounded faceted lower visor',.49,.34,.43,dark,0,.27,.11,.105);
 for(const sg of [-1,1]){const a=[sg*.20,.65,-.045],b=[sg*.31,.88,-.075],d=[sg*.40,1.16,-.105];taper(head,'Sweeping upper helmet horn',a,b,.104,.065,navy);taper(head,'Tapered upper helmet horn',b,d,.065,.006,navy);
  tube(head,'Hand-modeled helmet panel seam',[[sg*.08,.80,.16],[sg*.17,.68,.263],[sg*.135,.55,.32],[sg*.26,.47,.25]],.009,groove);
  tube(head,'Upper carved plate seam',[[sg*.26,.66,.18],[sg*.20,.58,.29],[sg*.29,.51,.24]],.009,groove);
  const eyeShape=new T.Shape();eyeShape.moveTo(sg*.045,.43);eyeShape.lineTo(sg*.186,.463);eyeShape.lineTo(sg*.16,.382);eyeShape.lineTo(sg*.071,.379);eyeShape.closePath();mesh(face,'Angled luminous visor eye',new T.ShapeGeometry(eyeShape),new T.MeshBasicMaterial({color:'#e7ffff',side:T.DoubleSide}),0,0,.365);
 }
 taper(head,'Tall central arctic crest',[0,.73,.07],[0,1.04,.047],.105,.012,navy);
 tube(head,'Forehead carved seam',[[0,.82,.15],[.025,.65,.32],[0,.59,.35],[-.025,.65,.32],[0,.82,.15]],.009,groove);
 for(const side of ['Left','Right']){const arm=torso.getObjectByName(side+'Arm');ell(arm,'Rounded shoulder armor cap',0,.092,0,.255,.125,.255,M('#3f5e86',.43,.2));}
 for(const o of [...torso.children])if(o.name==='IceCore')torso.remove(o);
 mesh(torso,'Luminous hexagonal chest plate',new T.CircleGeometry(.093,6),new T.MeshBasicMaterial({color:'#eaffff',side:T.DoubleSide}),0,.11,front+.10);
 const prop=torso.getObjectByName('Decorative ice accessory');if(prop){prop.scale.y*=1.17;prop.rotation.z=-.90;}
}


// Separate resting mouth and speech cavity; closed rest shape is never replaced in the reference pose.
const mouthRest=joint(mouth,'MouthRest',0,0,0);for(const o of [...mouth.children])if(o!==mouthRest)mouthRest.add(o);
const mouthSpeech=joint(mouth,'MouthSpeech',0,0,.008);mouthSpeech.scale.setScalar(.001);
if(c.outfit==='armor'){
 // The closed helmet conceals speech; the lower visor vent moves subtly instead.
 ell(mouthSpeech,'Animated dark visor vent',0,0,0,.082,.022,.012,M('#122837',.45));
}else{
 const w=c.id==='classic-builder'?.146:c.id==='silver-dancer'?.080:.112;
 ell(mouthSpeech,'Speech mouth cavity',0,-.005,0,w,.075,.019,M('#211819',.63));
 ell(mouthSpeech,'Speech upper teeth',0,.036,.014,w*.83,.019,.012,M('#f2efde',.47));
 ell(mouthSpeech,'Speech tongue',0,-.045,.017,w*.65,.025,.014,M('#c96870',.6));
}

applyShape(R,refinementProfiles['rstyle-'+c.id]?.shape||{});const adjustment=refinementProfiles['rstyle-'+c.id]?.pixelAdjustment;if(adjustment)applyShape(R,adjustment);applyMaterialTints(R,refinementProfiles['rstyle-'+c.id]?.tints||{});if(c.id==='silver-dancer'&&refinementProfiles['rstyle-silver-dancer'])dancerFace(R,refinementProfiles['rstyle-silver-dancer']);
const clips=[];function poseTrack(n,times,angles){const v=[];for(const p of angles)v.push(...new T.Quaternion().setFromEuler(new T.Euler(...p)).toArray());return new T.QuaternionKeyframeTrack(n+'.quaternion',times,v)}
const R3=(x=0,y=0,z=0)=>[x,y,z];function move(name,d,poses,bounce=0){const ts=[0,d/4,d/2,3*d/4,d],tr=[];for(const [n,angles] of Object.entries(poses)){if(R.getObjectByName(n))tr.push(poseTrack(n,ts,angles));}const p=[];for(const y of [0,bounce,0,bounce,0])p.push(0,y,0);tr.push(new T.VectorKeyframeTrack('Body.position',ts,p));clips.push(new T.AnimationClip(name,d,tr));}
const swing=(a,phase=1)=>[R3(a*phase),R3(),R3(-a*phase),R3(),R3(a*phase)];const bend=a=>[R3(),R3(a),R3(),R3(a),R3()];
move('Idle',2.4,{Head:[R3(0,-.08),R3(.025,0),R3(0,.08),R3(-.025,0),R3(0,-.08)],LeftArm:[R3(0,0,bacon?.23:.09),R3(0,0,bacon?.245:.115),R3(0,0,bacon?.23:.09),R3(0,0,bacon?.22:.075),R3(0,0,bacon?.23:.09)],RightArm:[R3(bacon?.1:0,0,bacon?-.3277:-.09),R3(bacon?.11:0,0,bacon?-.34:-.115),R3(bacon?.1:0,0,bacon?-.3277:-.09),R3(bacon?.09:0,0,bacon?-.315:-.075),R3(bacon?.1:0,0,bacon?-.3277:-.09)]},.015);
for(const [n,t,a,b] of [['Walk',1.05,.48,.035],['Run',.66,.92,.09],['Dash',.40,1.18,.12]])move(n,t,{LeftArm:swing(a,-1),RightArm:swing(a,1),LeftLeg:swing(a,1),RightLeg:swing(a,-1),LeftKnee:bend(.33),RightKnee:bend(.33),LeftElbow:bend(-.25),RightElbow:bend(-.25)},b);
move('Talk',1.6,{Head:[R3(0,-.08),R3(.09,.08),R3(-.05,-.06),R3(.06,.04),R3(0,-.08)],LeftArm:[R3(),R3(-.44,0,.38),R3(-.21,0,.22),R3(-.4,0,.31),R3()],RightArm:[R3(),R3(-.11,0,-.12),R3(-.43,0,-.40),R3(-.16,0,-.20),R3()]},.012);
let talk=clips.at(-1);const mouthKeys=speechMouthShapes(talk.duration);talk.tracks.push(new T.VectorKeyframeTrack('MouthSpeech.scale',mouthKeys.times,mouthKeys.speech.flat()),new T.VectorKeyframeTrack('MouthRest.scale',mouthKeys.times,mouthKeys.rest.flat()));
move('Dance',1.6,{Head:[R3(0,0,.10),R3(0,0,-.09),R3(0,0,.10),R3(0,0,-.09),R3(0,0,.10)],LeftArm:[R3(-.4,0,.9),R3(-.9,0,.5),R3(.2,0,1.2),R3(-.9,0,.5),R3(-.4,0,.9)],RightArm:[R3(.2,0,-1.2),R3(-.9,0,-.5),R3(-.4,0,-.9),R3(-.9,0,-.5),R3(.2,0,-1.2)],LeftLeg:swing(.24),RightLeg:swing(.24,-1)},.08);
move('Jump',.9,{LeftArm:[R3(),R3(-1.4,0,.2),R3(-1.4,0,.2),R3(-.7,0,.1),R3()],RightArm:[R3(),R3(-1.4,0,-.2),R3(-1.4,0,-.2),R3(-.7,0,-.1),R3()],LeftLeg:[R3(),R3(-.3),R3(.3),R3(-.25),R3()],RightLeg:[R3(),R3(-.3),R3(.3),R3(-.25),R3()]},0);clips.at(-1).tracks.find(t=>t.name==='Body.position').values.set([0,0,0,0,.4,0,0,.68,0,0,.4,0,0,0,0]);
R.updateMatrixWorld(true);return {R,clips};}
const only=process.argv[2];const records=[];for(const c of cfgs.filter(x=>!only||x.id===only)){const {R,clips}=make(c),exporter=new GLTFExporter(),buf=Buffer.from(await exporter.parseAsync(R,{binary:true,animations:clips,onlyVisible:true}));const filename=c.id+'.glb';await fs.writeFile(path.join(out,filename),buf);const data=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString().trim());if(data.animations.length!==7)throw Error(c.id+' missing clips');let meshes=0,tri=0;R.traverse(o=>{if(o.isMesh){meshes++;tri+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3}});const size=new T.Box3().setFromObject(R).getSize(new T.Vector3());const loaded=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');if(loaded.animations.length!==7||!loaded.scene.getObjectByName('LeftArm'))throw Error('Roundtrip '+c.id);const mix=new T.AnimationMixer(loaded.scene);mix.clipAction(loaded.animations.find(x=>x.name==='Walk')).play();mix.update(.2);if(Math.abs(loaded.scene.getObjectByName('LeftLeg').rotation.x)<.01)throw Error('Walk did not animate '+c.id);
records.push({id:'rstyle-'+c.id,category:'characters',name:c.name,path:'models/roblox-style/'+filename,source:'roblox-style-originals.mjs',sourceName:'Roblox-style originals',desc:'Original '+c.type.toUpperCase()+'-style articulated character, independently modeled from the provided Creator Store thumbnail; seven motion clips.',tags:['roblox-style',c.type,c.outfit,'animated'],referenceId:c.ref,referenceImage:'/components/roblox-style-references/'+c.ref+'.png',sourceUrl:'https://create.roblox.com/store/asset/'+c.ref,meshes,triangles:Math.round(tri),instances:0,dimensions:size.toArray().map(v=>+v.toFixed(3)),bytes:buf.length,gltfNodes:data.nodes.length,gltfMeshes:data.meshes.length,extensions:data.extensionsUsed||[],animations:loaded.animations.map(x=>({name:x.name})),speechMouth:{clips:['Talk','Mocap Talk'],type:'Procedural mouth shapes, not audio-aligned'},referenceFit:refinementProfiles['rstyle-'+c.id]?.verified||{status:'No individually verified reference metric'},license:'Original Frame Studio'});console.log(c.name,buf.length,loaded.animations.length);}
let merged=records;if(only){const prior=JSON.parse(await fs.readFile(path.join(out,'manifest.json'),'utf8'));merged=prior.assets.map(a=>records.find(x=>x.id===a.id)||a)}await fs.writeFile(path.join(out,'manifest.json'),JSON.stringify({source:'Original independent meshes and procedural motion. Creator Store thumbnails used as visual references only; no Roblox binary assets downloaded.',assets:merged},null,2));

