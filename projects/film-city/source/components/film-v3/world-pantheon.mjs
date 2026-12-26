/** PANTHEON OF THE FIRST LIGHT. Original celestial elemental realm, authored Three.js scene. */
import * as T from 'three';
import {createRockyCliff,createHangingIvy} from '../terrain-aaa.js';
import {createMarbleStatue,createCeremonialFlag} from '../architecture-aaa.js';
import {createGodRays,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';
const P=Math.PI,Q=P*2,V=(...a)=>new T.Vector3(...a),M=(color,roughness=.8,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
const lerp=(a,b,t)=>a+(b-a)*t;
function rng(seed){return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function hash(x,y){let s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function noise(x,y){const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,U=u*u*(3-2*u),W=v*v*(3-2*v);return lerp(lerp(hash(a,b),hash(a+1,b),U),lerp(hash(a,b+1),hash(a+1,b+1),U),W)}
function fbm(x,y){let f=0,a=.55;for(let i=0;i<5;i++){f+=a*noise(x,y);x=x*2.12+4.1;y=y*2.03-3.8;a*=.5}return f}
function stoneMap(){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=c.height=384;const g=c.getContext('2d'),d=g.createImageData(384,384);for(let y=0;y<384;y++)for(let x=0;x<384;x++){const n=fbm(x/88,y/58),v=Math.pow(Math.max(0,Math.sin(x*.047+y*.037+7*n)),26),k=216+(n-.5)*48-v*66,i=(y*384+x)*4;d.data.set([k,k+3,k+7,255],i)}g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function mesh(g,m,n,p=[0,0,0],r=[0,0,0],shadow=true){const a=new T.Mesh(g,m);a.name=n;a.position.set(...p);a.rotation.set(...r);a.castShadow=a.receiveShadow=shadow;return a}
function arcSeg(radius,width,depth,start,end){const s=new T.Shape(),n=40;for(let i=0;i<=n;i++){const a=lerp(start,end,i/n),x=Math.cos(a)*radius,y=Math.sin(a)*radius;i?s.lineTo(x,y):s.moveTo(x,y)}for(let i=n;i>=0;i--){const a=lerp(start,end,i/n);s.lineTo(Math.cos(a)*(radius+width),Math.sin(a)*(radius+width))}s.closePath();const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelThickness:.04,bevelSize:.04,bevelSegments:1});g.translate(0,0,-depth/2);return g}
function ringG(r,w=.06){return new T.TorusGeometry(r,w,10,84)}
function profileGeo(r,pts){return new T.LatheGeometry(pts.map(([a,y])=>new T.Vector2(a*r,y)),32)}
function createDeityRig({name,x=0,y=0,zz=0,yaw=0,skin,cloth,trim,gem,hair,kind='sun',scale=1,phase=0}){
  const dark=M(0x1a2937,.74,.15),silver=M(0x9ab9c9,.4,.65),eyeDark=M(0x172437,.64),white=M(0xf8f4e8,.52);hair=hair||M(0x273b46,.72);
  const root=new T.Group();root.name=name+' / articulated original elemental keeper';root.position.set(x,y,zz);root.rotation.y=yaw;root.scale.setScalar(scale);
  function group(parent,n,p){const g=new T.Group();g.name=n;g.position.set(...p);parent.add(g);return g}
  function body(parent,n,m,xx,yy,zz,w,h,d,rot=[0,0,0]){let q=mesh(new T.BoxGeometry(w,h,d),m,n,[xx,yy,zz],rot);parent.add(q);return q}
  function round(parent,n,m,p,s){const q=mesh(new T.SphereGeometry(1,16,12),m,n,p);q.scale.set(...s);parent.add(q);return q}
  const torso=group(root,'Chest pivot',[0,1.14,0]);body(torso,'Tailored woven cuirass',cloth,0,.42,0,1.12,.97,.62);body(torso,'Front scarf panel',trim,0,.54,.336,.81,.16,.075);body(torso,'Waist belt',trim,0,-.015,0,1.17,.17,.67);body(torso,'Long tabard',cloth,0,-.42,.16,.74,.65,.38);const brooch=round(torso,'Elemental insignia',gem,[0,.49,.394],[.12,.14,.05]);body(torso,'Back cape',cloth,0,.16,-.39,1.0,1.42,.13,[.14,0,0]);body(torso,'Cape embroidered hem',trim,0,-.55,-.48,1.05,.11,.072);
  const head=group(torso,'Head pivot',[0,1.08,0]);body(head,'Rounded block face',skin,0,.22,0,.80,.73,.70);body(head,'Hair crown',hair,0,.60,-.015,.87,.20,.76);body(head,'Hair sides',hair,-.39,.34,-.10,.09,.46,.63);body(head,'Hair sides',hair,.39,.34,-.10,.09,.46,.63);body(head,'Hair rear',hair,0,.31,-.36,.80,.57,.16);
  for(const k of [-1,1]){body(head,'Eye whites',white,k*.18,.30,.357,.20,.115,.035);body(head,'Pupils',eyeDark,k*.17,.292,.384,.077,.091,.027);body(head,'Eyebrows',hair,k*.18,.408,.367,.23,.038,.034,[0,0,k*.10]);body(head,'Ears',skin,k*.43,.18,0,.12,.22,.22)}
  const mouth=body(head,'Animated speaking mouth',eyeDark,0,.088,.368,.21,.047,.035);
  body(head,'Nose',skin,0,.21,.38,.105,.115,.13);body(head,'Circlet',trim,0,.62,0,.94,.10,.80);if(kind==='sun'){for(let i=-2;i<=2;i++){const q=mesh(new T.ConeGeometry(.10,.23+(.18-Math.abs(i)*.07),4),trim,[].join(''),[i*.185,.77,.35]);q.name='Solar corona point';head.add(q)}}if(kind==='moon'){const q=mesh(new T.TorusGeometry(.17,.045,8,28,P*1.5),silver,'Crescent headpiece',[0,.84,.4],[0,0,.6]);head.add(q)}if(kind==='storm'){for(const s of [-1,1])body(head,'Angular storm crest',silver,s*.30,.82,0,.15,.30,.16,[0,0,-s*.36])}
  const arms=[],legs=[];for(const s of [-1,1]){const shoulder=group(torso,s<0?'Left shoulder':'Right shoulder',[s*.70,.81,0]);body(shoulder,'Shoulder mantle',trim,0,-.095,0,.45,.30,.55);body(shoulder,'Upper sleeve',cloth,0,-.33,0,.38,.46,.43);const elbow=group(shoulder,'Elbow',[0,-.56,0]);body(elbow,'Bracer',trim,0,-.20,0,.35,.34,.39);body(elbow,'Palm',skin,0,-.43,0,.33,.28,.35);arms.push({shoulder,elbow,s});const hip=group(root,'Hip pivot',[s*.30,.95,0]);body(hip,'Woven trousers',cloth,0,-.21,0,.43,.48,.47);const knee=group(hip,'Knee',[0,-.43,0]);body(knee,'Legging',cloth,0,-.19,0,.40,.41,.42);body(knee,'Gold boot cuff',trim,0,-.30,0,.43,.11,.47);body(knee,'Boot',dark,0,-.47,.085,.46,.22,.62);legs.push({hip,knee,s})}
  // Layered embroidery and individually articulated ornament detail.
  const accent=M(kind==='moon'?0x7abbd1:kind==='storm'?0x93c7ed:kind==='garden'?0xa9bd72:0xe7a066,.65,.12);
  const under=M(0x34404c,.84,0),lip=M(0x774f49,.66),iris=M(kind==='moon'?0x74a8c8:kind==='storm'?0x548fbe:kind==='garden'?0x668a49:0x9f723b,.52);
  for(const s of [-1,1]){
    round(head,'Iris ring',iris,[s*.17,.294,.392],[.055,.077,.014]);round(head,'Deep pupil',eyeDark,[s*.17,.294,.405],[.032,.049,.008]);round(head,'Eye catchlight',white,[s*.17-.014,.321,.407],[.015,.017,.009]);
    body(head,'Upper eyelid',skin,s*.18,.358,.385,.19,.026,.037,[0,0,s*.03]);round(head,'Ear pendant bead',gem,[s*.461,.115,.03],[.050,.062,.038]);round(head,'Ear ancient gold stud',trim,[s*.462,.172,.03],[.035,.035,.035]);
    body(torso,'Layered diagonal sash',accent,s*.23,.43,.375,.18,.78,.046,[0,0,s*.30]);body(torso,'Brocade trim strip',trim,s*.43,.37,.354,.065,.74,.036);body(torso,'Embroidered tabard edging',trim,s*.30,-.41,.37,.05,.61,.04);
    const a=arms[s===-1?0:1];round(a.shoulder,'Shoulder padded joint',under,[0,-.245,0],[.196,.18,.207]);round(a.elbow,'Elbow leather hinge',under,[0,.01,0],[.177,.14,.184]);body(a.elbow,'Raised bracelet border',trim,0,-.34,.005,.392,.07,.42);body(a.elbow,'Palm thumb block',skin,s*.142,-.43,.12,.11,.21,.19);
    const l=legs[s===-1?0:1];round(l.knee,'Rounded knee articulation',under,[0,.014,0],[.197,.16,.209]);body(l.knee,'Boot engraved front',accent,0,-.38,.26,.28,.12,.06);
    for(let k=0;k<3;k++)round(head,'Hair sculpted fringe',hair,[s*(.22+k*.065),.55-k*.018,.30],[.093,.09,.075]);
  }
  body(head,'Soft lower lip',lip,0,.049,.389,.20,.024,.026);body(torso,'Neck collar trim',trim,0,.91,.29,.63,.12,.085);for(let k=-3;k<=3;k++){const x=k*.085;round(torso,'Beaded collar',gem,[x,.82+.11*Math.abs(x),.367],[.042,.048,.026])}
  for(let i=0;i<6;i++){body(torso,'Gold hem embroidery',trim,(i-2.5)*.104,-.67,.37,.051,.083,.033,[0,0,P/4]);round(head,'Circlet inlaid jewel',i%2?accent:gem,[(i-2.5)*.137,.643,.405],[.043,.047,.026])}
  const prop=group(root,'Floating elemental ornament',[.95,1.43,.75]);round(prop,'Elemental crystal sphere',gem,[0,0,0],[.19,.19,.19]);prop.add(mesh(ringG(.40,.025),trim,'Ornamental orbit',[0,0,0],[P/2,0,0]));
  return {root,torso,head,arms,legs,mouth,prop,baseY:y,phase};
 }
function build(ctx){
 const r=ctx.rand||Math.random,anim={wings:[],deities:[],orbits:[],water:[],rays:[]};ctx.pantheon=anim;
 const map=stoneMap(),basalt=M(0x39454f,.87,0,{map}),limestone=M(0xd5cbb4,.79,0,{map}),porphyry=M(0x576f72,.71,0,{map}),dark=M(0x1a2937,.74,.15),copper=M(0xbf9152,.41,.58),bronze=M(0x725c40,.58,.52),silver=M(0x9ab9c9,.4,.65),night=M(0x172e45,.62,.13),gold=M(0xedb75f,.56,.35),terracotta=M(0x8a5c4d,.82),leaf=M(0x43634a,.91),flower=M(0xe9b4cc,.8),grass=M(0x4e6956,.96),soil=M(0x525a4c,.94),water=M(0x3f91b4,.31,.24,{emissive:0x134b65,emissiveIntensity:.22}),glow=new T.MeshBasicMaterial({color:0xffcd8d}),moonGlow=new T.MeshBasicMaterial({color:0xb7e7ff}),stormGlow=new T.MeshBasicMaterial({color:0x8cbfff}),goldGlow=M(0xd9a345,.39,.1,{emissive:0xf6a83b,emissiveIntensity:.45});
 const groups=new Map(),cache=new Map(),batches=new Map(),temp=new T.Object3D(),cube=new T.BoxGeometry(1,1,1),orb=new T.IcosahedronGeometry(1,2),smallOrb=new T.IcosahedronGeometry(1,0),cy=new T.CylinderGeometry(1,1,1,32);
 function zone(z){if(!groups.has(z)){const a=new T.Group();a.name='Pantheon / '+z;ctx.add(a,z);groups.set(z,a)}return groups.get(z)}
 function inst(z,g,m,n,x,y,zz,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,sh=true){const k=z+g.uuid+m.uuid+sh;let b=batches.get(k);if(!b){b={z,g,m,n,sh,list:[]};batches.set(k,b)}temp.position.set(x,y,zz);temp.rotation.set(rx,ry,rz);temp.scale.set(sx,sy,sz);temp.updateMatrix();b.list.push(temp.matrix.clone())}
 function add(z,g,m,n,p,rot=[0,0,0],sh=true){const a=mesh(g,m,n,p,rot,sh);zone(z).add(a);return a}
 function box(z,m,n,x,y,zz,w,h,d,ry=0){inst(z,cube,m,n,x,y,zz,w,h,d,0,ry)}
 function sphere(z,m,n,x,y,zz,a,b=a,c=a,sh=true){inst(z,orb,m,n,x,y,zz,a,b,c,0,0,0,sh)}
 function cyl(z,m,n,x,y,zz,rad,h,ry=0){inst(z,cy,m,n,x,y,zz,rad,h,rad,0,ry)}
 function ring(z,m,n,x,y,zz,rad,width=.06,rot=[0,0,0]){return add(z,ringG(rad,width),m,n,[x,y,zz],rot)}
 function line(z,m,n,a,b,w=.12,d=w){let A=V(...a),B=V(...b),p=A.clone().lerp(B,.5),o=add(z,new T.BoxGeometry(w,A.distanceTo(B),d),m,n,p.toArray());o.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize());return o}
 function asset(slug,x,y,z,size,o={}){ctx.asset(slug,x,y,z,{size,fit:o.fit||'height',lod:o.lod||'lod2',yaw:o.yaw||0,zone:o.zone||'common',shadow:o.shadow!==false,name:o.name||slug})}
 function pillar(z,x,y,zz,h=7,rad=.54,accent=copper){const base=.55,body=h-.96;box(z,basalt,'Square column plinth',x,y+.17,zz,rad*2.6,.34,rad*2.6);cyl(z,accent,'Gilded base fillet',x,y+.39,zz,rad*1.25,.12);const g=profileGeo(rad,[[.94,0],[1.07,.28],[.91,.47],[.90,body-.45],[1.05,body-.13],[.92,body]]);add(z,g,porphyry,'Fluted jade stone column',[x,y+base,zz]);for(let i=0;i<12;i++){const a=i*Q/12;inst(z,cy,limestone,'Pale narrow fluting',x+Math.cos(a)*rad*.86,y+base+body/2,zz+Math.sin(a)*rad*.86,.041,body*.87,.041)}
 cyl(z,accent,'Carved acanthus capital',x,y+h-.32,zz,rad*1.31,.22);for(let i=0;i<8;i++){let a=i*Q/8;inst(z,orb,accent,'Capital leaf',x+rad*.96*Math.cos(a),y+h-.56,zz+rad*.96*Math.sin(a),.16,.32,.15,0,a)}box(z,limestone,'Carved square abacus',x,y+h-.085,zz,rad*2.75,.19,rad*2.75)}
 function arch(z,x,y,zz,R,sy=.63,rot=0,accent=copper){const depth=.69;for(let i=0;i<12;i++){const g=arcSeg(R,sy,depth,i*P/12+.008,(i+1)*P/12-.008),a=add(z,g,i%3?limestone:accent,'Carved radial arch voussoir',[x,y,zz],[0,rot,0]);}add(z,arcSeg(R+sy+.03,.08,depth+.04,0,P),accent,'Continuous copper rim',[x,y,zz],[0,rot,0])}
 function lamp(z,x,y,zz,c=glow){cyl(z,basalt,'Octagonal lamp shaft',x,y+.7,zz,.14,1.4);box(z,copper,'Lighting plinth',x,y+1.43,zz,.5,.18,.5);sphere(z,c,'Celestial lamp',x,y+1.67,zz,.24,.25,.24,false);box(z,copper,'Lamp canopy',x,y+1.98,zz,.55,.09,.55);for(let i=0;i<4;i++){const a=P/4+i*P/2;line(z,bronze,'Fine lamp cage',[x+.2*Math.cos(a),y+1.48,zz+.2*Math.sin(a)],[x+.2*Math.cos(a),y+1.94,zz+.2*Math.sin(a)],.04)}}
 function platform(z,x,y,zz,rx,rz,seed){const n=88,depth=15+Math.min(rx,rz)*.25,pp=[],cols=[],idx=[];for(let j=0;j<=16;j++){const h=j/16,rad=1.03-.60*h;for(let i=0;i<=n;i++){const a=i*Q/n,rough=fbm(Math.cos(a)*5+seed,Math.sin(a)*5+h*4),skirt=rad*(.86+.26*rough);pp.push(x+rx*Math.cos(a)*skirt,y-depth*h,zz+rz*Math.sin(a)*skirt);const c=new T.Color().setRGB(.15+rough*.15,.19+rough*.18,.22+rough*.16);cols.push(...c.toArray());if(j<16&&i<n){let k=j*(n+1)+i;idx.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pp,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setIndex(idx);g.computeVertexNormals();add(z,g,M(0xffffff,.98,0,{vertexColors:true,side:T.DoubleSide}),'Deep eroded celestial plateau',[0,0,0]);
 const top=new T.CircleGeometry(1,96),q=add(z,top,porphyry,'Plateau stone top',[x,y-.045,zz],[-P/2,0,0]);q.scale.set(rx*.93,rz*.93,1);const edge=ring(z,copper,'Plateau engraved edge',x,y+.03,zz,1,.008,[-P/2,0,0]);edge.scale.set(rx*.895,rz*.895,1)}
 function floor(z,x,y,zz,w,d,m=limestone){box(z,m,'Inlaid flooring',x,y-.08,zz,w,.16,d);for(let a=-w/2+1;a<w/2;a+=2)box(z,bronze,'Copper transverse floor seam',x+a,y+.006,zz,.025,.015,d);for(let b=-d/2+1;b<d/2;b+=2)box(z,bronze,'Copper longitudinal floor seam',x,y+.006,zz+b,w,.015,.025)}
 function bridge(z,a,b,w=4.3){let A=V(...a),B=V(...b),len=A.distanceTo(B),D=B.clone().sub(A).normalize(),R=V(-D.z,0,D.x),n=Math.ceil(len/2);for(let i=0;i<n;i++){let U=A.clone().lerp(B,(i+.5)/n);const yaw=Math.atan2(D.x,D.z);box(z,limestone,'Suspended travertine bridge voussoir',U.x,U.y-.25,U.z,w,.53,len/n+.04,yaw);for(const s of [-1,1]){const p=U.clone().addScaledVector(R,s*(w*.5-.12));box(z,basalt,'Bridge stone balustrade',p.x,p.y+.62,p.z,.20,.48,.23,yaw);if(i%2===0)box(z,copper,'Balustrade copper cap',p.x,p.y+.97,p.z,.34,.13,.34,yaw)}}for(const s of [-1,1]){const C=A.clone().addScaledVector(R,s*(w*.5-.12)).add(V(0,1.03,0)),E=B.clone().addScaledVector(R,s*(w*.5-.12)).add(V(0,1.03,0));line(z,copper,'Continuous bridge handrail',C.toArray(),E.toArray(),.12,.15)}}
 const palace='palace',solar='sun-throne',forge='storm-forge',luna='lunar-observatory',garden='celestial-garden',village='heavenly-village',shrine='shrine-bridge';
 // Celestial sea and diffuse polar mist, continuous to the camera far plane.
 const seaMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0}},vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:'varying vec3 wp;uniform float time;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);}float f(vec2 p){float a=.53,k=0.;for(int i=0;i<5;i++){k+=a*n(p);p=p*2.07+9.;a*=.5;}return k;}void main(){float k=f(wp.xz*.041+time*.009);vec3 c=mix(vec3(.27,.39,.52),vec3(.81,.79,.73),smoothstep(.12,.8,k));float d=length(wp.xz-cameraPosition.xz);c=mix(c,vec3(.67,.70,.75),smoothstep(100.,650.,d));gl_FragColor=vec4(c,1.);}'});
 add('common',new T.CircleGeometry(1550,100),seaMat,'Infinite silver cloud ocean',[0,-26,0],[-P/2,0,0],false);anim.water.push(seaMat);
 const hazeMat=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:'varying vec3 wp;void main(){vec3 d=normalize(wp-cameraPosition);float a=1.-smoothstep(.006,.18,d.y);vec3 c=mix(vec3(.67,.70,.75),vec3(.78,.76,.74),smoothstep(.005,.17,d.y));gl_FragColor=vec4(c,a);}'});const haze=add('common',new T.SphereGeometry(1300,72,36),hazeMat,'Soft silver atmospheric horizon',[0,0,0],[0,0,0],false);haze.renderOrder=-3;
 // Large naturally ridged islands and slate outcroppings around the luminous sea.
 platform(palace,0,0,0,32,27,91);platform(forge,40,1.4,-12,20,18,923);platform(luna,-40,2,-15,21,20,45);platform(garden,-42,0,33,25,16,63);platform(village,-2,-.2,-44,25,18,84);platform(shrine,37,0,31,20,16,77);
 const cliff=createRockyCliff({seed:231,cell:.26}),rock=cliff.getObjectByName('SDF polygonized rock face');
 if(rock)for(const [x,y,z,s,a] of [[-29,-11,4,2.1,-P/2],[27,-10,-5,1.75,P/2],[38,-7,-27,1.4,P],[58,-9,-12,1.6,P/2],[-55,-6,-9,1.5,-P/2],[-50,-8,38,1.75,0],[44,-9,39,1.5,0],[-11,-10,-57,1.65,P]]){const o=rock.clone();o.position.set(x,y,z);o.scale.set(s,s*1.05,s);o.rotation.y=a;o.name='Polygonized SDF basalt cliff face';zone('common').add(o)}
 for(let j=0;j<12;j++){const a=j*Q/12,rr=112+r()*125,sz=9+r()*12,x=Math.cos(a)*rr,z=Math.sin(a)*rr;platform('common',x,-18+r()*3,z,sz,sz*.74,112+j)}
 bridge('common',[24,0,-6],[28,1.4,-10]);bridge('common',[-25,0,-8],[-29,2,-13]);bridge('common',[-18,0,20],[-25,0,27]);bridge('common',[2,0,-23],[0,-.2,-31]);bridge(shrine,[20,0,15],[27,0,22],4.8);
 // The radiant civic pantheon: grand colonnade, elevated monumental portals and 
 // an open-air throne court protected by broad dark blue cornices.
 floor(palace,0,0,2,34,34);for(const [x,y,z] of [[0,0,13],[0,0,1],[0,0,-11]]){ring(palace,copper,'Celestial compass floor medallion',x,y+.025,z,4.3,.075,[-P/2,0,0]);ring(palace,bronze,'Inner compass band',x,y+.027,z,3.85,.04,[-P/2,0,0]);for(let i=0;i<12;i++){const a=i*Q/12;line(palace,copper,'Radiating compass mark',[x+Math.cos(a)*3.2,y+.053,z+Math.sin(a)*3.2],[x+Math.cos(a)*4.1,y+.053,z+Math.sin(a)*4.1],.045)}}
 for(const s of [-1,1])for(const z of [13,7,1,-5,-11])pillar(palace,s*11,0,z,8.7,.70);
 for(const s of [-1,1]){box(palace,basalt,'Long ceremonial entablature',s*11,9,1,2.2,.88,27.8);box(palace,copper,'Golden entablature cornice',s*11,9.52,1,2.55,.17,28.2);for(let z=-10;z<12;z+=3.1){box(palace,porphyry,'Entablature carved panel',s*11.02,8.91,z,2.23,.53,1.8)}for(const z of [12,-12]){lamp(palace,s*7,0,z);const st=createMarbleStatue({pose:s>0?'victory':'guardian'});st.position.set(s*8.3,0,z);st.scale.setScalar(.93);zone(palace).add(st)}}
 for(const x of [-11,11]){pillar(palace,x,0,16.8,9.3,.86);pillar(palace,x,0,-14.7,9.3,.86)}
 arch(palace,0,6.3,16.8,5.45,.75);arch(palace,0,6.3,-14.7,5.45,.75);for(const s of [-1,1]){pillar(palace,s*5.83,0,16.8,6.3,.63);pillar(palace,s*5.83,0,-14.7,6.3,.63)}
 // Sun throne and radiant halo visible through the entire entrance axis.
 for(let i=0;i<5;i++)box(solar,i%2?limestone:porphyry,'Sun dais tier',0,.14+i*.28,-14.0,11.5-i*1.25,.28,9-i*.85);
 const sy=1.4;box(solar,basalt,'Throne carved back panel',0,sy+2.1,-16.3,2.4,4.3,.65);box(solar,copper,'Throne golden inner backing',0,sy+2.22,-15.91,1.83,3.8,.12);box(solar,terracotta,'Velvet throne cushion',0,sy+.69,-14.85,2.15,.35,1.6);for(const s of [-1,1]){box(solar,bronze,'Carved throne side',s*1.18,sy+1,-14.85,.33,1.37,1.9);sphere(solar,gold,'Throne amber finial',s*1.18,sy+1.72,-14.05,.21)}
 const solarHalo=new T.Group();solarHalo.name='Sun throne radial aureole';solarHalo.position.set(0,6.0,-16.6);zone(solar).add(solarHalo);solarHalo.add(mesh(ringG(3.45,.16),copper,'Golden halo'));solarHalo.add(mesh(ringG(3.11,.055),M(0xdfa852,.49,.32,{emissive:0x66411a,emissiveIntensity:.10}),'Inner gold sun ring'));for(let i=0;i<24;i++){const a=i*Q/24,b=mesh(new T.ConeGeometry(.24,.88,4),gold,'Sunburst ray',[Math.cos(a)*3.9,Math.sin(a)*3.9,0],[0,0,a-P/2]);solarHalo.add(b)}
 for(const s of [-1,1]){pillar(solar,s*6.35,0,-17.1,9.0,.74);const f=createCeremonialFlag({color:0x9b4c35});f.position.set(s*4.7,0,-13.7);f.scale.setScalar(1.2);zone(solar).add(f)}
 const sunlight=new T.PointLight(0xffd0a0,16,12,2);sunlight.position.set(-4,6,-8);zone(solar).add(sunlight);const solarFill=new T.PointLight(0xffe4ca,12,11,2);solarFill.position.set(3.4,4.6,-8);zone(solar).add(solarFill);
 // East: storm forge, bronze workshop and ritual energy fountain. No weapons.
 floor(forge,40,1.4,-12,23,24,basalt);for(const x of [30,40,50])for(const zz of [-22,-3])pillar(forge,x,1.4,zz,7.6,.60,silver);
 for(const x of [30,50]){box(forge,dark,'Storm forge roof beam',x,9.12,-12.5,2,.66,21.5);box(forge,silver,'Silver storm lintel',x,9.52,-12.5,2.16,.19,22)}
 arch(forge,40,7.25,-22,5.2,.75,0,silver);arch(forge,40,7.25,-3,5.2,.75,0,silver);
 for(const s of [-1,1]){box(forge,porphyry,'Dark forge workstation',40+s*6.3,1.85,-13,4.2,.85,2.35);cyl(forge,bronze,'Work table copper bowl',40+s*6.3,2.45,-13,.95,.46);sphere(forge,stormGlow,'Workshop light crystal',40+s*6.3,2.95,-13,.35,.70,.35,false);lamp(forge,40+s*7.6,1.4,-5,stormGlow)}
 for(let i=0;i<3;i++)cyl(forge,i===2?copper:darker(i),'Circular forge basin',40,1.55+i*.29,-13,5-i*.45,.28);function darker(i){return i===0?night:dark}
 const stormCore=new T.Group();stormCore.name='Stormforge floating prismatic core';stormCore.position.set(40,5.1,-13);zone(forge).add(stormCore);stormCore.add(mesh(new T.OctahedronGeometry(1.24),stormGlow,'Luminous sky crystal'));stormCore.add(mesh(ringG(2.5,.09),silver,'Storm core gyroscope',[0,0,0],[P/2,0,0]));stormCore.add(mesh(ringG(2.3,.07),silver,'Crossing gyroscope',[0,0,0],[.4,.9,0]));anim.orbits.push({group:stormCore,speed:.34,base:5.1});const blueLight=new T.PointLight(0x6cb5ff,55,14,2);blueLight.position.set(40,5.4,-13);zone(forge).add(blueLight);
 // West: observatory with octagonal colonnade and immense armillary of the moon.
 floor(luna,-40,2,-15,24,25,night);for(let i=0;i<8;i++){const a=i*Q/8,x=-40+Math.cos(a)*9.8,z=-15+Math.sin(a)*9.8;pillar(luna,x,2,z,6.7,.55,silver);lamp(luna,x*.98-.8,2,z-1.5,moonGlow)}
 ring(luna,silver,'Lunar observatory annular cornice',-40,8.85,-15,9.8,.17,[-P/2,0,0]);ring(luna,bronze,'Astrolabe tiled floor orbit',-40,2.04,-15,8.4,.09,[-P/2,0,0]);
 for(let i=0;i<4;i++)cyl(luna,i%2?silver:basalt,'Armillary platform',-40,2.16+i*.28,-15,4.4-i*.62,.28);
 const arm=new T.Group();arm.name='Lunar armillary clock';arm.position.set(-40,7.0,-15);zone(luna).add(arm);for(let i=0;i<3;i++)arm.add(mesh(ringG(3.32-i*.22,.07),silver,'Lunar meridian',[0,0,0],[i*.64,i*.93,0]));arm.add(mesh(new T.SphereGeometry(1.36,40,28),moonGlow,'Floating pale moon'));for(let i=0;i<9;i++){const a=i*Q/9;arm.add(mesh(new T.IcosahedronGeometry(.11+i%3*.03),moonGlow,'Star marker',[Math.cos(a)*3.1,.35*Math.sin(a*2),Math.sin(a)*3.1]))}anim.orbits.push({group:arm,speed:.12,base:7});const moonLight=new T.PointLight(0x8ccfff,44,13,2);moonLight.position.set(-40,7.0,-15);zone(luna).add(moonLight);
 // South-west gardens: jade pools, flower pergolas and hanging foliage.
 floor(garden,-42,0,33,28,17,grass);for(const s of [-1,1]){const x=-42+s*7.5;box(garden,limestone,'Raised lotus pool basin',x,.2,33,6.2,.42,11.0);box(garden,water,'Blue pool surface',x,.435,33,5.62,.035,10.45);for(let i=0;i<6;i++){const zz=28+i*2.1;box(garden,porphyry,'Pool rim jade inlay',x-2.92,.47,zz,.24,.12,1.9);box(garden,porphyry,'Pool rim jade inlay',x+2.92,.47,zz,.24,.12,1.9)}for(const z of [24.8,41.2]){pillar(garden,x,0,z,4.6,.39);lamp(garden,x+s*2,0,z)}}
 for(let i=0;i<6;i++){let z=25+i*3.2;arch(garden,-42,3.8,z,2.46,.36,0,copper);for(const s of [-1,1])pillar(garden,-42+s*2.63,0,z,3.8,.28)}
 for(const [x,z] of [[-54,28],[-53,39],[-30,30],[-31,39],[-47,44],[-36,22]])asset('cherry-blossom-tree',x,0,z,6.0,{zone:garden,yaw:r()*Q});
 for(const [x,z] of [[-48,24],[-36,42],[-51,42],[-34,24]])asset('olive-tree',x,0,z,5.3,{zone:garden,yaw:r()*Q});
 for(let i=0;i<10;i++){const x=-52+i*2.3;asset('wildflower-patch',x,.05,23.1,1.4,{zone:garden,shadow:false});asset('wildflower-patch',x,.05,42.6,1.4,{zone:garden,shadow:false})}
 for(const [x,z] of [[-45,24],[-39,42],[-54,33],[-30,33]])asset('cracked-marble-bench',x,.04,z,2.3,{zone:garden,fit:'span',yaw:P/2});
 for(const s of [-1,1]){const ivy=createHangingIvy({seed:41+s,width:3.2,height:5.1,strands:14});ivy.position.set(-42+s*11.0,.1,36.2);ivy.rotation.y=s*P/2;zone(garden).add(ivy)}
 // Far north: inhabited celestial village, a connected group of seven original
 // roofed celestial houses; market square and artisan lanterns.
 floor(village,-2,-.2,-44,31,24,porphyry);
 function house(x,z,s=1,yaw=0){const y=-.2,g=new T.Group();g.name='Heavenly village house';g.position.set(x,y,z);g.rotation.y=yaw;g.scale.setScalar(s);zone(village).add(g);g.add(mesh(new T.BoxGeometry(4.3,3.5,4.2),limestone,'Stone dwelling walls',[0,1.75,0]));g.add(mesh(new T.BoxGeometry(4.75,.22,4.65),copper,'Roof eaves',[0,3.53,0]));const roofP=new T.ConeGeometry(3.35,2.65,4);roofP.rotateY(P/4);g.add(mesh(roofP,night,'Glazed blue roof',[0,4.9,0]));g.add(mesh(new T.SphereGeometry(.24,12,8),gold,'Roof finial',[0,6.28,0]));g.add(mesh(new T.BoxGeometry(1.0,2.05,.08),dark,'Open deep doorway',[0,1.06,2.13]));for(const a of [-1,1]){g.add(mesh(new T.BoxGeometry(.68,.86,.11),goldGlow,'Window pane',[a*1.43,2.15,2.13]));g.add(mesh(new T.BoxGeometry(.86,.12,.15),copper,'Carved sill',[a*1.43,1.69,2.15]))}}
 for(const [x,z,s,y] of [[-14,-38,1,0],[-14,-45,1.12,0],[-13,-52,.93,P/2],[11,-39,.90,0],[11,-47,1.14,0],[10,-55,1,P/2],[-2,-54,1.21,0]])house(x,z,s,y);
 for(const [x,z] of [[-8,-37],[5,-38],[-8,-51],[5,-51]])lamp(village,x,-.2,z);
 asset('village-well',-2,-.16,-46,2.7,{zone:village});for(const [x,z] of [[-7,-40],[5,-43],[-7,-48],[4,-50]])asset('stacked-terracotta-pots',x,-.16,z,1.05,{zone:village,yaw:r()*Q});for(const [x,z] of [[-9,-43],[7,-47]])asset('pottery-stall',x,-.16,z,3.0,{zone:village,fit:'span',yaw:P/2});for(const [x,z] of [[-17,-42],[13,-50],[-1,-58]])asset('ginkgo-tree',x,-.2,z,6.1,{zone:village,yaw:r()*Q});
 // South-east shrine: an open stepped temple at end of a sky bridge.
 floor(shrine,37,0,31,19,17);for(let i=0;i<4;i++)box(shrine,i%2?porphyry:limestone,'Shrine raised stair',37,.10+i*.18,31,12.2-i*.90,.19,11.3-i*.9);
 for(const x of [31.7,42.3])for(const z of [26.3,35.8])pillar(shrine,x,.72,z,5.65,.55);
 arch(shrine,37,4.8,26.3,4.75,.65);arch(shrine,37,4.8,35.8,4.75,.65);
 for(const x of [31.7,42.3]){box(shrine,basalt,'Shrine entablature',x,6.5,31.05,1.6,.48,12);box(shrine,copper,'Shrine copper cornice',x,6.83,31.05,1.85,.13,12.3)}
 const altarMat=M(0xc9bfae,.73,.05);cyl(shrine,basalt,'Altar platform',37,.90,33.0,3,.28);cyl(shrine,altarMat,'Clifftop altar drum',37,1.58,33.0,1.35,1.18);cyl(shrine,copper,'Altar brass crown',37,2.25,33.0,1.5,.18);
 const crystal=new T.Group();crystal.name='Shrine suspended star';crystal.position.set(37,3.75,33.0);zone(shrine).add(crystal);crystal.add(mesh(new T.OctahedronGeometry(.87),glow,'Bright star seed'));crystal.add(mesh(ringG(1.55,.07),copper,'Altar celestial orbit',[0,0,0],[P/2,0,0]));anim.orbits.push({group:crystal,speed:.25,base:3.75});
 for(const [x,z] of [[29.0,24.3],[43.8,23.7],[29,36.9],[44,37.8]])lamp(shrine,x,0,z);for(const [x,z] of [[28.6,31.4],[45.6,31.1]])asset('short-stone-lantern-on-rock',x,.03,z,1.1,{zone:shrine});for(const [x,z] of [[32.8,36.7],[41.2,36.7]])asset('marble-torso-sculpture',x,.06,z,2.0,{zone:shrine});
 // Original elemental characters. Each articulated blocky body is a separate
 // authored mesh rig; expressive eyebrows/eyes/mouth, layered regalia and
 // ornamental non-weapon props, plus procedural idle and welcome gesture.
 const ivory=M(0xf1d7b4,.63),skinUmber=M(0xa86f53,.65),skinAsh=M(0xb6ccd5,.6),darkHair=M(0x273b46,.72),eyeDark=M(0x172437,.64),white=M(0xf8f4e8,.52);
 function makeDeity(spec){const d=createDeityRig(spec);zone(spec.z).add(d.root);anim.deities.push(d);}
 const redCloth=M(0x873d45,.72),blueCloth=M(0x395c87,.69),lilac=M(0x665d8b,.72),greenCloth=M(0x527c63,.72),paleCloth=M(0xbcb7a9,.75),amberHair=M(0x683d2b,.73),cloudHair=M(0xd3d2d3,.71);
 makeDeity({name:'Solaryn the Dawn Herald',z:solar,x:0,y:1.45,zz:-12.8,skin:ivory,cloth:redCloth,trim:gold,gem:M(0xe4ad55,.42,.1,{emissive:0x9d5c19,emissiveIntensity:.13}),hair:amberHair,kind:'sun',scale:1.24});
 makeDeity({name:'Vaelor the Tempest Artisan',z:forge,x:43.25,y:1.42,zz:-10.4,yaw:-.25,skin:skinUmber,cloth:blueCloth,trim:silver,gem:stormGlow,kind:'storm',scale:1.16,phase:1.8});
 makeDeity({name:'Nymira the Moon Archivist',z:luna,x:-43,y:2.03,zz:-11.7,yaw:.17,skin:skinAsh,cloth:lilac,trim:silver,gem:moonGlow,hair:cloudHair,kind:'moon',scale:1.13,phase:3.1});
 makeDeity({name:'Florielle the Garden Weaver',z:garden,x:-42,y:.02,zz:34.9,skin:ivory,cloth:greenCloth,trim:gold,gem:glow,kind:'garden',scale:.96,phase:1.2});
 makeDeity({name:'Elyon the Star Tender',z:shrine,x:37,y:.74,zz:29.5,yaw:P,skin:skinUmber,cloth:paleCloth,trim:copper,gem:moonGlow,kind:'moon',scale:1.02,phase:4.4});
 makeDeity({name:'Cairn the Sky Cartographer',z:village,x:.65,y:-.2,zz:-41.5,skin:ivory,cloth:blueCloth,trim:copper,gem:stormGlow,kind:'storm',scale:.95,phase:5.4});
 // Crystal waterfalls from both garden pools, flowing luminous flecks and
 // soft point sprites fading at the edges, no harsh transparent cards.
 function fall(x,z,y,wide=1.4){const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{time:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float time;void main(){float s=sin(v.x*72.+sin(v.y*57.+time*4.))*sin(v.x*31.-time*.8);float k=.65+.35*s;float a=smoothstep(0.,.15,v.x)*smoothstep(0.,.15,1.-v.x)*smoothstep(0.,.18,v.y)*k;vec3 c=mix(vec3(.4,.72,.88),vec3(.95,.95,.91),k);gl_FragColor=vec4(c,a*.78);}'});add(garden,new T.PlaneGeometry(wide,15,3,12),mat,'Luminous falling water silk',[x,y-7.5,z],[0,0,0],false);anim.water.push(mat)}
 fall(-49.5,46.4,.25,1.75);fall(-34.5,46.4,.25,1.75);
 for(const [z,x,y,zz] of [[palace,-12,0,0],[palace,12,0,0],[forge,54,1.4,-14],[luna,-52,2,-16],[garden,-59,0,33],[shrine,49,0,31]]){const q=createHangingIvy({seed:77+x,width:2.8,height:4.7,strands:12});q.position.set(x,y+.5,zz);q.rotation.y=x<0?-P/2:P/2;zone(z).add(q)}
 for(const [z,a,b,str] of [[palace,[-13,12,9],[3,.3,3],.17],[solar,[-8,11,-12],[1,1,-13],.20],[forge,[31,13,-20],[43,2,-9],.12],[shrine,[28,10,24],[39,.7,33],.15]]){let q=createGodRays({origin:a,target:b,count:3,spread:.47,radius:.19,strength:str});enableAtmosphere(q);zone(z).add(q);anim.rays.push(q)}
 // Model dressing around each zone using verified local library assets.
 for(const [z,x,y,zz,slug,size,fit] of [[palace,-15,0,5,'weathered-ionic-column',5.0,'height'],[palace,15,0,5,'weathered-ionic-column',5.0,'height'],[solar,-4.4,1.1,-16,'marble-torso-sculpture',2.3,'height'],[solar,4.4,1.1,-16,'marble-torso-sculpture',2.3,'height'],[forge,34,1.4,-18,'basalt-columns',3.8,'height'],[forge,46,1.4,-18,'basalt-columns',3.8,'height'],[forge,31,1.4,-9,'cyan-crystal-shard',1.7,'height'],[forge,49,1.4,-8,'cyan-crystal-shard',1.7,'height'],[luna,-35,2,-22,'violet-crystal-cluster',1.4,'height'],[luna,-45,2,-22,'cyan-crystal-shard',1.6,'height'],[luna,-47,2,-7,'marble-bistro-table',1.25,'height'],[luna,-46.5,2.9,-7,'open-parchment-scroll',.65,'span'],[garden,-42,0,42.2,'marble-altar',1.6,'height'],[shrine,37,.75,36.0,'weathered-doric-column',4.2,'height']])asset(slug,x,y,zz,size,{zone:z,fit,lod:'lod2',yaw:r()*Q});
 const vineBlade=new T.Shape();vineBlade.moveTo(0,0);vineBlade.quadraticCurveTo(-.14,.22,0,.4);vineBlade.quadraticCurveTo(.12,.21,0,0);const bladeG=new T.ShapeGeometry(vineBlade,4);
 for(let i=0;i<1450;i++){const x=-55+r()*26,z=23+r()*21;if(Math.abs(x+42)<3||Math.abs(Math.abs(x+42)-7.5)<3.0&&z>27&&z<39)continue;const a=.4+r()*.8;inst(garden,bladeG,leaf,'Instanced garden grass and leaves',x,.045,z,a,a,a,0,r()*Q,.15-r()*.3,false);if(i%7===0){for(let j=0;j<4;j++){const t=j*Q/4;inst(garden,smallOrb,flower,'Pink blossom petals',x+.07*Math.cos(t),.30*a,z+.07*Math.sin(t),.065,.046,.06,0,t,0,false)}}}
 // Four connected, roofed celestial interior sets with furnished function,
 // practical lighting and separate editorial framing.
 platform(palace,10,0,43,9.7,12.8,104);platform(palace,-10,0,43,9.7,12.8,105);platform(forge,41,1.4,-45,18,15,106);platform(luna,-42,2,-47,17,15,107);bridge(palace,[10,0,24],[10,0,32],4.2);bridge(palace,[-10,0,24],[-10,0,32],4.2);
 bridge(forge,[40,1.4,-27],[41,1.4,-32],4.6);bridge(luna,[-40,2,-31],[-42,2,-35],4.6);
 const interiors=[{z:palace,x:10,y:0,zz:43,w:12,d:17,theme:'council'},{z:palace,x:-10,y:0,zz:43,w:12,d:17,theme:'library'},{z:forge,x:41,y:1.4,zz:-45,w:15,d:18,theme:'atelier'},{z:luna,x:-42,y:2,zz:-47,w:15,d:18,theme:'sanctuary'}];
 for(const a of interiors){const {z,x,y,zz,w,d,theme}=a,h=5.8,sideMat=theme==='atelier'?night:limestone;floor(z,x,y,zz,w,d,theme==='atelier'?porphyry:limestone);box(z,sideMat,'Roofed celestial chamber rear wall',x,y+h/2,zz-d/2,w,h,.48);
  for(const s of [-1,1]){for(const f of [-1,0,1]){const Z=zz+f*d*.31;box(z,sideMat,'Carved chamber stone dado',x+s*w/2,y+.91,Z,.52,1.82,d*.31+.18);box(z,sideMat,'Carved upper spandrel',x+s*w/2,y+4.92,Z,.52,1.75,d*.31+.18);pillar(z,x+s*(w*.5-.26),y,Z,5.8,.40);if(f!==0){box(z,porphyry,'Inset ornamental window panel',x+s*(w*.5-.12),y+3.12,Z,.14,2.60,2.8);for(const q of [-.85,-.42,0,.42,.85])box(z,copper,'Window curved tracery',x+s*(w*.5-.08),y+3.16,Z+q,.17,2.50,.04)}}}
  box(z,basalt,'Enclosed coffered chamber ceiling',x,y+h+.30,zz,w+.48,.56,d+.42);for(let j=-2;j<=2;j++){const Z=zz+j*d*.173;box(z,copper,'Ceiling carved bronze beam',x,y+h-.04,Z,w,.16,.17);for(const s of [-1,1])box(z,porphyry,'Coffered ceiling inset',x+s*w*.25,y+h-.025,Z,w*.41,.06,d*.14)}
  arch(z,x,y,zz+d/2-.1,w*.31,3.2,.0,copper);for(const s of [-1,1])box(z,sideMat,'Entrance return wall',x+s*w*.43,y+2.5,zz+d/2,.14*w,5,.60);
  for(const f of [-1,1])for(const s of [-1,1]){const lx=x+s*w*.33,lz=zz+f*d*.25;lamp(z,lx,y,lz,theme==='atelier'?stormGlow:glow);const light=new T.PointLight(theme==='atelier'?0x94cbff:0xffd4a1,14,10,2);light.position.set(lx,y+3.2,lz);zone(z).add(light);}
  for(const s of [-1,1]){asset('cracked-marble-bench',x+s*w*.37,y+.03,zz-1.5,2.3,{zone:z,fit:'span',yaw:P/2});asset('ribbed-white-vase',x+s*w*.32,y+.03,zz-d*.38,1.15,{zone:z});}
  asset('persian-wool-rug',x,y+.035,zz+.9,5.0,{zone:z,fit:'span',yaw:0});
  if(theme==='council'){asset('oak-trestle-table',x,y+.03,zz-2,5.1,{zone:z,fit:'span'});for(const s of [-1,1])for(const f of [-1,0,1])asset('carved-oak-armchair',x+s*2.5,y+.04,zz-2+f*1.45,1.30,{zone:z,yaw:-s*P/2});asset('marble-altar',x,y+.03,zz-d*.36,2.0,{zone:z});}
  if(theme==='library'){for(const s of [-1,1])for(const f of [-1,0,1])asset('library-oak-bookcase',x+s*w*.37,y+.04,zz+f*3.5,2.65,{zone:z,yaw:-s*P/2});asset('scholars-writing-desk',x,y+.04,zz-2.0,2.5,{zone:z,fit:'span'});asset('library-reading-lectern',x,y+.04,zz-5.4,1.4,{zone:z});asset('closed-leather-spellbook',x,y+.89,zz-2.0,.49,{zone:z,fit:'span'});}
  if(theme==='atelier'){for(const s of [-1,1]){asset('alchemy-table',x+s*3.7,y+.04,zz-2.8,2.7,{zone:z,fit:'span',yaw:0});asset('library-scroll-rack',x+s*4.7,y+.03,zz+2.5,2.45,{zone:z,yaw:-s*P/2});asset('blue-mana-potion',x+s*3.7,y+1.08,zz-2.8,.32,{zone:z})}cyl(z,basalt,'Ceremonial crystal plinth',x,y+.57,zz-5.8,.9,1.14);sphere(z,moonGlow,'Suspended celestial crystal',x,y+2.55,zz-5.8,.55,.81,.55,false)}
  if(theme==='sanctuary'){for(const s of [-1,1]){asset('library-scroll-rack',x+s*4.8,y+.03,zz-2.8,2.4,{zone:z,yaw:-s*P/2});asset('brass-candlestick',x+s*2.5,y+.04,zz-4.6,1.15,{zone:z})}asset('marble-altar',x,y+.03,zz-4.8,2.25,{zone:z});asset('open-parchment-scroll',x,y+1.18,zz-4.8,.8,{zone:z,fit:'span'});}
 }
 // Familiar original keepers in the furnished rooms, one visible actor per
 // interior, placed to one side of furniture rather than at the lens axis.
 makeDeity({name:'Solaryn the Dawn Herald',z:palace,x:7.3,y:.02,zz:40.3,skin:ivory,cloth:redCloth,trim:gold,gem:M(0xe4ad55,.42,.1),hair:amberHair,kind:'sun',scale:1.05,phase:1.2});
 makeDeity({name:'Nymira the Moon Archivist',z:palace,x:-7.9,y:.02,zz:41.1,skin:skinAsh,cloth:lilac,trim:silver,gem:moonGlow,hair:cloudHair,kind:'moon',scale:1.01,phase:2.9});
 makeDeity({name:'Vaelor the Tempest Artisan',z:forge,x:42.5,y:1.42,zz:-46.4,skin:skinUmber,cloth:blueCloth,trim:silver,gem:stormGlow,kind:'storm',scale:1.00,phase:3.3});
 makeDeity({name:'Elyon the Star Tender',z:luna,x:-39.8,y:2.02,zz:-48.0,skin:skinUmber,cloth:paleCloth,trim:copper,gem:moonGlow,kind:'moon',scale:.98,phase:4.1});
 for(const b of batches.values()){const a=new T.InstancedMesh(b.g,b.m,b.list.length);a.name=b.n+' / '+b.list.length;b.list.forEach((v,i)=>a.setMatrixAt(i,v));a.instanceMatrix.needsUpdate=true;a.castShadow=a.receiveShadow=b.sh;a.computeBoundingSphere();zone(b.z).add(a)}
}
function update(ctx,t,dt){const a=ctx.pantheon;if(!a)return;for(const q of a.water)q.uniforms.time.value=t;for(const f of a.rays)animateAtmosphere(f,t);for(const o of a.orbits){o.group.rotation.y=t*o.speed;o.group.position.y=o.base+.13*Math.sin(t*.76+o.speed*10)}for(const d of a.deities) animateDeity(d,t,'Ambient');}
/** Reusable cast. These are original assets, independent of the world and its
 * placement. Groups can be reparented, repositioned and scaled by the caller. */
const ACTIONS=Object.freeze(['Idle','Talk','Greet','Hover','Walk']);
export const ORIGINAL_CAST=Object.freeze([
 {id:'pantheon-solaryn',name:'Solaryn the Dawn Herald',actions:ACTIONS},
 {id:'pantheon-vaelor',name:'Vaelor the Tempest Artisan',actions:ACTIONS},
 {id:'pantheon-nymira',name:'Nymira the Moon Archivist',actions:ACTIONS},
 {id:'pantheon-florielle',name:'Florielle the Garden Weaver',actions:ACTIONS},
 {id:'pantheon-elyon',name:'Elyon the Star Tender',actions:ACTIONS},
 {id:'pantheon-cairn',name:'Cairn the Sky Cartographer',actions:ACTIONS}
]);
function animateDeity(d,t,action='Idle'){
 const a=typeof action==='string'?action.toLowerCase():'idle',p=t+d.phase,ambient=a==='ambient',greet=a==='greet',talk=a==='talk'||ambient,hover=a==='hover',walk=a==='walk';
 d.root.position.y=d.baseY+(hover?.20+.15*Math.sin(p*1.6):walk?.04*Math.abs(Math.sin(p*5.5)):.035*(1+Math.sin(p*1.2)));
 d.torso.rotation.z=(walk?.05:.027)*Math.sin(p*(walk?5.5:1.4));d.head.rotation.y=.11*Math.sin(p*.9);d.head.rotation.x=.045*Math.sin(p*1.1);
 d.mouth.scale.y=talk?1+.85*Math.max(0,Math.sin(p*5.1))*(.45+.55*Math.sin(p*.7)**2):.64;
 for(const u of d.arms){
  if(walk){u.shoulder.rotation.z=u.s*.12;u.shoulder.rotation.x=u.s*.42*Math.sin(p*5.5);u.elbow.rotation.x=-.22;}
  else if(greet&&u.s>0){u.shoulder.rotation.z=.62+.14*Math.sin(p*3.3);u.shoulder.rotation.x=-.90;u.elbow.rotation.x=-1.05-.30*Math.sin(p*5.1);}
  else{u.shoulder.rotation.z=u.s*(.12+.20*(.5+.5*Math.sin(p*1.2+u.s)));u.shoulder.rotation.x=u.s>0?-.29-.22*Math.sin(p*1.15):-.05+.06*Math.sin(p);u.elbow.rotation.x=-.22-.14*Math.sin(p*1.8+u.s)}
 }
 for(const u of d.legs){u.hip.rotation.x=(walk?.45:.026)*Math.sin(p*(walk?5.5:1.4)+u.s*P/2);u.knee.rotation.x=walk?Math.max(0,.55*Math.sin(p*5.5+u.s*P/2-1)):.025*Math.sin(p*1.4-u.s);}
 d.prop.rotation.y=p*.7;d.prop.position.y=1.47+.14*Math.sin(p*1.25);
}
export function createOriginalCharacter(id){
 const i=ORIGINAL_CAST.findIndex(c=>c.id===id);if(i<0)throw new RangeError('Unknown original Pantheon character: '+id);
 const ivory=M(0xf1d7b4,.63),umber=M(0xa86f53,.65),ash=M(0xb6ccd5,.6),gold=M(0xedb75f,.56,.35),copper=M(0xbf9152,.41,.58),silver=M(0x9ab9c9,.4,.65),glow=new T.MeshBasicMaterial({color:0xffcd8d}),moon=new T.MeshBasicMaterial({color:0xb7e7ff}),storm=new T.MeshBasicMaterial({color:0x8cbfff});
 const specs=[
  {skin:ivory,cloth:M(0x873d45,.72),trim:gold,gem:M(0xe4ad55,.42,.1,{emissive:0x9d5c19,emissiveIntensity:.13}),hair:M(0x683d2b,.73),kind:'sun',scale:1.24,phase:0},
  {skin:umber,cloth:M(0x395c87,.69),trim:silver,gem:storm,kind:'storm',scale:1.16,phase:1.8},
  {skin:ash,cloth:M(0x665d8b,.72),trim:silver,gem:moon,hair:M(0xd3d2d3,.71),kind:'moon',scale:1.13,phase:3.1},
  {skin:ivory,cloth:M(0x527c63,.72),trim:gold,gem:glow,kind:'garden',scale:.96,phase:1.2},
  {skin:umber,cloth:M(0xbcb7a9,.75),trim:copper,gem:moon,kind:'moon',scale:1.02,phase:4.4},
  {skin:ivory,cloth:M(0x395c87,.69),trim:copper,gem:storm,kind:'storm',scale:.95,phase:5.4}
 ];
 const d=createDeityRig({name:ORIGINAL_CAST[i].name,...specs[i]}),object=new T.Group();object.name=ORIGINAL_CAST[i].name;object.userData.originalCharacterId=id;object.userData.actions=[...ACTIONS];object.add(d.root);return {object,update:(t,dt,action='Idle')=>animateDeity(d,t,action)};
}
export default{
 id:'pantheon-first-light',title:'Pantheon of the First Light',description:'A vast celestial realm of basalt, copper and jade, inhabited by six original elemental keepers. Seven connected terraces offer cinematic editorial sets from the solar court to the storm forge and moon observatory.',genre:'Mythic celestial fantasy',sky:'golden',environmentIntensity:.33,
 lighting:{sunColor:0xffce9f,sunIntensity:2.52,hemiColor:0xc4d6f3,hemiIntensity:1.3,groundColor:0x70716f,exposure:1.04,fogColor:0xa3afbd,fogNear:95,fogFar:370,sunPosition:[-55,52,48]},bounds:[-87,75,-72,62],
 zones:[{id:'palace',title:'Radiant Pantheon Palace',center:[0,2,7]},{id:'sun-throne',title:'Solar Court and Throne',center:[0,3,-14]},{id:'storm-forge',title:'The Tempest Forge',center:[40,4,-12]},{id:'lunar-observatory',title:'The Lunar Archive',center:[-40,5,-15]},{id:'celestial-garden',title:'Garden of the First Spring',center:[-42,1.5,33]},{id:'heavenly-village',title:'The Sky Village',center:[-2,1,-44]},{id:'shrine-bridge',title:'Star Shrine and Skybridge',center:[37,2,30]}],
 shots:[
 {id:'pantheon-palace',title:'The Pantheon | monumental arrival',description:'Copper-white arch and jade colonnades overlook the first light court.',position:[0,4.1,25.1],target:[0,4.8,-5],fov:58,zone:'palace'},
 {id:'sun-throne',title:'Solar Throne | Dawn Herald',description:'A central elemental keeper beneath the golden solar aureole and woven crimson regalia.',position:[2.4,3.55,-5.9],target:[0,4.18,-13.9],fov:51,zone:'sun-throne'},
 {id:'storm-forge',title:'The Tempest Forge | elemental workshop',description:'Prismatic sky crystal, silver storm arch and the tempest artisan.',position:[43.7,4.45,1.4],target:[40,4.3,-12],fov:59,zone:'storm-forge'},
 {id:'lunar-observatory',title:'The Lunar Archive | armillary',description:'Floating moon and its elaborate rings, under monumental octagonal columns.',position:[-36.8,4.9,2.4],target:[-40,5.4,-15],fov:55,zone:'lunar-observatory'},
 {id:'skybridge',title:'Skybridge | kingdom panorama',description:'Suspended stone and copper walkway connects the court to a distant shrine.',position:[17,3.55,12.6],target:[34,3.5,28],fov:60,zone:'shrine-bridge'},
 {id:'star-shrine',title:'Star Shrine | floating seed',description:'Star Tender before the ceremonial altar and suspended luminous crystal.',position:[37,3.1,22.3],target:[37,3.55,32.8],fov:57,zone:'shrine-bridge'},
 {id:'celestial-garden',title:'Garden | cherry blossom and lotus pools',description:'Pergola after pergola beside blue pools and the garden weaver.',position:[-42,2.6,20.2],target:[-42,3.0,35.2],fov:62,zone:'celestial-garden'},
 {id:'heavenly-village',title:'Sky Village | lantern market',description:'Seven glazed roofed houses and the celestial cartographer in a welcoming lane.',position:[-2,3.0,-32.9],target:[-2,2.65,-49],fov:58,zone:'heavenly-village'},
 {id:'pantheon-vista',title:'Kingdom Vista | aerial epic',description:'All of the seven highland terraces, with cliffs over the silver cloud sea.',position:[64,45,72],target:[-5,-1,-7],fov:49,zone:'palace'},
 {id:'celestial-council',title:'Celestial Council | royal banquet chamber',description:'Furnished council hall with copper ceiling coffers and gilded stone galleries.',position:[10,2.5,50],target:[10,2.8,38.9],fov:64,zone:'palace'},
 {id:'palace-library',title:'Royal Library | archive interior',description:'Carved bookcases, writing desk and reading lectern under a monumental roof.',position:[-10,2.5,50],target:[-10,2.65,38.5],fov:62,zone:'palace'},
 {id:'storm-atelier',title:'Storm Atelier | furnished celestial workshop',description:'Alchemical worktables, scroll cupboards and luminous crystal plinth in a roofed hall.',position:[41,3.8,-37.8],target:[41,4.0,-51],fov:63,zone:'storm-forge'},
 {id:'moon-sanctuary',title:'Lunar Sanctuary | ritual library',description:'Marble altar and scroll cupboards under an elaborate jade ceiling.',position:[-42,4.5,-39.8],target:[-42,4.8,-52.0],fov:63,zone:'lunar-observatory'}],build,update
};







