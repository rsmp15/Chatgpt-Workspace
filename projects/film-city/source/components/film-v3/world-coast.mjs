/**
 * Emerald Coast — Film City V3 / authored wilderness flagship.
 * Three.js Y-up, water surface near y=.055. Tevy placements are resolved by
 * the host engine. No external requests or generated media in this module.
 */
import {createWaterfall,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';
import {createRockyCliff,createHangingIvy} from '../terrain-aaa.js';

const TAU=Math.PI*2;
const coastX=[-82,82], coastZ=[-75,57];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,x)=>{let v=clamp((x-a)/(b-a),0,1);return v*v*(3-2*v)};
function shore(x){return 13-19*Math.exp(-Math.pow((x+7)/25,2))+2.5*Math.sin(x*.105)+5*Math.exp(-Math.pow((x-41)/14,2))}
function riverX(z){return 26+1.7*Math.sin(.2*z+.42)}
const peak=(x,c,s)=>Math.exp(-Math.pow((x-c)/s,2));
const boathouseX=-26,boathouseZ=shore(-26)-5.4;
function heightAt(x,z){
 const d=shore(x)-z;
 if(d<0)return Math.max(-12,d*.40+.06*Math.sin(x*1.4+z));
 // Rounded, but asymmetric coastal escarpments; steep far headlands and grass.
 let h=.11+.15*d+1.8*smooth(4,22,d)+2.0*smooth(24,58,d);
 h+=8.1*peak(x,-45,15)*smooth(1,12,d);
 h+=9.5*peak(x,35,19)*smooth(10,29,d);
 // Layered erosion, terrain ribs and pebbled shoulders avoids smooth toy hills.
 h+=(Math.sin(x*.17+z*.22)*.72+Math.sin(z*.34-x*.10)*.43+Math.sin(x*.61+z*.37)*.21)*smooth(2,10,d);
 h+=(Math.sin(x*.95+z*.43)*.17+Math.cos(z*1.17-x*.67)*.14)*smooth(3.4,9,d);
 const coastalRock=peak(x,-45,17)*smooth(.7,4,d)*(1-smooth(12,25,d));
 h+=(.45*Math.sin(z*1.5+x*.19)+.24*Math.sin(x*1.67+z*.9))*coastalRock;
 // Level stone terraces under the lighthouse and wooden harbour buildings.
 const lf=1-smooth(.62,1.15,Math.hypot((x+45)/7.2,(z+7)/8.2));
 h=h*(1-lf)+9.05*lf;
 const bh=1-smooth(.72,1.2,Math.hypot((x-boathouseX)/6.3,(z-boathouseZ)/4.2));
 h=h*(1-bh)+1.16*bh;
 // Expose the actual cliff wall and cut a visible plunge basin at the source.
 // Without this wider excavation a steep smooth eastern hill buries the GLB.
 const basin=(1-smooth(8.7,13.8,Math.abs(x-26)))*smooth(-19,-15.4,z)*(1-smooth(-7.4,-3.5,z));
 h=h*(1-basin)+(.20+.11*Math.sin(x*1.2+z*.8))*basin;
 // Ravine opens from a plunge basin through the sand and into the sea.
 if(z>-13.5){
  let width=2.6+2.2*peak(z,-8,4.4), dist=Math.abs(x-riverX(z));
  const trench=(1-smooth(width*.74,width+2.9,dist))*smooth(-13.5,-11.4,z);
  h=h*(1-trench)+(-.52+.12*Math.sin(z*.45))*trench;
 }
 // Sculpt flat bridge landing shelves on each bank. Paths meet these actual
 // terrain-supported entrances rather than a deck suspended above the slope.
 const bk=riverX(1.7);
 for(const xBank of [bk-5.4,bk+5.4]){
  const k=1-smooth(.55,1.2,Math.hypot((x-xBank)/2.4,(z-1.7)/2.05));
  h=h*(1-k)+1.62*k;
 }
 return h;
}
// Match the plane's actual triangulation instead of sampling a continuous
// curve independently. The surface path, actors, and bridge never dip into
// polygons where the high-frequency heightfield has a sharp turn.
function terrainSample(x,z){
 if(x < -98||x>98||z< -105||z>65)return extensionHeight(x,z);
 const sx=196/184,sz=170/160,px=clamp((x+98)/sx,0,183.999999),pz=clamp((z+105)/sz,0,159.999999),ix=Math.floor(px),iz=Math.floor(pz),u=px-ix,v=pz-iz,xx=-98+ix*sx,zz=-105+iz*sz;
 const h00=heightAt(xx,zz),h10=heightAt(xx+sx,zz),h01=heightAt(xx,zz+sz),h11=heightAt(xx+sx,zz+sz);
 return u+v<=1?h00+u*(h10-h00)+v*(h01-h00):h11+(1-u)*(h01-h11)+(1-v)*(h10-h11);
}
function noise(x,z){return .44*Math.sin(x*.79+z*1.31)+.28*Math.sin(x*1.87-z*.54)+.17*Math.cos(x*4.7+z*3.8)+.11*Math.sin(x*11.1-z*3.5)}
function material(T,c,rough=.85,extra={}){return new T.MeshStandardMaterial({color:c,roughness:rough,...extra})}
function addMesh(ctx,geo,mat,name,x=0,y=0,z=0,zone='common',shadow=true){let m=new ctx.THREE.Mesh(geo,mat);m.name=name;m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;ctx.add(m,zone);return m}
function box(ctx,name,x,y,z,w,h,d,color,zone='common',yaw=0,shadow=true){
 const o=addMesh(ctx,new ctx.THREE.BoxGeometry(w,h,d),material(ctx.THREE,color),name,x,y,z,zone,shadow);o.rotation.y=yaw;return o;
}
function terrainMaterial(T){
 const m=material(T,'#fff',.96,{vertexColors:true});
 m.name='Coast terrain | continuous world-space granular soil, rock and grass';
 m.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCoastWorld;').replace('#include <project_vertex>','vCoastWorld=(modelMatrix*vec4(transformed,1.0)).xyz;\n#include <project_vertex>');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vCoastWorld;
 float coastHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float coastNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(coastHash(i),coastHash(i+vec2(1.,0.)),f.x),mix(coastHash(i+vec2(0.,1.)),coastHash(i+vec2(1.)),f.x),f.y);}
 `).replace('#include <color_fragment>',`#include <color_fragment>
  vec2 coord=vCoastWorld.xz+vec2(vCoastWorld.y*.32,-vCoastWorld.y*.26);
  float big=coastNoise(coord*.52+vec2(6.21,-2.19));
  float mid=coastNoise(coord*2.12+vec2(13.7,4.1));
  float hi=coastNoise(coord*11.1);
  float tone=.86+big*.19+mid*.105+hi*.05;
  diffuseColor.rgb*=tone;
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor=clamp(roughnessFactor*.96+mid*.035,0.0,1.0);
 `);
 };
 m.customProgramCacheKey=()=> 'emerald-coast-terrain-v4-world-space-noise';
 return m;
}
function makeTerrain(ctx){
 const T=ctx.THREE,g=new T.PlaneGeometry(196,170,184,160);g.rotateX(-Math.PI/2);g.translate(0,0,-20);const pos=g.attributes.position;
 const colors=new Float32Array(pos.count*3),sand=new T.Color('#cab58c'),wet=new T.Color('#b09772'),grass=new T.Color('#4b7041'),forest=new T.Color('#294c36'),cliff=new T.Color('#69665b'),moss=new T.Color('#50633e'),c=new T.Color();
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),d=shore(x)-z,h=heightAt(x,z),n=noise(x,z);
  pos.setY(i,h);
  if(h<.24)c.copy(wet).lerp(sand,smooth(-1,.24,h));
  else{c.copy(sand).lerp(grass,smooth(1.5,7.5,d));c.lerp(forest,smooth(16,54,d)*(.24+.31*peak(x,2,27)));}
  const sx=heightAt(x+.25,z)-heightAt(x-.25,z),sz=heightAt(x,z+.25)-heightAt(x,z-.25);
  const slope=Math.hypot(sx,sz)*2, ridge=peak(x,-46,17)*smooth(1,6,d)*(1-smooth(13,25,d));
  const rockyBowl=peak(x,26,13)*peak(z,-11,6)*smooth(.55,2.1,slope);
  const rock=clamp(smooth(.33,1.25,slope)*smooth(.9,3.6,h)+ridge*.36+rockyBowl*.42,0,1);
  if(rock>0)c.lerp(cliff,rock*.86).lerp(moss,rock*smooth(.04,.74,n)*.28);
  c.multiplyScalar(.89+n*.21+.11*Math.sin(x*.33-z*.52));
  colors.set([c.r,c.g,c.b],i*3);
 }
 g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();
 const mat=terrainMaterial(T);
 addMesh(ctx,g,mat,'Coastal terrain | crescent beach, cliff terraces, ravine',0,0,0,'common',false);
}
// Continuous distant terrain tiles join the exact surveyed edge of the hero
// terrain. They omit the foreground geometry and keep cliff/hill silhouette
// and colour across the panorama; no floating green island or brown void.
function extensionHeight(x,z){
 const d=shore(x)-z,xx=clamp(x,-98,98),zz=clamp(z,-105,65);
 const edge=Math.hypot(x-xx,z-zz),base=heightAt(xx,zz);
 if(d<0)return Math.max(-18,d*.36);
 const far=7.2+3.4*Math.sin(x*.026+z*.035)+2.21*Math.cos(x*.035-z*.037)+5*peak(z,-138,68)+5.8*peak(x,-82,82)*peak(z,-165,100);
 const hill=far*smooth(1,27,d)-.5;
 // Seam follows the inner heightfield; the larger tiling becomes gently
 // rolling forest and distant hills rather than increasing y forever.
 return base*(1-smooth(0,35,edge))+hill*smooth(0,35,edge);
}
function outerTerrain(ctx){
 const T=ctx.THREE,grass=new T.Color('#3e6641'),forest=new T.Color('#294d35'),sand=new T.Color('#b4a080'),c=new T.Color();
 const tiles=[[-98,98,-580,-105,184,56],[-580,-98,-105,65,56,160],[98,580,-105,65,56,160],[-580,-98,-580,-105,48,56],[98,580,-580,-105,48,56]];
 for(const [x0,x1,z0,z1,nx,nz] of tiles){
  const g=new T.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);
  const a=g.attributes.position,colors=new Float32Array(a.count*3);
  for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),d=shore(x)-z,h=extensionHeight(x,z);a.setY(i,h);
   c.copy(sand).lerp(grass,smooth(1,10,d)).lerp(forest,smooth(15,65,d)*.54);c.multiplyScalar(.89+.16*noise(x*.3,z*.36));colors.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new T.BufferAttribute(colors,3));g.computeVertexNormals();
  addMesh(ctx,g,terrainMaterial(T),'Continuous distant coastal terrain',0,0,0,'common',false);
 }
}
const seaVert=`
 uniform float uTime; varying vec3 vWorld; varying vec3 vN;
 float coast(float x){return 13.-19.*exp(-pow((x+7.)/25.,2.))+2.5*sin(x*.105)+5.*exp(-pow((x-41.)/14.,2.));}
 float amp(vec2 p){return mix(.022,.17,smoothstep(0.,15.,p.y-coast(p.x)));}
 float wave(vec2 p,float t){float ph=.65*sin(p.x*.101+p.y*.057)+.39*cos(p.x*.27-p.y*.094);return amp(p)*(sin(p.y*.60+p.x*.24+t*.83+ph)*.48+sin(p.y*1.42-p.x*.53+t*1.22+ph*.8)*.24+sin(p.x*1.05+p.y*2.44-t*1.7)*.17+sin(p.x*.59-p.y*.26+t*1.03)*.11);}
 void main(){vec3 p=position; float h=wave(p.xz,uTime);p.y+=h;
 float dx=wave(p.xz+vec2(.09,0.),uTime)-wave(p.xz-vec2(.09,0.),uTime);float dz=wave(p.xz+vec2(0.,.09),uTime)-wave(p.xz-vec2(0.,.09),uTime);vN=normalize(vec3(-dx/.18,1.,-dz/.18));
 vec4 w=modelMatrix*vec4(p,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
`;
const seaFrag=`
 uniform float uTime; varying vec3 vWorld; varying vec3 vN;
 float coast(float x){return 13.-19.*exp(-pow((x+7.)/25.,2.))+2.5*sin(x*.105)+5.*exp(-pow((x-41.)/14.,2.));}
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);}
 void main(){
  vec2 p=vWorld.xz; float s=p.y-coast(p.x),d=max(s,0.);
  vec3 deep=vec3(.012,.082,.143),mid=vec3(.025,.205,.276),shallow=vec3(.063,.32,.30);
  vec3 col=mix(shallow,mid,smoothstep(.2,12.,d));col=mix(col,deep,smoothstep(13.,75.,d));
  if(s<-.8)col=mix(col,vec3(.035,.24,.26),.52);
  float fine=n(p*.85+vec2(uTime*.075,-uTime*.13))*.57+n(p*3.5+vec2(-uTime*.20,uTime*.37))*.43;
  col*=.87+fine*.24;
  vec3 normal=normalize(vN+vec3(sin(p.x*2.7+p.y*1.3+uTime*1.21)*.033,0.,cos(p.y*3.3-p.x*1.8-uTime*1.81)*.045));
  vec3 V=normalize(cameraPosition-vWorld);float fresnel=pow(1.-max(dot(V,normal),0.),4.1);
  vec3 reflected=mix(vec3(.145,.28,.36),vec3(.48,.65,.73),smoothstep(.15,1.,fresnel));
  col=mix(col,reflected,.10+fresnel*.58);
  vec3 sun=normalize(vec3(-.57,.77,.35));vec3 halfv=normalize(sun+V);
  float spec=pow(max(dot(normal,halfv),0.),88.)*(.72+fine*.28);col+=vec3(.95,.90,.71)*spec*.51;
  // The meandering analytic coast is shared by terrain and water. This is
  // shore-aware rolling foam, not a flat white strip.
  float irregular=n(vec2(p.x*.31,p.y*.52))*1.4+n(p*2.4)*.22;
  float wash=sin(d*2.5-uTime*1.08+irregular*1.8);
  float band=exp(-pow((d-(.32+.20*sin(uTime*.8+p.x*.19)))*1.8,2.));
  float front=pow(max(0.,wash),15.)*exp(-d*.41)*smoothstep(.05,.5,d);
  float foam=clamp((band*.76+front*.36)*(.35+.68*smoothstep(.12,.74,fine)),0.,.87)*smoothstep(-.8,.02,s);
  col=mix(col,vec3(.76,.89,.83),foam);
  float distant=smoothstep(90.,230.,distance(cameraPosition,vWorld));col=mix(col,vec3(.45,.61,.65),distant*.63);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;
function makeWater(ctx){
 const T=ctx.THREE,g=new T.PlaneGeometry(245,247,123,123);g.rotateX(-Math.PI/2);g.translate(0,.045,27);
 const mat=new T.ShaderMaterial({name:'Ocean / depth gradient, animated waves and shore foam',uniforms:{uTime:{value:0}},vertexShader:seaVert,fragmentShader:seaFrag,side:T.FrontSide});
 const m=addMesh(ctx,g,mat,'Emerald sea | animated shore, waves, reflections',0,0,0,'common',false);
 m.receiveShadow=false;
 // Adjoining ocean tiles extend far beyond the camera framing, continuing
 // the identical shore-aware shader; no overlap with the high-resolution sea.
 for(const [x0,x1,z0,z1] of [[-700,-122.5,-96.5,150.5],[122.5,700,-96.5,150.5],[-700,700,150.5,790]]){
  const farG=new T.PlaneGeometry(x1-x0,z1-z0,100,60);farG.rotateX(-Math.PI/2);farG.translate((x0+x1)/2,.045,(z0+z1)/2);
  const farM=addMesh(ctx,farG,mat,'Distant ocean horizon tile',0,0,0,'common',false);farM.receiveShadow=false;
 }
 return mat.uniforms.uTime;
}
function path(ctx,pts,w,zone='common'){
 const T=ctx.THREE,curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1]))),p=[],colors=[],indices=[],c=new T.Color('#bca687'),edge=new T.Color('#928660'),N=180,cols=9;
 for(let i=0;i<=N;i++){
  const q=curve.getPointAt(i/N),v=curve.getTangentAt(i/N),dx=-v.z,dz=v.x;
  for(let j=0;j<cols;j++){let a=(j/(cols-1)-.5)*w,x=q.x+dx*a,z=q.z+dz*a;let yy=terrainSample(x,z)+.075+.008*Math.sin(i*.65+j*3);p.push(x,yy,z);const cc=c.clone().lerp(edge,j===0||j===cols-1?.55:.08).multiplyScalar(.92+noise(x,z)*.12);colors.push(cc.r,cc.g,cc.b);}
 }
 for(let i=0;i<N;i++)for(let j=0;j<cols-1;j++){const a=i*cols+j,b=a+cols;indices.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
 addMesh(ctx,g,material(T,'#ffffff',.91,{vertexColors:true,side:T.DoubleSide}),'Weathered gravel foot trail',0,0,0,zone,false);
}
function place(ctx,slug,x,z,size,opts={}){
 const {zone='common',yaw=ctx.rand()*TAU,lod='lod1',fit='height',y=terrainSample(x,z),shadow=true,name}=opts;
 ctx.asset(slug,x,y,z,{size,fit,yaw,lod,zone,shadow,name:name||slug.replaceAll('-',' ')});
}
function pier(ctx){
 const T=ctx.THREE,zone='harbor',x=-22.6,z0=shore(x)-.8,z1=z0+12.4,center=(z0+z1)/2,deck=.83;
 const plank=new T.BoxGeometry(2.7,.14,.40),plankMat=material(T,'#99724d',.84),M=new T.InstancedMesh(plank,plankMat,31),dummy=new T.Object3D(),color=new T.Color();
 for(let i=0;i<31;i++){dummy.position.set(x,deck,z0+.20+i*.40);dummy.updateMatrix();M.setMatrixAt(i,dummy.matrix);color.set('#a7835b').multiplyScalar(.83+.28*ctx.rand());M.setColorAt(i,color)}
 M.name='Harbour pier | individually weathered decking';M.castShadow=true;M.receiveShadow=true;M.instanceMatrix.needsUpdate=true;ctx.add(M,zone);
 const wood=material(T,'#71543d',.85);
 for(let j=0;j<5;j++){const z=z0+.65+j*2.65;
  for(let k of [-1,1]){const m=addMesh(ctx,new T.CylinderGeometry(.14,.18,2.1,10),wood,'Timber piling',x+k*1.22,.04,z,zone,true);
    box(ctx,'Capped dock rail post',x+k*1.22,deck+.53,z,.14,1.10,.14,'#977653',zone);
    if(j<4)box(ctx,'Weathered timber railing',x+k*1.22,deck+.94,z+1.32,.105,.12,2.67,'#876345',zone);
  }
 }
 box(ctx,'Longitudinal timber beam',x-.97,deck-.12,center,.18,.20,z1-z0,'#72533c',zone);
 box(ctx,'Longitudinal timber beam',x+.97,deck-.12,center,.18,.20,z1-z0,'#72533c',zone);
 // Sitting area / landing deck with authentic scale and spacing between props.
 box(ctx,'Pier approach',x,.88,z0-1.1,3.2,.22,2.3,'#958063',zone);
 place(ctx,'park-bench',x-1.9,z0-1.8,1.65,{zone,fit:'span',yaw:Math.PI/2,y:1.0});
 place(ctx,'rowboat',x+3.5,z1-1.1,3.0,{zone,fit:'span',yaw:.10,y:.02,lod:'lod1'});
 place(ctx,'sailing-yacht',x+18,z1+19,8.5,{zone,fit:'span',yaw:-.33,y:.02,lod:'lod1'});
}
function lighthouseTerrace(ctx){
 const T=ctx.THREE,zone='headland',x=-45,z=-7,y=heightAt(x,z);
 const baseMat=material(T,'#8f8981',.91);
 addMesh(ctx,new T.CylinderGeometry(5.9,6.25,1.05,48),baseMat,'Lighthouse stone terrace',x,y-.39,z,zone);
 place(ctx,'lighthouse',x,z,15.2,{zone:'common',yaw:.25,y:y+.13,lod:'lod0'});
 // The real lighthouse is the hero. Stone/grass shoulders along approach.
 for(let i=0;i<13;i++){
  let a=(i/13)*TAU,q=x+6.33*Math.cos(a),r=z+6.33*Math.sin(a);
  if(a>3.65&&a<4.65)continue;
  box(ctx,'Low rough stone terrace curb',q,y+.28,r,1.30,.47,.42,'#88837a',zone,-a+Math.PI*.5);
 }
 place(ctx,'park-bench',-41,-12,1.55,{fit:'span',zone,y:heightAt(-41,-12)+.08,yaw:.74});
 place(ctx,'red-cottage',-53,-19,6.2,{fit:'span',zone,yaw:.40});
 place(ctx,'wooden-gate',-38,-17,2.5,{fit:'span',zone,yaw:.4});
 path(ctx,[[-28,-12],[-32,-16],[-39,-17],[-45,-15],[-45,-13],[-45,-10]],1.8,'common');
 for(let i=0;i<8;i++){let q=-39.0-i*.69,r=-11.7-i*.30,yy=heightAt(q,r);box(ctx,'Headland trail waymarker',q,yy+.48,r,.12,.96,.12,'#796144',zone);if(i<7){let q2=q-.69,r2=r-.30,yy2=heightAt(q2,r2),a=new T.Vector3(q,yy+.82,r),b=new T.Vector3(q2,yy2+.82,r2),v=b.clone().sub(a);const geo=new T.CylinderGeometry(.045,.045,v.length(),7),m=addMesh(ctx,geo,material(T,'#a58f75'),'Trail timber safety rail',(q+q2)/2,(a.y+b.y)/2,(r+r2)/2,zone,true);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());}}
}
function forest(ctx){
 const trees=['norway-spruce','norway-spruce','plane-tree','apple-tree','apple-tree','silver-birch','ginkgo-tree'];
 // Midground drifts, rather than uniformly sprinkled objects, so the coast
 // has breathing room and natural contrast.
 const groups=[[-56,-28,14,15,8],[-27,-35,12,13,7],[0,-39,12,15,8],[41,-40,14,16,9],[62,-20,10,9,10],[-16,-17,5,10,4],[3,-20,8,11,6],[47,-11,7,9,5]];
 for(const [cx,cz,count,sx,sz] of groups)for(let i=0;i<count;i++){
  const a=ctx.rand()*TAU,rad=Math.sqrt(ctx.rand()),x=cx+Math.cos(a)*sx*rad,z=cz+Math.sin(a)*sz*rad,slug=trees[Math.floor(ctx.rand()*trees.length)];
  const opt={zone:'common',lod:'lod2',size:5+ctx.rand()*6.5,yaw:ctx.rand()*TAU,shadow:false};
  place(ctx,slug,x,z,opt.size,opt);
 }
 // Intentionally positioned nearer trees create parallax, forest edge vistas.
 for(const [x,z,slug,h,zone] of [
 [-33,-14,'norway-spruce',8.5,'headland'],[-49,-11,'norway-spruce',7.7,'headland'],[-53,-2,'plane-tree',6.8,'headland'],
 [-18,-18,'plane-tree',7.3,'harbor'],[-28,-19,'plane-tree',7.7,'harbor'],[-12,-16,'ginkgo-tree',5.2,'harbor'],[-32,-9,'apple-tree',5.5,'harbor'],[2,-11,'apple-tree',5.8,'harbor'],[-17,-10,'apple-tree',5.4,'harbor'],
 [16,-19,'silver-birch',7.7,'falls'],[35,-17,'norway-spruce',8.3,'falls'],[38,-8,'plane-tree',6.5,'falls'],[12,-15,'norway-spruce',7.0,'falls'],[42,-18,'apple-tree',6.1,'falls'],[8,-15,'plane-tree',6.7,'falls']
 ])place(ctx,slug,x,z,h,{zone,lod:'lod1'});
 for(const [x,z,s] of [[-39,-20,1.1],[-30,-17,.7],[-14,-12,.9],[13,-15,1],[37,-6,.9],[33,-19,.95],[42,-15,1.15]]) {
  place(ctx,'bracken-fern',x,z,s,{zone:'common',lod:'lod2'});
 }
 for(const [x,z,size,slug] of [[-34,-12,1.9,'hazel-shrub'],[-27,-10,1.45,'juniper-shrub'],[-20,-13,1.3,'hazel-shrub'],[-7,-12,1.1,'heather-clump'],[5,-8,1.4,'juniper-shrub'],[-38,-5,1.3,'heather-clump'],[-49,-15,1.35,'juniper-shrub'],[15,-7,1.5,'hazel-shrub'],[37,-6,1.5,'hazel-shrub'],[39,1,1.35,'juniper-shrub'],[18,-16,1.5,'bracken-fern'],[35,-15,1.2,'heather-clump']])place(ctx,slug,x,z,size,{zone:'common',lod:'lod2',shadow:false});
}
// Supplement Tevy foliage with low-cost authored tuft patches. These are
// individually coloured instanced geometry, not repeated flat billboards.
function grassTufts(ctx){
 const T=ctx.THREE,p=[],idx=[],colors=[];
 for(let j=0;j<9;j++){let a=j*2.399,rad=.035+j*.023,x=Math.cos(a)*rad,z=Math.sin(a)*rad,h=.23+.14*Math.sin(j*2.79),w=.035+.016*Math.cos(j*2.32),dx=Math.cos(a+Math.PI*.5)*w,dz=Math.sin(a+Math.PI*.5)*w,k=p.length/3;
 p.push(x-dx,0,z-dz,x+dx,0,z+dz,x+dx*.52+Math.cos(a)*.08,h*.58,z+dz*.52+Math.sin(a)*.08,x-dx*.52+Math.cos(a)*.08,h*.58,z-dz*.52+Math.sin(a)*.08,x+Math.cos(a)*.16,h,z+Math.sin(a)*.16);
 colors.push(.42,.65,.30,.41,.64,.29,.58,.75,.39,.58,.75,.39,.74,.79,.46);idx.push(k,k+1,k+2,k,k+2,k+3,k+2,k+3,k+4)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();
 const patchGroups=[[-38,-7,7,6],[-30,-8,6,3.0],[-17,-9,7,3.0],[-6,-8,7,3.0],[5,-7,5,3],[15,-7,4,5],[34,3,4,5],[40,-6,5,5],[-49,-18,5,6],[-24,-23,9,7],[8,-25,8,7],[40,-26,8,8]];
 const list=[];for(const [cx,cz,rx,rz] of patchGroups)for(let i=0;i<130;i++){let a=ctx.rand()*TAU,r=Math.sqrt(ctx.rand()),x=cx+Math.cos(a)*rx*r,z=cz+Math.sin(a)*rz*r,y=heightAt(x,z);if(y<.32||Math.abs(x-riverX(z))<4.8&&z>-13)continue;list.push({x,y,z,s:.58+ctx.rand()*.75,a:ctx.rand()*TAU});}
 const m=new T.InstancedMesh(g,material(T,'#e5e5ab',.88,{vertexColors:true,side:T.DoubleSide}),list.length),d=new T.Object3D(),c=new T.Color();
 for(let i=0;i<list.length;i++){const q=list[i];d.position.set(q.x,q.y-.015,q.z);d.scale.set(q.s,q.s,q.s);d.rotation.y=q.a;d.updateMatrix();m.setMatrixAt(i,d.matrix);c.set('#bac986').lerp(new T.Color('#839c5d'),ctx.rand());m.setColorAt(i,c)}
 m.name='Coastal groundcover | instanced grass tufts';m.receiveShadow=true;ctx.add(m,'common');
}
function coastalSet(ctx,fallsArr){
 let zone='harbor';
 place(ctx,'boathouse',boathouseX,boathouseZ,9.2,{zone:'common',fit:'span',yaw:.12,y:1.15,lod:'lod1'});
 place(ctx,'lifeguard-tower',-3.7,shore(-3.7)-2.3,4.3,{zone,fit:'height',yaw:.16});
 place(ctx,'beach-umbrella',-8.6,shore(-8.6)-1.5,2.1,{zone,lod:'lod2',yaw:-.38});
 place(ctx,'beach-umbrella',2.3,shore(2.3)-2.0,2.1,{zone,lod:'lod2',yaw:1.1});
 place(ctx,'surfboard',-4.2,shore(-4.2)-3.0,1.85,{zone,fit:'span',yaw:.5});
 path(ctx,[[-28,-12],[-25,-10],[-19,-11],[-11,-10],[-1,-10],[9,-9],[16,-5]],1.8,'common');
 pier(ctx);
 // Tide-worn rocks around headland and eastern headland, naturally clustered.
 for(let i=0;i<15;i++){
  let x=-69+i*3.1+ctx.rand()*1.8,z=shore(x)+(.2+ctx.rand()*2.1)*Math.sin(i*.9);
  place(ctx,['mossy-rocks','granite-boulder','limestone-boulder-medium'][i%3],x,z,1.1+ctx.rand()*2.0,{zone:'common',fit:'span',lod:'lod2',y:Math.max(-.34,heightAt(x,z)-.08),shadow:false});
 }
 // Imposing eroded boulders and rock buttresses emerge from the headland
 // rather than a bare green grassy mound. Mixed masonry-like rock GLBs are
 // staggered to avoid straight regular edges.
 for(const [x,z,w,y,yaw,slug] of [[-48,shore(-48)-2.1,7.4,.1,.28,'rock-outcrop'],[-52,shore(-52)-3.9,9.8,.1,-.33,'rock-outcrop'],[-57,shore(-57)-2.9,6.7,-.15,.65,'mossy-rocks'],[-42,shore(-42)-2.6,5.6,-.08,.41,'granite-boulder'],[-36,shore(-36)-1.5,4.2,-.10,-1.2,'granite-boulder'],[45,shore(45)-2,6.4,.1,.2,'rock-outcrop'],[49,shore(49)-2.7,7.6,.15,-.55,'rock-outcrop']])place(ctx,slug,x,z,w,{zone:'common',fit:'span',lod:'lod1',y,yaw,shadow:true});
 for(let i=0;i<9;i++){
  let x=38+i*3.3,z=shore(x)+ctx.rand()*3.1-1.2;
  place(ctx,i%2?'rock-outcrop':'granite-boulder',x,z,1.6+ctx.rand()*2.15,{zone:'common',fit:'span',lod:'lod2',y:Math.max(-.45,heightAt(x,z)-.2),shadow:false});
 }
 // Actual hinterland rock mass gives the waterfall a believable rocky source.
 for(const [x,z,h,y,yaw] of [[25.5,-12.7,8.6,.02,0],[31.9,-13.6,9.9,.03,.08],[19.2,-13.45,7.6,.04,.12]]){
  place(ctx,'cliff-face',x,z,h,{zone:'common',fit:'height',y,yaw,lod:'lod1'});
 }
 place(ctx,'rock-outcrop',32.3,-7.1,5.7,{zone:'common',fit:'span',y:.10,yaw:.37});
 place(ctx,'mossy-rocks',20.22,-7.0,4.15,{zone:'common',fit:'span',y:.03,yaw:.28});
 // Major animated cascade retained from the original atmosphere kit.
 const wf=createWaterfall({width:5.1,height:8.25,seed:19027});
 wf.position.set(25.55,.12,-10.4);wf.rotation.y=.015;enableAtmosphere(wf);ctx.add(wf,'common');fallsArr.push(wf);
 const streamZone='falls';
 // Stream crossing, matching the ravine's long axis. This walkway is an
 // authored deck over water, so its entrance is never unnaturally submerged.
 const bridgeX=riverX(1.7),bridgeZ=1.7,T=ctx.THREE;
 const left=bridgeX-5.4,right=bridgeX+5.4,yy=Math.max(heightAt(left,bridgeZ),heightAt(right,bridgeZ))+.12;
 const g=new T.Group();g.name='Ravine bridge | arched timber deck and rail';
 const n=29,dx=(right-left)/n,base=material(T,'#8f6140',.83),postMat=material(T,'#68523e',.84),plankGeo=new T.BoxGeometry(dx+.035,.14,1.55),inst=new T.InstancedMesh(plankGeo,base,n),ob=new T.Object3D();
 for(let i=0;i<n;i++){const k=(i+.5)/n,x=left+dx*(i+.5);ob.position.set(x,yy+.52*Math.sin(k*Math.PI),bridgeZ);ob.rotation.z=.52*Math.PI*Math.cos(k*Math.PI)/(right-left);ob.updateMatrix();inst.setMatrixAt(i,ob.matrix);inst.setColorAt(i,new T.Color('#b28a60').multiplyScalar(.8+ctx.rand()*.22));}
 inst.castShadow=inst.receiveShadow=true;g.add(inst);
 const segment=(a,b,radius)=>{const v=b.clone().sub(a);let m=new T.Mesh(new T.CylinderGeometry(radius,radius,v.length(),7),postMat);m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());m.castShadow=true;g.add(m)};
 for(const sign of [-1,1])for(let i=0;i<=10;i++){const k=i/10,x=left+(right-left)*k,y=yy+.52*Math.sin(k*Math.PI),z=bridgeZ+sign*.75,a=new T.Vector3(x,y,z);segment(a,a.clone().add(new T.Vector3(0,1,0)),.057);if(i<10){const k2=(i+1)/10,b=new T.Vector3(left+(right-left)*k2,yy+.52*Math.sin(k2*Math.PI)+1,z);segment(a.clone().add(new T.Vector3(0,1,0)),b,.065)}}
 // Stone abutments stand on both excavated bank shelves, with timber
 // pile supports and two continuous structural stringers below the deck.
 for(const x of [left,right]){
  const y0=heightAt(x,bridgeZ)-.32,sy=yy-y0-.03;
  const ab=new T.Mesh(new T.BoxGeometry(1.25,sy,1.8),material(T,'#777069',.94));ab.position.set(x,y0+sy/2,bridgeZ);ab.castShadow=ab.receiveShadow=true;g.add(ab);
 }
 for(const sign of [-1,1]){
  const z=bridgeZ+sign*.54;
  for(let i=0;i<10;i++){const k=i/10,k2=(i+1)/10;
   segment(new T.Vector3(left+(right-left)*k,yy+.52*Math.sin(k*Math.PI)-.14,z),new T.Vector3(left+(right-left)*k2,yy+.52*Math.sin(k2*Math.PI)-.14,z),.105);
  }
  for(const k of [.17,.83]){let x=left+(right-left)*k,y0=heightAt(x,bridgeZ)-.18,y1=yy+.52*Math.sin(k*Math.PI)-.14;
   if(y1>y0+.12)segment(new T.Vector3(x,y0,z),new T.Vector3(x,y1,z),.14);
  }
 }
 ctx.add(g,streamZone);
 path(ctx,[[7,-10],[12,-7],[15,-4],[17,0],[left,1.7]],1.45,'common');
 path(ctx,[[right,1.7],[35,3],[37,-.4],[39,-4]],1.45,'common');
 for(let i=0;i<5;i++){let z=-6+i*3.6,x=riverX(z);place(ctx,'cattail-clump',x+3.3+.3*Math.sin(i),z,.8+ctx.rand()*.3,{zone:streamZone,lod:'lod2',y:Math.max(.02,heightAt(x+3.3,z)),shadow:false});place(ctx,'common-reed',x-3.5,z+.55,.8+ctx.rand()*.4,{zone:streamZone,lod:'lod2',y:Math.max(.02,heightAt(x-3.5,z)),shadow:false})}
 place(ctx,'water-lily-pads',riverX(-3)+.6,-3,1.65,{zone:streamZone,fit:'span',lod:'lod2',y:.072,shadow:false});
 for(const [x,z] of [[19,-8],[31,-8],[34,-4],[33,3],[15,-12],[9,-6]])place(ctx,'wildflower-patch',x,z,.9+ctx.rand()*.35,{zone:streamZone,fit:'span',lod:'lod2'});
 place(ctx,'park-bench',17.4,-2.6,1.5,{zone:streamZone,fit:'span',yaw:-Math.PI/2});
}
function sdfGeology(ctx){
 // Actual signed-distance union + stratification/fracture field polygonized
 // with marching tetrahedra. The same high-quality library geometry is
 // cloned only four times to keep the GPU budget small; its ivy/talus are
 // surface-conformed by terrain-aaa.js.
 const base=createRockyCliff({seed:19031,cell:.167});
 for(const [name,x,y,z,sx,sy,sz,rot] of [
  ['Emerald Falls west SDF buttress',18.5,.05,-10.9,1.18,1.78,1.16,.12],
  ['Emerald Falls east SDF buttress',32.0,.06,-10.45,1.19,1.73,1.20,-.28],
  ['Windswept headland SDF sea cliff',-49.0,.04,shore(-49)-1.7,1.63,1.48,1.26,-.18],
  ['Headland fracture SDF outcrop',-55.2,-.11,shore(-55.2)-1.56,1.32,1.45,1.19,.39]
 ]){const g=base.clone(true);g.name=name;g.position.set(x,y,z);g.scale.set(sx,sy,sz);g.rotation.y=rot;ctx.add(g,'common')}
 // Extra vines hang down the wall flanks, well clear of the water curtain.
 for(const [x,y,z,seed] of [[22.15,3.98,-9.55,883],[29.1,4.15,-9.50,913]]){
  const ivy=createHangingIvy({seed,width:1.3,height:2.4,strands:10});
  ivy.position.set(x,y,z);ctx.add(ivy,'common');
 }
}
function mistPlume(ctx){
 const T=ctx.THREE,N=135,p=new Float32Array(N*3),ph=new Float32Array(N),sz=new Float32Array(N);
 let seed=16017;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<N;i++){p.set([25.55+(rand()-.5)*3.8,.25+rand()*.45,-8.85+(rand()-.5)*1.2],i*3);ph[i]=rand();sz[i]=.6+rand()*.85;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('aPhase',new T.BufferAttribute(ph,1));g.setAttribute('aSize',new T.BufferAttribute(sz,1));
 const mat=new T.ShaderMaterial({name:'Waterfall spray plume | layered drifting soft droplets',transparent:true,depthWrite:false,uniforms:{uTime:{value:0}},vertexShader:`
 uniform float uTime;attribute float aPhase;attribute float aSize;varying float vAlpha;
 void main(){float life=fract(aPhase+uTime*.125);vec3 p=position;
 p.x+=sin(life*5.2+aPhase*37.)*life*.7;p.y+=life*2.65+sin(life*3.2+aPhase*9.)*.11;p.z+=life*1.94;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((17.+life*57.)*aSize*(12./max(6.,-mv.z)),3.,64.);
 vAlpha=sin(life*3.14159)*(.035+.028*(1.-life));}`,
 fragmentShader:`varying float vAlpha;void main(){vec2 p=(gl_PointCoord-.5)*2.;float r=length(p);float a=exp(-4.6*r*r)*(1.-smoothstep(.62,1.,r))*vAlpha;gl_FragColor=vec4(.78,.91,.92,a);#include <colorspace_fragment>}`.replace('a);#include','a);\n#include').replace('fragment>}','fragment>\n}')});
 const o=new T.Points(g,mat);o.name='Cascade atmospheric spray and mist';o.frustumCulled=false;o.renderOrder=4;ctx.add(o,'common');return mat.uniforms.uTime;
}
function setDressing(ctx){
 const T=ctx.THREE,flags=[],black=material(T,'#363b36',.88),wood=material(T,'#795e44',.9),amber=material(T,'#ffffff',.46,{emissive:'#ffc37e',emissiveIntensity:.42}),cloth=[material(T,'#bd4332',.86,{side:T.DoubleSide}),material(T,'#eadbc3',.86,{side:T.DoubleSide})];
 function lamp(x,z,y,zone){const h=2.32;
   addMesh(ctx,new T.CylinderGeometry(.055,.085,h,10),black,'Harbour lamp post',x,y+h*.5,z,zone,true);
   addMesh(ctx,new T.CylinderGeometry(.19,.22,.16,8),black,'Lantern bottom cap',x,y+h-.08,z,zone,true);
   addMesh(ctx,new T.CylinderGeometry(.16,.21,.42,8),amber,'Warm glass lantern',x,y+h+.12,z,zone,false);
   addMesh(ctx,new T.ConeGeometry(.25,.23,8),black,'Lantern roof',x,y+h+.44,z,zone,true);
   for(let i=0;i<4;i++){let a=i*TAU/4;addMesh(ctx,new T.CylinderGeometry(.015,.015,.46,5),black,'Lantern cage bar',x+.17*Math.cos(a),y+h+.12,z+.17*Math.sin(a),zone,true);}
 }
 lamp(-24.65,shore(-22.6)-1.0,Math.max(1.0,terrainSample(-24.65,shore(-22.6)-1.0)),'harbor');
 lamp(-22.6+1.18,shore(-22.6)+7.4,.91,'harbor');
 lamp(-41.6,-10.2,Math.max(9.2,terrainSample(-41.6,-10.2)),'headland');
 function flag(x,z,y,zone,num){const h=3.1;addMesh(ctx,new T.CylinderGeometry(.047,.075,h,10),wood,'Coastal signal flagstaff',x,y+h*.5,z,zone,true);
  const geo=new T.PlaneGeometry(1.08,.65,18,9);geo.translate(.58,-.34,0);
  for(let i=0;i<geo.attributes.position.count;i++){let px=geo.attributes.position.getX(i),py=geo.attributes.position.getY(i);geo.attributes.position.setY(i,py*(1.-.24*px)+.08*Math.sin(px*2.5));}
  const o=addMesh(ctx,geo,cloth[num%2],'Wind-animated harbour flag',x,y+h,z,zone,false);o.rotation.y=.52+num*.49;o.userData.initialPositions=geo.attributes.position.array.slice();flags.push(o);
 }
 flag(-2.8,shore(-2.8)-2.7,terrainSample(-2.8,shore(-2.8)-2.7),'harbor',0);
 flag(-25,shore(-25)-.4,.98,'harbor',1);
 // Only user-approved existing avatars; no new models or external files.
 const xPier=-22.6,zPier=shore(xPier)-.8+4.9;
 ctx.actor?.('rstyle-bacon-npc',xPier,.91,zPier,{zone:'harbor',clip:'Idle',yaw:.47});
 const bx=-1.4,bz=shore(bx)-2.05;
 ctx.actor?.('rstyle-plaid-npc',bx,terrainSample(bx,bz)+.04,bz,{zone:'harbor',clip:'Idle',yaw:-.67});
 const cx=riverX(1.7),cz=1.7,by=Math.max(heightAt(cx-5.4,cz),heightAt(cx+5.4,cz))+.12+.52+.072;
 ctx.actor?.('rstyle-classic-builder',cx,by,cz,{zone:'falls',clip:'Idle',yaw:Math.PI+.13});
 return flags;
}
function distant(ctx){
 // Layered real Tevy meshes are deliberately behind authored terrain rather
 // than a mountain ring that would close the sea horizon.
 for(const [x,z,w,y,r,id] of [
 [-70,-92,82,15,.08,'mountain-ridge'],[-4,-105,87,15,.40,'mountain-ridge'],[72,-91,88,16,Math.PI*.1,'mountain-ridge'],
 [-39,-152,90,12,.2,'mountain-peak'],[52,-151,88,12,-.3,'mountain-peak'],[-120,-129,84,8,.35,'mountain-ridge'],[125,-129,84,10,-.4,'mountain-ridge']
 ])place(ctx,id,x,z,w,{zone:'common',fit:'span',lod:'lod2',y,yaw:r,shadow:false});
}
function build(ctx){
 const T=ctx.THREE;
 makeTerrain(ctx);outerTerrain(ctx);
 const waterTime=makeWater(ctx),falls=[];
 // Decorative trail clusters follow the land rather than arbitrary gridlines.
 coastalSet(ctx,falls);lighthouseTerrace(ctx);forest(ctx);grassTufts(ctx);distant(ctx);
 sdfGeology(ctx);const mistTime=mistPlume(ctx),flags=setDressing(ctx);
 ctx.scene.userData.emeraldCoast={waterTime,falls,mistTime,flags};
}
function update(ctx,t,dt){
 const a=ctx.scene?.userData?.emeraldCoast;
 if(!a)return;
 if(a.waterTime)a.waterTime.value=t;
 for(const f of a.falls)animateAtmosphere(f,t);
 if(a.mistTime)a.mistTime.value=t;
 for(const flag of a.flags||[]){const pos=flag.geometry.attributes.position,base=flag.userData.initialPositions;for(let j=0;j<pos.count;j++){const x=base[j*3],y=base[j*3+1],amp=.094*Math.pow(Math.max(0,x),1.15);pos.setXYZ(j,x,y+amp*.22*Math.sin(x*6.8-t*2.3),amp*Math.sin(x*8.9-t*3.3+y*1.8)+amp*.44*Math.sin(x*15.1-t*5.1));}pos.needsUpdate=true;flag.geometry.computeVertexNormals();}

}
export default {
 id:'emerald-coast',
 title:'Emerald Coast',
 description:'A wild coastal film location with a luminous cove, windswept lighthouse, timber boathouse and a grand waterfall ravine beneath a forested mountain skyline.',
 genre:'Nature & wilderness',
 sky:'day',
 lighting:{
  sunColor:'#fff0d2',sunIntensity:2.82,hemiColor:'#c8e1ef',hemiIntensity:1.42,
  groundColor:'#6b7c56',exposure:1.04,fogColor:'#b4cbd1',fogNear:145,fogFar:460,
  sunPosition:[-54,62,33]
 },
 bounds:[-84,84,-78,65],
 zones:[
  {id:'harbor',title:'Crescent Cove & harbour',center:[-17,2,1]},
  {id:'headland',title:'Lighthouse headland',center:[-45,11,-7]},
  {id:'falls',title:'Emerald Falls & forest bridge',center:[26,4,-6]}
 ],
 shots:[
  {id:'coast-master',title:'Coastal establishing shot',description:'From the open ocean towards the full crescent coastline, lighthouse and falls.',position:[68,78,82],target:[-3,3,-10],fov:47,zone:'harbor'},
  {id:'harbor-cove',title:'Crescent Harbour',description:'Low water-level view of the old boathouse, pier and lighthouse above the bay.',position:[1.8,3.9,19.0],target:[-24,3.2,-4.5],fov:54,zone:'harbor'},
  {id:'beach-travel',title:'Beach boardwalk',description:'Start of a tracking shot past the sand, umbrellas and harbour headland.',position:[6.9,2.6,shore(6.9)+2.2],target:[-15.2,2.1,shore(-15.2)-1.0],fov:54,zone:'harbor'},
  {id:'lighthouse-trail',title:'Lighthouse ridge',description:'Gravel path rising to the coastal lighthouse terrace against a mountainous skyline.',position:[-34.6,terrainSample(-34.6,-18.8)+2.8,-18.8],target:[-44.5,16.8,-7.0],fov:58,zone:'headland'},
  {id:'falls-ravine',title:'Emerald Falls',description:'A canyon waterfall, stream crossing, layered rock and foreground ferns.',position:[15.7,Math.max(3.7,heightAt(15.7,8.0)+2.2),8.0],target:[26.5,4.1,-9.1],fov:54,zone:'falls'}
 ],
 groundHeight:terrainSample,
 build,update
};
