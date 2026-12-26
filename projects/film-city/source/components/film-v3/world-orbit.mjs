/** ALTAIR: original lunar science expedition. Civilian scenery only. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {createRockyCliff} from '../terrain-aaa.js';
import {addHabitatCampus,HABITAT_ZONES,HABITAT_SHOTS,leafGeo} from './orbit-habitat.mjs';
const PI=Math.PI,TAU=PI*2,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},frac=x=>x-Math.floor(x),hash=(x,z)=>frac(Math.sin(x*127.1+z*311.7+19.38)*43758.5453123);
const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
const fbm=(x,z)=>.54*noise(x,z)+.27*noise(x*2.07+18.3,z*2.07-5)+.13*noise(x*4.13-6,z*4.13+13)+.06*noise(x*8.41+2,z*8.41+9);
const mat=(color,roughness=.75,metalness=0,extras={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extras});
function mesh(g,m,n,x=0,y=0,z=0,shadow=true){const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=shadow;return o}
const box=(w,h,d,m,n,x=0,y=0,z=0,shadow=true)=>mesh(new T.BoxGeometry(w,h,d),m,n,x,y,z,shadow);
const cyl=(r1,r2,h,m,n,x=0,y=0,z=0,seg=18)=>mesh(new T.CylinderGeometry(r1,r2,h,seg),m,n,x,y,z);
const ball=(r,m,n,x=0,y=0,z=0,seg=18)=>mesh(new T.SphereGeometry(r,seg,Math.ceil(seg*.66)),m,n,x,y,z);
const ring=(r,t,m,n,x=0,y=0,z=0,arc=TAU)=>mesh(new T.TorusGeometry(r,t,7,48,arc),m,n,x,y,z);
function group(n,x=0,y=0,z=0){const g=new T.Group();g.name=n;g.position.set(x,y,z);return g}
function beam(a,b,r,m,n){const s=V(...a),e=V(...b),d=e.clone().sub(s),o=cyl(r,r,d.length(),m,n);o.position.copy(s).add(e).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function batch(geo,m,items,n,cast=true){const o=new T.InstancedMesh(geo,m,items.length),q=new T.Object3D();o.name=n;
 for(let i=0;i<items.length;i++){const [x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0]=items[i];q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(rx,ry,rz);q.updateMatrix();o.setMatrixAt(i,q.matrix)}
 o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.castShadow=cast;o.receiveShadow=true;return o}
const basic=color=>new T.MeshBasicMaterial({color}),eMat=(color,strength=.8)=>mat(color,.36,.13,{emissive:color,emissiveIntensity:strength});
const sites=[[-42,-8,23,21],[-23,20,13,15],[5,10,12,12],[25,32,12,11],[53,12,13,13],[-62,-32,13,13],[3,-29,16,10],[47,-30,8.5,7.5],[5,31.25,5,17],[5,51,12,10],[-11,51,12,10],[21,51,12,10],[37,51,12,10],[5,65,12,12],[21,65,12,12],[53,37,14,14],[53,51,9,9]];const routes=[[-25,-4,50,-4,5],[-23,-4,-23,10,4],[5,-4,5,2,4],[25,-4,25,24,4],[53,-4,53,2,4],[31,-4,46,-24,4]];
function terrainHeight(x,z){const a=fbm(x*.023,z*.023),b=fbm(x*.077,z*.077);let y=(a-.5)*3.2+(b-.5)*1.35,edge=smooth((Math.hypot(x/1.15,z)-89)/52),hill=7+fbm(x*.009+4,z*.009-11)*19;y+=edge*hill;const crater=Math.hypot((x-69)/1.1,z+44);y-=2.25*(1-smooth((crater-4)/16));y+=3.1*Math.exp(-Math.pow((crater-23)/5,2));for(const [cx,cz,rx,rz] of sites)y*=smooth((Math.hypot((x-cx)/rx,(z-cz)/rz)-.69)/.5);for(const [x1,z1,x2,z2,w] of routes){const dx=x2-x1,dz=z2-z1,k=clamp(((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz),0,1),dist=Math.hypot(x-x1-k*dx,z-z1-k*dz);y*=smooth((dist-w*.5-.6)/4.2)}return y}
function meshGround(x,z){const step=770/215,u=clamp((x+385)/step,0,214.9999),v=clamp((z+385)/step,0,214.9999),i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,x0=-385+i*step,z0=-385+j*step;
 const a=terrainHeight(x0,z0),b=terrainHeight(x0,z0+step),c=terrainHeight(x0+step,z0+step),d=terrainHeight(x0+step,z0);
 return f+g<=1?a+f*(d-a)+g*(b-a):c+(1-f)*(b-c)+(1-g)*(d-c);
}
function cragForm(src,i){const geo=src.clone(),p=geo.attributes.position,seed=13+i*2.7;for(let j=0;j<p.count;j++){let x=p.getX(j),y=p.getY(j),z=p.getZ(j);
 const k=fbm(x*.65+seed,z*.85-y*.33),fac=1+(k-.5)*.58,base=Math.max(0,y);
 // Break the repetitive rounded silhouettes: sloped shoulders, irregular talus, broader oblique shelves.
 const taper=1-.28*smooth((base-1.7)/2.7);p.setXYZ(j,x*fac*taper+.25*y*Math.sin(seed)+.12*Math.sin(z*3.1+y*1.2),Math.max(0,y*(.79+.29*fbm(x*.35+seed,z*.39))+(.34+base*.20)*Math.sin(x*.96+z*.49+seed)),z*(.93+.34*fbm(x*.74+seed,y*.39))+.17*y*Math.cos(seed));
 }geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();return geo}
function lunarTerrain(material){const geo=new T.PlaneGeometry(770,770,215,215);geo.rotateX(-PI/2);const p=geo.attributes.position,c=[],cold=new T.Color('#474750'),sand=new T.Color('#9f958b'),dust=new T.Color('#66636a'),silt=new T.Color('#775457');for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=terrainHeight(x,z);p.setY(i,y);const k=fbm(x*.085,z*.085),k2=noise(x*.43,z*.43),v=cold.clone().lerp(sand,clamp(.10+k*.62+y*.018,0,.88)).lerp(dust,k2*.18).lerp(silt,Math.max(0,noise(x*.013+7,z*.013-7)-.5)*.3);c.push(v.r,v.g,v.b)}geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();geo.computeBoundingSphere();return mesh(geo,material,'Continuous shaded lunar regolith and crater ridges')}
function noiseMap(){const n=128,b=new Uint8Array(n*n*4);for(let z=0;z<n;z++)for(let x=0;x<n;x++){let f=fbm(x*.12,z*.12),s=hash(x*13.4,z*8.7),v=Math.round(125+72*f+31*s),i=(x+z*n)*4;b[i]=b[i+1]=b[i+2]=v;b[i+3]=255}const tex=new T.DataTexture(b,n,n,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(120,120);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return tex}
function skyDome(){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:true,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec3 d;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec3 p=normalize(d);vec2 uv=vec2(atan(p.z,p.x)/6.2831853+.5,asin(p.y)/3.1415926+.5);float k=n(uv*vec2(38.,20.))*.65+n(uv*vec2(81.,45.))*.35;float band=exp(-pow((p.y-.20*sin(p.x*4.)+.13*p.z)*4.8,2.));vec3 c=vec3(.006,.009,.018)+vec3(.024,.028,.058)*band*k;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});return mesh(new T.SphereGeometry(650,48,28),m,'Continuous deep-violet interplanetary sky',0,25,0,false)}
function stars(rand){const n=3300,p=[],c=[];for(let i=0;i<n;i++){const y=rand()*2-1,q=rand()*TAU,r=530+rand()*30,rr=Math.sqrt(1-y*y),lum=.42+rand()*.58;p.push(Math.cos(q)*rr*r,25+y*r,Math.sin(q)*rr*r);const v=new T.Color(i%9===0?'#ffc5a1':i%7===0?'#b3d6ff':'#f0f2ff').multiplyScalar(lum);c.push(v.r,v.g,v.b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.PointsMaterial({size:1.4,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.75,depthWrite:false,fog:false});const o=new T.Points(g,m);o.name='Starfield with warm and cool stellar colors';return o}
function planetTexture(){const w=512,h=256,dat=new Uint8Array(w*h*4),o1=new T.Color('#14375a'),o2=new T.Color('#4085af'),l1=new T.Color('#405a63'),l2=new T.Color('#9fb3a2'),white=new T.Color('#d5e8f0');for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=i/(w-1)*TAU,v=j/(h-1)*PI,x=Math.cos(u)*Math.sin(v),y=Math.cos(v),z=Math.sin(u)*Math.sin(v),k=fbm(x*3.1+z*2.7+3,y*5.2+z*.8+4),p=fbm(x*11.2+z*2.3+6,y*18.2+z*8.7+26),a=fbm(x*14.5+z*15.2+15,y*21.8+z*7.6+3);let col=o1.clone().lerp(o2,clamp(k*.65+p*.35,0,1));if(k>.515)col=l1.clone().lerp(l2,smooth((k-.50)*5)*.7+p*.3);col.lerp(white,Math.max(smooth((a-.54)*7)*.80,smooth((Math.abs(y)-.83)*7)*.85));col.convertLinearToSRGB();const b=4*(i+j*w);dat[b]=255*col.r;dat[b+1]=255*col.g;dat[b+2]=255*col.b;dat[b+3]=255}const tex=new T.DataTexture(dat,w,h,T.RGBAFormat);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.wrapS=T.RepeatWrapping;tex.needsUpdate=true;return tex}
function planet(){const m=new T.ShaderMaterial({uniforms:{surface:{value:planetTexture()},sun:{value:V(-.65,.75,.55).normalize()}},vertexShader:`varying vec2 v;varying vec3 n;varying vec3 wp;void main(){v=uv;n=normalize(mat3(modelMatrix)*normal);wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform sampler2D surface;uniform vec3 sun;varying vec2 v;varying vec3 n;varying vec3 wp;void main(){vec3 nn=normalize(n),view=normalize(cameraPosition-wp);float daylight=smoothstep(-.13,.18,dot(nn,sun));float edge=pow(1.-max(0.,dot(nn,view)),3.8);vec3 col=texture2D(surface,v).rgb*(.13+max(0.,dot(nn,sun))*.73+.26*daylight);col+=vec3(.045,.30,.58)*edge*(.25+.75*daylight);gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});const g=group('Distant blue parent planet',-50,125,-340),o=mesh(new T.SphereGeometry(72,72,40),m,'Procedural water, continent and cloud planet',0,0,0,false);o.rotation.z=.19;g.add(o);const hm=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`varying vec3 n;varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`varying vec3 n;varying vec3 w;void main(){float e=pow(1.-abs(dot(normalize(n),normalize(cameraPosition-w))),4.1);gl_FragColor=vec4(.12,.45,1.,e*.50);}`});g.add(mesh(new T.SphereGeometry(73.8,60,36),hm,'Thin atmospheric blue scattering limb',0,0,0,false));return {g,surface:o}}
function stripTexture(){const n=128,b=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=((x+y)%32)<16,i=(y*n+x)*4;b[i]=q?235:29;b[i+1]=q?159:34;b[i+2]=q?42:44;b[i+3]=255}const t=new T.DataTexture(b,n,n,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
function canvasLabel(title,sub='',kind='sign'){const c=typeof document!=='undefined'?document.createElement('canvas'):null;if(!c)return basic(kind==='screen'?0x1b7085:0x1f3d54);
 c.width=768;c.height=384;const g=c.getContext('2d');g.fillStyle='#071725';g.fillRect(0,0,768,384);g.fillStyle='#193650';g.fillRect(10,10,748,364);g.strokeStyle='#4f9fb6';g.lineWidth=3;g.strokeRect(16,16,736,352);g.fillStyle='#78e7ed';g.font='bold 30px sans-serif';g.fillText('ALTAIR / EXPEDITION 07',30,57);g.fillStyle='#d8f2f1';g.font='bold 57px sans-serif';g.fillText(title,30,127,700);g.fillStyle='#82b5c4';g.font='25px monospace';g.fillText(sub,30,172,700);
 if(kind==='screen'){for(let i=0;i<4;i++){g.strokeStyle=['#4b98bc','#d1a956','#94b4cc','#80d6bd'][i];g.lineWidth=3;g.beginPath();for(let x=0;x<30;x++){const y=225+26*i+Math.sin(x*.43+i*1.3)*9+Math.cos(x*.9+i)*5;x?g.lineTo(40+14*x,y):g.moveTo(40,y)}g.stroke()}g.strokeStyle='#7bd9df';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.ellipse(610,280,115,22+i*15,.2+i*.25,0,TAU);g.stroke()}g.fillStyle='#ccecff';g.beginPath();g.arc(610,280,23,0,TAU);g.fill()}else{g.fillStyle='#d0a956';g.fillRect(32,210,110,10);for(let i=0;i<14;i++){g.fillStyle=i%3===0?'#a5dce3':'#254e65';g.fillRect(32+i*49,294,35,21)}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,side:T.DoubleSide})}
function label(w,h,m,n,x,y,z,yaw=0){const o=mesh(new T.PlaneGeometry(w,h),m,n,x,y,z,false);o.rotation.y=yaw;return o}
function rbox(w,h,d,r,m,name,x=0,y=0,z=0){return mesh(new RoundedBoxGeometry(w,h,d,2,r),m,name,x,y,z)}
function suitWeave(){const n=32,p=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(x+y*n)*4,v=90+40*(x%4===0)+40*(y%4===0)+Math.floor(hash(x,y)*17);p[k]=p[k+1]=p[k+2]=v;p[k+3]=255}const t=new T.DataTexture(p,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,5);t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.needsUpdate=true;return t}
function curvedLine(points,r,m,name){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),Math.max(8,points.length*4),r,5,false),m,name)}
function bakeRigidJointMeshes(root,exclude){
 const joints=[];root.traverse(o=>{if(o.isGroup)joints.push(o)});
 for(const joint of joints){const by=new Map();for(const o of joint.children){if(!o.isMesh||o.isInstancedMesh||exclude.has(o)||o.material.transparent||Array.isArray(o.material)||!o.geometry.attributes.uv||!o.geometry.attributes.normal)continue;const k=o.material.uuid+':'+Object.keys(o.geometry.attributes).sort().join(',');if(!by.has(k))by.set(k,[]);by.get(k).push(o)}
 for(const parts of by.values()){if(parts.length<2)continue;const gs=parts.map(o=>{const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();o.updateMatrix();q.applyMatrix4(o.matrix);return q}),gg=mergeGeometries(gs,false);gs.forEach(o=>o.dispose());if(!gg)continue;const m=mesh(gg,parts[0].material,joint.name+' assembled rigid costume detail',0,0,0,parts[0].castShadow);for(const part of parts)joint.remove(part);joint.add(m)}}
}
function decorAlien(x,y,z,yaw,name,palette){
 const [skin,cloth,accent]=palette,skinColor=new T.Color(skin),clothColor=new T.Color(cloth),sm=new T.MeshPhysicalMaterial({color:skin,roughness:.54,metalness:.02,clearcoat:.16,clearcoatRoughness:.58}),skinLight=mat(skinColor.clone().lerp(new T.Color(0xdce9cc),.24),.58),skinShade=mat(skinColor.clone().multiplyScalar(.63),.57),cm=mat(cloth,.79,0,{bumpMap:suitWeave(),bumpScale:.012}),am=mat(accent,.40,.2),black=mat(0x071622,.36),eye=eMat(0xa3f8ee,.41),irisColor=mat(name.includes('Sere')?0xd4a963:name.includes('Yarrow')?0xa0d16a:0x70c0d2,.26,.05),boots=mat(0x172333,.63,.18),rubber=mat(0x25313b,.87),edge=mat(clothColor.clone().multiplyScalar(.66),.62),metal=mat(0x8798a2,.31,.57);
 const g=group(name,x,y,z);g.rotation.y=yaw;
 const hip=group('Alien pelvis',0,.92,0),chest=group('Ribbed explorer tunic',0,1.20,0);
 hip.add(rbox(.54,.27,.37,.055,cm,'Padded waist'),rbox(.58,.13,.38,.025,edge,'Utility webbing belt',0,.09,0),rbox(.16,.1,.07,.023,am,'Machined waist clasp',0,.09,.222));
 for(const s of [-1,1])hip.add(rbox(.15,.17,.13,.025,am,'Belt mounted instrument pouch',s*.225,.018,-.15),rbox(.12,.06,.055,.013,metal,'Belt latch',s*.16,.10,.216));
 chest.add(rbox(.67,.64,.40,.075,cm,'Woven pressure suit chest',0,.12,0),rbox(.50,.14,.073,.023,am,'Raised yoke collar plate',0,.31,.219),rbox(.12,.32,.053,.017,edge,'Central bonded zipper seam',0,.095,.228),rbox(.12,.045,.065,.012,metal,'Zipper pull',0,.245,.258),rbox(.43,.53,.22,.05,boots,'Compact breathing pack',0,.13,-.30),rbox(.29,.29,.05,.016,metal,'Life support vent cover',0,.11,-.426));
 for(const s of [-1,1]){for(let i=0;i<3;i++)chest.add(rbox(.15,.035,.045,.009,edge,'Stitched lower rib reinforcement',s*.205,-.065+i*.055,.22));chest.add(rbox(.15,.14,.054,.02,am,'Insulated chest sensor',s*.205,.16,.255),rbox(.105,.067,.015,.012,eye,'Sensor readout panel',s*.205,.16,.29),curvedLine([[s*.22,.36,-.3],[s*.29,.28,-.24],[s*.315,.06,-.21],[s*.24,-.12,-.19]],.025,black,'Braided breathing-set hose'));}
 for(let i=0;i<4;i++)chest.add(box(.18,.015,.015,edge,'Pack ventilation rib',0,.02+i*.055,-.452));
 const limbs=[];
 for(const s of [-1,1]){
  const arm=group('Shoulder',s*.41,.26,0),elbow=group('Elbow',0,-.31,0),hand=group('Wrist',0,-.29,0);
  arm.add(rbox(.23,.31,.25,.045,cm,'Padded upper sleeve',0,-.15,0),ball(.12,boots,'Soft shoulder ball joint',0,0,0,12),rbox(.26,.15,.29,.035,am,'Pressure suit padded shoulder cap',0,-.045,0),rbox(.15,.12,.055,.016,edge,'Arm utility patch',0,-.16,.145));
  elbow.add(rbox(.19,.29,.22,.035,cm,'Pressure glove forearm shell',0,-.146,0),rbox(.22,.12,.26,.025,am,'Wrist instrument cuff',0,-.242,0),rbox(.13,.05,.035,.009,eye,'Wrist status readout',0,-.242,.145),ball(.08,edge,'Elbow articulated gasket',0,0,0,11));
  hand.add(rbox(.185,.122,.19,.018,sm,'Three-finger glove palm',0,-.06,0),rbox(.164,.055,.025,.015,skinLight,'Raised knuckle skin plate',0,-.047,.105));
  const fingers=[];for(let i=0;i<3;i++){const xx=(i-1)*.052,fg=group('Digit '+(i+1),xx,-.109,0);fg.add(rbox(.043,.092,.063,.016,sm,'Finger proximal phalanx',0,-.040,.012),rbox(.042,.043,.060,.014,skinLight,'Finger tactile pad',0,-.097,.012));hand.add(fg);fingers.push(fg)}
  const thumb=group('Opposable thumb',-s*.10,-.052,.025);thumb.rotation.z=-s*.56;thumb.add(rbox(.055,.095,.065,.016,skinShade,'Thumb grip pad',0,-.04,.008));hand.add(thumb);elbow.add(hand);arm.add(elbow);chest.add(arm);
  const leg=group('Hip joint',s*.17,.88,0),knee=group('Knee',0,-.43,0),foot=group('Ankle',0,-.345,0);
  leg.add(rbox(.25,.43,.29,.043,cm,'Woven thigh panel',0,-.215,0),rbox(.175,.24,.055,.022,edge,'Thigh tool pocket',s*.022,-.19,.152),rbox(.15,.042,.06,.012,am,'Pocket fastener',s*.022,-.12,.183));
  knee.add(ball(.11,edge,'Flexible knee joint',0,-.015,0,11),rbox(.23,.34,.27,.043,boots,'Shin climbing gaiter',0,-.175,0),rbox(.19,.19,.075,.022,am,'Protective padded kneecap',0,-.055,.155),rbox(.13,.21,.047,.015,edge,'Raised shin insert',0,-.205,.145));
  foot.add(rbox(.272,.135,.40,.04,boots,'Shaped explorer boot',0,-.027,.075),rbox(.28,.035,.415,.012,rubber,'Textured moon-grip sole',0,-.092,.075),rbox(.26,.07,.12,.025,am,'Rounded boot toe bumper',0,-.02,.227),rbox(.17,.055,.063,.016,metal,'Ankle strap buckle',0,.035,.17));
  for(let i=0;i<5;i++)foot.add(rbox(.247,.018,.035,.005,rubber,'Serrated sole cleat',0,-.107,-.085+i*.071));
  knee.add(foot);leg.add(knee);g.add(leg);limbs.push({s,arm,elbow,hand,fingers,thumb,leg,knee,foot});
 }
 const head=group('Alien expressive head',0,1.86,0),w=name.includes('Sere')?.60:name.includes('Yarrow')?.51:.55,headH=name.includes('Yarrow')?.50:.465;
 head.add(rbox(w,headH,.45,.082,sm,'Rounded block-proportioned stylized alien head'),rbox(w*.64,.17,.15,.053,skinLight,'Sculpted lower jaw plane',0,-.165,.105),rbox(.12,.10,.082,.030,skinShade,'Small sculpted nose bridge',0,-.068,.23),rbox(.066,.047,.049,.018,skinLight,'Nose tip',0,-.101,.266));
 const smile=group('Smile',0,-.155,.257);smile.add(rbox(.19,.050,.024,.012,black,'Mouth cavity'),rbox(.14,.012,.009,.004,skinLight,'Upper lip contour',0,.025,.007),rbox(.13,.009,.009,.003,skinShade,'Lower lip contour',0,-.023,.008),rbox(.105,.010,.009,.003,mat(0xbbdfcd,.48),'Subtle upper teeth',0,.014,.013));head.add(smile);
 const eyes=[];
 for(const s of [-1,1]){
  const xx=s*w*.247,eyeZ=.215,eyeR=name.includes('Yarrow')?.112:.100;
  const socket=ball(eyeR+.025,skinShade,'Sculpted dark orbital eye socket',xx,.072,eyeZ,18);socket.scale.set(1.03,.76,.35);
  const orb=ball(eyeR,black,'Glossy alien eye globe',xx,.078,.236,18);orb.scale.set(1.04,.72,.32);const ir=ball(eyeR*.53,irisColor,'Colored iris',xx,.078,.264,16);ir.scale.set(.86,.93,.25);const pupil=ball(eyeR*.29,black,'Pupil',xx,.079,.276,12);pupil.scale.z=.30;
  const shine=ball(.018,eye,'Eye catchlight',xx-.016,.101,.283,10);shine.scale.set(1,.76,.30);head.add(socket,orb,ir,pupil,shine);eyes.push({socket,orb,ir,pupil,shine,sy:[.76,.72,.93,1,.76]});
  head.add(curvedLine([[xx-.107,.142,.230],[xx-.05,.174,.238],[xx+.02,.171,.239],[xx+.09,.141,.232]],.017,skinShade,'Expressive sculpted eyebrow ridge'));
  const cheek=ball(.08,skinLight,'Soft cheekbone',s*.175,-.065,.204,12);cheek.scale.set(1.15,.55,.40);head.add(cheek);
  for(let i=0;i<3;i++){const freck=ball(.009,skinShade,'Pigmented facial freckles',s*(.16+i*.032),-.065-.008*i,.239,8);freck.scale.z=.20;head.add(freck)}
  const ear=mesh(new T.ConeGeometry(.126,.31,7),sm,'Rounded pointed lateral crest',s*(w/2+.045),.075,-.015);ear.rotation.z=-s*1.07;head.add(ear);const eInner=mesh(new T.ConeGeometry(.078,.23,6),skinLight,'Lateral crest inner membrane',s*(w/2+.054),.07,.007);eInner.rotation.z=-s*1.07;head.add(eInner);
  const anten=beam([s*.12,.19,-.035],[s*.16,.35,-.035],.025,am,'Sensory crest');head.add(anten,ball(.051,eye,'Sensory glow',s*.16,.35,-.035,12));
 }
 if(name.includes('Yarrow')){for(let i=-2;i<=2;i++){const leaf=mesh(new T.SphereGeometry(.15,12,8),mat(0x447d67,.57),'Leaf-shaped botanical crest',i*.075,.26+.018*Math.abs(i),-.06);leaf.scale.set(.34,1.1,.48);leaf.rotation.z=-i*.33;head.add(leaf)}chest.add(rbox(.48,.29,.033,.015,mat(0x88b780,.66),'Ecology tunic embroidered panel',0,.13,.245));for(let i=0;i<5;i++)chest.add(curvedLine([[-.185+i*.075,.02,.27],[-.16+i*.075,.16,.266],[-.18+i*.075,.22,.266]],.008,skinLight,'Embroidery leaf vein'))}
 else if(name.includes('Sere')){const cmr=mat(0x9cd4e2,.35,.15,{emissive:0x284b63,emissiveIntensity:.24});for(let i=-2;i<=2;i++){const gem=mesh(new T.OctahedronGeometry(.12+(.06*(2-Math.abs(i))),0),cmr,'Faceted geological mineral headdress',i*.095,.27,-.04);gem.scale.set(.59,1.35,.64);head.add(gem)}for(const s of [-1,1])chest.add(mesh(new T.IcosahedronGeometry(.19,0),am,'Geologist shoulder guard',s*.38,.3,0))}
 else if(name.includes('Cress')){const visor=rbox(.57,.23,.084,.035,new T.MeshPhysicalMaterial({color:0x80cbdf,metalness:.18,roughness:.15,transparent:true,opacity:.18,depthWrite:false}),'Orbital optical visor',0,.075,.278,false);head.add(visor,rbox(.57,.065,.10,.020,am,'Visor brow support',0,.194,.265));for(const s of [-1,1])head.add(ball(.13,boots,'Orbital acoustic ear pad',s*.29,.075,-.015,14),ball(.075,metal,'Machined earpad trim',s*.37,.075,-.015,12))}
 else chest.add(rbox(.33,.15,.035,.018,mat(0xa9d4bd,.5),'Botanical laboratory identity panel',-.14,.05,.255));
 g.add(hip,chest,head);bakeRigidJointMeshes(g,new Set(eyes.flatMap(e=>[e.socket,e.orb,e.ir,e.pupil,e.shine])));return {g,hip,chest,head,limbs,eyes,smile,phase:x*.23+z*.13};
}
const ALIEN_ACTIONS=Object.freeze(['Idle','Talk','Wave','Walk','Run','Inspect','Point','Celebrate','Think']);
const ALIEN_PRESETS=[
 {id:'altair-thale',name:'Thale - Xeno-Botanist',palette:[0x76b9a9,0x375b82,0xc7a35e]},
 {id:'altair-yarrow',name:'Yarrow - Greenhouse Ecologist',palette:[0xa5c99b,0x597a43,0xd3bb75]},
 {id:'altair-sere',name:'Sere - Crater Geologist',palette:[0x829eab,0x664b80,0x72c2cf]},
 {id:'altair-cress',name:'Cress - Orbital Observer',palette:[0x9cbcc7,0x416a88,0xbd9764]}
];
export const ORIGINAL_CAST=Object.freeze(ALIEN_PRESETS.map(({id,name})=>Object.freeze({id,name,actions:ALIEN_ACTIONS})));
function poseAlien(q,t,action='Idle'){
 const mode=String(action).toLowerCase(),tt=t+q.phase,bphase=tt%4.2,blink=bphase>3.94?1-.86*Math.sin(Math.PI*clamp((bphase-3.94)/.26,0,1)):1,gesture=Math.sin(tt*.84)*.32,isWalk=mode==='walk'||mode==='run',cycle=tt*(mode==='run'?9.5:5.2),run=mode==='run';
 const bodyLift=isWalk?-.068+(run?.035:.013)*Math.sin(cycle*2):.009*Math.sin(tt*1.4);
 q.head.rotation.set(Math.sin(tt*.46)*.055,Math.sin(tt*.59)*.17,0);q.chest.rotation.set(0,0,Math.sin(tt*.80)*.022);q.chest.position.y=1.20+bodyLift;q.hip.position.y=.92+bodyLift;q.head.position.y=1.86+bodyLift;
 for(const e of q.eyes){e.socket.scale.y=.76*blink;e.orb.scale.y=.72*blink;e.ir.scale.y=.93*blink;e.pupil.scale.y=blink;e.shine.scale.y=.76*blink}
 const mouth=q.smile;if(mouth){mouth.scale.y=mode==='talk'?1+1.35*Math.abs(Math.sin(tt*10.5)*Math.sin(tt*4.3)):mode==='celebrate'?1.16:1;mouth.scale.x=mode==='celebrate'?1.26:mode==='think'?.85:1}
 for(const l of q.limbs){const s=l.s,phase=cycle+(s<0?PI:0);l.arm.rotation.set(-.15+gesture*s,0,-s*.14);l.elbow.rotation.set(-.20-Math.max(0,gesture*s)*1.25,0,0);l.hand.rotation.set(0,0,0);l.leg.rotation.set(Math.sin(tt*.62+s)*.018,0,0);l.knee.rotation.set(.025,0,0);l.foot.rotation.set(-l.leg.rotation.x-l.knee.rotation.x,0,0);l.leg.position.y=.892;
  const curl=(mode==='celebrate'?.50:mode==='think'?.45:.12)+.06*Math.sin(tt*2+s);l.fingers.forEach(f=>f.rotation.set(curl,0,0));l.thumb.rotation.x=.08;
  if(isWalk){
   // Two-segment inverse-kinematic ankle path. Stance ankle stays at the
   // actual ground clearance; swing foot lifts along an arc. Actor placement is untouched.
   const h=.88+bodyLift,ankle=.130+(run?.225:.15)*Math.max(0,Math.cos(phase)),stride=(run?.34:.25)*Math.sin(phase),dy=ankle-h,dz=stride,L1=.43,L2=.345,D=clamp(Math.hypot(dy,dz),.1,L1+L2-.0001),k=Math.acos(clamp((D*D-L1*L1-L2*L2)/(2*L1*L2),-1,1)),theta=Math.atan2(-dz,-dy)-Math.atan2(L2*Math.sin(k),L1+L2*Math.cos(k));
   l.leg.position.y=h;l.leg.rotation.x=theta;l.knee.rotation.x=k;l.foot.rotation.x=-theta-k;l.arm.rotation.x=-Math.sin(phase)*(run?.61:.38);l.elbow.rotation.x=-.22-(run?.37:.06);l.hand.rotation.x=.06;q.chest.rotation.y=.045*Math.sin(phase)*s;
  }else if(mode==='wave'&&s===1){l.arm.rotation.z=-1.75;l.arm.rotation.x=-.37;l.elbow.rotation.x=-1.1;l.elbow.rotation.z=Math.sin(tt*6.8)*.43;l.hand.rotation.z=.2*Math.sin(tt*6.8);l.fingers.forEach(f=>f.rotation.x=.02)}
  else if(mode==='talk'){l.arm.rotation.x=-.35+.16*Math.sin(tt*4+s);l.elbow.rotation.x=-.60-.34*Math.sin(tt*3+s);l.elbow.rotation.z=s*.16;l.hand.rotation.x=.12*Math.sin(tt*5+s);l.fingers.forEach((f,i)=>f.rotation.x=.13+.13*Math.sin(tt*4+i))}
  else if(mode==='inspect'){l.arm.rotation.x=-.7;l.elbow.rotation.x=-.62;l.arm.rotation.z=-s*.24;q.head.rotation.x=.23;q.head.rotation.y=Math.sin(tt*.9)*.17;l.fingers.forEach((f,i)=>f.rotation.x=.55+.06*i)}
  else if(mode==='point'&&s===1){l.arm.rotation.x=-1.42;l.elbow.rotation.x=-.05;l.arm.rotation.z=-.08;q.head.rotation.y=.12;l.fingers.forEach((f,i)=>f.rotation.x=i===0?.02:.89);l.thumb.rotation.x=.48}
  else if(mode==='celebrate'){l.arm.rotation.z=-s*(1.55+Math.sin(tt*5.5)*.2);l.elbow.rotation.x=-.48;l.leg.rotation.x=Math.sin(tt*3+s)*.08;l.knee.rotation.x=.12;l.foot.rotation.x=-l.leg.rotation.x-l.knee.rotation.x;q.chest.rotation.z=.06*Math.sin(tt*4.4)}
  else if(mode==='think'&&s===1){l.arm.rotation.x=-.65;l.elbow.rotation.x=-1.62;l.arm.rotation.z=-.18;q.head.rotation.z=-.09;q.head.rotation.y=.20;l.fingers.forEach((f,i)=>f.rotation.x=i===0?.25:.65)}
 }
}
export function createOriginalCharacter(id){
 const p=ALIEN_PRESETS.find(a=>a.id===id);if(!p)return null;const q=decorAlien(0,0,0,0,p.name,p.palette);
 q.g.userData={...q.g.userData,originalCharacter:id,actions:ALIEN_ACTIONS};poseAlien(q,0);
 return {object:q.g,update:(t=0,dt=.016,action='Idle')=>poseAlien(q,t,action)};
}
function build(ctx){
 const rand=ctx.rand,fx={planet:null,vehicles:[],aliens:[],dishes:[],drones:[],orbitals:[],holo:[],dust:[]};ctx.orbitFX=fx;
 const a=(o,z='common')=>(ctx.add(o,z),o);
 const asset=(slug,x,y,z,size,zone='common',yaw=0,fit='height',lod='lod2',shadow=true)=>ctx.asset(slug,x,y,z,{size,zone,yaw,fit,lod,shadow});
 const hull=mat(0xc9d7df,.49,.24),cream=mat(0xe7e9e8,.50,.12),slate=mat(0x243746,.69,.32),steel=mat(0x556979,.47,.68),black=mat(0x182329,.78,.16),apron=mat(0x464a50,.93,.06),white=mat(0xdfe2cf,.58),amber=mat(0xc99448,.59,.17),blue=mat(0x29627e,.53,.22),cyan=eMat(0x72e9fa,.68),marker=eMat(0xffc96b,.65),hazard=mat(0xffffff,.62,.14,{map:stripTexture()});
 a(lunarTerrain(mat(0xffffff,.985,0,{vertexColors:true,bumpMap:noiseMap(),bumpScale:.065})));a(skyDome());a(stars(rand));const pl=planet();a(pl.g);fx.planet=pl.surface;
 const cliff=createRockyCliff({seed:826,cell:.27}),rnode=cliff.getObjectByName('SDF polygonized rock face'),rockGeo=rnode.geometry,rockGeos=[0,1,2,3].map(i=>cragForm(rockGeo,i)),rockMat=mat(0x706b75,.94);
 for(let i=0;i<13;i++){const q=TAU*(i+.25)/13,r=93+rand()*16,x=Math.cos(q)*r,z=Math.sin(q)*r,o=mesh(rockGeos[i%4],rockMat,'Asymmetric polygonized SDF lunarscape shelf',x,meshGround(x,z)-.4,z);o.scale.set(4.3+rand()*3.6,.55+rand()*1.6,3.2+rand()*2.5);o.rotation.set(.035*Math.sin(i),q+rand()*.8,.08*Math.cos(i));a(o)}
 for(const [x,z,s] of [[91,-51,2.3],[74,-67,2.5],[50,-65,2.3],[95,-31,2],[67,-21,1.1],[38,-50,1.25],[-78,-54,2.2]]){const o=mesh(rockGeos[Math.abs(Math.round(x+z))%4],rockMat,'Fractured crater escarpment',x,meshGround(x,z)-.12,z);o.scale.set(s*1.35,s*.54,s*.85);o.rotation.set(.06*Math.cos(x),rand()*TAU,.08*Math.sin(z));a(o,'valley')}
 const rockGroups=[[],[],[]];for(let i=0;i<1300;i++){const x=(rand()-.5)*256,z=(rand()-.5)*208;if(sites.some(([cx,cz,rx,rz])=>Math.hypot((x-cx)/rx,(z-cz)/rz)<1.12)||Math.abs(z+3)<7&&x>-62&&x<58||Math.hypot(x-58,z+22)<11)continue;const s=.11+Math.pow(rand(),3.2)*.92,tilt=rand()*.9;rockGroups[i%3].push([x,terrainHeight(x,z)+s*.26,z,s,s*(.43+rand()*.55),s*(.7+rand()),tilt,rand()*TAU,tilt])}
 [0x77727a,0x4d4a53,0x8c817a].forEach((c,i)=>a(batch(new T.IcosahedronGeometry(1,i===0?1:0),mat(c,.97),rockGroups[i],'Instanced irregular regolith stones '+i,false)));
 function deck(x,z,w,d,zone='common',y=.18){a(box(w,.37,d,apron,'Raised compressed-basalt staging slab',x,y-.18,z),zone);a(box(w-.18,.035,d-.18,slate,'Fine raised brushed decking',x,y+.015,z),zone)}
 function walkway(x1,z1,x2,z2,w=4){const len=Math.hypot(x2-x1,z2-z1),angle=Math.atan2(x2-x1,z2-z1),p=group('Segmented colony pedestrian link',(x1+x2)/2,.18,(z1+z2)/2);p.rotation.y=angle;p.add(box(w,.24,len,apron,'Continuous reinforced access causeway'),box(w-.7,.035,len,slate,'Central pathway wearing surface',0,.142,0));for(const s of [-1,1])p.add(box(.15,.08,len,white,'White guidance lane edge',s*(w/2-.27),.14,0));const marks=[];for(let q=-len/2+1.8;q<len/2-1;q+=3.5)marks.push([0,.15,q,.13,.027,.75]);p.add(batch(new T.BoxGeometry(),white,marks,'Repeating centerline marks',false));a(p)}
 walkway(-25,-4,50,-4,5);walkway(-23,-4,-23,10,4);walkway(5,-4,5,2,4);walkway(25,-4,25,24,4);walkway(53,-4,53,2,4);walkway(31,-4,46,-24,4);
 function cableRoute(x,z,length,yaw=0){let g=group('Protected corrugated service cable tray',x,.26,z);g.rotation.y=yaw;g.add(box(.42,.24,length,black,'Service conduit runner'));const ps=[];for(let i=-length/2+.3;i<length/2;i+=.52)ps.push([0,.12,i,.47,.1,.055]);g.add(batch(new T.BoxGeometry(),steel,ps,'Cable-tray ribs'));a(g)}
 cableRoute(-8,-8,31,PI/2);cableRoute(14,14,14,0);cableRoute(43,-8,22,PI/2);
 function bollard(x,y,z,zone='common'){const g=group('Luminous low safety bollard',x,y,z);g.add(cyl(.19,.25,.18,steel,'Wide anchoring foot',0,.09,0),cyl(.09,.11,.66,black,'Brushed barrier post',0,.45,0),cyl(.12,.12,.17,marker,'Amber cap',0,.86,0));a(g,zone)}
 for(let x=-36;x<=40;x+=6){bollard(x,.18,-1.2);bollard(x,.18,-6.8)}
 // Flush civilian shuttle port and service yard.
 const pad=group('Landing platform 07 / civilian passenger transfer',-42,0,-8);a(pad,'port');pad.add(cyl(16.4,16.6,.5,black,'Octagonal reinforced pad base',0,.12,0,48),cyl(16,16,.12,slate,'Landing surface',0,.4,0,64));
 for(const [rr,col,t] of [[13.75,white,.075],[7.6,white,.035],[4.6,amber,.06]]){const r=ring(rr,t,col,'Painted landing guidance line',0,.474,0);r.rotation.x=-PI/2;pad.add(r)}
 const marks=[],beacons=[];for(let i=0;i<28;i++){const q=i/28*TAU;marks.push([Math.sin(q)*12.7,.482,Math.cos(q)*12.7,.14,.035,.86,0,q,0]);beacons.push([Math.sin(q)*15.55,.52,Math.cos(q)*15.55,.18,.11,.18])}
 pad.add(batch(new T.BoxGeometry(),white,marks,'Runway radial guidance marks',false),batch(new T.BoxGeometry(),cyan,beacons,'Flush cyan perimeter guidance lamps',false),box(.42,.035,4,white,'Landing glyph stem',0,.49,0),box(3.3,.035,.42,white,'Landing glyph crossbar',0,.49,0));
 for(const s of [-1,1])pad.add(box(3,.055,1.4,hazard,'Equipment exclusion chevron',s*12.1,.485,2));
 asset('scifi-shuttle',-42,.49,-8,15.8,'port',.18,'span','lod1');
 asset('scifi-freighter',-65,.12,-31,25.5,'port',PI*.16,'span','lod2');
 asset('scifi-hangar',-67,.05,-47,24,'port',PI*.1,'span','lod2');
 asset('spaceplane',-13,.18,-22,9.5,'port',PI*.4,'span','lod1');
 asset('shipping-container-20ft',-58,.13,5,4.2,'port',PI*.5,'span');asset('shipping-container-20ft',-59,.13,10,4.2,'port',PI*.5,'span');
 asset('cargo-hauler-van',-33,.20,13,5.5,'port',PI*.5,'span','lod1');asset('traffic-cone',-50,.48,3,.63,'port');asset('traffic-cone',-49,.48,4,.63,'port');
 asset('astronaut',-37,.47,1,1.91,'port',-.9,'height','lod1');asset('astronaut',-34,.47,1.9,1.91,'port',.8,'height','lod1');asset('control-tower',-11,.1,-12,16,'port',0,'height','lod2');
 const sign=group('Terminal signage monument',-26,0,3);sign.add(box(4.6,.33,.72,slate,'Terminal sign support',0,.2,0),box(.22,2.25,.22,steel,'Pylon left',-1.9,1.34,0),box(.22,2.25,.22,steel,'Pylon right',1.9,1.34,0),box(4.5,2.4,.17,slate,'Terminal illuminated sign case',0,2.5,0),label(4.35,2.17,canvasLabel('PORT 07','CIVILIAN ARRIVALS'),'Spaceport signage',0,2.5,.10));a(sign,'port');
 for(const s of [-1,1]){const g=group('Amber freight-loading gantry support',-53+s*3,.08,10);g.add(box(.32,6,.35,amber,'Gantry upright',0,3,0),box(.93,.4,.93,steel,'Gantry footing',0,.2,0));a(g,'port')}
 a(box(7,.54,.52,amber,'Freight handler overhead beam',-53,6,10),'port');const trolley=group('Cargo inspection gantry trolley',-53,5.56,10);trolley.add(box(.67,.55,.6,slate,'Gantry carriage'),beam([0,-.20,0],[0,-1.3,0],.024,steel,'Short suspended line'),box(.38,.15,.35,amber,'Cargo hoist block',0,-1.37,0));a(trolley,'port');fx.holo.push([trolley,-53,.18,1.5]);
 for(let i=0;i<3;i++)asset('solar-array-truss',-1+i*14,.05,-32,14.8,'utility',0,'span','lod2');
 for(let i=0;i<3;i++)asset('space-station-habitat-module',-2+i*10,.13,-18,8.4,'utility',PI/2,'span','lod2');
 asset('space-station-docking-node',14,.18,-18,3.4,'utility',0,'span','lod1');asset('rooftop-satellite-dish-large',16,1.1,-17,2.4,'utility',-PI/3,'height','lod2');
 // Shared pressure shell: sealed roof, rear and flanks, practical entrance.
 function shell(cx,cz,w,d,h,zone,y=.18,title='PRESSURE MODULE'){deck(cx,cz,w,d,zone,y);const g=group(title,cx,y,cz);a(g,zone);const back=-d/2,front=d/2;
 g.add(box(w,.36,d,hull,'Segmented pressure ceiling',0,h+.16,0),box(w,h,.28,hull,'Rear pressure bulkhead',0,h/2,back),box(.30,h,d,hull,'Left pressure hull',-w/2,h/2,0),box(.30,h,d,hull,'Right pressure hull',w/2,h/2,0));
 for(const s of [-1,1])g.add(box((w-4.4)/2,h,.26,hull,'Entrance flank wall',s*(w/4+1.1),h/2,front),box(.22,h,.58,steel,'Reinforced doorway jamb',s*2.25,h/2,front),box(.22,.24,d+.5,blue,'Lower exterior colored skirting',s*(w/2+.05),.37,0),box(.2,.5,d+.3,slate,'Upper exterior hull fascia',s*(w/2+.05),h-.22,0));
 g.add(box(4.7,.72,.5,steel,'Pressure-door lintel',0,h-.36,front),label(3.3,.82,canvasLabel(title,'LAB ACCESS'),'Module identification',0,h-.40,front+.27));
 const floorpan=[],braces=[],seams=[],leds=[];for(let z=-d/2+1;z<d/2-.8;z+=2){for(let x=-w/2+1;x<w/2-.8;x+=2)floorpan.push([x,.047,z,1.93,.048,1.93]);for(const s of [-1,1]){braces.push([s*(w/2-.14),h/2,z,.31,h,.20]);seams.push([s*(w/2-.31),.48,z,.32,.82,1.48]);leds.push([s*(w/2-.4),h-.14,z,.18,.10,1.48])}}
 g.add(batch(new T.BoxGeometry(),apron,floorpan,'Panelized sealed floor'),batch(new T.BoxGeometry(),steel,braces,'Structural wall ribs'),batch(new T.BoxGeometry(),slate,seams,'Recessed cable wall panels'),batch(new T.BoxGeometry(),cyan,leds,'Cyan ceiling service lights',false));for(const z of [-d*.29,d*.29]){g.add(box(w*.67,.06,.19,eMat(0xaacbe3,.25),'Bright overhead interior light',0,h-.05,z,false));const l=new T.PointLight(0xb6dcec,8.2,15,2);l.position.set(0,h-.93,z);g.add(l)}return g}
 // Open civilian hangar, trusses and corrugated arch roof.
 deck(-23,20,22,23,'hangar',.20);const hang=group('Civilian equipment repair hangar',-23,.22,20);a(hang,'hangar');
 for(const s of [-1,1])hang.add(box(.5,5.2,22,hull,'Pressure hull lower wall',s*10.75,2.60,0),box(.8,.60,22,slate,'Dark lower collision skirting',s*10.75,.42,0),box(.72,.45,22,blue,'Exterior blue edge fascia',s*10.8,4.9,0));
 hang.add(box(21.8,6.9,.45,hull,'Sealed back maintenance wall',0,3.45,-11),box(17.5,.92,.48,slate,'Entrance header',0,6.75,11),box(4.2,.62,.5,blue,'Hangar title fascia',0,7.3,11.3),label(4.0,.68,canvasLabel('MAINT / 02','CIVILIAN SERVICE BAY'),'Hangar number panel',0,7.3,11.57));
 for(let z=-10;z<=10;z+=2.5)for(let i=0;i<11;i++){const q=i/11*PI,s=(i+1)/11*PI;hang.add(beam([Math.cos(q)*11,5+Math.sin(q)*2.55,z],[Math.cos(s)*11,5+Math.sin(s)*2.55,z],.10,steel,'Curved roof transverse truss'))}
 const arch=new T.Shape();arch.moveTo(-11,0);for(let i=0;i<=32;i++){const q=PI-PI*i/32;arch.lineTo(11*Math.cos(q),2.65*Math.sin(q))}for(let i=32;i>=0;i--){const q=PI-PI*i/32;arch.lineTo(10.72*Math.cos(q),2.42*Math.sin(q))}arch.closePath();const roofGeo=new T.ExtrudeGeometry(arch,{depth:22,bevelEnabled:false,steps:1,curveSegments:32});roofGeo.translate(0,5,-11);hang.add(mesh(roofGeo,hull,'Extruded sealed upper roof'));
 for(const s of [-1,1])for(let z=-8;z<9;z+=4)hang.add(box(.15,3.9,.48,steel,'Side hull ribs',s*10.40,2.8,z),box(.15,.17,2.7,cyan,'Recessed overhead maintenance lighting',s*10.12,4.58,z,false));
 for(const z of [-6,5]){const l=new T.PointLight(0xaecfdf,14,23,2);l.position.set(0,5.62,z);hang.add(l)}
 asset('scifi-shuttle',-23,.24,19,12.4,'hangar',0,'span','lod1');asset('robot-arm',-30.3,.25,17.8,4.2,'hangar',PI/2,'span','lod1');asset('industrial-exosuit-loader',-15,.27,15.1,2.8,'hangar',-.3,'height','lod1');asset('tool-chest-bench',-30,.24,24,1.95,'hangar',PI/2,'height');asset('quadruped-robot',-15.6,.25,25,.72,'hangar',-.45,'height','lod1');asset('steel-pallet-rack',-28.5,.24,10.4,6,'hangar',0,'span');asset('wrapped-pallet-load',-31,.24,12,1.05,'hangar');asset('wrapped-pallet-load',-29.4,.24,12,1.05,'hangar');asset('astronaut',-18.8,.24,26.8,1.94,'hangar',-.4,'height','lod1');for(const s of [-1,1])hang.add(box(.43,.05,20,amber,'Amber repair lane floor line',s*5.5,.025,0,false));
 // Mission control with telemetry desks, live globe and adjacent pressure hulls.
 const M=shell(5,10,18,15,4.5,'mission',.2,'MISSION'),boardMat=canvasLabel('ORBITAL STATUS','07 CREW / TELEMETRY ONLINE','screen');
 M.add(box(14.1,2.65,.24,slate,'Main flight information board frame',0,2.88,-7.25),label(13.78,2.40,boardMat,'Primary science mission dashboard',0,2.90,-7.09));
 const stations=[],seats=[];for(let row=0;row<2;row++)for(let i=0;i<3;i++){const x=(i-1)*5,z=-3.2+row*4.15;stations.push([x,.78,z,3.25,1.28,1.2]);const screen=group('Angled flight desk telemetry monitor',x,1.52,z-.28);screen.rotation.x=-.35;screen.add(box(2.75,1.12,.21,black,'Console screen housing'),label(2.58,.94,canvasLabel(row?'EXPERIMENTS':'NAVIGATION','LIVE SCIENCE DATA','screen'),'Console status display',0,0,.12));M.add(screen);seats.push([x,.4,z+1.05,.65,.65,.65]);asset('desktop-monitor',5+x,.21+1.42,10+z-.3,.40,'mission',PI,'height','lod2')}
 M.add(batch(new T.BoxGeometry(),slate,stations,'Six integrated telemetry workstations'),batch(new T.BoxGeometry(),blue,seats,'Mission console seating base'));
 for(let x=-1;x<=1;x++)M.add(box(.63,.58,.10,blue,'Upholstered control seat back',x*5,.77,-2.05),box(.63,.58,.1,blue,'Upholstered control seat back',x*5,.77,2.1));
 const hologram=group('Tabletop orbital survey hologram',0,1.35,-.9);hologram.add(cyl(1.10,1.18,.20,steel,'Holographic table emitter',0,-.13,0),ball(.61,mat(0x4b9fd8,.23,.2,{emissive:0x16415e,emissiveIntensity:.6,wireframe:true}),'Wireframe orbital globe',0,.92,0,20));for(let i=0;i<3;i++){const o=ring(.86+i*.15,.018,cyan,'Rotating orbit tracer',0,.92,0);o.rotation.set(i*.8,i*.5,0);hologram.add(o);fx.orbitals.push([o,i*.21+.07,i*1.1])}M.add(hologram);asset('astronaut',7.1,.22,14.1,1.85,'mission',-.3,'height','lod2');
 // Laboratory: local research instruments and authored transparent specimen tube.
 const L=shell(25,32,18,15,4.65,'lab',.2,'BIO / LAB');
 L.add(box(13.4,2.35,.22,slate,'Research instrument backdrop',0,2.9,-7.25),label(12.9,2.07,canvasLabel('XENOBIOLOGY','MINERAL & BOTANICAL SAMPLES','screen'),'Scientific sample monitoring board',0,2.9,-7.09));
 for(const s of [-1,1])for(let i=0;i<3;i++){const z=-4.7+i*3.6;asset(i===1?'lab-sink-bench':'lab-drawer-bench',25+s*7,.2,32+z,1.10,'lab',s*-PI/2,'height','lod2');asset('test-tube-rack',25+s*7,1.31,32+z,.16,'lab',s*PI/2,'height','lod2')}
 for(let i=0;i<2;i++){asset('lab-island-bench',25+(i-.5)*5,.20,31.1,1.93,'lab',0,'height','lod1');asset('compound-microscope',25+(i-.5)*5,1.25,31.45,.50,'lab',PI*.15,'height','lod1')}
 asset('benchtop-centrifuge',27.6,1.25,30.95,.34,'lab');asset('lab-chest-freezer',17.7,.2,37.5,1,'lab',PI/2,'height','lod1');asset('specimen-stasis-tank',30.5,.2,26.8,2.7,'lab',0,'height','lod1');
 const sample=group('Sealed transparent mineral sample display',-3.4,0,-4.2);sample.add(cyl(.85,.92,.42,steel,'Pressure chamber steel footing',0,.21,0),cyl(.85,.95,.18,slate,'Sealed upper sample cap',0,2.29,0),mesh(new T.CylinderGeometry(.80,.80,1.82,30,1,true),new T.MeshPhysicalMaterial({color:0xafe8e9,roughness:.15,metalness:.12,transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false}),'Faint transparent xenobiology specimen jar',0,1.35,0,false),mesh(new T.IcosahedronGeometry(.49,1),eMat(0x59b7c8,.42),'Luminous biogenic mineral specimen',0,1.32,0));L.add(sample);fx.orbitals.push([sample.children[3],.28,.25]);
 const al=decorAlien(24.4,.2,34.6,-.73,'Thale / indigenous xeno-botanist',[0x76b9a9,0x375b82,0xc7a35e]);a(al.g,'lab');fx.aliens.push(al);asset('astronaut',28.9,.2,35.4,1.85,'lab',.42,'height','lod2');
 // Panelized greenhouse with translucent geodesic shell and actual crops.
 const B=group('Pressure-sealed greenhouse ALTAIR',53,.22,12);a(B,'biodome');const br=10;
 B.add(cyl(10.35,10.5,.46,steel,'Greenhouse reinforced perimeter ring',0,-.15,0,52),cyl(9.78,9.84,.11,apron,'Greenhouse segmented floor',0,.13,0,52));
 const ribsGeo=new T.TorusGeometry(br,.078,8,72,PI),gmat=new T.MeshPhysicalMaterial({color:0xaddaf0,metalness:.07,roughness:.12,transparent:true,opacity:.108,depthWrite:false,side:T.DoubleSide});
 B.add(mesh(new T.SphereGeometry(br,40,20,0,TAU,0,PI/2),gmat,'Pressure dome low-opacity blue glazing',0,.2,0,false));
 for(let i=0;i<8;i++){const o=mesh(ribsGeo,steel,'Geodesic meridian rib',0,.20,0);o.rotation.y=i*PI/8;B.add(o)}
 for(let j=1;j<5;j++){const q=j/6*PI/2,r=br*Math.cos(q),yy=.2+br*Math.sin(q),o=ring(r,.075,cream,'Geodesic latitude brace',0,yy,0);o.rotation.x=-PI/2;B.add(o)}
 for(let i=0;i<4;i++){const q=i*TAU/4;const l=new T.PointLight(0xe6f0ce,12,9,2);l.position.set(Math.cos(q)*6.8,3.1,Math.sin(q)*6.8);B.add(l)}
 const beds=[],soil=[],leaves=[[],[]],pots=[];
 for(let s of [-1,1])for(let row=0;row<3;row++){const x=s*4.1,z=(row-1)*3.7;beds.push([x,.49,z,3.8,.62,2.6]);soil.push([x,.83,z,3.63,.095,2.42]);for(let i=0;i<15;i++){const px=x+(i%5-2)*.66,pz=z+(Math.floor(i/5)-1)*.67;pots.push([px,.97,pz,.33,.25,.33]);for(let j=0;j<5;j++){const q=j*TAU/5+.4*i,ht=.31+rand()*.46;leaves[j%2].push([px+Math.cos(q)*.13,.99+ht*.14,pz+Math.sin(q)*.13,.27,ht,.78,.28+Math.sin(q)*.45,q,Math.cos(q)*.58])}}}
 B.add(batch(new T.BoxGeometry(),hull,beds,'Hydroponic raised nutrient beds'),batch(new T.BoxGeometry(),mat(0x44382c,.94),soil,'Dark wet hydroponic growing mediums'),batch(new T.CylinderGeometry(1,1,1,8),slate,pots,'Individual nutrient collars'),batch(leafGeo(),mat(0x3f9662,.77,0,{side:T.DoubleSide}),leaves[0],'Instanced broad curved crop foliage A',false),batch(leafGeo(),mat(0x82b86a,.72,0,{side:T.DoubleSide}),leaves[1],'Instanced curved crop foliage B',false));
 for(const s of [-1,1])for(let row=0;row<3;row++)asset(row%2?'caged-tomato-plant':'pallet-crop-planter',53+s*6.7,.38,12+(row-1)*4, row%2?1.5:1.7,'biodome',s*PI/2,'height','lod2');
 asset('tree-fern',53,.4,5.5,4.8,'biodome',0,'height','lod2');asset('lady-fern',47.4,.4,6.5,1.22,'biodome',.52,'height','lod2');asset('bird-of-paradise-plant',58.3,.4,5.8,1.76,'biodome',-.38,'height','lod2');asset('pitcher-plant-clump',47.5,.4,17.6,.78,'biodome',.2,'height','lod2');asset('young-potato-plant',58.4,.4,17.8,.68,'biodome',.42,'height','lod2');asset('potted-houseplant',51.2,.4,15.8,1.2,'biodome',0,'height','lod2');asset('scifi-airlock',53,.20,22.2,3.65,'biodome',0,'height','lod1');
 const al2=decorAlien(53,.40,13.9,.95,'Yarrow / greenhouse ecologist',[0xa5c99b,0x597a43,0xd3bb75]);a(al2.g,'biodome');fx.aliens.push(al2);
 // Lunar rover traverse and civilian moving geology crawler.
  // Low-relief, terrain-conforming tire traces and scattered gravel around the rover stage.
 const wheelTrail=new T.Group();wheelTrail.name='Paired compacted regolith wheel paths';const yaw=.35*PI,fx0=Math.sin(yaw),fz0=Math.cos(yaw),rx0=Math.cos(yaw),rz0=-Math.sin(yaw);
 for(const sides of [-1,1]){const pos=[],idx=[];for(let j=0;j<=36;j++){const z=-6+j*.27;for(const r of [-.14,.14]){const x=47+z*fx0+(sides*.83+r)*rx0,w=-30+z*fz0+(sides*.83+r)*rz0;pos.push(x,meshGround(x,w)+.025,w)}if(j){const n=j*2;idx.push(n-2,n-1,n,n-1,n+1,n)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();wheelTrail.add(mesh(geo,mat(0x4d4c54,.98,0,{side:T.DoubleSide}),'Faint rover compacted tread marks',0,0,0,false))}
 a(wheelTrail,'valley');const grit=[];for(let i=0;i<124;i++){const x=40+rand()*15,z=-22-rand()*13,dist=Math.abs((x-47)*rx0+(z+30)*rz0);if(dist<1.3||Math.hypot(x-47,z+30)<2.6)continue;const r=.025+rand()*.12;grit.push([x,meshGround(x,z)+r*.16,z,r,r*.48,r*.77,.21,rand()*TAU,rand()*.25])}a(batch(new T.IcosahedronGeometry(1,0),mat(0x7c7882,.99),grit,'Fine moon gravel around rover tracks',false),'valley');
asset('planetary-rover',47.0,meshGround(47,-30)+.018,-30,3.55,'valley',PI*.35,'span','lod1');asset('astronaut',50,meshGround(50,-28)+.014,-28,1.90,'valley',-.40,'height','lod1');asset('quadruped-robot',54,meshGround(54,-33)+.012,-33,.8,'valley',-PI/3,'height','lod1');
 function crawler(){const g=group('Autonomous civilian geology survey crawler',60,terrainHeight(60,-26)+.03,-26);g.add(box(2.05,.44,1.72,slate,'Survey crawler chassis',0,.64,0),box(1.42,.43,1.36,cream,'Pressure-sealed instrumentation crate',0,1.05,0),box(.52,.34,1.03,blue,'Rear science computer',0,1.43,-.15));const wheels=[];
 for(const s of [-1,1])for(const z of [-.70,.02,.70]){const hub=group('Articulated tire rotation',s*1.17,.4,z);const wheel=cyl(.41,.41,.29,black,'Rubber pneumatic tread',0,0,0,20);wheel.rotation.z=PI/2;const disk=cyl(.24,.24,.31,steel,'Wheel alloy hub',0,0,0,12);disk.rotation.z=PI/2;hub.add(wheel,disk);const tread=[];for(let i=0;i<18;i++){const q=i*TAU/18;tread.push([0,Math.cos(q)*.42,Math.sin(q)*.42,.32,.065,.09,q,0,0])}hub.add(batch(new T.BoxGeometry(),black,tread,'Chevron tire cleats',false));g.add(hub);wheels.push(hub)}
 const mast=group('Rotating civilian optical science mast',0,1.56,0);mast.add(cyl(.055,.07,.76,steel,'Optical camera mast',0,.38,0),box(.38,.23,.25,cream,'Optical survey housing',0,.79,0),box(.18,.115,.035,black,'Camera lens face',0,.79,.139),box(.12,.08,.044,cyan,'Optical lens element',0,.79,.158));g.add(mast);return {g,wheels,mast}}
 const crawlerA=crawler();a(crawlerA.g,'valley');fx.vehicles.push(crawlerA);
 const brightA=mat(0x83d4e5,.25,.15,{emissive:0x265b76,emissiveIntensity:.43,flatShading:true}),brightB=mat(0x9b79cb,.28,.21,{emissive:0x493076,emissiveIntensity:.35,flatShading:true}),crystals=[[],[]];
 for(let i=0;i<39;i++){const q=rand()*TAU,r=5+rand()*13,x=69+Math.cos(q)*r,z=-44+Math.sin(q)*r,h=.85+Math.pow(rand(),1.25)*3.9;crystals[i%2].push([x,terrainHeight(x,z)+h*.43,z,h*.15,h*.52,h*.17,(rand()-.5)*.30,rand()*TAU,(rand()-.5)*.30])}
 const crystalGeo=new T.CylinderGeometry(0,1,2,6,1);[brightA,brightB].forEach((m,i)=>a(batch(crystalGeo,m,crystals[i],'Instanced alien prismatic geological formations '+i),'valley'));
 for(let i=0;i<13;i++){const q=i*TAU/13,r=10+rand()*8,x=69+Math.cos(q)*r,z=-44+Math.sin(q)*r;asset(i%3?'cyan-crystal-shard':'violet-crystal-cluster',x,terrainHeight(x,z),z,1.5+rand()*1.5,'valley',q,'height','lod2')}
 for(let i=0;i<5;i++){const q=i*TAU/5,x=69+Math.cos(q)*17,z=-44+Math.sin(q)*16;asset('basalt-columns',x,terrainHeight(x,z),z,3.5+rand()*2,'valley',q,'span','lod2')}
 for(let i=0;i<4;i++){const q=TAU*i/4,x=69+Math.sin(q)*7.2,z=-44+Math.cos(q)*7.2;bollard(x,terrainHeight(x,z),z,'valley')}
 const al3=decorAlien(69,terrainHeight(69,-38),-38,.6,'Sere / crater geologist',[0x829eab,0x664b80,0x72c2cf]);a(al3.g,'valley');fx.aliens.push(al3);
 for(const [x,z,i] of [[57,-39,0],[79,-48,1]]){const g=group('Hovering civilian mineral sample camera drone',x,terrainHeight(x,z)+2.65,z);g.add(box(.59,.34,.70,cream,'Sample camera pod'),ball(.20,black,'Optical inspection lens',0,0,.41,12));const rot=[];for(const s of [-1,1]){g.add(beam([s*.25,0,0],[s*.68,.04,0],.06,steel,'Decorative wing strut'));const p=group('Rotor motion silhouette',s*.68,.14,0);p.add(box(.78,.035,.10,steel,'Propeller silhouette'),box(.10,.035,.78,steel,'Propeller silhouette cross'));g.add(p);rot.push(p)}a(g,'valley');fx.drones.push({g,rot,base:g.position.clone(),phase:i*2.4})}
 const dustP=[];for(let i=0;i<270;i++)dustP.push(54+rand()*38,1+rand()*3,-61+rand()*42);const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(dustP,3));const dp=new T.Points(dg,new T.PointsMaterial({color:0xc4bfc2,size:.045,transparent:true,opacity:.25,depthWrite:false}));dp.name='Sparse suspended moon dust near survey lamps';a(dp,'valley');fx.dust.push(dp);
 // Elevated orbital observation lounge, transparent panorama, physical docking
 // spine and photovoltaic wings. All equipment is civilian visual scenery.
 const O=group('Orbital habitat Alpha / observation lounge',-43,72,-64);a(O,'orbital');
 O.add(box(16,.68,14,hull,'Armored habitat floor'),box(16,.43,14,hull,'Orbital ceiling pressure hull',0,5.44,0),box(.34,5.1,14,hull,'Port pressure bulkhead',-7.85,2.77,0),box(.34,5.1,14,hull,'Starboard pressure bulkhead',7.85,2.77,0),box(16,.67,.48,hull,'Panorama lower header',0,.65,-6.8),box(16,.78,.48,hull,'Panorama upper header',0,5.06,-6.8),box(16,5.35,.38,hull,'Rear bulkhead behind camera',0,2.78,6.95));
  // Panelized orbital exterior, visible dark seals, raised radiator modules,
 // perimeter truss edges and thermal shielding. Windows stay entirely clear.
 const skinPanels=[],skinSeams=[],fascia=[],roofTiles=[],roofRibs=[],boltTiles=[];
 for(const sign of [-1,1]){for(let row=0;row<2;row++){for(let k=0;k<6;k++){const z=-5.7+k*2.25,y=1.7+row*2.0;skinPanels.push([sign*8.08,y,z,.23,1.77,2.02]);skinSeams.push([sign*8.23,y-.78,z,.12,.11,1.94]);boltTiles.push([sign*8.24,y+.65,z-0.82,.09,.09,.09],[sign*8.24,y+.65,z+.82,.09,.09,.09])}}
  fascia.push([sign*8.10,.58,0,.32,.44,14.24],[sign*8.1,5.1,0,.35,.48,14.2]);O.add(beam([sign*7.9,5.55,-6.65],[sign*7.9,5.55,6.75],.12,steel,'External longitudinal roof pressure rail'));
  O.add(box(.36,2.5,3.9,slate,'External heat-exchanger radiator base',sign*8.27,2.48,2.55));for(let i=0;i<8;i++)O.add(box(.26,2.20,.09,steel,'Parallel exterior radiator fins',sign*8.53,2.48,.82+i*.47));
  const pod=group('Roof services pressure canister',sign*4.85,5.68,-.2);const barrel=cyl(.69,.69,7.8,steel,'External thermal buffer pressure canister',0,.68,0,14);barrel.rotation.x=PI/2;pod.add(barrel);for(const z of [-3.25,-1.65,0,1.65,3.25]){const o=ring(.72,.055,cream,'Canister exterior ring collar',0,.68,z);pod.add(o)}pod.add(box(1.6,.17,8.2,slate,'Pressure canister base frame',0,.1,0));O.add(pod)
 }
 for(let x=-6.5;x<6.8;x+=2.15)for(let z=-5.8;z<6;z+=2.25)roofTiles.push([x,5.70,z,2.03,.20,2.10]);
 for(let z=-6.4;z<6.7;z+=2.15)roofRibs.push([0,5.81,z,15.8,.14,.15]);
 O.add(batch(new T.BoxGeometry(),hull,skinPanels,'Segmented ablation-rated exterior titanium panels'),batch(new T.BoxGeometry(),slate,skinSeams,'Dark hull expansion joints'),batch(new T.BoxGeometry(),blue,fascia,'Continuous blue external pressure reinforcement fascia'),batch(new T.BoxGeometry(),cream,roofTiles,'Roof weathering and thermal cladding plates'),batch(new T.BoxGeometry(),steel,roofRibs,'Cross-braced exterior roofing ribs'),batch(new T.BoxGeometry(),steel,boltTiles,'Individual hull service fasteners',false));
 for(const z of [-7.03,7.18]){O.add(box(16.2,.38,.36,slate,'Exterior transverse pressure reinforcement',0,.74,z),box(16.2,.38,.36,blue,'Exterior upper reinforcement fascia',0,5.07,z));for(const x of [-7.55,7.55])O.add(box(.47,4.55,.37,steel,'Chamfered side pressure rim',x,2.83,z));}
 const endRing=ring(1.82,.14,steel,'Exterior docking seal ring',0,2.72,7.27);O.add(endRing,mesh(new T.CircleGeometry(1.66,28),slate,'Flush dark docking pressure door',0,2.72,7.28),ring(1.22,.07,cream,'Hatch reinforcing collar',0,2.72,7.29));
 for(const sign of [-1,1])for(const z of [-5,0,5]){const light=box(.22,.1,.25,cyan,'Low-profile exterior navigation light',sign*8.28,5.39,z,false);O.add(light)}
const paneMat=new T.MeshPhysicalMaterial({color:0x9ccfeb,roughness:.14,metalness:.05,transparent:true,opacity:.075,depthWrite:false,side:T.DoubleSide});
 for(let i=0;i<5;i++){const x=-6.3+i*3.15;O.add(box(.24,4.12,.52,slate,'Reinforced panoramic window mullion',x-1.575,2.8,-6.75),mesh(new T.PlaneGeometry(2.91,4.08),paneMat,'Optically clear pressure pane',x,2.8,-6.81,false))}O.add(box(.24,4.12,.52,slate,'End mullion',7.875,2.8,-6.75));
 const floorcells=[],walls=[],lightStrips=[];for(let z=-6;z<=6;z+=1.5){for(let x=-7;x<=7;x+=1.4)floorcells.push([x,.355,z,1.35,.038,1.45]);for(const s of [-1,1]){walls.push([s*7.61,1.0,z,.15,1.25,1.38]);lightStrips.push([s*7.5,4.97,z,.14,.08,1.25])}}
 O.add(batch(new T.BoxGeometry(),slate,floorcells,'Orbital habitat individual floor tiles'),batch(new T.BoxGeometry(),blue,walls,'Furnished lower-wall storage'),batch(new T.BoxGeometry(),cyan,lightStrips,'Soft luminous overhead edge strip',false));
 for(const s of [-1,1]){O.add(box(2.9,1.24,.85,blue,'Observation console',s*4.65,.97,-4.45),box(2.95,.13,.85,cream,'Observation console desk surface',s*4.65,1.65,-4.45),label(2.50,.88,canvasLabel('HABITAT','PLANET OBSERVATION','screen'),'Orbit status desk',s*4.65,2.08,-4.6));const l=new T.PointLight(0xb5d8e9,8,15,2);l.position.set(s*4.7,4.15,1);O.add(l)}
 const viewportLight=new T.PointLight(0x85bcff,7,14,2);viewportLight.position.set(0,3.7,-5.9);O.add(viewportLight);
 const al4=decorAlien(-39.5,72.39,-65.2,-PI/2,'Cress / orbital observer',[0x9cbcc7,0x416a88,0xbd9764]);a(al4.g,'orbital');fx.aliens.push(al4);asset('astronaut',-46.8,72.39,-65.0,1.85,'orbital',.9,'height','lod1');
 for(const s of [-1,1]){const station=group('Orbital solar-wing maintenance spine',-43+s*12.1,73.72,-64);station.add(box(8.5,.53,.55,steel,'Habitat exterior docking truss'),box(4.5,.64,3.2,hull,'Habitat utility pressure canister',s*3.0,0,0));const cells=[];for(let x=0;x<8;x++)for(let y=0;y<6;y++)cells.push([s*(5.9+x*.8),0,(y-2.5)*.87,.75,.075,.82]);station.add(batch(new T.BoxGeometry(),mat(0x244f87,.3,.72),cells,'Reflective blue photovoltaic exterior tiles'));for(const z of [-2.7,2.7])station.add(box(7.3,.15,.12,cream,'Solar panel aluminum perimeter rail',s*8.7,0,z));a(station,'orbital')}
 asset('space-station-docking-node',-43,71.7,-54.0,5.5,'orbital',0,'span','lod1');asset('space-station-habitat-module',-43,71.5,-47,9,'orbital',PI/2,'span','lod1');asset('space-station-airlock',-43,72.1,-40.5,3.9,'orbital',0,'span','lod2');
 // Offset rear utility module so it doesn't occlude the window.
 asset('space-station-habitat-module',-33,72,-77,8,'orbital',PI/2,'span','lod2');
 const sat=asset('comms-satellite',-68,82,-80,10.7,'orbital',.36,'span','lod2',false);fx.dishes.push({o:sat,base:V(-68,82,-80),phase:.6});const sat2=asset('comms-satellite',-14,88,-84,9.5,'orbital',-1.15,'span','lod2',false);fx.dishes.push({o:sat2,base:V(-14,88,-84),phase:2.8});
 ctx.actor?.('rstyle-classic-builder',-27,.22,2.1,{zone:'port',clip:'Idle',yaw:.9});ctx.actor?.('rstyle-street-avatar',50,.40,16,{zone:'biodome',clip:'Idle',yaw:-.9});
 addHabitatCampus(ctx,{asset,a,fx,decorAlien});
}
function update(ctx,t,dt){const f=ctx.orbitFX;if(!f)return;if(f.planet)f.planet.rotation.y=t*.012;
 for(const [o,base,s,k] of f.holo)o.position.x=base+Math.sin(t*s)*k;
 for(const [o,s,k] of f.orbitals){o.rotation.y=t*s+k;o.rotation.z=Math.sin(t*.17+k)*.5}
 for(const q of f.vehicles){const ph=t*.075,x=60+Math.cos(ph)*3.8,z=-30+Math.sin(ph)*4;q.g.position.set(x,meshGround(x,z)+.015,z);q.g.rotation.y=Math.atan2(-Math.sin(ph)*3.8,Math.cos(ph)*4);for(const w of q.wheels)w.rotation.x=-t*.71;q.mast.rotation.y=Math.sin(t*.37)*.85}
 for(const {g,rot,base,phase} of f.drones){g.position.x=base.x+Math.sin(t*.31+phase)*.65;g.position.z=base.z+Math.cos(t*.27+phase)*.62;g.position.y=base.y+Math.sin(t*1.2+phase)*.16;g.rotation.y=Math.sin(t*.37+phase)*.5;for(const p of rot)p.rotation.y=t*18}
 for(const p of f.dust)p.position.x=Math.sin(t*.15)*.33;
 for(const d of f.dishes){if(!d.o)continue;d.o.position.x=d.base.x+Math.sin(t*.075+d.phase)*1.7;d.o.position.y=d.base.y+Math.sin(t*.09+d.phase)*.6;d.o.rotation.y=d.phase+t*.018}
 for(const q of f.aliens)poseAlien(q,t,q.activity||'Idle');for(const q of f.fauna||[]){const k=t+q.phase;q.body.scale.y=.82+.035*Math.sin(k*2.2);q.head.rotation.y=.20*Math.sin(k*.86);q.head.rotation.z=.08*Math.sin(k*.95);q.tail.rotation.y=.42*Math.sin(k*2.1);q.tail.rotation.z=.15*Math.sin(k*1.3);q.legs.forEach((l,i)=>l.rotation.z=.035*Math.sin(k*2+i))}
}
export default {
 id:'altair-orbit',title:'Altair Orbit - The Helios Expedition',genre:'Space / Extraterrestrial science',description:'A connected lunar film-city expedition with civilian spaceport, connected lunar crew habitat and lower orbital deck, medical and research rooms, robotics, geodesic and nursery gardens, crystal crater and orbital science observation sets.',sky:'milky-way-night',environmentIntensity:.60,
 lighting:{sunColor:0xd6e8ff,sunIntensity:2.55,hemiColor:0xc2d1ef,hemiIntensity:1.35,groundColor:0x77757c,exposure:1.13,fogColor:0x101b2f,fogNear:117,fogFar:520,sunPosition:[-61,44,36]},
 bounds:[-105,105,-95,85],groundHeight:(x,z)=>Math.max(0,meshGround(x,z)),
 zones:[{id:'port',title:'Altair Civilian Spaceport',center:[-42,1,-8]},{id:'hangar',title:'Shuttle maintenance hangar',center:[-23,1,20]},{id:'mission',title:'Mission control',center:[5,1,10]},{id:'lab',title:'Xenobiology laboratory',center:[25,1,32]},{id:'biodome',title:'Pressure greenhouse',center:[53,1,12]},{id:'valley',title:'Helios crystal crater / Rover traverse',center:[64,1,-41]},{id:'utility',title:'Habitat logistics and solar field',center:[8,2,-28]},{id:'orbital',title:'Orbital Alpha observation and docking station',center:[-43,75,-64]},...HABITAT_ZONES],
 shots:[
 {id:'colony-master',title:'Helios expedition / lunar master',description:'Altair base, civil landing zone, pressure modules, blue planet and illuminated crater edge.',position:[-70,48,80],target:[7,1,14],fov:53,zone:'all'},
 {id:'arrival-pad',title:'Passenger shuttle / arrival',description:'Civilian shuttle under the shining distant world in a lit spaceport, with astronauts and painted landing references.',position:[-50.7,4.8,7.2],target:[-43,2.4,-8],fov:50,zone:'port'},
 {id:'repair-hangar',title:'Maintenance bay / shuttle service',description:'Corrugated arch roof, overhead trusses, cargo equipment and civilian shuttle repair scenery inside an open hangar.',position:[-22.2,2.65,30.0],target:[-23,2.0,17.5],fov:59,zone:'hangar'},
 {id:'mission-control',title:'Mission control / telemetry',description:'Telemetry wall, flight desks and animated orbital survey hologram inside a pressure-sealed practical set.',position:[5,2.65,16.4],target:[5,2.15,3.85],fov:61,zone:'mission'},
 {id:'xeno-lab',title:'Laboratory / indigenous botanist',description:'Specimen chambers, scientific instrumentation, cabinets and original animated alien scientist with a visiting astronaut.',position:[25,2.6,38.7],target:[25,2.0,28.0],fov:60,zone:'lab'},
 {id:'living-dome',title:'Biodome / crop ecology',description:'Geodesic translucent shell, hydroponics, living crops and an expressive indigenous ecologist under softly lit ribs.',position:[53,2.65,19.4],target:[53,2.45,8.9],fov:62,zone:'biodome'},
 {id:'rover-traverse',title:'Rover traverse / survey expedition',description:'Civilian moon rover, survey astronaut, autonomous rolling six-wheel crawler and rocky crater rim beneath the stars.',position:[42.2,2.6,-24.4],target:[48,1.15,-30],fov:51,zone:'valley'},
 {id:'crystal-valley',title:'Helios crater / prismatic valley',description:'Glowing alien minerals, eroded signed-distance cliffs, drifting inspection drones and indigenous field geologist.',position:[80.5,3.7,-29.1],target:[68.4,1.8,-44.8],fov:56,zone:'valley'},
 {id:'orbital-window',title:'Orbital habitat / panorama',description:'Civilian science observation interior, genuine window openings and distant blue atmosphere-ringed planet.',position:[-43,74.65,-58.2],target:[-44,75,-71.2],fov:61,zone:'orbital'},
 {id:'orbital-dock',title:'Orbital Alpha / docking exterior',description:'Connected observation habitat, pressure docking node, reflective solar wings and gently drifting communications satellites.',position:[-68,86,-88],target:[-43,74,-62],fov:48,zone:'orbital'},...HABITAT_SHOTS
 ],build,update
};
