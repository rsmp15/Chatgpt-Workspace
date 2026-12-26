/**
 * Atmosphere and flowing water kit. Factories are portable GLB-compatible
 * geometry; enableAtmosphere() adds live, procedural, browser-only shading.
 * Y up. Water flows toward +Z. No DOM, external textures, or file requests.
 */
import * as THREE from 'three';

const TWO_PI = Math.PI * 2;
const mix = (a,b,t) => a + (b-a)*t;
function rng(seed=39){ return () => ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296); }
const group=n=>{const g=new THREE.Group();g.name=n;return g;};
function add(parent,name,geometry,material,p=[0,0,0],shadow=false){
  const m=new THREE.Mesh(geometry,material); m.name=name; m.position.set(...p);
  m.castShadow=shadow; m.receiveShadow=shadow; parent.add(m); return m;
}
const basic=(color,opacity=1)=>new THREE.MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1,side:THREE.DoubleSide});
const standard=(color,roughness=.72,extra={})=>new THREE.MeshStandardMaterial({color,roughness,...extra});
function geom(p,idx,c,uv){
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
 if(idx)g.setIndex(idx);
 if(c)g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 if(uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 g.computeVertexNormals();const normal=g.attributes.normal;for(let i=0;i<normal.count;i++){if(normal.getX(i)**2+normal.getY(i)**2+normal.getZ(i)**2<.000001)normal.setXYZ(i,0,1,0);}g.computeBoundingSphere();return g;
}
function ref(mesh,kind,values={}){mesh.userData.atmosphereKind=kind; Object.assign(mesh.userData,values);return mesh;}
function waterfallPosition(u,t,w,h,offset=0){
 const edge=.72+.28*Math.sin(t*Math.PI*.95)+.16*Math.pow(t,4);
 const wave=.055*Math.sin(u*18.4+t*8.7)+.025*Math.sin(u*41-t*22)+.037*Math.cos(t*10+u*12);
 const x=(u-.5)*w*edge + .065*Math.sin(t*8)*(1-Math.abs(u-.5));
 const y=h*(1-t)+ .07*Math.sin(u*8)*(1-t);
 const z= -.42+.33*Math.sin(t*Math.PI*.54)+1.05*Math.pow(t,5)+wave+offset;
 return [x,y,z];
}
function curtainGeometry(w,h,u0=0,u1=1,offset=0,cols=48,rows=58,strip=false){
 const p=[],idx=[],c=[],uv=[];
 const deep=new THREE.Color('#4a91a7'),aqua=new THREE.Color('#79cdd4'),white=new THREE.Color('#dff7f1');
 for(let j=0;j<=rows;j++){let t=j/rows;for(let i=0;i<=cols;i++){
  const k=i/cols,u=mix(u0,u1,k); p.push(...waterfallPosition(u,t,w,h,offset));
  uv.push(u,t);
  let v=.47+.25*Math.sin(u*38+Math.cos(t*13)*.37)+.17*Math.sin(u*72+t*1.8)+.08*Math.sin(t*48+u*5);
  let col=deep.clone().lerp(aqua,THREE.MathUtils.clamp(v,0,1)).lerp(white,strip?.67:.12+.40*Math.pow(t,3)+.15*Math.pow(1-t,5));
  c.push(col.r,col.g,col.b);
 }}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+cols+1;idx.push(a,b,a+1,b,b+1,a+1);}
 return geom(p,idx,c,uv);
}
function poolGeometry(w){
 const p=[],c=[],idx=[],uv=[],n=84,rows=14,r1=w*.87,r2=w*.62,centerZ=.85;
 const dark=new THREE.Color('#3c8797'),shallow=new THREE.Color('#78c9c3'),foam=new THREE.Color('#f0f8eb');
 for(let j=0;j<=rows;j++){const t=j/rows;for(let i=0;i<=n;i++){const a=i/n*TWO_PI;
  const shape=1+.035*Math.sin(a*5)+.03*Math.cos(a*11);
  p.push(Math.cos(a)*r1*t*shape,.045+.013*Math.sin(a*7+t*28)*t,centerZ+Math.sin(a)*r2*t*shape);
  const cc=dark.clone().lerp(shallow,0.45+.46*t).lerp(foam,.2*Math.pow(t,24));
  c.push(cc.r,cc.g,cc.b);uv.push((Math.cos(a)*t+1)/2,(Math.sin(a)*t+1)/2);
 }}
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){let a=j*(n+1)+i,b=a+n+1;idx.push(a,a+1,b,b,a+1,b+1);}
 return geom(p,idx,c,uv);
}
function wavelet(parent,name,rx,rz,z,y,phase,width=.023){
 const p=[],idx=[],n=66;
 for(let i=0;i<=n;i++){const a=-.15+i/n*Math.PI*1.7;const shake=1+.029*Math.sin(a*13+phase)+.019*Math.sin(a*24+phase);
  for(const side of [-1,1]){p.push(Math.cos(a)*(rx*shake+side*width),y+.006*Math.sin(a*9),z+Math.sin(a)*(rz*shake+side*width));}}
 for(let i=0;i<n;i++){let a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}
 return add(parent,name,geom(p,idx),basic('#ddf6ea',.57));
}
function mergedEllipsoids(items,segments=12,rows=8){
 const base=new THREE.SphereGeometry(1,segments,rows);const bp=base.attributes.position,bi=base.index;
 const p=[],c=[],idx=[];
 for(let k=0;k<items.length;k++){const {position:[x,y,z],scale:[sx,sy,sz],color,deform=0}=items[k],b=p.length/3;
  const col=new THREE.Color(color),rnd=rng(k+834);
  for(let i=0;i<bp.count;i++){let u=bp.getX(i),v=bp.getY(i),w=bp.getZ(i);
   const d=1+deform*(.52*Math.sin(v*14+u*7+k*.5)+.31*Math.sin(w*11+u*9)+.17*Math.sin(w*25-v*12));
   p.push(x+u*sx*d,y+v*sy*d,z+w*sz*d);
   const col2=col.clone().multiplyScalar(.84+.20*(v*.5+.5)+.06*rnd());
   c.push(col2.r,col2.g,col2.b);
  }
  for(let i=0;i<bi.count;i++)idx.push(b+bi.getX(i));
 }
 base.dispose();return geom(p,idx,c);
}
const stoneMat=standard('#ffffff',.94,{vertexColors:true});
function bankStones(g,w,seed){
 const r=rng(seed),items=[];
 for(let i=0;i<31;i++){const a=.14+i/31*TWO_PI,rr=.91+r()*.14;
  const x=Math.cos(a)*w*.88*rr,z=.85+Math.sin(a)*w*.62*rr;
  const s=.10+r()*.21;
  items.push({position:[x,s*.35,z],scale:[s*(1.05+r()*.5),s*.38,s*(.9+r()*.4)],color:['#807f73','#8e8871','#757f7c','#9e9c88'][i%4],deform:.30});
 }
 return add(g,'Weathered river stone ring',mergedEllipsoids(items,8,6),stoneMat,[0,0,0],true);
}
/**
 * Stand-alone modular waterfall with sculpted water curtain, bright braided
 * strands, shallow reflective basin, stone shore, foam and mist. Set
 * includeBasin=false to place it on another existing body of water.
 */
