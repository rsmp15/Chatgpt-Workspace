/** Crown & Chronicle — original late-medieval / early-Renaissance royal borough.
 * Local Three.js geometry and generated PBR-compatible surface maps, plus
 * verified Tevy dressing. Meter-scale authoring; no external data or audio. */
import * as T from 'three';
import {createRockyCliff,createHangingIvy} from '../terrain-aaa.js';
import {createMarbleStatue,createCeremonialFlag} from '../architecture-aaa.js';
import {createGodRays,enableAtmosphere,animateAtmosphere} from '../atmosphere-aaa.js';
const PI=Math.PI,TAU=PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
function rng(seed=43){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
const mix=(a,b,t)=>a+(b-a)*t;
function hash(x,y){const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function noise(x,y){const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)}
function fbm(x,y){let t=0,a=.56;for(let i=0;i<5;i++){t+=a*noise(x,y);x=x*2.11+3;y=y*2.03-4;a*=.5}return t}
function texture(w,h,fn){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function weather(g,w,h,strength=14){const img=g.getImageData(0,0,w,h),d=img.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=(fbm(x/40,y/26)-.53)*strength+(hash(x,y)-.5)*5,i=4*(y*w+x);d[i]+=n;d[i+1]+=n;d[i+2]+=n}g.putImageData(img,0,0)}
function ashlarTexture(cobble=false){return texture(512,512,(g,w,h)=>{const r=rng(cobble?703:504),rows=cobble?10:7,dy=h/rows,cols=cobble?8:5,dx=w/cols;g.fillStyle=cobble?'#514b42':'#706b5c';g.fillRect(0,0,w,h);
 for(let i=0;i<rows;i++)for(let j=-1;j<=cols+1;j++){const x=j*dx+(i%2?dx*.48:0),y=i*dy,st=4+r()*5,ww=dx-4-r()*4,hh=dy-5-r()*4,shade=.76+r()*.24;const base=cobble?[126,113,94]:[159,148,125],fill=base.map(q=>Math.round(q*shade+j%2)).join(',');g.fillStyle='rgb('+fill+')';g.beginPath();g.moveTo(x+st,y+5);g.lineTo(x+ww-st*.3,y+3);g.quadraticCurveTo(x+ww+2,y+6,x+ww,y+14);g.lineTo(x+ww-1,y+hh-7);g.quadraticCurveTo(x+ww-4,y+hh,x+ww-12,y+hh);g.lineTo(x+8,y+hh+1);g.quadraticCurveTo(x+2,y+hh-1,x+2,y+hh-10);g.lineTo(x+1,y+15);g.closePath();g.fill();g.strokeStyle='rgba(205,189,157,.24)';g.lineWidth=2;g.beginPath();g.moveTo(x+st,y+7);g.lineTo(x+ww-9,y+5);g.stroke();g.strokeStyle='rgba(44,40,34,.23)';g.beginPath();g.moveTo(x+3,y+hh-6);g.lineTo(x+ww-7,y+hh-2);g.stroke()}
 weather(g,w,h,28)})}
function roughWood(){return texture(512,256,(g,w,h)=>{const r=rng(41);g.fillStyle='#6a4934';g.fillRect(0,0,w,h);for(let i=0;i<130;i++){const y=r()*h,gain=.06+r()*.20;g.strokeStyle=i%4?'rgba(137,100,66,'+gain+')':'rgba(37,22,11,'+gain+')';g.lineWidth=.6+r()*2.5;g.beginPath();g.moveTo(0,y);for(let x=8;x<=w;x+=8)g.lineTo(x,y+Math.sin(x*.024+i)*3+Math.sin(x*.05)*2);g.stroke()}weather(g,w,h,15)})}
function shingleTexture(){return texture(384,384,(g,w,h)=>{const r=rng(78);g.fillStyle='#463b35';g.fillRect(0,0,w,h);const dx=48,dy=32;for(let y=0;y<h;y+=dy)for(let i=-1;i<9;i++){let x=i*dx+((y/dy)%2?24:0),n=52+Math.floor(r()*38);g.fillStyle='rgb('+Math.round(n*1.27)+','+Math.round(n*.84)+','+Math.round(n*.68)+')';g.beginPath();g.moveTo(x+2,y+1);g.lineTo(x+46,y+1);g.lineTo(x+44,y+24);g.quadraticCurveTo(x+43,y+32,x+24,y+32);g.quadraticCurveTo(x+5,y+32,x+4,y+24);g.closePath();g.fill();g.strokeStyle='rgba(31,22,19,.65)';g.lineWidth=1;g.stroke()}weather(g,w,h,12)})}
function grassTexture(){return texture(384,384,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=fbm(x/63,y/55),m=hash(x,y),i=(y*w+x)*4;d.data[i]=82+n*54+m*9;d.data[i+1]=99+n*46+m*10;d.data[i+2]=52+n*36+m*7;d.data[i+3]=255}g.putImageData(d,0,0)})}
function fabricTexture(){return texture(192,384,(g,w,h)=>{let grad=g.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#6b2832');grad.addColorStop(.5,'#9c3b43');grad.addColorStop(1,'#641f2a');g.fillStyle=grad;g.fillRect(0,0,w,h);g.strokeStyle='#d9b66c';g.lineWidth=3;g.strokeRect(8,8,w-16,h-16);g.strokeRect(14,13,w-28,h-26);g.fillStyle='#d9b66c';g.beginPath();const cx=w/2,cy=h*.43;g.moveTo(cx-33,cy+20);g.lineTo(cx-44,cy-30);g.lineTo(cx-20,cy-14);g.lineTo(cx,cy-44);g.lineTo(cx+20,cy-14);g.lineTo(cx+44,cy-30);g.lineTo(cx+33,cy+20);g.closePath();g.fill();g.fillRect(cx-36,cy+28,72,8);for(let j=0;j<3;j++){const x=cx+(j-1)*22;g.beginPath();g.arc(x,cy,4.5,0,TAU);g.fillStyle='#6d2830';g.fill()}g.strokeStyle='#d9b66c';g.lineWidth=2;g.beginPath();g.arc(cx,cy+2,57,0,TAU);g.stroke()})}
function M(color,roughness=.84,metalness=0,extra={}){return new T.MeshStandardMaterial({color,roughness,metalness,...extra})}
function mesh(geo,mat,name,p=[0,0,0],rot=[0,0,0],shadow=true){const q=new T.Mesh(geo,mat);q.name=name;q.position.set(...(p.length===3?p:[0,0,0]));q.rotation.set(...(rot.length===3?rot:[0,0,0]));q.castShadow=q.receiveShadow=shadow;return q}
function scaledUV(g,u,v){const a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*u,a.getY(i)*v);a.needsUpdate=true;return g}
function tiledBox(w,h,d,tile=3.1){const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<uv.count;i++){const xx=Math.abs(n.getX(i)),yy=Math.abs(n.getY(i));const u=xx>.5?d:w,v=yy>.5?d:h;uv.setXY(i,uv.getX(i)*u/tile,uv.getY(i)*v/tile)}return g}
function archWedge(r,th,dep,a,b){const s=new T.Shape(),n=Math.max(4,Math.ceil((b-a)/PI*48));s.moveTo(Math.cos(a)*r,Math.sin(a)*r);for(let i=1;i<=n;i++){const u=mix(a,b,i/n);s.lineTo(Math.cos(u)*r,Math.sin(u)*r)}for(let i=n;i>=0;i--){const u=mix(a,b,i/n);s.lineTo(Math.cos(u)*(r+th),Math.sin(u)*(r+th))}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:dep,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:1,curveSegments:2});g.translate(0,0,-dep*.5);return g}
function shapeWall(w,h,R,spring,depth){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-R,0);s.lineTo(-R,spring);for(let i=0;i<=32;i++){const a=PI-i/32*PI;s.lineTo(Math.cos(a)*R,spring+Math.sin(a)*R)}s.lineTo(R,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:2});g.translate(0,0,-depth/2);return scaledUV(g,.68,.68)}
function lathe(radius,profile){return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(radius*r,y)),28)}
function groundHeight(x,z){
 const river=-43.2+Math.sin(z*.055+1.1)*3.2+Math.sin(z*.13)*.9,dist=Math.abs(x-river);if(z>-78&&z<65&&dist<3.3)return -.32+.11*(dist/3.3)**4; 
 if(Math.abs(x)<38&&z>-42&&z<46)return 0;
 const m=Math.max(0,Math.min(1,(Math.max(Math.abs(x)-38,Math.abs(z+2)-43))/30));
 return Math.max(-.35,m*(fbm(x/19,z/21)*3.2+1.35*Math.sin(x*.061+z*.092))-m*.25);
}
function build(ctx){
 const stoneTex=ashlarTexture(false),cobbleTex=ashlarTexture(true),woodTex=roughWood(),roofTex=shingleTexture(),greenTex=grassTexture(),flagTex=fabricTexture(),r=ctx.rand||Math.random;
 const stone=M(0xe2d5b6,.92,0,{map:stoneTex||null}),cut=M(0xb2a18a,.85),trim=M(0xc7b69b,.86),dark=M(0x302c29,.95),mortar=M(0x726659,.97),wood=M(0xbca180,.85,0,{map:woodTex||null}),oak=M(0x654633,.79,0,{map:woodTex||null}),iron=M(0x353c3b,.64,.45),brass=M(0xa38950,.47,.57),roof=M(0xa98475,.93,0,{map:roofTex||null}),plaster=M(0xc8b696,.9),cream=M(0xd2bf9e,.95),grass=M(0xffffff,.98,0,{map:greenTex||null}),cobble=M(0xd9cbbb,.93,0,{map:cobbleTex||null}),soil=M(0x80654b,.98),red=M(0x78343a,.9),flagMat=M(0xffffff,.9,0,{map:flagTex||null,side:T.DoubleSide}),glass=M(0xd5b35f,.42,.15,{emissive:0xd49c3c,emissiveIntensity:.25,side:T.DoubleSide}),lightMat=new T.MeshBasicMaterial({color:0xffd599});
 const sceneGroups=new Map(),batches=new Map(),tmp=new T.Object3D(),unitBox=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,28),orb=new T.SphereGeometry(1,12,8),cache=new Map();
 const zone=id=>{if(!sceneGroups.has(id)){const a=new T.Group();a.name='Crown & Chronicle / '+id;ctx.add(a,id);sceneGroups.set(id,a)}return sceneGroups.get(id)};
 const anim={flags:[],rays:[],water:[],flames:[]};ctx.crown=anim;
 function inst(z,g,m,n,x,y,zz,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,shadow=true){const key=z+'|'+g.uuid+'|'+m.uuid+'|'+shadow;let b=batches.get(key);if(!b){b={z,g,m,n,shadow,items:[]};batches.set(key,b)}tmp.position.set(x,y,zz);tmp.rotation.set(rx,ry,rz);tmp.scale.set(sx,sy,sz);tmp.updateMatrix();b.items.push(tmp.matrix.clone())}
 function box(z,n,m,x,y,zz,w,h,d,yaw=0){if(m.map&&Math.max(w,h,d)>1.7){const k=[w,h,d,m.uuid].map(x=>typeof x==='number'?x.toFixed(2):x).join('|');if(!cache.has(k))cache.set(k,tiledBox(w,h,d));inst(z,cache.get(k),m,n,x,y,zz,1,1,1,0,yaw,0)}else inst(z,unitBox,m,n,x,y,zz,w,h,d,0,yaw,0)}
 function cylinder(z,n,m,x,y,zz,rad,h,yaw=0){const k='cy'+rad+'|'+h;if(m.map&&!cache.has(k))cache.set(k,scaledUV(new T.CylinderGeometry(rad,rad,h,48),TAU*rad/3.1,h/3.1));if(m.map)inst(z,cache.get(k),m,n,x,y,zz,1,1,1,0,yaw,0);else inst(z,cyl,m,n,x,y,zz,rad,h,rad,0,yaw,0)}
 function sphere(z,n,m,x,y,zz,a,b=a,c=a){inst(z,orb,m,n,x,y,zz,a,b,c)}
 function beam(z,n,m,a,b,w=.19,d=w){const A=V(...a),B=V(...b),p=A.clone().lerp(B,.5),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize()),o=mesh(new T.BoxGeometry(w,A.distanceTo(B),d),m,n,p.toArray());o.quaternion.copy(q);zone(z).add(o)}
 function asset(slug,x,y,z,size,o={}){ctx.asset(slug,x,y,z,{size,fit:o.fit||'height',yaw:o.yaw||0,lod:o.lod||'lod1',zone:o.zone||'common',shadow:o.shadow!==false,name:o.name||slug})}
 function panel(z,n,material,x,y,zz,w,h,rot=[0,0,0],tile=3.1){const g=scaledUV(new T.PlaneGeometry(w,h),w/tile,h/tile);const q=mesh(g,material,n,[x,y,zz],rot);zone(z).add(q);return q}
 function plaza(z,x,zz,w,d,y=.025){return panel(z,'Weathered laid cobblestones',cobble,x,y,zz,w,d,[-PI/2,0,0],3.1)}
 function arch(z,x,y,zz,R,spring,depth=.65,yaw=0,th=.55){const a=new T.Group();a.name='Carved ashlar doorway';a.position.set(x,y,zz);a.rotation.y=yaw;for(const s of [-1,1]){a.add(mesh(tiledBox(th+.26,spring,depth+.25),cut,'Ashlar jamb',[s*(R+th*.5),spring*.5,0]));a.add(mesh(new T.BoxGeometry(th+.39,.18,depth+.39),trim,'Carved arch impost',[s*(R+th*.5),spring-.05,0]))}
  const n=15;for(let i=0;i<n;i++)a.add(mesh(archWedge(R,th,depth,i*PI/n+.006,(i+1)*PI/n-.006),trim,'Radiating wedge',[0,spring,0]));a.add(mesh(archWedge(R+th+.02,.07,depth+.03,0,PI),cut,'Stone hood molding',[0,spring,0]));zone(z).add(a)}
 function ivy(z,x,y,zz,w,h,rot=0,seed=51){const q=createHangingIvy({seed,width:w,height:h,strands:Math.max(5,Math.round(w*4))});q.position.set(x,y,zz);q.rotation.y=rot;q.traverse(o=>{if(o.isMesh)o.castShadow=false});zone(z).add(q)}
 function flag(z,x,y,zz,w=1.35,h=2.9,yaw=0){const g=new T.Group();g.name='Royal embroidered crown banner';g.position.set(x,y,zz);g.rotation.y=yaw;zone(z).add(g);g.add(mesh(new T.CylinderGeometry(.045,.045,w+.35,12),iron,'Banner rod',[0,0,0],[0,0,PI/2]));for(const side of [-1,1])g.add(mesh(new T.SphereGeometry(.07,10,7),brass,'Gilded finial',[side*(w+.35)/2,0,0]));const geo=new T.PlaneGeometry(w,h,12,22);geo.translate(0,-h*.5-.015,0);const base=geo.attributes.position.array.slice();g.add(mesh(geo,flagMat,'Woven crimson cloth'));anim.flags.push({geo,base,h,phase:r()*TAU})}
 function lamp(z,x,y,zz,s=.8,hanging=false){const zz0=zz;const yy=y+(hanging?0:1.4);if(!hanging)cylinder(z,'Iron standing lantern',iron,x,y+.8,zz0,.04,1.6);box(z,'Lantern glass',lightMat,x,yy,zz0,.19*s,.3*s,.19*s);for(const a of [-1,1])for(const b of [-1,1])box(z,'Iron lantern cage',iron,x+a*.12*s,yy,zz0+b*.12*s,.028*s,.37*s,.028*s);box(z,'Iron lantern cap',iron,x,yy+.19*s,zz0,.28*s,.07*s,.28*s);box(z,'Iron lantern base',iron,x,yy-.19*s,zz0,.28*s,.065*s,.28*s);sphere(z,'Lamp finial',brass,x,yy+.24*s,zz0,.044*s)}
 // Terrain, pasture terraces and footpaths outside the walls.
 const outskirts='outskirts',market='market',hall='hall';
 const ground=new T.PlaneGeometry(216,206,100,100);ground.rotateX(-PI/2);const gp=ground.attributes.position;
 for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i),hill=groundHeight(x,z);gp.setY(i,hill-.06)}
 ground.computeVertexNormals();scaledUV(ground,65,62);zone('common').add(mesh(ground,grass,'Rolling moss and meadow terrain'));
 // Continuous countryside apron: fine local playable ground transitions into
 // coarser rolling hills well past the fog horizon. No visible square stage edge.
 const smooth=(a,b,x)=>{const t=T.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 function distantHeight(x,z){const d=Math.max(Math.abs(x),Math.abs(z)),spread=smooth(91,220,d),rise=spread*(6+fbm(x*.013,z*.015)*19+6*Math.sin(x*.013+z*.009)+4*Math.cos(z*.020-x*.008));return groundHeight(x,z)-.27+rise}
 const farGround=new T.PlaneGeometry(1920,1920,188,188);farGround.rotateX(-PI/2);const fg=farGround.attributes.position,farColors=new Float32Array(fg.count*3),tint=new T.Color();
 for(let i=0;i<fg.count;i++){const x=fg.getX(i),z=fg.getZ(i),d=Math.max(Math.abs(x),Math.abs(z));fg.setY(i,d<80?-2:distantHeight(x,z));const f=fbm(x*.032,z*.029);tint.setRGB(.22+f*.078,.29+f*.105,.15+f*.045);farColors.set(tint.toArray(),i*3)}
 farGround.setAttribute('color',new T.BufferAttribute(farColors,3));farGround.computeVertexNormals();const hillMat=M(0xffffff,.97,0,{vertexColors:true});zone('common').add(mesh(farGround,hillMat,'Layered distant pastoral hills',[],[],false));
 // Muted woodland clusters break up the hill silhouette; two shared low-cost
 // geometries plus a narrow trunk are instanced, with no expensive far shadows.
 const farR=rng(93061),pineG=new T.ConeGeometry(1,2,8),canopyG=new T.IcosahedronGeometry(1,1),trunkG=new T.CylinderGeometry(.11,.16,1,6),woodland=[M(0x4b6250,.96),M(0x5a6a4c,.97),M(0x6a7654,.97)],trunkMat=M(0x5d5342,.98);
 for(let i=0;i<28;i++){const a=farR()*TAU,rr=73+farR()*167,cx=Math.cos(a)*rr,cz=Math.sin(a)*rr;
  for(let k=0;k<18;k++){const xx=cx+(farR()-.5)*36,zz=cz+(farR()-.5)*26;if(Math.max(Math.abs(xx),Math.abs(zz))<67)continue;const y=(Math.abs(xx)<=106&&Math.abs(zz)<=101?groundHeight(xx,zz):distantHeight(xx,zz)),h=3.3+farR()*6.1,w=.75+farR()*1.7,m=woodland[k%3],rot=farR()*TAU;inst('common',trunkG,trunkMat,'Distant woodland trunks',xx,y+h*.30,zz,1,h*.60,1,0,rot,0,false);if(k%3===0){inst('common',pineG,m,'Distant hillside conifers',xx,y+h*.64,zz,w,h*.40,w,0,rot,0,false)}else{inst('common',canopyG,m,'Distant broadleaf crowns',xx,y+h*.69,zz,w,h*.30,w*.86,0,rot,0,false);inst('common',canopyG,m,'Distant broadleaf crowns',xx+w*.48,y+h*.62,zz+w*.34,w*.70,h*.24,w*.7,0,rot,0,false)}}
 }
 // Deep cobbled lane, a continuous route from the countryside to the hall.
 plaza('common',0,30.7,8.15,49.3,.035);plaza(market,0,5,20.5,32,.035);plaza(hall,3,-16,43,18.2,.045);
 for(const xx of [-4.24,4.24])box(outskirts,'Road shoulder sandstone',trim,xx,.045,35,.26,.10,20.4);
 // Ancient low retaining garden walls and pasture lanes.
 for(const side of [-1,1])for(const z of [39,47]){box(outskirts,'Rough pasture low boundary',stone,side*17.7,.45,z,20,.89,.54);box(outskirts,'Wall stone coping',cut,side*17.7,.93,z,20.1,.11,.67)}
 // Creek winds just beyond western rampart. Woven flow texture in world coordinates.
 function riverPoint(z){return -43.2+Math.sin(z*.055+1.1)*3.2+Math.sin(z*.13)*.9}
 const wp=[],uv=[],ix=[],n=110;for(let i=0;i<=n;i++){const z=-77+i*1.25,x=riverPoint(z);for(const side of [-1,1]){wp.push(x+side*2.9,-.014,z);uv.push(side>0?1:0,i*.10)}}for(let i=0;i<n;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
 const waterG=new T.BufferGeometry();waterG.setAttribute('position',new T.Float32BufferAttribute(wp,3));waterG.setAttribute('uv',new T.Float32BufferAttribute(uv,2));waterG.setIndex(ix);waterG.computeVertexNormals();
 const wm=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{time:{value:0}},vertexShader:`varying vec3 wp;varying vec2 vUV;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;vUV=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`varying vec3 wp;varying vec2 vUV;uniform float time;void main(){float q=sin(wp.z*3.4-time*2.3+wp.x*3.6)*sin(wp.x*11.+wp.z*.86+time*.8);float f=pow(max(0.,q),12.);float n=sin(wp.z*.35-time*.45+wp.x*.74)*.5+.5;float edge=pow(abs(vUV.x-.5)*2.,7.);vec3 c=mix(vec3(.075,.20,.18),vec3(.25,.38,.30),n*.58);c+=vec3(.73,.79,.63)*f*.17;vec3 v=normalize(cameraPosition-wp);c=mix(c,vec3(.63,.66,.53),pow(1.-abs(v.y),4.)*.42);c=mix(c,vec3(.31,.36,.26),edge*.5);gl_FragColor=vec4(c,1.);}`});zone(outskirts).add(mesh(waterG,wm,'Quiet reflective river',[],[],false));anim.water.push(wm);
 // Broad natural banks hide the narrow geometry seam; dark soil and sparse reeds.
 for(let i=0;i<84;i++){const z=-57+i*1.45,x=riverPoint(z);for(const side of [-1,1]){sphere(outskirts,'Riverbank mossy boulder',mortar,x+side*(3.26+r()*.50),.12,z,.6+r()*.38,.19+r()*.1,.8+r()*.35);sphere(outskirts,'Bank moss cap',grass,x+side*(3.62+r()*.4),.23,z,.52+r()*.37,.14,.75)}}
 // Country crossing is a shootable bridge and has its own dressing.
 const bridgeX=riverPoint(34),bridgeZ=34;
 box(outskirts,'Stone crossing raised road',stone,bridgeX,.33,bridgeZ,8.8,.78,4.8);
 plaza(outskirts,bridgeX,bridgeZ,8.9,4.78,.75);
 for(const zz of [bridgeZ-2.17,bridgeZ+2.17]){box(outskirts,'Bridge parapet masonry',stone,bridgeX,1.11,zz,8.9,.78,.52);box(outskirts,'Bridge coping',cut,bridgeX,1.53,zz,9.0,.15,.68)}
 plaza(outskirts,-30,34,20.2,4.02,.045);plaza(outskirts,bridgeX-8,34,8,4,.045);
 // Main stone rampart. Two cylindrical gate towers, four outer corners, and a
 // genuinely open vaulted entrance on the processional axis.
 function tower(z,x,zz,rad=3.3,h=9.0,spire=true){cylinder(z,'Weathered stone round tower',stone,x,h*.5,zz,rad,h);for(const yy of [.42,h*.57,h-.6])cylinder(z,'Stone tower string course',trim,x,yy,zz,rad+.13,.19);
  cylinder(z,'Projecting corbel crown',cut,x,h,zz,rad+.38,.63);cylinder(z,'Tower terrace',stone,x,h+.38,zz,rad+.48,.22);
  for(let i=0;i<13;i++){const a=i/13*TAU;box(z,'Decorative crenellated tower crown',stone,x+Math.cos(a)*(rad+.15),h+.91,zz+Math.sin(a)*(rad+.15),1.08,.90,.75,-a+PI/2)}
  if(spire){const q=mesh(new T.ConeGeometry(rad*.84,rad*1.25,48),roof,'Weathered conical roof',[x,h+1.65,zz]);scaledUV(q.geometry,rad*2,rad*1.6);zone(z).add(q);sphere(z,'Blackened roof finial',iron,x,h+1.65+rad*.64,zz,.11,.16,.11)}
  for(const a of [0,PI*.5,PI,PI*1.5]){const xx=x+Math.cos(a)*(rad+.015),zz1=zz+Math.sin(a)*(rad+.015),yaw=PI/2-a;box(z,'Recessed tower lancet opening',dark,xx,h*.64,zz1,.24,1.3,.048,yaw);box(z,'Cut stone tower window lintel',trim,xx,h*.72,zz1,.45,.23,.15,yaw)}
 }
 function wall(z,x1,z1,x2,z2,h=5.0){const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz),mx=(x1+x2)/2,mz=(z1+z2)/2;box(z,'Curtain wall ashlar masonry',stone,mx,h*.5,mz,1.7,h,len,yaw);box(z,'Curtain wall string moulding',trim,mx,h-.2,mz,1.85,.18,len+.03,yaw);box(z,'Curtain wall coping',cut,mx,h+.1,mz,2,.28,len+.12,yaw);const n=Math.max(2,Math.round(len/2.1));for(let i=0;i<=n;i++){let q=i/n;box(z,'Ornamental battlement',stone,mix(x1,x2,q),h+.71,mix(z1,z2,q),1.6,1.06,1.18,yaw)}
 }
 tower(outskirts,-8.55,27.1,3.6,10.3,true);tower(outskirts,8.55,27.1,3.6,10.3,true);
 for(const x of [-28.5,28.5])for(const z of [-28.0,27.1])tower('common',x,z,3.25,8.7,z===27.1);
 wall(outskirts,-28.5,27.1,-8.55,27.1,5.7);wall(outskirts,8.55,27.1,28.5,27.1,5.7);
 wall('common',28.5,-28,28.5,27.1,5.45);wall('common',-28.5,-28,-28.5,27.1,5.45);wall('common',-28.5,-28,28.5,-28,5.4);
 // Open stone entrance (width 6.8m): arch cut through the solid front face.
 const R=3.25,sp=3.65;const opening=mesh(shapeWall(12.15,9.2,R,sp,2.2),stone,'Vaulted gatehouse facade',[0,0,27.1]);zone(outskirts).add(opening);
 arch(outskirts,0,.025,28.33,R,sp,.45,0,.71);arch(outskirts,0,.025,25.85,R,sp,.42,PI,.71);
 box(outskirts,'Gatehouse lintel and cornice',trim,0,8.95,27.1,12.7,.34,2.65);box(outskirts,'High gatehouse parapet',stone,0,9.42,28.06,12.1,.79,.57);
 for(let x=-5.5;x<=5.5;x+=1.82)box(outskirts,'Top gatehouse stone ornament',stone,x,10,28.09,1.05,.68,.65);
 for(const x of [-2.45,0,2.45]){box(outskirts,'High gatehouse recessed casement',dark,x,8.05,28.25,.66,1.22,.08);box(outskirts,'Casement header',trim,x,8.72,28.28,.86,.15,.15)}
 // Walnut open gate doors at the arch sides plus lanterns; purely scenic rig.
 for(const side of [-1,1]){box(outskirts,'Open historic oak gate door',wood,side*3.53,2.2,25.20,.35,4.2,2.7);for(let y of [1.08,2.38,3.50])box(outskirts,'Oak door forged strap',iron,side*3.77,y,25.23,.045,.07,2.72);flag(outskirts,side*5.35,7.6,28.70,1.35,3);lamp(outskirts,side*4.45,2.75,28.58,1.13,true);const f=createCeremonialFlag({color:0x7d2e34});f.position.set(side*6.4,.02,33.7);f.scale.setScalar(1.25);f.rotation.y=side<0?.35:PI-.35;zone(outskirts).add(f)}
 // SDF rocky buttresses under west and south tower settings, moss and trailing ivy.
 const cliff=createRockyCliff({seed:551,cell:.20}),rock=cliff.getObjectByName('SDF polygonized rock face');
 if(rock)for(const [x,zz,sx,sy,sz,a] of [[-31.6,17.8,1.1,.92,1.5,-PI/2],[-31,-9.7,1.4,1.18,1.5,-PI/2],[-26.4,30.8,1.45,.95,1.2,0],[24.6,30.4,1.12,.76,1.14,0],[31.0,-14.4,1.14,.88,1.09,PI/2]]){const o=rock.clone();o.position.set(x,-.2,zz);o.scale.set(sx,sy,sz);o.rotation.y=a;o.name='SDF limestone ledge and rampart outcrop';zone(outskirts).add(o)}
 for(const side of [-1,1]){for(const z of [-20,-6,9,20])ivy(outskirts,side*29.48,1.5,z,2.6,3.6,side*PI/2,81+z+side);ivy(outskirts,side*25.2,2.4,28.03,2.5,2.9,0,61+side)}
 // Outer pasture and orchard. Asset placement stays within the measured ground.
 for(const [x,z,k] of [[-22,42,0],[23,40,1],[-35,37,2],[36,44,1],[-18,53,0],[18,56,1],[-34,51,1],[32,54,0],[-53,30,2],[-51,-16,1],[48,13,2],[44,-29,1],[-36,-48,2],[36,-50,2],[8,-47,1],[-6,60,1]]){
  const sl=['apple-tree','sugar-maple','scots-pine'][k];asset(sl,x,groundHeight(x,z),z,k===2?9.4:6.7,{zone:outskirts,lod:'lod2',yaw:r()*TAU});
 }
 for(const [x,z] of [[-18,46],[20,46],[-24,49],[26,52],[-17,43],[24,43]])asset('wheat-patch',x,groundHeight(x,z),z,5.4,{zone:outskirts,fit:'span',lod:'lod2',yaw:r()*PI});
 asset('hay-barn',-24,groundHeight(-24,48),48,7.5,{zone:outskirts,yaw:.4,fit:'span',lod:'lod2'});
 asset('wooden-gate',20,.01,38.8,2.75,{zone:outskirts,fit:'span',yaw:0});
 for(const [x,z] of [[-12,36],[12,36],[-20,34],[20,34]])asset('wildflower-patch',x,.02,z,1.6,{zone:outskirts,lod:'lod2',shadow:false});
 // Medieval market high street. Real cottages and tavern from local Tevy; bespoke
 // inn facades fill the corners so the street reads as one deliberate set.
 function gabled(z,x,zz,yaw,w=7.2,d=6.4,h=5.6,label='Historic timber-framed dwelling'){
  const g=new T.Group();g.name=label;g.position.set(x,0,zz);g.rotation.y=yaw;zone(z).add(g);
  function b(name,m,xx,yy,zz,w,h,d){g.add(mesh(m.map?tiledBox(w,h,d):new T.BoxGeometry(w,h,d),m,name,[xx,yy,zz]))}
  b('Rubble masonry plinth',stone,0,.38,0,w+.35,.76,d+.25);
  b('Plastered lower story',cream,0,1.98,0,w,2.46,d);
  b('Overhanging half-timber upper story',plaster,0,4.1,0,w+.60,1.9,d+.53);
  for(const zz1 of [-1,1]){const f=zz1*(d*.5+.04),f2=zz1*(d*.5+.32);
    for(const x1 of [-w*.5,-w*.25,0,w*.25,w*.5])b('Lower oak upright',oak,x1,1.93,f,.16,2.42,.16);
    for(const x1 of [-w*.5,-w*.25,0,w*.25,w*.5])b('Upper projecting oak upright',oak,x1,4.1,f2,.15,1.88,.17);
    for(const y of [.91,3.24,3.39,4.99])b('Deeply carved oak crossbeam',oak,0,y,y<3.25?f:f2,w+.52,.18,.22);
    for(const side of [-1,1])for(const pos of [-w*.38,w*.36]){const q=mesh(new T.BoxGeometry(.13,2.2,.16),oak,'Diagonal half-timber framing',[pos,4.12,f2],[0,0,side*.74]);g.add(q)}
    for(const x1 of [-w*.32,w*.32]){b('Shuttered mullioned window',dark,x1,4.1,f2+zz1*.085,1.06,1.18,.075);b('Warm window panes',glass,x1,4.1,f2+zz1*.13,.90,1.01,.07);for(const a of [-1,0,1])b('Carved glazing mullion',oak,x1+a*.33,4.1,f2+zz1*.18,.055,1.06,.075);b('Carved horizontal mullion',oak,x1,4.12,f2+zz1*.185,1.0,.06,.075);b('Projecting carved sill',wood,x1,3.54,f2+zz1*.18,1.21,.13,.31)}
  }
  b('Recessed oak front door',wood,-.4,1.45,d*.5+.11,1.12,1.72,.14);b('Front door frame',oak,-.4,2.38,d*.5+.15,1.34,.16,.18);
  for(const side of [-1,1])b('Door upright',oak,-.4+side*.61,1.45,d*.5+.15,.13,1.85,.15);
  b('Ground shop window',dark,1.95,1.79,d*.5+.12,1.62,1.1,.13);b('Ground warm glazing',glass,1.95,1.79,d*.5+.19,1.42,.94,.04);for(let i=0;i<3;i++)b('Window muntins',oak,1.50+i*.44,1.79,d*.5+.245,.065,.96,.06);
  // Extruded triangular gable and sloped weathered tile roof.
  const sh=new T.Shape();sh.moveTo(-w*.5-.31,0);sh.lineTo(w*.5+.31,0);sh.lineTo(0,2.42);sh.closePath();const geo=new T.ExtrudeGeometry(sh,{depth:d+.52,bevelEnabled:false});geo.translate(0,0,-d*.5-.26);g.add(mesh(scaledUV(geo,.65,.65),plaster,'Gabled plaster roof end',[0,5.02,0]));
  for(const sign of [-1,1]){const angle=Math.atan2(2.55,w*.5+.57);let roofWidth=Math.hypot(w*.5+.57,2.55);g.add(mesh(tiledBox(roofWidth+.15,.16,d+.88),roof,'Weathered overlapping slate tiles',[sign*(w*.25+.23),6.26,0],[0,0,-sign*angle]));const f=mesh(new T.BoxGeometry(.15,2.5,.17),oak,'Gable principal timber',[0,6.22,d*.5+.29]);g.add(f);const q=mesh(new T.BoxGeometry(.12,Math.hypot(w*.48,2.3),.15),oak,'Gable angled oak bracing',[sign*w*.25,6.1,d*.5+.31],[0,0,sign*.87]);g.add(q)}
  b('Brick chimney base',stone,-w*.25,6.41,-d*.18,.74,1.43,.8);b('Cut chimney coping',cut,-w*.25,7.17,-d*.18,1,.21,1.01);
 }
 // The actual Tevy half-timber assets form the middle street and rear lanes.
 const houses=[['timber-frame-house',-13.8,18.8,10.1,PI/2],['medieval-tavern',13.9,18.8,10.6,-PI/2],['village-house',-15.0,7.1,9.7,PI/2],['timber-frame-house',16.0,6.7,10.2,-PI/2],['red-cottage',-17.7,-3.4,9.2,PI/2],['village-house',19.3,-3.4,8.8,-PI/2],['red-cottage',-22.8,13.7,7.5,0],['timber-frame-house',21.9,10.7,8.0,0]];
 for(const [sl,x,z,size,yaw] of houses)asset(sl,x,.02,z,size,{zone:market,fit:'span',yaw,lod:'lod1'});
 gabled(market,-17.5,23.05,PI/2,7,6.1,5.6,'Timber-framed guildhouse near the market gate');
 gabled(market,18.5,23.0,-PI/2,6.7,6.2,5.1,'Corner apothecary facade');
 gabled(market,-23,-7.4,PI/2,7.6,5.8,5.8,'Market service lane dwelling');
 // Produce stalls, small stone well, forge storefront, pottery, handcarts.
 asset('village-well',0,.037,3.0,3.3,{zone:market,fit:'span',yaw:PI*.25});
 asset('blacksmith-forge',-10.2,.04,-6.1,5.1,{zone:market,fit:'span',yaw:PI/2});
 asset('pottery-stall',-7.4,.04,6.6,3.9,{zone:market,fit:'span',yaw:PI/2});
 asset('market-stall',7.4,.04,7.9,4.1,{zone:market,fit:'span',yaw:-PI/2});
 // Custom canvas awnings in muted linen, with period appropriate stacked produce.
 const awning=[M(0xc1aa80,.96,0,{side:T.DoubleSide}),M(0xa56a51,.94,0,{side:T.DoubleSide}),M(0x73806b,.94,0,{side:T.DoubleSide})],apple=M(0xa4503c,.78),pear=M(0xc2aa59,.86),leaf=M(0x668251,.95);
 function stall(x,z,yaw,palette){const local=new T.Group();local.name='Hand-made canvas market canopy';local.position.set(x,.02,z);local.rotation.y=yaw;zone(market).add(local);for(const xx of [-1.35,1.35])for(const zz of [-.78,.78])local.add(mesh(new T.BoxGeometry(.11,2.4,.12),oak,'Hand-hewn stall post',[xx,1.2,zz]));
 for(const side of [-1,1]){const width=1.34;local.add(mesh(new T.BoxGeometry(2.95,.06,width),awning[palette], 'Sloping linen canopy',[0,2.32,side*.56],[side*.18,0,0]));local.add(mesh(new T.BoxGeometry(2.96,.31,.035),awning[palette],'Canvas valance',[0,2.05,side*1.08]));}
 local.add(mesh(tiledBox(2.7,.14,1.43),wood,'Wood produce counter',[0,.95,0]));for(const xx of [-1.13,1.13])for(const zz of [-.57,.57])local.add(mesh(new T.BoxGeometry(.12,.9,.13),oak,'Table leg',[xx,.46,zz]));
 for(let k=0;k<4;k++){const x1=-.95+k*.62;local.add(mesh(tiledBox(.56,.25,.66),wood,'Apple wooden tray',[x1,1.14,.07]));for(let j=0;j<10;j++){const u=(r()-.5)*.42,v=(r()-.5)*.5;local.add(mesh(new T.SphereGeometry(.07+r()*.03,7,5),k%2?pear:apple,'Market fresh produce',[x1+u,1.29+r()*.04,.07+v],[],false))}}
 }
 stall(-7.9,14.5,PI/2,0);stall(7.9,15.5,-PI/2,1);stall(-8.0,-.5,PI/2,2);stall(8.2,-1.1,-PI/2,0);
 for(const [x,z] of [[-10.5,16.0],[10.3,15.8],[-9.8,4.7],[10.5,6.1],[-9.5,-2.2],[9.7,-5.0]]){
  asset('wooden-barrel',x,.05,z,1.04,{zone:market,lod:'lod2',yaw:r()*TAU});
  asset('tied-burlap-sack',x+.81,.04,z-.5,.69,{zone:market,lod:'lod2',yaw:r()*TAU});
 }
 for(const [x,z] of [[-11.2,19.3],[11.6,19.5],[-10.9,3.7],[11.8,3.3],[-8.7,-4.0],[10.4,-4.2]])asset('wooden-crate',x,.04,z,.78,{zone:market,lod:'lod2',yaw:r()*TAU});
 for(const [x,z,yaw] of [[-7,19,PI*.85],[8.8,2.1,PI*.2],[-13.3,-7.2,PI/2]])asset('laden-wooden-handcart',x,.045,z,2.3,{zone:market,fit:'span',yaw});
 asset('tavern-ale-barrel-rack',12,.03,16.1,1.7,{zone:market,fit:'span',yaw:-PI/2});
 asset('wooden-apple-bucket',-7.1,.03,11.5,.42,{zone:market,lod:'lod1'});
 asset('wooden-amphora-rack',-10.7,.03,8,1.64,{zone:market,fit:'span',yaw:PI/2});
 for(const side of [-1,1])for(const z of [19,10,1,-8]){lamp(market,side*6.8,.04,z,.82);box(market,'Cast local drainage stone',cut,side*6.65,.025,z+1.7,.56,.055,1.15)}
 for(const side of [-1,1]){asset('apple-tree',side*23.2,.05,-3,6.25,{zone:market,yaw:r()*TAU});asset('red-rose-bush',side*23.2,.04,-1.4,1.1,{zone:market,lod:'lod2'});flag(market,side*7.3,4.4,18.1,1.0,2.4,side*.14)}
 // Keep, inner courtyard and ceremonial path. The Tevy castle keep is the
 // actual distal architectural landmark; bespoke royal hall remains open to film.
 asset('castle-keep',-15.2,.05,-19.35,14.6,{zone:hall,fit:'span',yaw:0,lod:'lod1'});
 asset('round-tower',-20.8,.05,-25.2,8.2,{zone:hall,lod:'lod2',yaw:0});
 asset('village-church',-21.1,.03,2.0,6.7,{zone:market,fit:'span',yaw:PI/2,lod:'lod2'});
 asset('gatehouse',-1.0,.02,-43.0,13.1,{zone:outskirts,fit:'span',yaw:PI,lod:'lod2'});
 for(const [x,z] of [[-12,-10.0],[-6.1,-18.0],[1.2,-18.4],[-19.6,-10.7]])asset('silver-birch',x,.02,z,5.75,{zone:hall,lod:'lod2',yaw:r()*TAU});
 for(const x of [-5.4,2.7]){asset('oak-plank-bench',x,.045,-12,2.1,{zone:hall,fit:'span',yaw:0});lamp(hall,x,.05,-14.1,.98)}
 asset('frontier-stone-well',-11,.05,-8.6,2.8,{zone:hall,fit:'span',yaw:.10,lod:'lod1'});
 // Low stone flower garden beds and flag-framed approach to the great hall.
 for(const x of [3.5,24.5]){box(hall,'Cut stone courtyard planting bed',stone,x,.27,-5,3.2,.52,3.0);box(hall,'Mulched soil',soil,x,.555,-5,2.83,.14,2.65);asset('red-rose-bush',x,.62,-5,1.35,{zone:hall,lod:'lod2'});flag(hall,x,4.9,-8.5,1.23,2.8,0);lamp(hall,x,.03,-6.8,1.12)}
 // Great Hall of the Crown. A fully enclosed roof, open door, real window cutouts,
 // stone arcade bays, carved piers, and a line of sight into the throne alcove.
 const HX=14,HZ=-18.6,HW=17.0,HD=19.2,front=HZ+HD/2,back=HZ-HD/2,west=HX-HW/2,east=HX+HW/2;
 box(hall,'Raised great hall stone foundation',stone,HX,.08,HZ,HW+.55,.23,HD+.75);
 plaza(hall,HX,HZ,HW-.20,HD-.18,.215);
 zone(hall).add(mesh(shapeWall(HW,8.9,2.26,3.3,.83),stone,'Great hall entrance wall',[HX,.12,front]));
 arch(hall,HX,.13,front+.50,2.26,3.3,.52,0,.55);
 box(hall,'Shaped front architectural cornice',trim,HX,8.84,front,HW+.4,.34,1.03);
 // Door surrounds and two carved period relief statues below the front gable.
 for(const side of [-1,1]){flag(hall,HX+side*5.10,6.85,front+.52,1.65,4.2,0);lamp(hall,HX+side*3.9,3.12,front+.61,1.1,true);const q=createMarbleStatue();q.scale.setScalar(.80);q.position.set(HX+side*4.15,.22,front+1.17);q.rotation.y=side*.08;zone(hall).add(q)}
 // Axial gable and dark timber roof. Continuous double slope, not a solid block.
 function gableEnd(z){const sh=new T.Shape();sh.moveTo(-HW/2,0);sh.lineTo(HW/2,0);sh.lineTo(0,4.05);sh.closePath();const geo=scaledUV(new T.ExtrudeGeometry(sh,{depth:.45,bevelEnabled:false}),.65,.65);zone(hall).add(mesh(geo,stone,'Great hall triangular masonry gable',[HX,8.8,z-.225]))}
 gableEnd(front);gableEnd(back);box(hall,'Solid great chamber north wall',stone,HX,4.5,back,HW,9.0,.8);
 const roofLen=Math.hypot(HW/2+.5,4.1),ang=Math.atan2(4.1,HW/2+.5);for(const side of [-1,1]){const q=mesh(tiledBox(roofLen+.1,.29,HD+1.15),roof,'Great hall weathered slate roof',[HX+side*(HW/4+.23),10.87,HZ],[0,0,-side*ang]);zone(hall).add(q)}
 // Side wall bays have real arches pierced through stone. Colored leaded glass
 // is translucent; sunlight crosses the window geometry.
 const glassMat=new T.MeshPhysicalMaterial({color:0xc4b58a,roughness:.32,metalness:.06,transparent:true,opacity:.27,emissive:0x9b8047,emissiveIntensity:.14,depthWrite:false,side:T.DoubleSide});
 const bayW=4.44,bayZ=[-11.5,-16.2,-20.9,-25.6];const winR=1.25,winSpring=2.20;
 for(const side of [-1,1]){const x=HX+side*HW/2;box(hall,'Continuous dressed stone wainscot',stone,x,1.12,HZ,.73,2.2,HD);box(hall,'Window spandrel crown',stone,x,8.60,HZ,.73,.52,HD);
 for(const z of bayZ){const yaw=side>0?-PI/2:PI/2;const wall=mesh(shapeWall(bayW,6.1,winR,winSpring,.7),stone,'Pierced arched lancet bay',[x,2.2,z],[0,yaw,0]);zone(hall).add(wall);arch(hall,x-side*.42,2.2,z,winR,winSpring,.20,yaw,.22);
  const sh=new T.Shape();sh.moveTo(-winR,0);sh.lineTo(-winR,winSpring);for(let i=0;i<=24;i++){const a=PI-i/24*PI;sh.lineTo(Math.cos(a)*winR,winSpring+Math.sin(a)*winR)}sh.lineTo(winR,0);sh.closePath();zone(hall).add(mesh(new T.ShapeGeometry(sh),glassMat,'Lead-latticed translucent lancet glass',[x-side*.023,2.2,z],[0,yaw,0],false));
  // Dark lead mullions with a filigree pattern.
  box(hall,'Central carved window mullion',cut,x-side*.17,4.01,z,.18,3.6,.12);
  for(const dz of [-.59,.59])box(hall,'Lead window vertical',iron,x-side*.18,3.77,z+dz,.055,3.14,.055);
  for(let yy of [2.85,3.5,4.15,4.79])box(hall,'Lead window transom',iron,x-side*.18,yy,z,.055,.048,2.35);
  box(hall,'Recessed stone sill',trim,x-side*.4,2.21,z,1.13,.18,3.03);
 }
 for(const z of [-9.4,-13.8,-18.5,-23.2,-27.9])box(hall,'Ashlar dividing pier',stone,x,5.36,z,1.05,6.05,.54);
 }
 // Architectural carved pillars supporting a repeating oak A-frame ceiling.
 const colShaft=lathe(1,[[.46,0],[.48,.18],[.41,.24],[.35,.4],[.35,5.6],[.40,5.75],[.49,5.9],[.55,6.05]]);
 for(const side of [-1,1])for(const z of [-11.6,-16.3,-21,-25.6]){
  const x=HX+side*5.85;box(hall,'Column base cut stone',cut,x,.35,z,1.12,.25,1.12);inst(hall,colShaft,trim,'Carved round hall pier',x,.47,z);box(hall,'Carved abacus pier capital',cut,x,6.62,z,1.18,.32,1.18);
  for(let i=0;i<8;i++){const a=i*TAU/8;box(hall,'Capital dentil ornament',stone,x+Math.cos(a)*.52,6.49,z+Math.sin(a)*.52,.14,.16,.14,a)}
 }
 for(const z of [-10.8,-15.5,-20.2,-24.9]){
  beam(hall,'Oak main tie beam',oak,[west+.5,7.05,z],[east-.5,7.05,z],.36,.45);
  beam(hall,'Oak left sloped principal rafter',oak,[west+.48,7.06,z],[HX,12.56,z],.27,.39);
  beam(hall,'Oak right sloped principal rafter',oak,[east-.48,7.06,z],[HX,12.56,z],.27,.39);
  beam(hall,'Central oak kingpost',oak,[HX,7.12,z],[HX,12.45,z],.24,.33);
  for(const side of [-1,1])beam(hall,'Diagonal oak strut',oak,[HX,8.15,z],[HX+side*5.4,9.13,z],.18,.22);
 }
 for(const x of [west+1.2,HX-4.9,HX,HX+4.9,east-1.2]){const yy=12.65-Math.abs(x-HX)*.63;beam(hall,'Longitudinal roof purlin',oak,[x,yy,front-.45],[x,yy,back+.45],.22,.24)}
 // Royal raised throne dais carved in stone with oak throne and heavy heraldic tapestry.
 box(hall,'Royal stone dais',trim,HX,.37,-25.30,9.8,.36,4.9);
 box(hall,'Royal dais upper floor',cut,HX,.71,-25.7,8.5,.32,3.9);
 box(hall,'Dais low step nose',trim,HX,.45,-22.92,9.85,.13,.24);
 box(hall,'Upper dais step nose',trim,HX,.79,-23.8,8.62,.12,.24);
 const rug=M(0x793338,.96);box(hall,'Crimson woven aisle carpet',rug,HX,.245,-16.8,2.95,.043,14.75);for(const x of [HX-1.35,HX+1.35])box(hall,'Gold woven aisle runner edge',brass,x,.27,-16.8,.052,.016,14.75);
 for(let z=-23.7;z<=-10.2;z+=1.33){const q=mesh(new T.RingGeometry(.15,.19,4),brass,'Repeating carpet lozenge',[HX,.277,z],[-PI/2,0,PI*.25],false);zone(hall).add(q)}
 box(hall,'Royal platform velvet runner',rug,HX,.89,-26.2,3.6,.05,3.2);
 asset('oak-throne',HX,.92,-26.0,2.36,{zone:hall,yaw:0,lod:'lod1'});
 for(const x of [HX-4.15,HX+4.15])flag(hall,x,7.65,back+.58,1.95,4.9,0);
 flag(hall,HX,8.0,back+.6,2.60,4.0,0);
 // Two meaningful furnished dining tables, benches, the open fireplace and candles.
 for(const side of [-1,1]){
  const x=HX+side*3.90;
  for(const z of [-15.8,-20.1]){asset('oak-trestle-table',x,.23,z,3.34,{zone:hall,fit:'span',yaw:PI/2});asset('oak-plank-bench',x+side*1.05,.23,z,2.75,{zone:hall,fit:'span',yaw:PI/2,lod:'lod2'});asset('candle-cluster',x,1.05,z,.42,{zone:hall,lod:'lod2'});}
  asset('brass-candlestick',x,.90,-24.5,.65,{zone:hall,lod:'lod1'});asset('wooden-chair',x,.23,-12,1.18,{zone:hall,yaw:side*PI/2,lod:'lod2'});
 }
 asset('great-hall-fireplace',west+.66,.22,-20.8,4.25,{zone:hall,fit:'span',yaw:PI/2,lod:'lod1'});
 asset('great-hall-fireplace',east-.66,.22,-25.0,3.1,{zone:hall,fit:'span',yaw:-PI/2,lod:'lod2'});
 // A carved bronze chandelier with actual candle silhouettes and warm local light.
 function chandelier(x,z){const yy=7.70;zone(hall).add(mesh(new T.TorusGeometry(1.28,.072,8,60),iron,'Wrought iron candle chandelier',[x,yy,z],[PI/2,0,0]));zone(hall).add(mesh(new T.TorusGeometry(.7,.047,8,44),brass,'Inner chandelier ring',[x,yy,z],[PI/2,0,0]));for(let i=0;i<8;i++){const a=i*TAU/8,xx=x+Math.cos(a)*1.20,zz=z+Math.sin(a)*1.20;beam(hall,'Chandelier chain',iron,[xx,yy,zz],[x,10.55,z],.035,.035);cylinder(hall,'Candle ivory wax',cream,xx,yy+.17,zz,.085,.28);sphere(hall,'Candle fire glow',lightMat,xx,yy+.36,zz,.044,.118,.044)}
 const light=new T.PointLight(0xffb966,26,10.5,2);light.position.set(x,yy-.2,z);zone(hall).add(light);anim.flames.push({light,base:26,phase:r()*TAU})}
 chandelier(HX,-13.7);chandelier(HX,-22.5);
 // Warm practical bounce at table and dais level, subtle rather than a second sun.
 for(const [x,y,z,power] of [[HX,3.7,-11.9,21],[HX-3.0,3.25,-18.5,17],[HX+3.0,3.25,-19.6,17],[HX,3.0,-24.6,29]]){const fill=new T.PointLight(0xffd9b0,power,10.2,2);fill.position.set(x,y,z);zone(hall).add(fill);anim.flames.push({light:fill,base:power,phase:r()*TAU})}
 for(const [x,z] of [[HX-3.6,-25.5],[HX+3.6,-25.5],[HX-5.6,-11.4],[HX+5.6,-11.4]])lamp(hall,x,0.4,z,.84);
 const qray=createGodRays({origin:[west+.11,6.0,-16.2],target:[HX+1.8,.47,-21.2],count:3,spread:.42,radius:.16,strength:.18});enableAtmosphere(qray);anim.rays.push(qray);zone(hall).add(qray);
 // Groundcover blades and little meadow flowers are instanced, not separate plants.
 const blade=new T.Shape();blade.moveTo(-.035,0);blade.quadraticCurveTo(-.02,.20,.025,.36);blade.quadraticCurveTo(.052,.17,.026,0);blade.closePath();const bladeG=new T.ShapeGeometry(blade,4),petalG=new T.IcosahedronGeometry(1,0),grassBlade=[M(0x68844e,.96,0,{side:T.DoubleSide}),M(0x87995b,.94,0,{side:T.DoubleSide}),M(0x526f40,.94,0,{side:T.DoubleSide})],whiteFlower=M(0xd6c899,.89);
 for(const [x,z,w,d] of [[-15,39,12,5],[15,39,12,5],[-34,25,6,4],[34,25,5,9],[-32,-7,4,12],[32,-7,4,12],[-20,57,19,6],[20,57,19,6],[-45,15,4,16],[-45,-12,4,15]])for(let i=0;i<180;i++){const xx=x+(r()-.5)*w,zz=z+(r()-.5)*d,yy=groundHeight(xx,zz)+.015,hh=.72+r()*.8;inst(outskirts,bladeG,grassBlade[i%3],'Instanced meadow foliage',xx,yy,zz,hh,hh,hh,0,r()*TAU,(r()-.5)*.31,false);if(i%8===0){for(let n=0;n<5;n++){const a=n*TAU/5;inst(outskirts,petalG,whiteFlower,'Field flowers',xx+Math.cos(a)*.046,yy+hh*.35,zz+Math.sin(a)*.046,.037,.024,.037,0,0,0,false)}}}
 for(const [id,x,y,z,where] of [['rstyle-classic-builder',-4.3,.05,18.8,market],['rstyle-classic-green',3.2,.05,8.8,market],['rstyle-classic-blue',10.5,.23,-12.8,hall]])ctx.actor?.(id,x,y,z,{zone:where,clip:'Idle',yaw:.2});
 // Royal service-wing extension with independent furnished interiors and
 // true roofs and open doorways. Situated immediately beyond the rear wall;
 // continuity and useful shooting lanes maintained without changing old sets.
 function royalRoom(X,Z,W,D,H,theme){
  const Y=.42;plaza(hall,X,Z,W,D,Y);box(hall,'Room rear ashlar masonry',stone,X,Y+H*.5,Z-D/2,W,H,.62);
  for(const s of [-1,1]){const x=X+s*W*.5;for(let i=0;i<3;i++){const z=Z+(i-1)*D*.32;box(hall,'Lower stone wall dado',stone,x,Y+1,z,.68,2,D*.32+.18);box(hall,'Upper stone wall entablature',stone,x,Y+H-1,z,.68,2,D*.32+.18);zone(hall).add(mesh(shapeWall(D*.32+.12,2.35,.78,1.12,.65),stone,'Furnished chamber lancet opening',[x,Y+2,z],[0,s*PI/2,0]));const top=box(hall,'Window leaded glass',glass,x-s*.10,Y+3.03,z,.07,1.56,1.45);for(const k of [-.46,0,.46])box(hall,'Window mullion',iron,x-s*.15,Y+3.08,z+k,.08,1.53,.044)}}
  zone(hall).add(mesh(shapeWall(W,H,2.1,2.76,.62),stone,'Open entrance to royal extension',[X,Y,Z+D/2]));arch(hall,X,Y,Z+D/2+.35,2.1,2.76,.32,0,.44);
  box(hall,'Heavy enclosed ceiling',oak,X,Y+H+.20,Z,W+.42,.40,D+.42);for(let i=-3;i<=3;i++){const z=Z+i*D*.14;box(hall,'Carved oak ceiling support',wood,X,Y+H-.1,z,W,.24,.28);for(const s of [-1,1])box(hall,'Decorative ceiling coffer',cream,X+s*W*.24,Y+H-.055,z,W*.40,.05,D*.10)}
  const angle=Math.atan2(2.9,W*.5+.36),span=Math.hypot(2.9,W*.5+.36);for(const s of [-1,1])zone(hall).add(mesh(tiledBox(span+.1,.24,D+.8),roof,'Steep historic annex slate roof',[X+s*W*.25,Y+H+1.45,Z],[0,0,-s*angle]));
  for(const [dx,dz] of [[-W*.30,-D*.31],[W*.30,-D*.31],[-W*.30,D*.18],[W*.30,D*.18]]){lamp(hall,X+dx,Y,Z+dz,.85);const light=new T.PointLight(0xffd7ac,19,10.4,2);light.position.set(X+dx,Y+3.25,Z+dz);zone(hall).add(light);anim.flames.push({light,base:19,phase:r()*TAU})}
  for(const s of [-1,1]){asset('carved-oak-armchair',X+s*W*.35,Y+.04,Z+2.5,1.25,{zone:hall,yaw:-s*PI/2});asset('brass-candlestick',X+s*W*.29,Y+.04,Z-D*.32,1.15,{zone:hall});flag(hall,X+s*W*.30,Y+H-.45,Z-D*.48,1.1,2.7);}
  if(theme==='bedchamber'){
   const BX=X,BZ=Z-D*.23;box(hall,'Carved four-poster bed platform',oak,BX,Y+.45,BZ,3.55,.60,4.55);box(hall,'Soft linen mattress',cream,BX,Y+.90,BZ,3.38,.27,4.30);box(hall,'Royal woven coverlet',red,BX,Y+1.08,BZ+.25,3.3,.12,3.65);for(const s of [-1,1]){box(hall,'Bed pillow',cream,BX+s*.88,Y+1.07,BZ-1.65,1.4,.26,.85);for(const f of [-1,1])box(hall,'Bed carved canopy column',wood,BX+s*1.70,Y+2.22,BZ+f*2.16,.19,4.1,.19);asset('chest-of-drawers',X+s*W*.35,Y+.04,Z-2.7,1.35,{zone:hall,yaw:-s*PI/2});}box(hall,'Royal four-poster canopy',red,BX,Y+4.16,BZ,3.75,.16,4.7);asset('treasure-chest',X,Y+.04,Z+1.2,1.55,{zone:hall,fit:'span'});asset('crimson-runner-rug',X,Y+.03,Z+2.7,4.0,{zone:hall,fit:'span',yaw:PI/2});
  }
  if(theme==='banquet'){
   for(const s of [-1,1]){const tx=X+s*3.4;asset('oak-trestle-table',tx,Y+.03,Z-1.0,5.6,{zone:hall,fit:'span',yaw:PI/2});for(const f of [-1,0,1]){asset('carved-oak-armchair',tx+s*1.30,Y+.04,Z-1.0+f*1.6,1.23,{zone:hall,yaw:-s*PI/2});asset('candle-cluster',tx,Y+.90,Z-1.0+f*1.5,.43,{zone:hall});asset('wooden-apple-bucket',tx+.55,Y+.88,Z-1.0+f*1.4,.42,{zone:hall});}}
   asset('crimson-runner-rug',X,Y+.04,Z+2.0,5.8,{zone:hall,fit:'span',yaw:PI/2});asset('great-hall-fireplace',X,Y+.04,Z-D*.46,4.0,{zone:hall,fit:'span'});
  }
  if(theme==='kitchen'){
   for(const s of [-1,1]){asset('oak-kitchen-open-shelf',X+s*W*.34,Y+.04,Z-1.7,2.75,{zone:hall,yaw:-s*PI/2});asset('oak-trestle-table',X+s*W*.25,Y+.04,Z+1.6,3.1,{zone:hall,fit:'span',yaw:PI/2});asset('cauldron',X+s*W*.27,Y+.91,Z+1.7,.58,{zone:hall});asset('crate-of-apples',X+s*W*.32,Y+.05,Z+4.3,1.1,{zone:hall,fit:'span'});asset('tied-burlap-sack',X+s*W*.25,Y+.04,Z-4.1,.9,{zone:hall});}
   asset('great-hall-fireplace',X,Y+.04,Z-D*.44,4.0,{zone:hall,fit:'span'});asset('wooden-barrel',X,Y+.04,Z+4.6,1.15,{zone:hall});
  }
 }
 royalRoom(-15,-41,15.5,15.5,6.7,'bedchamber');royalRoom(17,-42,17.5,17.5,7.4,'banquet');royalRoom(39,-18,13.5,16.2,6.3,'kitchen');
 // Courtyard enclosure, garden approach and greenery on the service wing.
 for(const [x,z,w,d] of [[-15,-31,9,4],[17,-31,10,4],[33,-13,5,6]])plaza(hall,x,z,w,d,.045);
 for(const [x,z,k] of [[-29,-33.5,0],[-2.5,-34,1],[4.6,-29,0],[30,-31,1],[48,-7,0],[49,-23,1],[-27,-47,1],[30,-50,0]]){asset(k?'apple-tree-in-blossom':'silver-birch',x,groundHeight(x,z),z,5.45,{zone:hall,yaw:r()*TAU});asset('red-rose-bush',x+1.25,groundHeight(x,z),z+.7,1.2,{zone:hall})}
 for(const [x,y,z,a] of [[-23.2,2.7,-40,-PI/2],[-6.9,2.1,-41,PI/2],[7.9,2.7,-44,-PI/2],[26.2,2.4,-41,PI/2],[31.7,2.4,-15,-PI/2]])ivy(hall,x,y,z,2.1,2.7,a,73+z);
 // Additional life and functional furnishing in the three historical rooms.
 // Tableware is placed at the actual normalized model top (0.766/3.415*span).
 for(const [id,x,y,z,yaw] of [['rstyle-classic-green',-11.8,.43,-39.0,.15],['rstyle-classic-builder',-18.3,.43,-43.0,0],['rstyle-classic-blue',14.8,.43,-40.5,.2],['rstyle-classic-green',19.6,.43,-46.3,-.2],['rstyle-classic-builder',37.1,.43,-16.4,.3],['rstyle-classic-blue',41.2,.43,-21.8,-.15]])ctx.actor?.(id,x,y,z,{zone:hall,clip:'Idle',yaw});
 // Rich textile rug and storage rather than the original solitary chest.
 const carpet=M(0x793336,.94),carpetGold=M(0xc29a64,.91);box(hall,'Bedchamber woven center carpet',carpet,-15,.465,-39,4.5,.036,6.2);for(const s of [-1,1]){box(hall,'Gold embroidered carpet border',carpetGold,-15+s*2.12,.487,-39,.086,.012,6.0);box(hall,'Gold embroidered carpet border',carpetGold,-15,.487,-39+s*2.97,4.3,.012,.086);asset('wardrobe',-15+s*5.7,.47,-44,2.7,{zone:hall,yaw:-s*PI/2});asset('carved-oak-armchair',-15+s*4.4,.47,-39.5,1.34,{zone:hall,yaw:-s*PI/2});asset('dried-flowers-in-jug',-15+s*5.3,.48,-36.9,.81,{zone:hall});}
 asset('oak-plank-bench',-15,.45,-41.8,2.8,{zone:hall,fit:'span'});asset('sheepskin-rug',-11.1,.47,-41.5,2.3,{zone:hall,fit:'span'});
 // Banquet top is at .45+1.256 = 1.706. Plates, bread, drinkware and lit
 // candles sit on two long tables, chairs along the outer edges.
 for(const s of [-1,1]){let x=17+s*3.4;for(let i=0;i<5;i++){const z=-45.2+i*1.1;asset('pewter-plate',x-s*.22,1.72,z,.32,{zone:hall,fit:'span',lod:'lod2'});asset('enamel-tin-cup',x+s*.32,1.72,z+.16,.23,{zone:hall,lod:'lod2'});if(i%2===0)asset('crusty-bread-loaf',x+s*.28,1.72,z-.27,.32,{zone:hall,fit:'span'});if(i===1||i===3)asset('candle-cluster',x,1.72,z,.36,{zone:hall});asset('wooden-chair',x+s*1.1,.45,z,1.12,{zone:hall,yaw:-s*PI/2});}asset('oak-plank-bench',x-s*1.15,.45,-42.9,4.9,{zone:hall,fit:'span',yaw:PI/2});}
 // Fully stocked service workstations with period tableware, food and storage.
 for(const s of [-1,1]){const x=39+s*3.1;for(let i=0;i<4;i++){const z=-17.6+i*.72;asset(i%2?'crusty-bread-loaf':'pine-bread-board',x,1.19,z,.30,{zone:hall,fit:'span'});asset('pewter-plate',x+s*.40,1.19,z,.26,{zone:hall,fit:'span'});}asset('wooden-barrel',39+s*4.5,.44,-23,1.16,{zone:hall});asset('crate-of-apples',39+s*4.4,.45,-12.5,1.02,{zone:hall,fit:'span'});asset('wooden-crate',39+s*4.0,.45,-24,1.13,{zone:hall,fit:'span'});asset('cupboard',39+s*4.6,.45,-22.0,2.18,{zone:hall,yaw:-s*PI/2});}
 asset('oak-trestle-table',39,.45,-19.8,3.2,{zone:hall,fit:'span'});for(const q of [[38.4,-19.8,'stoneware-plate-stack'],[39,-19.8,'pine-bread-board'],[39.6,-19.8,'crusty-bread-loaf']])asset(q[2],q[0],1.17,q[1],.34,{zone:hall,fit:'span'});
 for(const {z,g,m,n,shadow,items} of batches.values()){const b=new T.InstancedMesh(g,m,items.length);b.name=n+' / '+items.length;items.forEach((mat,i)=>b.setMatrixAt(i,mat));b.instanceMatrix.needsUpdate=true;b.castShadow=b.receiveShadow=shadow;b.computeBoundingBox();b.computeBoundingSphere();zone(z).add(b)}
}
function update(ctx,t,dt){const a=ctx.crown;if(!a)return;for(const m of a.water)m.uniforms.time.value=t;for(const fx of a.rays)animateAtmosphere(fx,t);for(const o of a.flames)o.light.intensity=o.base*(1+.075*Math.sin(t*6.1+o.phase)+.045*Math.sin(t*13.3+o.phase));for(const f of a.flags){const q=f.geo.attributes.position,arr=q.array,b=f.base;for(let i=0;i<q.count;i++){const j=i*3,v=Math.abs(b[j+1])/f.h;arr[j+2]=v*(.11*Math.sin(b[j]*5.2+t*1.2+f.phase)+.07*Math.sin(v*12-t*1.9+f.phase));arr[j]=b[j]+v*.035*Math.sin(t*1.5+v*4)}q.needsUpdate=true;f.geo.computeVertexNormals()}}
export default{
 id:'crown-and-chronicle',title:'Crown & Chronicle',description:'A timeless fortified borough with a cobbled marketplace, timber guildhouses, the royal courtyard, a roofed candle-lit great hall and meadows beyond its weathered limestone walls.',genre:'Medieval / historical period drama',sky:'golden',environmentIntensity:.24,
 lighting:{sunColor:0xffcc92,sunIntensity:2.44,hemiColor:0xcbd8e6,hemiIntensity:.92,groundColor:0x80705b,exposure:1.02,fogColor:0xd2c6b0,fogNear:75,fogFar:240,sunPosition:[-55,34,45]},
 bounds:[-100,100,-100,101],groundHeight,
 zones:[{id:'outskirts',title:'The King’s Approach and Meadows',center:[0,1,36]},{id:'market',title:'The Guild Market',center:[0,1,8]},{id:'hall',title:'Royal Courtyard and Great Hall',center:[9,2,-17]}],
 shots:[
 {id:'kings-approach',title:'The King’s Approach | hero',description:'Lantern-lit gatehouse, vaulted stone entry, crimson heraldic flags and a cobblestone road.',position:[.35,3.65,43.0],target:[0,5.5,24.8],fov:58,zone:'outskirts'},
 {id:'guild-market',title:'Guild Market | street',description:'Market canopies and timber houses frame the old stone well and keep skyline.',position:[.6,2.9,19.8],target:[-.5,3.3,-6],fov:57,zone:'market'},
 {id:'royal-courtyard',title:'Royal Courtyard | ensemble',description:'The castle keep, landscaped court, and decorated royal great hall doorway.',position:[-1.0,5.6,1.9],target:[8.9,4.0,-16.0],fov:60,zone:'hall'},
 {id:'great-hall',title:'The Great Hall | throne nave',description:'Candlelit oak roof trusses and carved columns surround the runner and throne.',position:[14.0,2.35,-10.2],target:[14.0,3.0,-25.7],fov:62,zone:'hall'},
 {id:'chronicle-vista',title:'Chronicle Vista | broad aerial',description:'Walled borough seen from the western countryside, with orchards, river and rooftops.',position:[-60,24,47],target:[-2,-1,-4],fov:50,zone:'outskirts'},
 {id:'royal-bedchamber',title:'Royal Bedchamber | furnished private suite',description:'Warm candlelit four-poster bed, linen, tapestries, carved oak furnishings and an actual ceiling.',position:[-15,3.05,-34.5],target:[-15,3.2,-44.4],fov:62,zone:'hall'},
 {id:'royal-banquet',title:'Royal Banquet | larger furnished long hall',description:'Vaulted appearance, furnished oak tables, candle practicals, fireplace and patterned ceiling.',position:[17,3.05,-34.5],target:[17,3.45,-46],fov:60,zone:'hall'},
 {id:'castle-kitchen',title:'Castle Kitchen | historical service room',description:'Roofed service room with hearth, cauldrons, shelves, food crates and rustic period utensils.',position:[39,3.05,-11.2],target:[39,3.3,-21.8],fov:62,zone:'hall'}
 ],build,update
};




