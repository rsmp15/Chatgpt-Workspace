/** Original celestial palace production set. Authored geometry and textures; Tevy dressing resolved by shared engine. */
import * as T from 'three';
import {createHangingIvy,createRockyCliff} from '../terrain-aaa.js';
import {createMarbleStatue,createCeremonialFlag} from '../architecture-aaa.js';
import {createGodRays,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';
const PI=Math.PI, TAU=PI*2;
const V=(x,y,z)=>new T.Vector3(x,y,z), lerp=(a,b,t)=>a+(b-a)*t;
const color=x=>new T.Color(x);
function tex(w,h,draw){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function hash(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function noise(x,y){const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)}
function fbm(x,y){let n=0,a=.55;for(let i=0;i<5;i++){n+=a*noise(x,y);x=x*2.09+2.8;y=y*2.03-1.7;a*=.5}return n}
function marbleTexture(){const t=tex(384,384,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=x/w,ny=y/h,n=fbm(nx*8,ny*8);const f=(nx*2.4+ny*1.5+(n-.5)*.63+.055*Math.sin(ny*19))*TAU;const vein=Math.pow(Math.max(0,Math.sin(f*2.5)),19),fine=Math.pow(Math.max(0,Math.cos(f*5.2+1.3)),36),shade=4.5*(n-.43)-17*vein-3*fine,i=(y*w+x)*4;d.data[i]=240+shade;d.data[i+1]=236+shade;d.data[i+2]=226+shade;d.data[i+3]=255}g.putImageData(d,0,0)});if(t)t.wrapS=t.wrapT=T.RepeatWrapping;return t}
function cloudTexture(){return tex(512,256,(g,w,h)=>{const d=g.createImageData(w,h),balls=[[-.65,.1,.65,.45],[-.27,-.05,.7,.57],[.23,.05,.58,.61],[.58,.18,.52,.43],[.04,.27,.83,.36]];for(let y=0;y<h;y++)for(let x=0;x<w;x++){let u=2*x/(w-1)-1,v=2*y/(h-1)-1,shape=0;for(const [cx,cy,rx,ry] of balls)shape=Math.max(shape,1-Math.sqrt(((u-cx)/rx)**2+((v-cy)/ry)**2));const n=fbm((u+2)*6,(v+2)*4),n2=fbm((u+3)*17,(v+3)*14);const feather=T.MathUtils.smoothstep(x/(w-1),0,.20)*T.MathUtils.smoothstep(1-x/(w-1),0,.20)*T.MathUtils.smoothstep(y/(h-1),0,.24)*T.MathUtils.smoothstep(1-y/(h-1),0,.24);const a=T.MathUtils.smoothstep(shape+.30*(n-.42)+.08*n2,-.10,.35)*feather;const rgb=lerp(205,255,T.MathUtils.clamp(.7-v*.4+n*.15,0,1));const p=(y*w+x)*4;d.data[p]=rgb;d.data[p+1]=rgb-3;d.data[p+2]=rgb-6;d.data[p+3]=Math.floor(a*230)}g.putImageData(d,0,0)})}
const mat=(color,roughness=.62,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
function mesh(geo,mat,name,p=[0,0,0],rot=[0,0,0],shadow=true){const o=new T.Mesh(geo,mat);o.name=name;o.position.set(...p);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=shadow;return o}
function cloudPlane(){
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0}},vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:`
 varying vec3 wp;uniform float time;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 float fbm(vec2 p){float f=0.,a=.5;for(int i=0;i<5;i++){f+=a*n(p);p=p*2.08+vec2(23.,12.);a*=.5;}return f;}
 void main(){vec2 p=wp.xz*.043+vec2(time*.011,time*.004);float c=fbm(p),a=smoothstep(.15,.78,c),b=fbm(p+vec2(.20,-.16));vec3 rgb=mix(vec3(.66,.70,.79),vec3(.98,.91,.83),smoothstep(.19,.80,a+.36*(c-b)));vec2 dr=wp.xz-cameraPosition.xz;float k=smoothstep(115.,580.,length(dr));float warm=pow(max(0.,dot(normalize(dr+vec2(.001)),normalize(vec2(-55.,36.)))),3.);vec3 horizon=mix(vec3(.79,.78,.83),vec3(.96,.83,.66),warm);rgb=mix(rgb,horizon,k);gl_FragColor=vec4(rgb,1.);}
 `});return mesh(new T.CircleGeometry(1450,128),m,'Cloud ocean',[0,-23,0],[-PI/2,0,0],false)
}
function mistHorizon(){
 const m=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,uniforms:{},vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 varying vec3 wp;void main(){
 vec3 d=normalize(wp-cameraPosition);
 float alpha=1.-smoothstep(.025,.195,d.y);
 float warm=pow(max(0.,dot(normalize(d.xz+vec2(.001)),normalize(vec2(-55.,36.)))),3.);
 vec3 haze=mix(vec3(.79,.78,.83),vec3(.96,.83,.66),warm);
 haze=mix(haze,vec3(.88,.82,.77),smoothstep(.005,.18,d.y)*.22);
 gl_FragColor=vec4(haze,alpha);
 }`});
 const q=mesh(new T.SphereGeometry(1300,64,32),m,'Seamless atmospheric horizon',[0,0,0],[0,0,0],false);
 q.renderOrder=-3;return q;
}
function waterMat(){return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0}},vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:`
 varying vec3 wp;uniform float time;void main(){vec2 p=wp.xz;float r=sin(p.x*.91+time*.50+sin(p.y*.48))*sin(p.y*.67-time*.43);float w=sin(p.x*2.3+p.y*1.5-time*.87)*.5+.5;float glint=pow(max(.0,r),8.)*.28+pow(w,18.)*.10;vec3 c=mix(vec3(.032,.19,.24),vec3(.21,.60,.68),.50+r*.13);vec3 v=normalize(cameraPosition-wp);float fres=pow(1.-abs(v.y),3.0);c=mix(c,vec3(.78,.76,.64),fres*.35);c+=vec3(1.,.86,.58)*glint;gl_FragColor=vec4(c,1.);}
 `})}
function fallMat(){return new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false,uniforms:{time:{value:0}},vertexShader:`varying vec2 vUv;uniform float time;void main(){vUv=uv;vec3 p=position;float f=sin(uv.x*19.+uv.y*12.+time*1.3)+.45*sin(uv.x*51.-uv.y*7.-time*2.2);p.z+=.14*f*sin(uv.y*3.14159);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
 varying vec2 vUv;uniform float time;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){return .58*n(p)+.27*n(p*2.07+3.1)+.15*n(p*4.21+8.3);}
 void main(){
  vec2 uv=vUv;float down=1.-uv.y;
  float warp=(fb(vec2(uv.x*9.,uv.y*3.-time*.16))-.5)*.055;
  vec2 p=vec2((uv.x+warp)*48.,uv.y*24.+time*4.9+down*down*9.);
  float braid=fb(p),coarse=fb(vec2(p.x*.36,p.y*.17)),fine=n(vec2(p.x*3.4,p.y*.69));
  float foam=smoothstep(.36,.77,braid*.68+coarse*.32);
  float silks=pow(max(0.,sin((uv.x+warp)*91.+sin(p.y*.17+coarse*7.))),14.)*.22;
  vec3 c=mix(vec3(.22,.52,.59),vec3(.88,.975,1.),clamp(foam*.96+silks+fine*.13,.0,1.));
  c=mix(c,vec3(1.,.91,.69),pow(max(0.,1.-abs(uv.x-.26)*1.8),4.)*.15);
  float edges=smoothstep(.0,.12+coarse*.03,uv.x)*smoothstep(.0,.12+coarse*.03,1.-uv.x);
  float alpha=edges*smoothstep(0.,.19,uv.y)*(.54+.35*foam);
  gl_FragColor=vec4(c,alpha);
 }`})}
function fallingSheet(w,h){const p=[],uv=[],idx=[],cols=28,rows=36;for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){const u=x/cols,v=y/rows,d=1-v;p.push((u-.5)*w*(1+.2*d),-h*d,.8*d*d+.05*Math.sin(u*18.4+v*12.5));uv.push(u,v)}for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const a=y*(cols+1)+x,b=a+1,c=a+cols+1,d=c+1;idx.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
/** An implicit elliptical rock volume. For each y/angle ray solve the signed
 * surface by bisection, then connect the zero-isocontours; tapered form with
 * weathered ledges, sheared strata and vertical fissures, not a primitive. */
function floatingIsland(rx,rz,depth,seed,grass){
 const group=new T.Group();group.name='Signed-field suspended limestone massif';
 const seg=Math.max(rx,rz)>25?128:80,levels=Math.max(rx,rz)>25?44:28,positions=[],vc=[],ix=[];
 function rim(a){return 1+.055*Math.sin(a*7+seed)+.045*Math.cos(a*11-seed)+.03*Math.sin(a*19)}
 function target(a,t){const envelope=Math.pow(1-t, .67)*(1+.09*Math.sin(t*PI));const fade=Math.sin(Math.min(1,t*5)*PI*.5)*(1-t)*.85;const n=fbm((Math.cos(a)+1.4)*7+seed,(Math.sin(a)+1.4)*6+t*14);const stratum=.023*Math.sin(t*TAU*8+.7*Math.sin(a*8+seed))+.018*Math.sin(t*TAU*15+a*3.4);const fissure=.024*Math.sin(a*29+t*4.6)+.014*Math.sin(a*63-t*7);return Math.max(.005,rim(a)*envelope+fade*((n-.47)*.18+stratum+fissure))}
 function sdf(rad,a,t){return (rad-target(a,t))*Math.min(rx,rz)}
 for(let j=0;j<=levels;j++){const t=j/levels;for(let i=0;i<=seg;i++){const a=i/seg*TAU;let lo=0,hi=1.35;for(let k=0;k<15;k++){const m=(lo+hi)*.5;if(sdf(m,a,t)>0)hi=m;else lo=m}const rad=(lo+hi)*.5,warp=(Math.sin(a*19+t*24)+.4*Math.sin(a*47-t*15))*depth*.006*Math.sin(t*PI);
 const y=-.71-depth*t+warp;positions.push(Math.cos(a)*rx*rad,y,Math.sin(a)*rz*rad);
 const layers=.5+.5*Math.sin(t*TAU*11+.45*Math.sin(a*5+seed)+.14*Math.sin(a*31));
 const stain=fbm((Math.cos(a)+1.8)*12+seed,(Math.sin(a)+2)*12+t*20);
 const c=color('#72675d').lerp(color('#c2af91'),Math.min(.82,.20+layers*.29+stain*.35+(1-t)*.14)).multiplyScalar(.83+.20*hash(i,j+seed));if(t<.04)c.lerp(color('#a8aa87'),.4);
 vc.push(c.r,c.g,c.b)}}
 for(let j=0;j<levels;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+1,c=a+seg+1,d=c+1;ix.push(a,b,c,b,d,c)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(vc,3));geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingSphere();
 group.add(mesh(geo,mat(0xffffff,.97,0,{vertexColors:true,side:T.DoubleSide}),'Radial SDF isosurface, carved limestone strata'));
 const sh=new T.Shape();for(let i=0;i<=seg;i++){const a=i/seg*TAU,r=rim(a),x=Math.cos(a)*rx*r,z=Math.sin(a)*rz*r;i===0?sh.moveTo(x,-z):sh.lineTo(x,-z)}sh.closePath();
 const cap=new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false,curveSegments:1});group.add(mesh(cap,grass,'Grass and topsoil island crown',[0,-.71,0],[-PI/2,0,0]));
 return group;
}
function wedgeArch(R,th,depth,s,e){const sh=new T.Shape(),r=R+th,n=Math.max(5,Math.ceil((e-s)/PI*64));sh.moveTo(Math.cos(s)*R,Math.sin(s)*R);for(let i=1;i<=n;i++){const t=lerp(s,e,i/n);sh.lineTo(Math.cos(t)*R,Math.sin(t)*R)}for(let i=n;i>=0;i--){const t=lerp(s,e,i/n);sh.lineTo(Math.cos(t)*r,Math.sin(t)*r)}sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:2});g.translate(0,0,-depth*.5);return g}
function flutedGeo(h,radius){const p=[],ix=[],uv=[],rings=9,n=72;for(let i=0;i<=rings;i++){const f=i/rings,y=h*f,r=radius*(1-.12*f+.04*Math.sin(f*PI));for(let j=0;j<=n;j++){const a=j/n*TAU,rr=r-.072*radius*Math.pow(Math.max(0,Math.cos(a*24)),1.1);p.push(Math.cos(a)*rr,y,Math.sin(a)*rr);uv.push(j/n,f)}}for(let i=0;i<rings;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+1,c=a+n+1,d=c+1;ix.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
function circleLine(rad,y,mat,name,n=120,tube=.035){return mesh(new T.TorusGeometry(rad,tube,6,n),mat,name,[0,y,0],[PI/2,0,0],false)}
function astrolabe(gold,aqua,white,parent,x,y,z,s=1){const g=new T.Group();g.name='Floating Solar Oracle';g.position.set(x,y,z);g.scale.setScalar(s);const core=mesh(new T.IcosahedronGeometry(.62,1),mat('#a9e8ed',.19,.32,{emissive:'#55cfd9',emissiveIntensity:1.4}),'Celestial core');g.add(core);const rings=[];for(const [i,rad,rx,ry] of [[0,1.13,.49,0],[1,1.53,1.25,.76],[2,1.87,0,.9]]){const q=mesh(new T.TorusGeometry(rad,.055,10,80),gold,'Gilded orbital ring',[0,0,0],[rx,ry,0],false);for(let n=0;n<12;n++){const a=n/12*TAU;q.add(mesh(new T.OctahedronGeometry(.047),white,'Astral marker',[Math.cos(a)*rad,Math.sin(a)*rad,0],[0,0,0],false))}g.add(q);rings.push(q)}g.add(mesh(new T.TorusGeometry(2.25,.028,8,128),aqua,'Radiant halo',[0,0,0],[PI*.5,0,0],false));parent.add(g);return {obj:g,core,rings,y}}
function build(ctx){
 const r=ctx.rand||Math.random,mtex=marbleTexture();
 const marble=mat(0xf7f0df,.53,.04,mtex?{map:mtex}:{}),off=mat(0xe5d6ba,.7),shadow=mat(0xb5a48c,.82),white=mat(0xf6ead4,.49),gold=mat(0xb89753,.36,.60,{emissive:0x3a210e,emissiveIntensity:.12}),bronze=mat(0x716149,.49,.37),navy=mat(0x324952,.66,.12),green=mat(0x68856d,.93),aqua=mat(0x9ce4e3,.29,.12,{emissive:0x429caa,emissiveIntensity:.55}),soil=mat(0x5f7861,.88),lamp=new T.MeshBasicMaterial({color:0xfee6bb});
 const leafSh=new T.Shape();leafSh.moveTo(0,0);leafSh.bezierCurveTo(-.12,.08,-.17,.22,0,.37);leafSh.bezierCurveTo(.17,.22,.12,.08,0,0);const acanthusGeo=new T.ExtrudeGeometry(leafSh,{depth:.035,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:5}),beadGeo=new T.SphereGeometry(1,8,5),scrollGeo=new T.TorusGeometry(.105,.026,5,16);const unitBox=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,32),orb=new T.SphereGeometry(1,18,12),cone=new T.CylinderGeometry(.87,1,1,32),instanced=new Map(),zones=new Map(),dummy=new T.Object3D();
 const root=zone=>{if(!zones.has(zone)){const q=new T.Group();q.name='Aurelia / '+zone;zones.set(zone,q);ctx.add(q,zone)}return zones.get(zone)};
 function inst(zone,geo,material,n,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,cast=true){const k=zone+'|'+geo.uuid+'|'+material.uuid+'|'+cast;let row=instanced.get(k);if(!row){row={zone,geo,material,n,cast,matrices:[]};instanced.set(k,row)}dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();row.matrices.push(dummy.matrix.clone())}
 function box(zone,n,material,x,y,z,w,h,d,yaw=0){inst(zone,unitBox,material,n,x,y,z,w,h,d,0,yaw,0)}
 function disk(zone,n,material,x,y,z,rad,depth){inst(zone,cyl,material,n,x,y,z,rad,depth,rad)}
 function sphere(zone,n,material,x,y,z,xx,yy=xx,zz=xx){inst(zone,orb,material,n,x,y,z,xx,yy,zz)}
 function placed(zone,obj,p=[0,0,0],rot=[0,0,0]){obj.position.set(...p);obj.rotation.set(...rot);root(zone).add(obj);return obj}
 function asset(slug,x,y,z,size,opts={}){ctx.asset(slug,x,y,z,{size,fit:opts.fit||'height',yaw:opts.yaw||0,lod:opts.lod||'lod1',zone:opts.zone||'common',shadow:opts.shadow!==false,name:opts.name||slug})}
 function columns(zone,x,z,y,h,rad=.5){const sh=h*.76,key=h.toFixed(2)+'-'+rad.toFixed(2);if(!columns.geo.has(key))columns.geo.set(key,flutedGeo(sh,rad*.70));box(zone,'Column square plinth',white,x,y+.12,z,rad*2.15,.24,rad*2.15);disk(zone,'Column lower foot',marble,x,y+.30,z,rad*1.02,.16);disk(zone,'Column gold foot',gold,x,y+.40,z,rad*.82,.045);disk(zone,'Column pedestal torus',off,x,y+.49,z,rad*.86,.16);const base=y+.59;inst(zone,columns.geo.get(key),marble,'Continuous fluted shafts',x,base,z);const capital=base+sh;disk(zone,'Column upper neck',gold,x,capital+.012,z,rad*.75,.045);disk(zone,'Column capital',off,x,capital+.12,z,rad*.87,.20);inst(zone,cone,marble,'Abacus flare',x,capital+.30,z,rad*1.00,.22,rad*1.00,0,0,PI);box(zone,'Square entablature',white,x,capital+.48,z,rad*2.2,.26,rad*2.2);const k=rad/.65;for(let i=0;i<8;i++){const a=i*TAU/8;inst(zone,acanthusGeo,off,'Carved acanthus crown relief',x+Math.sin(a)*rad*.86,capital+.13*k,z+Math.cos(a)*rad*.86,k,.68*k,k,0,a,0);inst(zone,beadGeo,gold,'Gilt capital beading',x+Math.sin(a)*rad*.9,capital+.378,z+Math.cos(a)*rad*.9,.047*k,.043*k,.047*k)}for(let i=0;i<4;i++){const a=i*PI/2;inst(zone,scrollGeo,gold,'Carved volute medallion',x+Math.sin(a)*rad*.88,capital+.31,z+Math.cos(a)*rad*.88,k,k,k,0,a,0)}}
 columns.geo=new Map();
 function stair(zone,x,z,w,d,y,rise,n){for(let i=0;i<n;i++){const dep=d*(n-i)/n,yy=y+rise*(i+1)/n;box(zone,'Terraced marble staircase',marble,x,yy-rise/(2*n),z-d/2+dep/2,w,rise/n,dep);box(zone,'Step nosing',off,x,yy-.035,z-d/2+dep-.04,w+.08,.07,.08)}}
 function plinth(zone,x,z,y,w,d,h=.7){box(zone,'Foundation foot',shadow,x,y+h*.12,z,w+.34,h*.24,d+.34);box(zone,'Raised cut-stone plinth',marble,x,y+h*.53,z,w,h*.58,d);box(zone,'Rim cornice',white,x,y+h*.90,z,w+.30,h*.18,d+.30);box(zone,'Gilt cornice line',gold,x,y+h*.81,z,w+.35,.046,d+.35)}
 function rim(zone,x,z,y,w,d,material=gold,b=.06){box(zone,'Inlaid frame',material,x,y,z-d/2,w,b,b);box(zone,'Inlaid frame',material,x,y,z+d/2,w,b,b);box(zone,'Inlaid frame',material,x-w/2,y,z,b,b,d);box(zone,'Inlaid frame',material,x+w/2,y,z,b,b,d)}
 function arch(zone,x,z,y,R=3.8,h=4.75,depth=.9,yaw=0){const a=new T.Group();a.name='Radial voussoir triumphal arch';a.position.set(x,y,z);a.rotation.y=yaw;const nn=15,th=.72;for(const s of [-1,1]){const q=s*(R+th*.5);a.add(mesh(new T.BoxGeometry(th+.28,h,.94),marble,'Marble pier',[q,h*.5,0]));a.add(mesh(new T.BoxGeometry(th+.64,.2,1.34),off,'Pier foot',[q,.1,0]));a.add(mesh(new T.BoxGeometry(th+.45,.2,1.17),white,'Carved impost',[q,h-.04,0]));a.add(mesh(new T.BoxGeometry(.12,h-.5,.025),gold,'Vertical gilt inlay',[q,h*.5,.49]))}
 for(let i=0;i<nn;i++)a.add(mesh(wedgeArch(R,th,depth,i*PI/nn+.009,(i+1)*PI/nn-.009),marble,'Radiating limestone voussoir',[0,h,0]));
 a.add(mesh(wedgeArch(R+th+.045,.085,depth+.045,0,PI),gold,'Gilt arch extrados',[0,h,0]));a.add(mesh(wedgeArch(R-.055,.052,depth+.05,0,PI),gold,'Thin gilt arch reveal',[0,h,0]));a.add(mesh(new T.OctahedronGeometry(.44),gold,'Solar keystone',[0,h+R+th+.12,.02],[0,0,PI/4]));root(zone).add(a)}
 function baluster(zone,x,z,y){disk(zone,'Balustrade foot',marble,x,y+.08,z,.22,.16);inst(zone,cone,marble,'Carved baluster',x,y+.37,z,.11,.55,.11);disk(zone,'Gilded collar',gold,x,y+.59,z,.155,.055);disk(zone,'Baluster neck',white,x,y+.69,z,.18,.12)}
 function rail(zone,x1,z1,x2,z2,y,spacing=1.45){const dx=x2-x1,dz=z2-z1,len=Math.sqrt(dx*dx+dz*dz),n=Math.max(2,Math.round(len/spacing)),ang=Math.atan2(dx,dz);for(let i=0;i<=n;i++){const f=i/n;baluster(zone,lerp(x1,x2,f),lerp(z1,z2,f),y)}box(zone,'Marble parapet coping',white,(x1+x2)/2,y+.84,(z1+z2)/2,.34,.17,len+.35,ang);box(zone,'Gilt parapet edge',gold,(x1+x2)/2,y+.94,(z1+z2)/2,.31,.035,len+.35,ang)}
 function lightPost(zone,x,z,y=0,h=2.3){disk(zone,'Lamp pedestal',marble,x,y+.13,z,.31,.26);disk(zone,'Lamp shaft',bronze,x,y+h*.46,z,.075,h*.78);sphere(zone,'Lamp glowing globe',lamp,x,y+h,z,.22,.27,.22);disk(zone,'Lamp brass hat',gold,x,y+h+.28,z,.29,.075);sphere(zone,'Lamp finial',gold,x,y+h+.39,z,.09)}
 const animated={water:[],falls:[],oracles:[],clouds:[],flags:[],atmos:[],plane:null};ctx.aurelia=animated;
 function basin(zone,x,z,y,w,d){plinth(zone,x,z,y,w+.5,d+.5,.28);box(zone,'Pool blue stone bed',navy,x,y+.31,z,w,.15,d);for(const xx of [-w*.5,w*.5])box(zone,'Marble coping',white,x+xx,y+.49,z,.37,.26,d+.4);for(const zz of [-d*.5,d*.5])box(zone,'Marble coping',white,x,y+.49,z+zz,w,.26,.37);const m=waterMat();root(zone).add(mesh(new T.PlaneGeometry(w-.4,d-.4),m,'Cyan reflecting pool',[x,y+.427,z],[-PI/2,0,0],false));animated.water.push(m);rim(zone,x,z,y+.65,w+.12,d+.12,gold,.038)}
 function planter(zone,x,z,y,rad){disk(zone,'Circular stone raised bed',off,x,y+.18,z,rad,.36);disk(zone,'Gilded planter band',gold,x,y+.35,z,rad+.045,.065);disk(zone,'Living planting',soil,x,y+.42,z,rad-.12,.07)}
 function medallion(zone,x,z,y,rad){const g=new T.Group();g.name='Inlaid solar compass rose';g.position.set(x,y,z);root(zone).add(g);g.add(mesh(new T.CircleGeometry(rad,80),navy,'Dark stone compass',[0,0,0],[-PI/2,0,0]));for(const rr of [rad*.96,rad*.78,rad*.33])g.add(circleLine(rr,.014,gold,'Concentric gilt ring',80,.035));for(let i=0;i<16;i++){const a=i*TAU/16,b=a+.10,rr=i%2?rad*.57:rad*.76;const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(Math.sin(a)*rr,Math.cos(a)*rr);sh.lineTo(Math.sin(b)*rad*.35,Math.cos(b)*rad*.35);sh.closePath();g.add(mesh(new T.ShapeGeometry(sh),i%2?off:gold,'Compass point',[0,.012,0],[-PI/2,0,0],false))}disk(zone,'Compass gold center',gold,x,y+.018,z,rad*.12,.02)}
 const cplane=cloudPlane();root('common').add(mistHorizon(),cplane);animated.plane=cplane.material;
 const cloud=cloudTexture();if(cloud){for(let i=0;i<29;i++){const a=i/29*TAU+r()*.26,rad=49+r()*124,x=Math.cos(a)*rad,z=Math.sin(a)*rad,y=-24+r()*8;const sp=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xffffff,transparent:true,opacity:.34+r()*.17,depthWrite:false,alphaTest:.005,rotation:(r()-.5)*.18}));sp.name='Cloud bank';sp.position.set(x,y,z);sp.scale.set(24+r()*28,9+r()*12,1);root('common').add(sp);animated.clouds.push({sp,x,z,phase:r()*TAU,rate:.22+r()*.20})}}
 placed('common',floatingIsland(35.5,43.5,19.5,7,green),[0,0,-4]);placed('common',floatingIsland(15,16,12,13,green),[-48,0,-4]);placed('common',floatingIsland(14,16,14,29,green),[48,-.35,-6]);
 for(const [x,y,z,rx,rz,depth,ss] of [[-77,-8,-48,10,13,12,3],[69,4,-59,11,12,14,2],[-73,-4,52,8,12,11,4],[79,-6,48,10,12,12,8],[4,4,-84,14,12,12,24]]){placed('common',floatingIsland(rx,rz,depth,ss,green),[x,y,z]);disk('common','Distant shrine foundation',marble,x,y+.15,z,3.2,.35);for(let i=0;i<6;i++){const a=i/6*TAU;columns('common',x+2.35*Math.cos(a),z+2.35*Math.sin(a),y+.33,3.2,.35)}disk('common','Distant shrine cornice',off,x,y+3.81,z,3.12,.4);inst('common',cone,white,'Distant pavilion roof',x,y+4.35,z,2.65,.86,2.65);sphere('common','Distant gold finial',gold,x,y+4.95,z,.19)}
 // High relief rocky ledges sampled by the shared signed-distance-field terrain kit.
 // Reuse one sculpted template at selected hero-facing strata rather than loading
 // many dense meshes; skirt undercut geometry is still the continuous SDF volume.
 const cliffKit=createRockyCliff({seed:407,cell:.20}),cliffMesh=cliffKit.getObjectByName('SDF polygonized rock face');
 if(cliffMesh)for(const [a,sx,sy,sz] of [[.14,1.35,2.7,1.1],[.42,1.5,2.15,1.14],[1.35,1.25,1.8,1.08],[3.0,1.35,2.4,1.15]]){
   const q=cliffMesh.clone();q.name='Stratified SDF projecting cliff buttress';q.position.set(Math.cos(a)*33.2,-.94,-4+Math.sin(a)*39.9);q.scale.set(sx,sy,sz);q.rotation.set(PI,PI*.5-a,0,'YXZ');root('common').add(q)
 }
 // A bespoke cloth material and solar device, on wind-responsive vertical mesh.
 const bannerTex=tex(192,512,(g,w,h)=>{
  g.fillStyle='#173a44';g.fillRect(0,0,w,h);const grad=g.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#244d53');grad.addColorStop(.5,'#193842');grad.addColorStop(1,'#2c5761');g.fillStyle=grad;g.fillRect(0,0,w,h);
  g.strokeStyle='#ddba6d';g.lineWidth=3;g.strokeRect(9,6,w-18,h-12);g.strokeRect(16,14,w-32,h-28);g.beginPath();g.arc(w*.5,h*.43,w*.29,0,TAU);g.stroke();g.beginPath();g.arc(w*.5,h*.43,w*.20,0,TAU);g.stroke();
  g.fillStyle='#e5c276';g.beginPath();for(let n=0;n<16;n++){const a=-PI/2+n*PI/8,rr=n%2?18:39;const x=w*.5+Math.cos(a)*rr,y=h*.43+Math.sin(a)*rr;n?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();
  for(let j=0;j<6;j++){g.fillRect(w*.5-14+j*4,h*.72+j*5,3,16)}
 });
 const clothMat=mat(0xffffff,.83,0,{map:bannerTex||null,side:T.DoubleSide});
 function banner(zone,x,z,y,w=1.35,h=3.4,yaw=0){
  const g=new T.Group();g.name='Aurelia celestial standard';g.position.set(x,y,z);g.rotation.y=yaw;root(zone).add(g);
  g.add(mesh(new T.CylinderGeometry(.033,.033,w+.4,12),gold,'Gilt banner crossbar',[0,0,0],[0,0,PI/2]));
  for(const side of [-1,1])g.add(mesh(new T.SphereGeometry(.065,12,8),gold,'Crossbar finial',[side*(w+.4)/2,0,0]));
  const geo=new T.PlaneGeometry(w,h,14,27),q=geo.attributes.position;geo.translate(0,-h*.5-.045,0);const base=q.array.slice();const cloth=mesh(geo,clothMat,'Wind-rippled woven solar banner');g.add(cloth);
  animated.flags.push({geo,base,w,h,phase:r()*TAU});
 }
 function ivy(zone,x,y,z,w,h,yaw,seed){const q=createHangingIvy({seed,width:w,height:h,strands:Math.max(5,Math.round(w*4))});q.position.set(x,y,z);q.rotation.y=yaw;q.traverse(o=>{if(o.isMesh)o.castShadow=false});root(zone).add(q)}
 // The Sun Court arrival.
 const plaza='arrival';plinth(plaza,0,0,0,43,55,.44);box(plaza,'Wide ivory court pavement',white,0,.47,0,42.75,.09,54.75);
 for(let z=-24;z<=26;z+=2.75)for(let x=-19.25;x<=19.25;x+=2.75){const tone=(Math.round((x+19.25)/2.75)+Math.round((z+24)/2.75))%3===0?marble:white;box(plaza,'Cut-stone paving slabs',tone,x,.526,z,2.72,.035,2.72)}
 for(const x of [-6.75,6.75]){box(plaza,'Processional gilt borders',gold,x,.56,3,.095,.017,46.5);box(plaza,'Dark stone line inlay',navy,x*.943,.552,3,.22,.015,46.5)}
 medallion(plaza,0,10,.572,4.4);stair(plaza,0,30.5,14,5,-.02,.55,4);box(plaza,'Processional entrance landing',marble,0,.2,34.4,13,.4,3.8);
 for(const x of [-8,8])for(const z of [27,17,8])lightPost(plaza,x,z,.55,2.55);
 arch(plaza,0,20.4,.55,4.1,4.85,1.25);
 for(const x of [-6.9,6.9]){plinth(plaza,x,24.6,.55,1.85,1.85,1.04);asset('marble-torso-sculpture',x,1.62,24.6,2.05,{zone:plaza,yaw:x>0?-.12:.12});planter(plaza,x*1.9,25,.55,1.65);asset('olive-tree',x*1.9,1.02,25,5.65,{zone:plaza,yaw:r()*TAU})}
 for(const x of [-14,14]){rail(plaza,x,29.15,x*.56,29.15,.55,1.25);planter(plaza,x,16.4,.55,1.33);asset('pruned-garden-pine',x,1.02,16.4,3.7,{zone:plaza,yaw:r()*TAU});for(const zz of [12,-2,-12]){planter(plaza,x*1.125,zz,.55,1.22);asset('olive-tree',x*1.125,1.02,zz,4.7,{zone:plaza,lod:'lod2',yaw:r()*TAU})}}
 for(const x of [-11.5,11.5]){basin(plaza,x,4,.55,6,15.2);for(const zz of [-3,11]){asset('ionic-offering-stand',x,.95,zz,1.35,{zone:plaza,yaw:x<0?.3:-.3});asset('red-rose-bush',x+(x<0?-3.8:3.8),.57,zz,1,{zone:plaza,lod:'lod2'})}for(const z of [-8.8,16.35]){box(plaza,'Garden seating slab',off,x,1,z,3.4,.24,.76);box(plaza,'Bench support',marble,x-1.1,.8,z,.28,.43,.66);box(plaza,'Bench support',marble,x+1.1,.8,z,.28,.43,.66)}}
 for(const side of [-1,1]){const x=side*18.3;for(const z of [-12,-4,4,12,20])columns(plaza,x,z,.55,5.2,.52);box(plaza,'Arcade lintel',white,x,6,4,1.55,.62,34.6);box(plaza,'Arcade frieze',gold,x,5.77,4,1.58,.095,34.8);box(plaza,'Stone stoa cap',off,x,6.36,4,1.78,.13,35.2);for(const z of [-8,8])arch(plaza,x,z,.55,2.2,2.4,.66,PI/2);const bridgeZ=side<0?0:-5;rail(plaza,side*21.3,-24,side*21.3,bridgeZ-3.05,.55,1.55);rail(plaza,side*21.3,bridgeZ+3.05,side*21.3,27,.55,1.55)}
 // Solar Rotunda. Physical hollow opening, accessible nave, inlaid floor.
 const crown='crown',cy=2.18,cz=-24;plinth(crown,0,-23,.55,25,22,1.5);stair(crown,0,-10.3,19.6,7,.55,1.64,7);
 for(const x of [-10.6,10.6]){box(crown,'Stair flank',marble,x,1.11,-10.4,.78,1.1,6.5);lightPost(crown,x,-12,2.18,2.8)}
 const floorG=new T.Group();floorG.name='Solar mosaic flooring';floorG.position.set(0,cy,cz);root(crown).add(floorG);floorG.add(mesh(new T.CylinderGeometry(10.5,10.65,.23,96),marble,'Round marble platform',[0,.12,0]));floorG.add(mesh(new T.CylinderGeometry(7.2,7.2,.05,80),navy,'Round lapis inlay',[0,.252,0]));
 for(const rr of [2.45,4.8,6.95,10.2])floorG.add(circleLine(rr,.306,gold,'Orbital gold floor inlay',100,.045));for(let i=0;i<12;i++){const a=i*TAU/12;floorG.add(mesh(new T.BoxGeometry(.065,.019,4.1),gold,'Radial floor inlay',[Math.sin(a)*5,.30,Math.cos(a)*5],[0,a,0],false))}
 const ringY=cy+.30;for(let i=0;i<16;i++){const a=i/16*TAU+.1,x=9.25*Math.cos(a),z=cz+9.25*Math.sin(a);columns(crown,x,z,ringY,7,.84);if(i%2===0)disk(crown,'Raised pillar step',off,x,ringY+.07,z,1.10,.13)}
 const capitalTop=ringY+.59+7*.76+.6;for(let i=0;i<48;i++){const a=i/48*TAU,x=9.26*Math.cos(a),z=cz+9.26*Math.sin(a);box(crown,'Jointed round entablature',marble,x,capitalTop+.24,z,1.39,.5,1.70,-a+PI/2);box(crown,'Gold entablature fascia',gold,x,capitalTop+.55,z,1.37,.095,1.81,-a+PI/2);box(crown,'Top cornice blocks',white,x,capitalTop+.73,z,1.43,.29,1.86,-a+PI/2)}
 const domY=capitalTop+.88,domeMat=mat(0xeed8ad,.49,.12,{side:T.DoubleSide});const domeG=new T.SphereGeometry(9.54,96,36,0,TAU,0,PI*.5);domeG.scale(1,.65,1);placed(crown,mesh(domeG,domeMat,'Radiant domed palace canopy'),[0,domY,cz]);
 for(let i=0;i<16;i++){const a=i/16*TAU,pt=[];for(let j=0;j<=28;j++){const t=j/28*PI*.5;pt.push(V(9.62*Math.cos(t)*Math.cos(a),6.27*Math.sin(t),9.62*Math.cos(t)*Math.sin(a)))}placed(crown,mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),28,.05,8,false),gold,'Gilt dome meridian rib'),[0,domY,cz])}
 for(const rr of [9.55,9.74])placed(crown,circleLine(rr,0,gold,'Dome springing band',100,.12),[0,domY+.04,cz]);disk(crown,'Lantern pedestal',white,0,domY+6.3,cz,.95,.4);
 // The small lantern is built at a different scale than the heroic columns.
 for(let i=0;i<8;i++){const a=i/8*TAU;disk(crown,'Lantern gilded mullions',gold,Math.cos(a)*.74,domY+7.23,cz+Math.sin(a)*.74,.07,1.6)}
 disk(crown,'Mirrored solar lantern rim',gold,0,domY+8,cz,1.03,.18);sphere(crown,'Solar turret gilded finial',gold,0,domY+8.28,cz,.43,.39,.43);root(crown).add(mesh(new T.TorusGeometry(1.17,.09,10,80),gold,'Crest solar ring',[0,domY+9.42,cz]));
 disk(crown,'Oracle platform',white,0,cy+.38,cz,2.15,.29);disk(crown,'Oracle platform gold plinth',gold,0,cy+.565,cz,1.82,.12);asset('marble-altar',0,cy+.63,cz,1.23,{zone:crown});
 animated.oracles.push(astrolabe(gold,aqua,white,root(crown),0,cy+4.25,cz,1.15));
 for(const x of [-5.5,5.5]){plinth(crown,x,cz,cy+.28,1.2,1.2,.68);asset('marble-torso-sculpture',x,cy+.98,cz,1.65,{zone:crown,yaw:x<0?.7:-.7});asset('ionic-offering-stand',x*.8,cy+.30,cz+4.5,1.25,{zone:crown,lod:'lod2',yaw:r()*TAU})}
 for(const x of [-6.5,0,6.5])arch(crown,x,-36.7,cy,2.15,2.95,.76);box(crown,'Apse terrace',marble,0,cy-.02,-38.2,20,.52,4.6);rail(crown,-10,-40.3,10,-40.3,cy+.24,1.4);
 for(const x of [-11.8,11.8]){for(const z of [-18,-25,-32])columns(crown,x,z,cy,4.85,.56);box(crown,'Side nave cornice',white,x,cy+4.96,-25,1.65,.42,17.1);box(crown,'Side nave gilt band',gold,x,cy+4.81,-25,1.69,.09,17.19);box(crown,'Side nave upper cap',off,x,cy+5.21,-25,1.82,.13,17.4)}
 // Suspended bridges and west pavilions.
 const garden='garden';
 function bridge(zone,x1,x2,z,y,w=4){const mid=(x1+x2)/2,len=Math.abs(x2-x1);box(zone,'Suspended bridge floor',marble,mid,y+.06,z,len,.42,w);box(zone,'Gilt bridge spine',gold,mid,y-.19,z,len+.15,.08,w+.13);for(const zz of [z-w*.5,z+w*.5])rail(zone,x1,zz,x2,zz,y+.26,1.4);for(let x=Math.min(x1,x2)+.8;x<Math.max(x1,x2);x+=2.1)box(zone,'Bridge paver',white,x,y+.30,z,1.99,.045,w-.45);for(const zz of [z-w*.32,z+w*.32]){const pt=[];for(let i=0;i<=30;i++){const t=i/30;pt.push(V(lerp(x1,x2,t),y-2.5*Math.sin(t*PI),zz))}root(zone).add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),30,.20,8,false),off,'Vaulted bridge underframe'))}}
 bridge(garden,-40,-21.5,0,.14,5.2);bridge('cascade',21.5,41,-5,.14,5.2);
 plinth(garden,-48,-4,.03,18.5,22,.47);medallion(garden,-48,-4,.52,4.1);
 for(let i=0;i<8;i++){const a=i/8*TAU;columns(garden,-48+4.85*Math.cos(a),-4+4.85*Math.sin(a),.57,4.25,.5)}
 disk(garden,'West pavilion frieze',white,-48,4.96,-4,5.6,.47);disk(garden,'Pavilion ring of gold',gold,-48,5.24,-4,5.72,.075);inst(garden,new T.CylinderGeometry(.28,1,1,64),marble,'Pavilion sloping roof',-48,6.08,-4,5.75,1.5,5.75);sphere(garden,'Pavilion gold cap',gold,-48,6.96,-4,.32);animated.oracles.push(astrolabe(gold,aqua,white,root(garden),-48,3.2,-4,.75));
 basin(garden,-48,7.4,.51,9,3.8);
 for(const x of [-54,-42])for(const z of [5.9,-11.3]){planter(garden,x,z,.52,1.65);asset('ginkgo-tree',x,.98,z,5.95,{zone:garden,yaw:r()*TAU});asset('wildflower-patch',x+.7,.98,z+.4,1.1,{zone:garden,lod:'lod2',shadow:false})}
 for(const [x,z] of [[-57,-4],[-39,-4],[-55,10],[-41,10]]){asset('cracked-marble-bench',x,.54,z,2.15,{fit:'span',zone:garden,yaw:PI/2});asset('red-rose-bush',x,.54,z+1.6,1,{zone:garden,lod:'lod2'});lightPost(garden,x,z-1.5,.55,2.1)}
 for(const z of [-11.5,10.5])rail(garden,-56,z,-40,z,.52,1.35);for(const x of [-57.2,-38.8])rail(garden,x,-11,x,8,.52,1.5);
 // Eastern hanging fountains. The aqueduct visibly feeds three animated water curtains.
 const cascade='cascade';plinth(cascade,48,-6,-.33,19,21,.43);medallion(cascade,48,-6,.14,4.4);basin(cascade,48,2,.14,11,5.6);
 for(let i=0;i<6;i++){const a=i*TAU/6;columns(cascade,48+4.2*Math.cos(a),-8+4.2*Math.sin(a),.18,3.95,.47)}
 disk(cascade,'East pavilion cornice',off,48,4.33,-8,4.9,.40);disk(cascade,'East gold cornice',gold,48,4.56,-8,5,.070);
 for(const z of [-12.9,8.1])rail(cascade,39.3,z,56.7,z,.14,1.34);
 for(const x of [42,54]){planter(cascade,x,-14,.14,1.5);asset('pruned-garden-pine',x,.60,-14,4.9,{zone:cascade,yaw:r()*TAU});lightPost(cascade,x,5.9,.14,2.4)}
 for(const [x,z] of [[45,-5],[51,-5],[48,-11],[41,2],[55,2]]){asset('cyan-crystal-shard',x,.18,z,1.5,{zone:cascade,yaw:r()*TAU,lod:'lod2'});asset('lady-fern',x+1,.18,z-.7,.65,{zone:cascade,lod:'lod2'})}
 function fallAt(x,y,z,yaw,w,h,zone){const m=fallMat();root(zone).add(mesh(fallingSheet(w,h),m,'Flowing celestial water sheet',[x,y,z],[0,yaw,0],false));animated.falls.push(m);root(zone).add(mesh(fallingSheet(w*.83,h*.82),m,'Inner veil of moving water',[x+.24*Math.sin(yaw),y-.035,z+.24*Math.cos(yaw)],[0,yaw,0],false));if(cloud)for(let i=0;i<5;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xe9fbef,transparent:true,depthWrite:false,alphaTest:.005,opacity:.23+i*.035}));sp.position.set(x+(r()-.5)*w*.7,y-h+2.8+(r()-.5)*4,z+(r()-.5)*4);sp.scale.set(5+r()*4,2.1+r()*2,1);root(zone).add(sp);animated.clouds.push({sp,x:sp.position.x,z:sp.position.z,phase:r()*TAU,rate:.05})}if(cloud)for(let i=0;i<4;i++){const mist=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xcdebe9,transparent:true,opacity:.25-i*.032,depthWrite:false,alphaTest:.004}));const side=(i-1.5)*w*.20;mist.position.set(x+Math.sin(yaw)*(.5+i*.22)+Math.cos(yaw)*side,y-1.2-i*1.37,z+Math.cos(yaw)*(.5+i*.22)-Math.sin(yaw)*side);mist.scale.set(w*(.86+i*.19),1.3+i*.7,1);mist.name='Soft aerated waterfall plume';root(zone).add(mist);animated.clouds.push({sp:mist,x:mist.position.x,z:mist.position.z,phase:r()*TAU,rate:.08})}}
 basin(cascade,27.8,4,.02,7.2,4);box(cascade,'Marble waterfall aqueduct bed',navy,34.05,.32,4,6.6,.20,3.4);
 const aq1=mesh(new T.PlaneGeometry(6.6,3.4),waterMat(),'Overflow water',[34.05,.45,4],[-PI/2,0,0],false);root(cascade).add(aq1);animated.water.push(aq1.material);fallAt(37.35,.46,4,PI/2,3.4,21.2,cascade);
 basin(cascade,-28.6,6,.02,6.6,4.9);box(cascade,'West overflow aqueduct',navy,-34.1,.32,6,6.4,.16,3.7);const aq2=mesh(new T.PlaneGeometry(6.4,3.7),waterMat(),'West overflow water',[-34.1,.44,6],[-PI/2,0,0],false);root(cascade).add(aq2);animated.water.push(aq2.material);fallAt(-37.3,.46,6,-PI/2,3.7,20.4,cascade);
 box(cascade,'Eastern channel stone lip',marble,48,.47,9.25,5.8,.18,5.2);const es=mesh(new T.PlaneGeometry(5.45,5.2),waterMat(),'East spillway',[48,.58,9.25],[-PI/2,0,0],false);root(cascade).add(es);animated.water.push(es.material);fallAt(48,.57,11.83,0,5.1,19.5,cascade);
 for(let i=0;i<18;i++){const side=i%2?1:-1,z=-29+Math.floor(i/2)*6.8,x=side*(24.1+r()*1.3);asset(i%3===0?'limestone-boulder-medium':'lady-fern',x,.03,z,i%3===0?.8:1.1,{zone:i%2?'cascade':'garden',lod:'lod2',yaw:r()*TAU})}
 for(const [x,z] of [[-24,22],[24,20],[-25,-18],[25,-18],[26,11],[-25,11]]){asset('olive-tree',x,.02,z,4.9,{zone:'common',lod:'lod2',yaw:r()*TAU});asset('wildflower-patch',x+1.05,.02,z+1.25,.9,{zone:'common',lod:'lod2',shadow:false})}
  // Ceremonial detail pass: cloth standards, complete sculpted figures, hanging ivy,
 // chapel-local scattered gold light, and layered garden foliage.
 for(const side of [-1,1]){
  banner(plaza,side*6.75,18.9,5.35,1.32,3.45,side*.06);
  banner(crown,side*10.8,-13.3,6.1,1.24,3.4,side*.10);
  const flag=createCeremonialFlag({color:0x244d58});flag.scale.setScalar(1.10);flag.position.set(side*8.35,.55,25.2);flag.rotation.y=side<0?.35:PI-.35;root(plaza).add(flag);
  const statue=createMarbleStatue();statue.position.set(side*8.7,.55,16.0);statue.rotation.y=side<0?.12:-.12;statue.scale.setScalar(1.04);root(plaza).add(statue);
  // Preserve the existing high-detail Tevy torso sculptures in the interior.
  // Aged marble reliefs tucked against side gallery beams without blocking the aisle.
  for(const z of [-13,3,19])ivy(plaza,side*18.34,3.91,z,1.75,2.25,side<0?PI/2:-PI/2,83+z+side);
  for(const z of [3.7,18.8])ivy('common',side*35.0,-3.0,z,2.25,3.05,side>0?PI/2:-PI/2,107+z*3+side);
  ivy(garden,-48+side*5.8,2.8,-4,1.7,1.9,side<0?-PI/2:PI/2,211+side);
  ivy(cascade,48+side*4.7,1.5,-8,1.55,2.72,side<0?PI/2:-PI/2,303+side);
 }
 // Two subtle local beams cross the Solar Rotunda; shared raymarched volume kit
 // supersedes its portable fallback. They cross the floor rather than obscure the oracle.
 const rays=createGodRays({origin:[-10.5,8.9,cz+2.7],target:[3.1,cy+.44,cz-2.7],count:3,spread:.39,radius:.10,strength:.12});enableAtmosphere(rays);animated.atmos.push(rays);root(crown).add(rays);
 // Little carved rosettes, nested gilt coffer bands, and stone ceiling rib trim.
 const domeStarGeo=new T.OctahedronGeometry(.105);for(const pitch of [.29,.56,.81,1.06,1.31]){
  const rr=9.46*Math.cos(pitch),yy=domY+6.13*Math.sin(pitch);
  placed(crown,circleLine(rr,0,gold,'Inner coffered dome gilt course',90,.035),[0,yy,cz]);
  for(let j=0;j<16;j++){const a=j*TAU/16+.1;inst(crown,domeStarGeo,gold,'Carved dome stars',rr*Math.cos(a),yy-.06,cz+rr*Math.sin(a),1,1,1,0,a,PI/4,false)}
 }
 // GPU-instanced hand-authored grasses and flowers create variation around
 // imported olive trees and hanging beds; 7 shared geometry/material batches.
 const bladeSh=new T.Shape();bladeSh.moveTo(-.038,0);bladeSh.quadraticCurveTo(-.065,.17,.032,.30);bladeSh.quadraticCurveTo(.052,.12,.035,0);bladeSh.closePath();
 const bladeGeo=new T.ShapeGeometry(bladeSh,3),petalGeo=new T.IcosahedronGeometry(1,0);
 const bladeMats=[mat('#618355',.91,0,{side:T.DoubleSide}),mat('#476b49',.93,0,{side:T.DoubleSide}),mat('#9a9b57',.94,0,{side:T.DoubleSide})],petalMats=[mat('#e7d998',.85),mat('#a05a7e',.89),mat('#c8a9d7',.86)];
 function flowerPatch(zone,x,y,z,w,d,seed){
  let fseed=Math.floor(seed);const random=()=>((fseed=(Math.imul(fseed,1664525)+1013904223)|0)>>>0)/4294967296;
  for(let k=0;k<55;k++){const xx=x+(random()-.5)*w,zz=z+(random()-.5)*d,hh=.64+.65*random(),a=random()*TAU;const m=bladeMats[k%3];inst(zone,bladeGeo,m,'Instanced leaf ground cover',xx,y,zz,hh,hh,hh,.18*(random()-.5),a,.24*(random()-.5),false);inst(zone,bladeGeo,m,'Instanced leaf ground cover',xx+.025,y,zz+.025,hh*.82,hh*.8,hh*.82,.15,a+PI/2,.1,false);
   if(k%9===0){const hue=petalMats[k%3];for(let i=0;i<5;i++){const a2=i*TAU/5;inst(zone,petalGeo,hue,'Tiny flowering meadow petal',xx+.048*Math.cos(a2),y+hh*.30,zz+.048*Math.sin(a2),.038,.025,.038,0,a2,0,false)}inst(zone,petalGeo,gold,'Flower pollen',xx,y+hh*.30+.015,zz,.028,.022,.028,0,0,0,false)}
  }
 }
 for(const side of [-1,1])for(const z of [-25,-13,-1,10,21,29])flowerPatch('common',side*(24.2+(z+25)%3*.45),.035,z,2.75,3.3,190+side*19+z*7);
 for(const [x,z] of [[-55,-8],[-41,-8],[-55,4],[-41,5],[-48,9.2]])flowerPatch(garden,x,.57,z,2.2,1.85,384+x*4+z*3);
 for(const [x,z] of [[42,-12],[54,-12],[41,4.3],[54,4.5],[55,-2.5]])flowerPatch(cascade,x,.17,z,1.65,2.25,454+x*2+z*7);
 // User-approved characters only, placed off-axis on grounded marble court.
 ctx.actor?.('rstyle-classic-builder',3.25,.55,25.85,{zone:plaza,clip:'Idle',yaw:-.25});
 ctx.actor?.('rstyle-classic-green',-2.7,.55,13.5,{zone:plaza,clip:'Idle',yaw:.3});
 ctx.actor?.('rstyle-classic-blue',-52,.54,8.4,{zone:garden,clip:'Idle',yaw:1.1});
 for(const {zone,geo,material,n,cast,matrices} of instanced.values()){const b=new T.InstancedMesh(geo,material,matrices.length);b.name=n+' / '+matrices.length;matrices.forEach((m,i)=>b.setMatrixAt(i,m));b.instanceMatrix.needsUpdate=true;b.castShadow=cast;b.receiveShadow=cast;b.computeBoundingBox();b.computeBoundingSphere();root(zone).add(b)}
}
function update(ctx,t,dt){const a=ctx.aurelia;if(!a)return;for(const flag of a.flags){const p=flag.geo.attributes.position,arr=p.array,b=flag.base;for(let i=0;i<p.count;i++){const j=i*3,v=Math.min(1,Math.abs(b[j+1])/flag.h);arr[j+2]=v*(.12*Math.sin(b[j]*5.2+t*1.7+flag.phase)+.055*Math.sin(v*9-t*1.2+flag.phase));arr[j]=b[j]+v*.045*Math.sin(t*1.3+v*6+flag.phase)}p.needsUpdate=true;flag.geo.computeVertexNormals()}for(const fx of a.atmos)animateAtmosphere(fx,t);for(const m of [...a.water,...a.falls])m.uniforms.time.value=t;if(a.plane)a.plane.uniforms.time.value=t;for(const o of a.oracles){o.core.rotation.y=t*.39;o.core.rotation.x=t*.2;o.obj.position.y=o.y+.14*Math.sin(t*.8);o.rings.forEach((rr,i)=>rr.rotation.z=t*(i%2?-.12:.13)+i*.8)}for(const {sp,x,z,phase,rate} of a.clouds){sp.position.x=x+Math.sin(t*.035+phase)*5*rate;sp.position.z=z+Math.sin(t*.026+phase)*5*rate}}
export default {
 id:'aurelia-sanctum',title:'Aurelia Sky Sanctum',description:'A suspended celestial palace with a solar rotunda, marble processional court, floating orchards and luminous waterfalls over a cloud ocean.',genre:'Mythic celestial / divine fantasy',sky:'golden',environmentIntensity:.27,
 lighting:{sunColor:0xffcc96,sunIntensity:2.42,hemiColor:0xb8d2f7,hemiIntensity:.86,groundColor:0x786d72,exposure:.96,fogColor:0xe5d7d4,fogNear:120,fogFar:330,sunPosition:[-55,29,32]},
 bounds:[-92,94,-105,75],
 zones:[{id:'arrival',title:'The Sun Court',center:[0,2,13]},{id:'crown',title:'Solar Rotunda',center:[0,5,-25]},{id:'garden',title:'West Suspended Garden',center:[-48,2,-4]},{id:'cascade',title:'East Hanging Cascades',center:[36,-2,5]}],
 shots:[
 {id:'golden-entry',title:'The Sun Court | hero',description:'Axial approach through monumental arch, gilded domed palace and twin reflecting pools.',position:[.2,4.25,35.3],target:[0,5.7,-19],fov:54,zone:'arrival'},
 {id:'aurelia-aerial',title:'Floating City | aerial',description:'Sweeping three-quarter aerial over three suspended islands, bridges and a cloud ocean.',position:[72,36,61],target:[0,1,-7],fov:55,zone:'arrival'},
 {id:'solar-oracle',title:'Solar Rotunda | interior',description:'The open columned rotunda frames the floating astrolabe and gold celestial floor.',position:[0,4.5,-16.45],target:[0,5.9,-24],fov:60,zone:'crown'},
 {id:'west-orchard',title:'Hanging Garden | arcade',description:'The bridge leads to a pavilion, gilded marble, golden foliage and a suspended garden.',position:[-34,4.4,12],target:[-48,3,-5],fov:52,zone:'garden'},
 {id:'cascade-reveal',title:'Cascades | cliff reveal',description:'Luminous waterfall curtain flows over the island rim, with the gold palace layered behind.',position:[58,-1.95,20],target:[31,-2.7,2],fov:55,zone:'cascade'}],
 build,update
};