export function createWaterfall(opts={}){
 const w=opts.width??3.2,h=opts.height??5.2,seed=opts.seed??281,r=rng(seed),g=group('Waterfall | sculpted cascading water and mist');
 g.userData.waterfallDimensions={width:w,height:h};
 if(opts.includeBasin!==false){
  let poolMat=new THREE.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,roughness:.23,metalness:.07,clearcoat:1,clearcoatRoughness:.16,side:THREE.DoubleSide});
  ref(add(g,'Reflective plunge basin',poolGeometry(w),poolMat),'pool');
  for(let i=0;i<5;i++)wavelet(g,'Expanding foam ripple '+(i+1),w*(.16+i*.13),w*(.095+i*.084),.95,.070+i*.0008,i,.015+i*.002);
  bankStones(g,w,seed);
  const items=[];for(let i=0;i<60;i++){const a=r()*TWO_PI,rr=Math.pow(r(),1.8);
   items.push({position:[Math.cos(a)*w*.39*rr,.07+r()*.04,.72+Math.sin(a)*w*.20*rr],scale:[.04+r()*.10,.012+r()*.025,.04+r()*.07],color:i%3?'#d4f5ef':'#f6fbf4',deform:.24});}
  add(g,'Foam flecks on splash pool',mergedEllipsoids(items,8,4),standard('#ffffff',.55,{vertexColors:true}));
 }
 const mat=new THREE.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,roughness:.27,metalness:0,clearcoat:.65,clearcoatRoughness:.23,side:THREE.DoubleSide});
 ref(add(g,'Continuous sculpted falling water',curtainGeometry(w,h),mat),'flow',{speed:0.55});
 const silk=new THREE.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,roughness:.31,clearcoat:.5,side:THREE.DoubleSide,transparent:true,opacity:.70,depthWrite:false});
 // Braided white-water streams rather than a single flat blue strip.
 for(let i=0;i<8;i++){
  const u=(i+.32+r()*.34)/8.5,du=.019+r()*.018;
  let m=ref(add(g,'Braided aerated stream '+(i+1),curtainGeometry(w,h,Math.max(0,u-du),Math.min(1,u+du),.063+r()*.028,5,49,true),silk),'flow',{speed:.69});m.renderOrder=2;
 }
 // Spray fallback is a single lightweight mesh made of individual foamy droplets.
 const drops=[];for(let i=0;i<75;i++){const sx=(r()-.5)*w*.95,sy=.09+Math.pow(r(),2)*h*.24,sz=.64+r()*.5+sy*.5,s=.012+r()*.038;
  drops.push({position:[sx,sy,sz],scale:[s,s*(1.15+r()),s],color:i%2?'#e5f6f4':'#c8e4ec'});}
 const spray=ref(add(g,'Water spray droplets',mergedEllipsoids(drops,5,3),standard('#ffffff',.34,{vertexColors:true,transparent:true,opacity:.76,depthWrite:false})),'spray');spray.renderOrder=4;
 const fog=[];for(let i=0;i<7;i++){const x=(i/6-.5)*w*.94;fog.push({position:[x,.18+.10*r(),.8+.16*r()],scale:[.40+r()*.25,.19+r()*.16,.29+r()*.14],color:'#e4f7f0',deform:.17});}
 const mistFallback=ref(add(g,'Soft plunge mist (portable fallback)',mergedEllipsoids(fog,12,8),standard('#ffffff',.97,{vertexColors:true,transparent:true,opacity:.18,depthWrite:false})),'mist-fallback',{width:w,height:h});mistFallback.renderOrder=3;
 return g;
}

const CLOUD_SIZE=new THREE.Vector3(8.2,3.65,4.1);
// Normalized ellipsoid lobes. Larger masses blend and billow under the
// raymarcher; smaller sculpted lobes contribute to the edge silhouette.
const CLOUD_LOBES=[
 [-.29,-.12,.015,.25,.28,.39],[-.13,.10,-.07,.22,.35,.34],
 [.10,.08,.04,.27,.32,.40],[.31,-.09,-.04,.21,.25,.30],
 [-.05,.22,.10,.15,.23,.27],[-.22,-.21,.16,.25,.19,.28],
 [.15,-.21,.10,.30,.18,.30],[.36,-.16,.10,.14,.17,.20],
 [-.39,-.17,-.07,.14,.19,.20]
];
export function createClouds(opts={}){
 const g=group('Cloud | sun-lit volumetric cumulus');
 const dims=CLOUD_SIZE.clone().multiplyScalar(opts.size??1);
 const items=CLOUD_LOBES.map(([x,y,z,sx,sy,sz],i)=>({position:[x*dims.x,(y+.5)*dims.y,z*dims.z],scale:[sx*dims.x,sy*dims.y,sz*dims.z],color:i>4?'#cddce6':'#f5f6f0',deform:.18}));
 const m=ref(add(g,'Cumulus sculpt (portable fallback)',mergedEllipsoids(items,28,18),standard('#ffffff',.97,{vertexColors:true})),'cloud-fallback',{dimensions:dims.toArray()});
 return g;
}

export function createGodRays(opts={}){
 const g=group('God rays | sunlight shafts through colonnade');
 const origin=new THREE.Vector3(...(opts.origin??[-3,5,-.85])),target=new THREE.Vector3(...(opts.target??[3,.35,2.2]));
 const dir=target.clone().sub(origin),length=dir.length(),axis=dir.clone().normalize();
 const side=new THREE.Vector3().crossVectors(axis,new THREE.Vector3(0,1,0)).normalize();
 if(side.lengthSq()<.01)side.set(1,0,0);
 const count=Math.max(1,Math.min(6,opts.count??4)),spread=opts.spread??.57;
 for(let i=0;i<count;i++){
  const o=origin.clone().addScaledVector(side,(i-(count-1)*.5)*spread);
  const end=target.clone().addScaledVector(side,(i-(count-1)*.5)*spread*1.28);
  const l=o.distanceTo(end),a=o.clone().sub(end).normalize();
  const r1=(opts.radius??.15)*(i%2?.85:1.1),r2=r1*4.6;
  const beam=ref(add(g,'Sun shaft '+(i+1),new THREE.CylinderGeometry(r1,r2,l,14,1,true),
   new THREE.MeshBasicMaterial({color:'#f8ddac',transparent:true,opacity:.10,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}),o.clone().add(end).multiplyScalar(.5).toArray()),'sunbeam',{length:l,r1,r2,strength:opts.strength??.45});
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),a);beam.renderOrder=7;
 }
 return g;
}

// Browser effects: deterministic generated vector data, no image assets.
let flowMap;
function getFlowMap(){
 if(flowMap)return flowMap;const n=64,bytes=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=(y*n+x)*4,u=x/n,v=y/n;
  bytes[p]=Math.round(127+37*Math.sin(u*TWO_PI*4+Math.sin(v*TWO_PI*3)*.45)+17*Math.sin(u*TWO_PI*9-v*TWO_PI));
  bytes[p+1]=Math.round(180+27*Math.cos(u*TWO_PI*3)+11*Math.sin(v*TWO_PI*4));
  bytes[p+2]=127;bytes[p+3]=255;
 }
 flowMap=new THREE.DataTexture(bytes,n,n,THREE.RGBAFormat);
 flowMap.wrapS=flowMap.wrapT=THREE.RepeatWrapping;flowMap.magFilter=THREE.LinearFilter;flowMap.minFilter=THREE.LinearFilter;flowMap.needsUpdate=true;return flowMap;
}
const FLOW_GLSL=`
uniform float uFlowTime;
uniform float uFlowSpeed;
uniform sampler2D uFlowMap;
varying vec2 vFlow;
float flowHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float flowNoise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(flowHash(i),flowHash(i+vec2(1.,0.)),f.x),mix(flowHash(i+vec2(0.,1.)),flowHash(i+vec2(1.,1.)),f.x),f.y);}
float fallStreak(vec2 p){return .54*flowNoise(p*vec2(47.,5.))+.30*flowNoise(p*vec2(103.,13.))+.16*flowNoise(p*vec2(194.,23.));}
float waterFlow(vec2 uv){
 vec2 f=texture2D(uFlowMap,uv*vec2(1.,.65)).rg*2.-1.;
 f=vec2(f.x*.20,1.1+f.y*.52);
 float phase=fract(uFlowTime*uFlowSpeed),phase2=fract(phase+.5);
 float p0=fallStreak(uv-f*phase),p1=fallStreak(uv-f*phase2);
 return mix(p1,p0,1.-abs(phase*2.-1.));
}`;
function animateMat(original,kind,speed){
 const m=original.clone();const time={value:0};m.userData.atmosTime=time;
 m.onBeforeCompile=s=>{
  s.uniforms.uFlowTime=time;s.uniforms.uFlowSpeed={value:speed};s.uniforms.uFlowMap={value:getFlowMap()};
  s.vertexShader='varying vec2 vFlow;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFlow = uv;');
  s.fragmentShader=FLOW_GLSL+'\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float turbulence=waterFlow(vFlow);
   ${kind==='pool'?
   'float ripple=.5+.5*sin(length((vFlow-vec2(.5))*vec2(1.,1.35))*65.-uFlowTime*4.+turbulence*4.); diffuseColor.rgb*=.86+.22*turbulence+.13*ripple;':
   'float whitewater=smoothstep(.28,.79,turbulence); float micro=flowNoise(vFlow*vec2(227.,24.)-vec2(0.,uFlowTime*7.)); diffuseColor.rgb=mix(diffuseColor.rgb*.70,vec3(.75,.93,.98),whitewater*.84); diffuseColor.rgb*=.91+.13*micro;'}
  `);
 };
 m.customProgramCacheKey=()=> 'frame-atmo-flow-'+kind+'-'+speed;
 m.needsUpdate=true;return m;
}
const NOISE_3D=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .56*n3(p)+.28*n3(p*2.11+vec3(1.1,3.2,-4.2))+.16*n3(p*4.23);}
vec2 slab(vec3 ro,vec3 rd,vec3 halfSize){vec3 d=vec3(abs(rd.x)<.00001?.00001:rd.x,abs(rd.y)<.00001?.00001:rd.y,abs(rd.z)<.00001?.00001:rd.z);
 vec3 t0=(-halfSize-ro)/d,t1=(halfSize-ro)/d,lo=min(t0,t1),hi=max(t0,t1);
 return vec2(max(max(lo.x,lo.y),lo.z),min(min(hi.x,hi.y),hi.z));}
`;
const VOLUME_VERTEX=`varying vec3 vVolumePos;
void main(){vVolumePos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
function cameraUniform(mesh,uniform){
 const p=new THREE.Vector3();mesh.onBeforeRender=(renderer,scene,camera)=>{camera.getWorldPosition(p);mesh.worldToLocal(p);uniform.value.copy(p);};
}
const cloudAnalytic=CLOUD_LOBES.map(([x,y,z,sx,sy,sz])=>`
 d=max(d,1.-length((q-vec3(${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}))/vec3(${sx.toFixed(3)},${sy.toFixed(3)},${sz.toFixed(3)})));`).join('');
function cloudVolume(fallback){
 const dims=new THREE.Vector3(...fallback.userData.dimensions);
 // A real bounded density integration. Shadowing is single-scatter
 // approximation with an offset density sample, not a sprite impostor.
 const u={uEye:{value:new THREE.Vector3()},uHalf:{value:dims.clone().multiplyScalar(.5)},uTime:{value:0}};
 const mat=new THREE.ShaderMaterial({uniforms:u,vertexShader:VOLUME_VERTEX,fragmentShader:`
 uniform vec3 uEye,uHalf;uniform float uTime;varying vec3 vVolumePos;
 ${NOISE_3D}
 float cloudDensity(vec3 p){
  vec3 q=p/(uHalf*2.0);float d=-2.;
  ${cloudAnalytic}
  vec3 pp=q*vec3(8.2,5.0,5.2)+vec3(uTime*.025,0.,0.);
  float billow=(fbm(pp)-.47)*.64;
  float wisps=(n3(pp*2.7+8.)-.5)*.15;
  return smoothstep(-.075,.21,d+billow+wisps)*1.32;
 }
 void main(){
  vec3 rd=normalize(vVolumePos-uEye+vec3(1e-6)),ro=uEye;
  vec2 hit=slab(ro,rd,uHalf);float start=max(0.,hit.x),end=hit.y;if(end<=start)discard;
  float stepS=(end-start)/28.;
  vec3 accum=vec3(0.);float alpha=0.;float jitter=h31(vec3(gl_FragCoord.xy,0.))*0.54;
  vec3 l=normalize(vec3(-.58,.8,.28));
  for(int i=0;i<28;i++){
   vec3 p=ro+rd*(start+(float(i)+.25+jitter)*stepS);
   float dens=cloudDensity(p);
   if(dens>.008){
    float ds=cloudDensity(p+l*.36);
    float edge=clamp(.58+(dens-ds)*.67,0.,1.);
    float up=smoothstep(-uHalf.y,uHalf.y,p.y);
    vec3 col=mix(vec3(.53,.65,.78),vec3(.99,.97,.91),edge*.82+up*.18);
    float a=1.-exp(-dens*stepS*1.56);
    accum+=(1.-alpha)*col*a;alpha+=(1.-alpha)*a;
    if(alpha>.985)break;
   }
  }
  if(alpha<.012)discard;gl_FragColor=vec4(accum/max(alpha,.0001),alpha);
  #include <colorspace_fragment>
 }`,side:THREE.BackSide,transparent:true,depthWrite:false,toneMapped:false});
 const m=new THREE.Mesh(new THREE.BoxGeometry(dims.x,dims.y,dims.z),mat);
 m.name='Ray-marched volumetric cloud';m.position.set(0,dims.y*.5,0);m.userData.atmosTime=u.uTime;
 m.castShadow=m.receiveShadow=false;cameraUniform(m,u.uEye);fallback.parent.add(m);fallback.visible=false;
 return m;
}
function sunVolume(beam){
 const {length,r1,r2,strength}=beam.userData,
 u={uEye:{value:new THREE.Vector3()},uLength:{value:length},uR1:{value:r1},uR2:{value:r2},uStrength:{value:strength},uTime:{value:0}};
 const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:VOLUME_VERTEX,fragmentShader:`
 uniform vec3 uEye;uniform float uLength,uR1,uR2,uStrength,uTime;varying vec3 vVolumePos;
 ${NOISE_3D}
 void main(){
  vec3 ro=uEye,rd=normalize(vVolumePos-ro+vec3(1e-6));
  vec2 hit=slab(ro,rd,vec3(uR2,uLength*.5,uR2));float start=max(0.,hit.x),end=hit.y;if(end<=start)discard;
  float mass=0.,ds=(end-start)/16.;
  for(int i=0;i<16;i++){
   vec3 p=ro+rd*(start+(float(i)+.5)*ds);float y=clamp(p.y/uLength+.5,0.,1.);
   float r=mix(uR2,uR1,y),rad=length(p.xz)/max(r,.001);
   float radial=pow(max(0.,1.-rad),1.75),cap=smoothstep(0.,.18,y)*smoothstep(0.,.14,1.-y);
   float mist=.62+.38*n3(p*1.8+vec3(0.,uTime*.09,0.));
   mass+=radial*cap*mist*ds;
  }
  float a=1.-exp(-mass*uStrength);if(a<.002)discard;
  gl_FragColor=vec4(1.,.86,.59,a*.72);
 }`,side:THREE.BackSide,transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending});
 // Bounding proxy; the density integral itself trims to the actual tapered shaft.
 const box=new THREE.Mesh(new THREE.BoxGeometry(r2*2,length,r2*2),m);
 box.position.copy(beam.position);box.quaternion.copy(beam.quaternion);box.name='Integrated atmospheric shaft';
 box.renderOrder=7;box.userData.atmosTime=u.uTime;cameraUniform(box,u.uEye);beam.parent.add(box);beam.visible=false;return box;
}
function addMist(fallback){
 const w=fallback.userData.width,r=rng(883),mat=new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0}},transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,
  vertexShader:`varying vec2 vUV;void main(){vUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uTime;varying vec2 vUV;${NOISE_3D}
  void main(){vec2 p=(vUV-.5)*2.;float d=dot(p,p);float n=fbm(vec3(vUV*4.,uTime*.14));
   float a=exp(-d*3.8)*(1.-smoothstep(.55,1.,d))*(.16+n*.24);
   if(a<.008)discard;gl_FragColor=vec4(.87,.96,.95,a);}`
 });
 const mist=group('Billowing spray mist | live soft sprites');
 for(let i=0;i<9;i++){
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w*.36,w*.22),mat);
  const x=(i/8-.5)*w*.99,y=.20+r()*.22,z=.77+r()*.44;
  p.position.set(x,y,z);p.name='Translucent spray '+i;p.renderOrder=5;
  p.userData.atmosMistBase=[x,y,z];p.userData.atmosMistPhase=r()*TWO_PI;
  p.onBeforeRender=(renderer,scene,camera)=>{const q=camera.getWorldQuaternion(new THREE.Quaternion());const pq=mist.getWorldQuaternion(new THREE.Quaternion()).invert();p.quaternion.copy(pq.multiply(q));};
  mist.add(p);
 }
 mist.userData.atmosTime=mat.uniforms.uTime;fallback.parent.add(mist);fallback.visible=false;return mist;
}
/**
 * Call only for interactive Three.js renderers. Do not call before a portable
 * GLB export. Marks the root for animation; may be called on a composed scene.
 */
export function enableAtmosphere(root){
 if(root.userData.atmosphereEnabled)return root;
 const list=[];root.traverse(o=>{if(o.userData.atmosphereKind)list.push(o)});
 for(const o of list){const kind=o.userData.atmosphereKind;
  if(kind==='flow'||kind==='pool'){o.material=animateMat(o.material,kind,o.userData.speed??.22);o.userData.atmosTime=o.material.userData.atmosTime;}
  else if(kind==='cloud-fallback')cloudVolume(o);
  else if(kind==='sunbeam')sunVolume(o);
  else if(kind==='mist-fallback')addMist(o);
  else if(kind==='spray'){o.userData.atmosSprayBase=o.position.y;}
 }
 root.userData.atmosphereEnabled=!!list.length;return root;
}
/** Returns true when the scene contains a live atmospheric effect. */
export function animateAtmosphere(root,t){
 if(!root?.userData.atmosphereEnabled)return false;
 root.traverse(o=>{
  if(o.userData.atmosTime)o.userData.atmosTime.value=t;
  if(o.userData.atmosMistBase){const b=o.userData.atmosMistBase,p=o.userData.atmosMistPhase;o.position.set(b[0]+Math.sin(t*.48+p)*.10,b[1]+Math.sin(t*.88+p)*.05,b[2]+Math.cos(t*.34+p)*.04);}
  if(o.userData.atmosSprayBase!==undefined)o.position.y=o.userData.atmosSprayBase+.028*Math.sin(t*4.7);
 });return true;
}


