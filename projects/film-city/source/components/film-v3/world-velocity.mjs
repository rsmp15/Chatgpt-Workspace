/** Velocity Ridge — original, meter-scale mountain motorsport production set.
 * Main racing surface: a single closed, arc-length-sampled spline ribbon.
 */
import {createRockyCliff} from '../terrain-aaa.js';
const P=Math.PI;
const route=[[-43,-39],[-43,-23],[-43,-5],[-43,16],[-43,35],[-38,46],[-24,54],[-5,56],[18,54],[42,45],[58,29],[63,14],[55,2],[36,-7],[34,-19],[46,-28],[61,-30],[68,-41],[55,-55],[29,-61],[8,-61],[-16,-61],[-35,-53]];
const smooth=(a,b,v)=>{let t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
const clamp=(a,b,x)=>Math.max(a,Math.min(b,x));
function ridgeField(x,z){
 const outside=Math.max(Math.abs(x)-73,Math.abs(z)-70),fade=smooth(0,23,outside);
 const masses=[[91,-34,23,35,10],[110,18,37,44,14],[87,57,28,28,8],[-103,-24,34,46,13],[-95,68,33,34,11],[0,-107,72,29,13],[30,103,70,28,12]];
 let h=0;for(let [cx,cz,rx,rz,am] of masses){let d=Math.hypot((x-cx)/rx,(z-cz)/rz);h=Math.max(h,am*Math.pow(clamp(0,1,1-d),.67))}
 const ridge=Math.sin(x*.136+Math.sin(z*.09)*.8)*.78+Math.sin(z*.129-x*.057)*.40+.18*Math.cos(x*.48+z*.24);
 return -.10+fade*Math.max(0,h+ridge)
}
export default {
 id:'velocity-ridge',title:'Velocity Ridge',genre:'Motorsport / sports',
 description:'Surveyed, connected mountain circuit with a closed racing loop, asphalt starting grid, technical ridge chicane, grandstands, pit complex, team paddock and ceremony stage. Original circuit styling with local race vehicles and practical film positions.',
 sky:'golden',environmentIntensity:.47,
 lighting:{sunColor:'#ffe0ae',sunIntensity:2.55,hemiColor:'#dbeaff',hemiIntensity:1.35,groundColor:'#68705b',exposure:1.03,fogColor:'#a9bac4',fogNear:178,fogFar:575,sunPosition:[-48,42,-30]},
 bounds:[-132,132,-116,116],
 zones:[{id:'grid',title:'Main Straight / Start Grid',center:[-43,0,0]},{id:'pit',title:'Pit Lane and Garages',center:[-23,0,0]},{id:'ridge',title:'Ridge Chicane',center:[54,0,-13]},{id:'paddock',title:'Team Paddock and Podium',center:[5,0,8]}],
 shots:[
 {id:'grid',title:'Lights out on the grid',description:'Ground-level sightline through the six-car grid, starting gantry, grandstand and garages.',position:[-45.6,2.25,-25],target:[-42.25,2.6,14],fov:61,zone:'grid'},
 {id:'pit',title:'Pit lane operations',description:'Pit garage aprons, tyre and jack stations, team cars and monitor stations.',position:[-31.7,2.2,-27.7],target:[-23.3,2.1,17],fov:62,zone:'pit'},
 {id:'ridge',title:'Ridge chicane',description:'Technical east switchback, SDF rock formations, safety barriers, kerbs and staged race car.',position:[75,5,-25],target:[47,1.5,-8.9],fov:63,zone:'ridge'},
 {id:'paddock',title:'Team paddock and podium',description:'Race transporters, motorhomes, garage rear elevation, control tower and award stage.',position:[26,6.1,9.2],target:[-9.5,2.5,-14],fov:64,zone:'paddock'},
 {id:'establishing',title:'Full circuit aerial',description:'Complete connected loop, pit lane, paddock, grandstands, landscape and all technical corners.',position:[61,155,56],target:[-3,0,-3],fov:52,zone:'all'}
 ],
 groundHeight(x,z){return Math.max(.055,ridgeField(x,z))},
 build(ctx){
 const T=ctx.THREE,V=(...a)=>new T.Vector3(...a),r=ctx.rand,choose=a=>a[Math.floor(r()*a.length)];
 const groups={common:new T.Group(),grid:new T.Group(),pit:new T.Group(),ridge:new T.Group(),paddock:new T.Group()};
 for(const [zone,g] of Object.entries(groups)){g.name='Velocity Ridge / '+zone;ctx.add(g,zone)}
 const mats=new Map(),batches=new Map(),dummy=new T.Object3D(),boxGeo=new T.BoxGeometry(1,1,1);
 function mat(c,rough=.74,metal=.07,em=null,ei=1){const k=[c,rough,metal,em,ei].join('/');if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(em?{emissive:em,emissiveIntensity:ei}:{})}));return mats.get(k)}
 function cube(name,p,s,c,zone='common',yaw=0,shadow=true,rough=.74,metal=.07,em=null,ei=1){let m=mat(c,rough,metal,em,ei),k=zone+'/'+m.uuid+'/'+shadow,b=batches.get(k);if(!b){b={m,zone,shadow,items:[],name};batches.set(k,b)}dummy.position.set(...p);dummy.rotation.set(0,yaw,0);dummy.scale.set(...s);dummy.updateMatrix();b.items.push(dummy.matrix.clone())}
 function flush(){for(const b of batches.values()){let o=new T.InstancedMesh(boxGeo,b.m,b.items.length);o.name=b.name;b.items.forEach((m,i)=>o.setMatrixAt(i,m));o.instanceMatrix.needsUpdate=true;o.castShadow=b.shadow;o.receiveShadow=true;o.computeBoundingSphere();groups[b.zone].add(o)}}
 function mesh(name,g,m,p=[0,0,0],zone='common',rot=[0,0,0],shadow=true){let o=new T.Mesh(g,m);o.name=name;o.position.set(...p);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=true;groups[zone].add(o);return o}
 function beam(name,a,b,w,c,zone='common'){let d=V(...b).sub(V(...a)),p=V(...a).add(V(...b)).multiplyScalar(.5);let o=mesh(name,new T.BoxGeometry(w,d.length(),w),mat(c,.55,.45),p.toArray(),zone,[0,0,0],false);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
 function cylinder(name,p,rt,rb,h,c,zone='common',shadow=true){return mesh(name,new T.CylinderGeometry(rt,rb,h,12),mat(c,.63,.22),p,zone,[0,0,0],shadow)}
 function canvas(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 function noiseTex(base,count,low,span,shade){let t=canvas(512,512,(g,n)=>{g.fillStyle=base;g.fillRect(0,0,n,n);for(let i=0;i<count;i++){let v=low+Math.floor(r()*span);g.fillStyle='rgba('+v+','+(v+shade[0])+','+(v+shade[1])+','+(.12+r()*.34)+')';g.fillRect(r()*n,r()*n,.55+r()*3,.55+r()*3)}});t.wrapS=t.wrapT=T.RepeatWrapping;return t}
 const groundTex=noiseTex('#8a9269',22000,104,75,[12,-33]);groundTex.repeat.set(64,52);
 const asphalt=noiseTex('#4e5052',30000,43,81,[0,1]),gravelTex=noiseTex('#998873',17000,113,66,[-12,-23]),concreteTex=noiseTex('#b0b3af',9000,126,66,[1,0]);
 const roadMat=new T.MeshStandardMaterial({map:asphalt,bumpMap:asphalt,bumpScale:.032,color:'#ced0cf',roughness:.81,metalness:.025});
 const gravelMat=new T.MeshStandardMaterial({map:gravelTex,bumpMap:gravelTex,bumpScale:.09,roughness:.95,color:'#e0d7c1'});
 const grassMat=new T.MeshStandardMaterial({map:groundTex,vertexColors:true,bumpMap:groundTex,bumpScale:.065,roughness:.98});
 const terrain=new T.PlaneGeometry(285,246,143,123);terrain.rotateX(-P/2);
 const pos=terrain.attributes.position,colors=[],cA=new T.Color('#a2a788'),cB=new T.Color('#7d885e'),cC=new T.Color('#9b9282');
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),y=ridgeField(x,z);pos.setY(i,y);let v=.5+.5*Math.sin(x*.11+z*.13)*Math.cos(z*.16-x*.08),c=cA.clone().lerp(cB,v*.65);c.lerp(cC,smooth(2,10,y)*(.4+.6*Math.abs(Math.sin(x*.17+z*.09)))*.67);colors.push(c.r,c.g,c.b)}
 terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrain.computeVertexNormals();mesh('Stratified rolling terrain',terrain,grassMat,[0,0,0],'common',[0,0,0],false);const distant=new T.PlaneGeometry(1400,1400,100,100);distant.rotateX(-P/2);const dp=distant.attributes.position,dc=[];
 for(let i=0;i<dp.count;i++){let x=dp.getX(i),z=dp.getZ(i),d=Math.max(Math.abs(x)-152,Math.abs(z)-135),outer=smooth(0,85,d);let broad=12+7*Math.sin(x*.019+z*.015)+6*Math.cos(z*.027-x*.014)+5*Math.sin(x*.038-z*.022);let hills=Math.max(0,broad)*outer;dp.setY(i,-.28+hills);let c=cA.clone().lerp(cB,.55+.24*Math.sin(x*.032+z*.021));c.lerp(cC,smooth(8,25,hills)*.48);dc.push(c.r,c.g,c.b)}
 distant.setAttribute('color',new T.Float32BufferAttribute(dc,3));distant.computeVertexNormals();let distantMat=grassMat.clone();distantMat.bumpScale=.015;mesh('Continuous 1.4 km distant landscape with rolling hills',distant,distantMat,[0,0,0],'common',[0,0,0],false);
 function groundRect(name,x,z,w,d,y,type='concrete',zone='common'){let tex=(type==='asphalt'?asphalt:type==='gravel'?gravelTex:concreteTex).clone();tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(w/5,d/5);tex.needsUpdate=true;return mesh(name,new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.035,roughness:.85,metalness:.015,color:'#d8d9d4'}),[x,y,z],zone,[-P/2,0,0],false)}
 const track=new T.CatmullRomCurve3(route.map(([x,z])=>V(x,.065,z)),true,'centripetal'),N=560,samples=track.getSpacedPoints(N),frames=[];
 for(let i=0;i<=N;i++){const t=track.getTangentAt(i/N).normalize();frames.push({p:samples[i],t,n:V(-t.z,0,t.x).normalize()})}
 function ribbon(name,fr,width,offset,y,m,zone='common',elev=false){
 const p=[],uv=[],inds=[];let travel=0;
 for(let i=0;i<fr.length;i++){let a=fr[i];if(i>0)travel+=a.p.distanceTo(fr[i-1].p);for(let side of [-1,1]){let q=a.p.clone().addScaledVector(a.n,offset+side*width*.5);p.push(q.x,elev?q.y+y:y,q.z);uv.push(side<0?0:width/4,travel/4)}if(i<fr.length-1){let j=i*2;inds.push(j,j+2,j+1,j+1,j+2,j+3)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(inds);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){const q=g.index.array;for(let i=0;i<q.length;i+=3){let k=q[i+1];q[i+1]=q[i+2];q[i+2]=k}g.index.needsUpdate=true;g.computeVertexNormals()}
 return mesh(name,g,m,[0,0,0],zone,[0,0,0],false)
 }
 ribbon('Continuous circuit gravel shoulder',frames,16.2,0,.028,gravelMat);
 ribbon('Connected closed-loop race asphalt',frames,11.7,0,.068,roadMat);
 const stripe=mat('#f2f0e4',.71,.02);ribbon('Continuous outer white edge stripe',frames,.135,5.66,.081,stripe);ribbon('Continuous inner white edge stripe',frames,.135,-5.66,.081,stripe);
 const rubber=new T.MeshStandardMaterial({color:'#252a2b',roughness:.92,transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide});ribbon('Subtle rubbered racing line',frames,.49,-.55,.083,rubber);
 // Public scenic access road, outside the exterior racing safety barrier.
 // Each sample is projected onto the ridge heightfield, not a floating strip.
 const accessCurve=new T.CatmullRomCurve3([[81,-73],[95,-63],[108,-43],[107,-22],[115,-3],[116,27],[108,56],[89,75]].map(([x,z])=>V(x,0,z)));
 const ap=accessCurve.getSpacedPoints(180),af=ap.map((p,i)=>{let t=accessCurve.getTangentAt(i/180).normalize();p.y=ridgeField(p.x,p.z)+.18;return{p,t,n:V(-t.z,0,t.x).normalize()}});
 ribbon('Scenic uphill spectator access road',af,4.8,0,0,roadMat,'common',true);
 ribbon('Mountain service road edge line',af,.09,2.24,.012,stripe,'common',true);
 ribbon('Mountain service road edge line',af,.09,-2.24,.012,stripe,'common',true);
 for(let i=0;i<af.length-4;i+=5){let a=af[i],b=af[i+4],mid=a.p.clone().lerp(b.p,.5).addScaledVector(a.n,2.82),yaw=Math.atan2(b.p.x-a.p.x,b.p.z-a.p.z),d=a.p.distanceTo(b.p);cube('Scenic road retaining rail',[mid.x,mid.y+.35,mid.z],[.13,.22,d+.10],'#9da7a4','common',yaw,false,.62,.3)}
 let kerbNo=0;for(let i=3;i<N-3;i+=3){const f=frames[i],f2=frames[i+3],f0=frames[i-3],ang=Math.acos(clamp(-1,1,f2.t.dot(f0.t)));if(ang<.068)continue;const mid=f.p.clone().lerp(f2.p,.5),d=f.p.distanceTo(f2.p),yaw=Math.atan2(f.t.x,f.t.z);for(let s of [-1,1]){let q=mid.clone().addScaledVector(f.n,s*6.06);cube('Red-white raised corner kerb',[q.x,.112,q.z],[.90,.12,d+.07],kerbNo%2?'#f0e5d0':'#b92f38','common',yaw,true,.66,.02)}kerbNo++}
 for(let i=0;i<N;i+=4){let a=frames[i],b=frames[Math.min(i+4,N)],mid=a.p.clone().lerp(b.p,.5).addScaledVector(a.n,8.25),yaw=Math.atan2(b.p.x-a.p.x,b.p.z-a.p.z),d=a.p.distanceTo(b.p);cube('Continuous exterior Armco guard rail',[mid.x,.62,mid.z],[.19,.44,d+.09],'#a6aaab','common',yaw,false,.54,.55);cube('Armco dark lower rail',[mid.x,.27,mid.z],[.16,.13,d+.09],'#656f6d','common',yaw,false,.61,.45);cube('Guardrail support post',[mid.x,.40,mid.z],[.17,.80,.17],'#697570','common',yaw,false,.63,.37)}
 const pitCurve=new T.CatmullRomCurve3([[-43,-43],[-39,-37],[-33,-31],[-30.8,-23],[-30.8,-8],[-30.8,10],[-30.8,23],[-33.8,31],[-41,40],[-43.5,42]].map(([x,z])=>V(x,.054,z)));
 const pp=pitCurve.getSpacedPoints(190),pf=pp.map((p,i)=>{let t=pitCurve.getTangentAt(i/190).normalize();return{p,t,n:V(-t.z,0,t.x).normalize()}});
 ribbon('Connected pit entry/exit lane',pf,6.4,0,.058,roadMat);ribbon('Pit-lane yellow separation',pf,.13,3.12,.084,mat('#d3ad43',.68));ribbon('Pit-lane outer stripe',pf,.12,-3.11,.086,stripe);
 groundRect('Pit garage apron',-24.6,0,6.3,59,.13,'concrete');groundRect('Operations paddock apron',4,-2,37.2,72.5,.12,'asphalt');groundRect('Grandstand circulation court',-64.5,0,20.7,70,.105,'concrete');groundRect('Circuit south entry plaza',-13.2,39.5,25.6,10.2,.115,'concrete','paddock');
 for(let z=-26;z<=26;z+=3.65){if(Math.abs(z+12)<3||Math.abs(z-9)<3)continue;cube('Low concrete pit divider',[-35.18,.39,z],[.40,.78,3.44],'#d2d2c4','common',0,true,.88);cube('Pit wall top rail',[-35.18,.82,z],[.55,.08,3.48],'#53636a','common',0,false,.46,.47)}
 for(let z=-20;z<=22;z+=11){cube('Pit stop stall outline',[-28.1,.142,z],[.11,.018,7.8],'#d8b830','pit',0,false,.7);for(let e of [-1,1])cube('Pit stop stall transverse mark',[-26.95,.142,z+e*3.9],[2.35,.018,.11],'#d8b830','pit',0,false,.72)}
 for(let i=0;i<20;i++)for(let j=0;j<2;j++)if((i+j)%2===0)cube('Checkerboard start-finish square',[-48.55+i*.585,.094,2.8+j*.48],[.585,.021,.48],'#f8f5ea','grid',0,false,.72);
 const gridSlots=[[-45.5,-1.9,1],[-40.6,-5.7,2],[-45.5,-8.6,3],[-40.6,-12.4,4],[-45.5,-15.4,5],[-40.6,-19.2,6]];
 function paint(text,x,z){let t=canvas(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#f4ecda';g.textAlign='center';g.textBaseline='middle';g.font='bold 72px Arial';g.fillText(text,W/2,H*.53)});mesh('Painted grid slot '+text,new T.PlaneGeometry(1.12,.92),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}),[x,.111,z],'grid',[-P/2,0,0],false)}
 for(const [x,z,i] of gridSlots){for(let e of [-1,1])cube('Starting grid side bracket',[x+e*1.11,.099,z],[.087,.015,5.72],'#efecdf','grid',0,false,.7);cube('Grid rear marker',[x,.099,z-2.83],[2.22,.015,.10],'#efecdf','grid',0,false);for(let j=0;j<3;j++)cube('Yellow wheel locator',[x-1.05+j*.22,.101,z+1.88],[.12,.015,.55],'#d7ad36','grid',0,false);paint(String(i).padStart(2,'0'),x,z-3.4)}
 // Original circuit graphics, practical start lights, broadcast structure.
 function signTexture(name,sub,c,bg){return canvas(512,160,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=c;g.fillRect(0,0,w,h*.11);g.fillRect(0,h*.91,w,h*.09);g.strokeStyle='#eef0e1';g.lineWidth=2;g.strokeRect(12,14,w-24,h-28);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f5f2e9';g.font='bold 47px Arial';g.fillText(name,w*.5,h*.43,w-32);g.fillStyle=c;g.font='bold 21px Arial';g.fillText(sub,w*.5,h*.71,w-32)})}
 function sign(name,sub,p,w,h,yaw,zone='common',c='#ef413d',bg='#202932',both=false){const tex=signTexture(name,sub,c,bg),m=new T.MeshStandardMaterial({map:tex,roughness:.61,emissive:'#ffffff',emissiveMap:tex,emissiveIntensity:.07,side:T.FrontSide});mesh(name+' branded board',new T.PlaneGeometry(w,h),m,p,zone,[0,yaw,0],false);if(both){let pp=[p[0]-.018*Math.sin(yaw),p[1],p[2]-.018*Math.cos(yaw)];mesh(name+' reverse board',new T.PlaneGeometry(w,h),m,pp,zone,[0,yaw+P,0],false)}}
 for(let x of [-50.15,-35.85]){
 cube('Start bridge steel pylon',[x,3.28,4.15],[.38,6.56,.52],'#b1b9b7','grid',0,true,.44,.53);cube('Start bridge concrete footing',[x,.26,4.15],[1.08,.52,1.02],'#8b9895','grid');
 beam('Bridge diagonal base brace',[x-.85,.65,4.15],[x,3.25,4.15],.12,'#869398','grid');beam('Bridge diagonal base brace',[x+.85,.65,4.15],[x,3.25,4.15],.12,'#869398','grid')
 }
 for(let z of [3.85,4.45])for(let y of [5.82,6.54])beam('Start gantry longitudinal steel',[-50.5,y,z],[-35.5,y,z],.14,'#c3cccb','grid');
 for(let x=-49.9;x<-36;x+=1.1)for(let z of [3.85,4.45])beam('Start gantry truss diagonal',[x,5.82,z],[x+1.1,6.54,z],.075,'#89999b','grid');
 cube('Starting display black housing',[-43,5.52,3.79],[9.1,.88,.41],'#30383e','grid',0,true,.43,.24);
 sign('VELOCITY RIDGE','NORTH CIRCUIT / START FINISH',[-43,6.55,3.77],10.7,1.12,P,'grid','#ec463d','#232b34',true);
 for(let x=-46.3;x<=-39.6;x+=1.4){let shell=cylinder('Circular start lamp casing',[x,5.5,3.52],.27,.32,.15,'#192124','grid',false);shell.rotation.x=P/2;mesh('Red start signal face',new T.CircleGeometry(.22,20),mat('#f04234',.29,.13,'#e63525',1.25),[x,5.5,3.422],'grid',[0,P,0],false)}
 for(let z=-29;z<=30;z+=5){cube('Catch fence post footing',[-52.4,.18,z],[.52,.36,.52],'#b9b9a9','grid');cube('Spectator passage rear fence post',[-71,.70,z],[.080,1.40,.080],'#6c7877','grid',0,false,.6,.55)}
 for(let z=-29;z<=29;z+=8)sign('RIDGE','RACE DAY',[-54.5,1.28,z],2.75,.52,P/2,'grid','#d84b43','#d9d9cc');
 for(let x of [-65,-59])for(let z of [-34,35]){cylinder('Spectator light mast',[x,4.2,z],.095,.13,8.4,'#8e9a98','grid');cube('Floodlamp housing',[x,8.27,z],[.72,.24,.34],'#a3afad','grid',0,false,.45,.45)}
 // Glazed race control architecture above pits, with real rear circulation.
 cube('Race control base volume',[-6,3.2,-32.5],[8.6,6.4,9.3],'#ccc7b9','paddock',0,true,.83,.06);
 cube('Race control technical band',[-6,6.48,-32.5],[9.2,.48,9.8],'#495c68','paddock',0,true,.45,.32);
 cube('Race control upper volume',[-6,8.2,-32.5],[7.8,3.2,8.6],'#6b7b83','paddock',0,true,.55,.21);
 for(let side of [-1,1]){
 for(let x=-9.35;x<=-2.5;x+=1.37){cube('Control panoramic glass',[x,8.78,-32.5+side*4.34],[1.16,1.73,.09],'#36647a','paddock',0,false,.23,.40);cube('Glazing mullion',[x-.65,8.78,-32.5+side*4.4],[.08,1.86,.10],'#c4c9c3','paddock',0,false,.45,.47)}
 for(let z=-35.9;z<-29;z+=1.4)cube('Control side window',[-6+side*3.94,8.77,z],[.10,1.74,1.17],'#3e6b80','paddock',0,false,.23,.43)
 }
 cube('Control cantilever roof',[-6,10.05,-32.5],[8.8,.28,9.7],'#d8d9ce','paddock',0,true,.63,.11);
 cube('Control roof mechanical housing',[-5.3,10.65,-33.1],[2.45,.98,2.15],'#6b7b7a','paddock',0,true,.68,.15);
 cylinder('Timing antenna mast',[-6.1,12.2,-30.3],.046,.075,3.5,'#7d9294','paddock');
 beam('Roof antenna',[-7.4,13.35,-30.3],[-4.8,13.35,-30.3],.045,'#899a9a','paddock');
 sign('RACE CONTROL','TIMING / MEDIA / SAFETY',[-6,6.75,-27.76],7.7,.85,0,'paddock','#c83c36','#364a54');
 for(let i=0;i<5;i++){const z=-22+i*11;
 sign('PIT '+String(i+1).padStart(2,'0'),['VELOCITY','APEX WORKS','RIDGE SPORT','NORTHLINE','SUMMIT'][i],[-25.74,4.52,z],8.25,.79,-P/2,'pit',i%2?'#42b3c2':'#ef5144','#343f49');
 cube('Pit apron drain strip',[-25.8,.145,z],[.18,.02,9.75],'#5f7176','pit',0,false,.66,.38);
 for(let k=0;k<12;k++)cube('Pit apron drainage slots',[-25.8,.157,z-4.6+k*.83],[.22,.014,.09],'#303b43','pit',0,false);
 }
 for(let x of [-7,7,16])for(let z of [-19,12]){for(let e of [-1,1])cube('Paddock vehicle bay mark',[x+e*1.75,.143,z],[.105,.018,12],'#d6d8cb','paddock',0,false,.78);cube('Paddock bay stop line',[x,.143,z+5.95],[3.65,.018,.11],'#d6d8cb','paddock',0,false,.78)}
 for(let z of [25,32]){const x=13;cube('Hospitality marquee floor',[x,.22,z],[7.8,.20,5.9],'#9c9d90','paddock',0,true,.72);for(let dx of [-3.55,3.55])for(let dz of [-2.65,2.65])cylinder('Marquee support',[x+dx,1.8,z+dz],.062,.062,3.2,'#c4c8c1','paddock',false);let roof=new T.ConeGeometry(1,1.15,4);roof.rotateY(P/4);let o=mesh('Fabric hospitality marquee',roof,mat(z>30?'#c7433d':'#2f7785',.94),[x,3.53,z],'paddock');o.scale.set(5.5,1,4.2);sign('PADDOCK CLUB','TEAM HOSPITALITY',[x,2.82,z+2.73],5.8,.71,0,'paddock','#f1bd72','#243039')}
 // Animated district flags and race day signs.
 const flagTex=canvas(160,96,(g,w,h)=>{g.fillStyle='#bd3c38';g.fillRect(0,0,w,h);g.fillStyle='#f5eee1';g.fillRect(0,0,w,11);g.fillRect(0,h-11,w,11);g.fillStyle='#292d34';g.font='bold 23px Arial';g.textAlign='center';g.fillText('VELOCITY',w/2,h*.48);g.font='bold 15px Arial';g.fillText('RIDGE',w/2,h*.79)});
 ctx.velocityFlags=[];
 function flag(x,z,zone='paddock',h=5.1){cylinder('Event flagpole',[x,h*.5,z],.044,.057,h,'#aeb5ae',zone,false);let g=new T.PlaneGeometry(1.65,1.03,16,10),m=new T.MeshStandardMaterial({map:flagTex,side:T.DoubleSide,roughness:.89});mesh('Original event fabric flag',g,m,[x+.82,h-.61,z],zone,[0,0,0],false);ctx.velocityFlags.push({g,base:g.attributes.position.array.slice(),phase:r()*6});mesh('Flagpole finial',new T.SphereGeometry(.07,8,5),mat('#d3d7cd',.35,.38),[x,h+.035,z],zone,[0,0,0],false)}
 for(let z of [-25,-12,0,12,25])flag(-55.9,z,'grid',5.8);
 for(let z of [-27,-11,5,21])flag(-12.5,z,'paddock',5);
 for(let [x,z] of [[72,-46],[69,27],[53,53]])flag(x,z,'ridge',4.7);
 // Signed-distance stratified cliff: one polygonized template reused at
 // carefully selected outside-barrier positions.
 const cliff=createRockyCliff({seed:52,cell:.20});cliff.name='Signed-distance cliff template';
 for(const [x,z,sx,sy,sz,yaw] of [[77,-38,2.4,1.8,2.1,-.6],[79,-12,2.7,2.35,2.4,P*.38],[81,18,2.7,2.05,2.6,-P*.4],[70,44,2,1.6,1.8,.2],[-84,52,2.1,1.7,2.2,.9]]){let o=cliff.clone(true);o.position.set(x,ridgeField(x,z)-.13,z);o.scale.set(sx,sy,sz);o.rotation.y=yaw;o.name='SDF stratified ridge outcrop';groups.common.add(o)}
 // Real local trees anchor near shots; far conifer boughs are instanced.
 const pineTrunk=new T.CylinderGeometry(.115,.21,3,8),pineGeo=new T.ConeGeometry(1,2.2,13,1),ppos=pineGeo.attributes.position;
 for(let i=0;i<ppos.count;i++){let x=ppos.getX(i),y=ppos.getY(i),z=ppos.getZ(i),a=Math.atan2(z,x),rr=1+.12*Math.sin(a*7+y*3)+.055*Math.cos(a*4-y*5);ppos.setXYZ(i,x*rr,y,z*rr)}pineGeo.computeVertexNormals();
 let trunkM=[],branchM=[[],[],[]];
 function pine(x,z,s){let y=ridgeField(x,z);dummy.position.set(x,y+1.42*s,z);dummy.scale.set(s,s,s);dummy.rotation.set(0,r()*P,0);dummy.updateMatrix();trunkM.push(dummy.matrix.clone());let yaw=r()*P*2;for(let k=0;k<4;k++){let w=(1.5-k*.31)*s,ht=(1.82-k*.11)*s;dummy.position.set(x+Math.sin(yaw+k)*.12*s,y+(2.1+k*.96)*s,z+Math.cos(yaw+k)*.12*s);dummy.scale.set(w,ht,w);dummy.rotation.set(0,yaw+k*.55,0);dummy.updateMatrix();branchM[k%3].push(dummy.matrix.clone())}}
 for(let i=0;i<270;i++){let side=i<150?1:-1,x=side*(81+r()*44),z=-112+r()*215;if(side===1&&z>-53&&z<51&&x<93)continue;pine(x,z,.65+r()*.78)}
 for(let i=0;i<98;i++)pine(-85+r()*170,-84-r()*28,.57+r()*.75);
 function inst(name,g,m,list){let o=new T.InstancedMesh(g,m,list.length);o.name=name;list.forEach((v,i)=>o.setMatrixAt(i,v));o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();o.receiveShadow=true;o.castShadow=false;groups.common.add(o)}
 inst('Instanced pine trunks',pineTrunk,mat('#786b53',.91,.01),trunkM);
 ['#486448','#57764e','#6a8053'].forEach((c,i)=>inst('Instanced pine boughs',pineGeo,mat(c,.98,.01),branchM[i]));
 let grassGeo=new T.BufferGeometry();grassGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.07,.31,.025,0,.54,.055,.07,.23,.018,0,.085,.04],3));grassGeo.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);grassGeo.computeVertexNormals();
 let grassLists=[[],[],[]];for(let i=0;i<1850;i++){let fr=frames[Math.floor(r()*N)],side=r()>.5?1:-1,d=9.1+r()*3.6,q=fr.p.clone().addScaledVector(fr.n,d*side);if((q.x<-32&&q.x>-76&&q.z>-37&&q.z<37)||(q.x>-36&&q.x<24&&q.z>-40&&q.z<46)||pf.some(f=>f.p.distanceToSquared(q)<22))continue;let yy=ridgeField(q.x,q.z)+.03;dummy.position.set(q.x,yy,q.z);dummy.scale.set(.48+r()*.40,.47+r()*.53,.5+r()*.5);dummy.rotation.set(0,r()*P*2,(r()-.5)*.38);dummy.updateMatrix();grassLists[i%3].push(dummy.matrix.clone())}
 ['#788951','#8a995b','#9aac68'].forEach((c,i)=>{let gm=mat(c,.97,.0);gm.side=T.DoubleSide;inst('Instanced track verge grass',grassGeo,gm,grassLists[i])});
 // Curated actual CC0 Tevy placements. No external assets or crowd / pit crew avatars.
 const A=(slug,x,y,z,opt={})=>ctx.asset(slug,x,y,z,{zone:'grid',lod:'lod1',fit:'height',shadow:true,...opt});
 for(const [x,z] of gridSlots)A('formula-car',x,.074,z,{size:5.45,fit:'span',vehicle:true,yaw:0,name:'Formula start-grid race car'});
 for(const z of [-13.7,10.2])A('grandstand',-63.5,0,z,{size:22,fit:'span',yaw:P/2,lod:'lod1',name:'Covered spectator grandstand'});
 for(let z=-30;z<=30;z+=5)A('catch-fence',-52.3,.07,z,{size:4.95,fit:'span',yaw:P/2,lod:'lod2',shadow:false,name:'Spectator safety catch fence'});
 A('track-footbridge',-43.2,.04,-42.4,{size:27.9,fit:'span',yaw:0,lod:'lod1',name:'Circuit pedestrian footbridge'});
 A('tv-camera-tower',-53.8,.05,34,{size:6.3,fit:'height',yaw:P/2,lod:'lod2',name:'Broadcast camera tower'});
 for(let i=0;i<5;i++){const z=-22+i*11;
 A('pit-garage',-19.5,.12,z,{zone:'pit',size:7.45,yaw:-P/2,lod:'lod1',name:'Race team pit garage'});
 A('race-tyre-stack',-24.5,.13,z-3.2,{zone:'pit',size:1.06,yaw:P/2,lod:'lod2',name:'Pit spare wheel stack'});
 A('tyre-trolley',-24.15,.13,z+3.9,{zone:'pit',size:1.27,yaw:-P/2,lod:'lod2',name:'Team wheel trolley'});
 A('pit-jack',-25.25,.13,z-1.1,{zone:'pit',size:.30,yaw:-P/2,lod:'lod2',name:'Front pit jack'});
 A('traffic-cone',-27.05,.14,z+3.9,{zone:'pit',size:.64,lod:'lod2',name:'Pit work-area cone'});
 }
 for(let z of [-14.2,8.5])A('pit-gantry',-30.6,.08,z,{zone:'pit',size:4.4,yaw:0,lod:'lod1',name:'Pit monitoring gantry'});
 for(let z of [-12.1,8.7])A('pit-wall',-34.8,.05,z,{zone:'pit',size:5.5,fit:'span',yaw:P/2,lod:'lod1',name:'Race engineer pit-wall console'});
 for(let z of [-4.6,17.45])A('formula-car',-24.9,.145,z,{zone:'pit',size:5.45,fit:'span',vehicle:true,yaw:-P/2,lod:'lod1',name:'Formula car staged at garage'});
 for(let z of [3.15,14.2])A('tool-chest-bench',-23.8,.13,z,{zone:'pit',size:1.05,yaw:-P/2,lod:'lod2',name:'Mechanic service bench'});
 A('tilt-back-tyre-changer',-23.85,.13,-15.9,{zone:'pit',size:1.52,yaw:-P/2,lod:'lod2',name:'Pit tyre changer'});
 A('team-truck',2,.13,-17.1,{zone:'paddock',size:14.6,fit:'span',vehicle:true,yaw:0,name:'Apex Works race transporter'});
 A('team-truck',10.25,.13,-17.1,{zone:'paddock',size:14.6,fit:'span',vehicle:true,yaw:0,name:'Ridge Sport race transporter'});
 A('motorhome',14.4,.13,2,{zone:'paddock',size:10.5,fit:'span',vehicle:true,yaw:0,lod:'lod1',name:'Team hospitality motorhome'});
 A('semi-truck',-6,.13,-5.8,{zone:'paddock',size:15.4,fit:'span',vehicle:true,yaw:0,lod:'lod2',name:'Equipment transport truck'});
 A('ambulance',20,.13,17.4,{zone:'paddock',size:6.8,fit:'span',vehicle:true,yaw:P/2,name:'Circuit medical vehicle'});
 A('pickup-truck',2.4,.13,12.2,{zone:'paddock',size:5.1,fit:'span',vehicle:true,yaw:0,lod:'lod1',name:'Circuit utility pickup'});
 A('rally-car',-3.9,.13,16.1,{zone:'paddock',size:4.03,fit:'span',vehicle:true,yaw:P/2,name:'Rally display car'});
 A('tow-truck',20.1,.13,-9.75,{zone:'paddock',size:7.65,fit:'span',vehicle:true,yaw:P/2,lod:'lod2',name:'Circuit recovery vehicle'});
 A('winners-podium-stage',-3.9,.13,29.4,{zone:'paddock',size:8.45,fit:'span',yaw:0,lod:'lod1',name:'Winner ceremony stage'});
 A('gold-cup-trophy',-3.8,1.30,30.8,{zone:'paddock',size:.52,lod:'lod2',name:'Winner cup'});
 A('shipping-container-20ft',14.7,.13,-25.9,{zone:'paddock',size:5.8,fit:'span',yaw:P/2,lod:'lod2',name:'Team spares storage container'});
 A('wrapped-pallet-load',19,.13,-26.1,{zone:'paddock',size:1.20,lod:'lod2',name:'Paddock wrapped supply load'});
 A('forklift',19.5,.13,-20.2,{zone:'paddock',size:3,fit:'span',vehicle:true,yaw:P/2,lod:'lod2',name:'Team loading forklift'});
 // Two staged cars physically follow the circuit spline. Static at safe
 // separations; no animation can collide with the parked starting grid.
 for(const [u,off] of [[.54,-1.5],[.71,1.2]]){let p=track.getPointAt(u),t=track.getTangentAt(u),n=V(-t.z,0,t.x).normalize(),q=p.clone().addScaledVector(n,off);A('formula-car',q.x,.072,q.z,{zone:'ridge',size:5.45,fit:'span',vehicle:true,yaw:Math.atan2(t.x,t.z),name:'Ridge apex race car'})}
 for(const u of [.37,.45,.50,.59,.67,.76,.82,.91]){let p=track.getPointAt(u),t=track.getTangentAt(u),n=V(-t.z,0,t.x).normalize(),q=p.clone().addScaledVector(n,8.75);A('tyre-barrier',q.x,.05,q.z,{zone:'ridge',size:3.98,fit:'span',yaw:Math.atan2(t.x,t.z)+P/2,lod:'lod2',shadow:false,name:'Corner tyre energy barrier'})}
 A('tv-camera-tower',73.2,.05,29.6,{zone:'ridge',size:5,yaw:-P/2,lod:'lod2',name:'Ridge broadcast camera position'});
 for(const [x,z] of [[78,-54],[85,-18],[89,4],[83,40],[77,54],[-82,35],[-82,-40]])A('scots-pine',x,ridgeField(x,z),z,{zone:'ridge',size:6.8+r()*3,lod:'lod2',shadow:false,name:'Foreground ridge pine'});
 for(const [x,z,size] of [[92,-42,10],[102,8,13],[92,49,11],[-90,51,12]])A('rock-outcrop',x,ridgeField(x,z),z,{zone:'ridge',size,fit:'span',yaw:r()*P*2,lod:'lod2',shadow:false,name:'Local mossy ridge strata'});
 A('silver-birch',-74.4,0,34.3,{size:6.3,lod:'lod2',shadow:false,name:'Spectator plaza birch'});A('silver-birch',-74.4,0,-34.5,{size:6.3,lod:'lod2',shadow:false,name:'Spectator plaza birch'});
 for(const [x,z,size,yaw] of [[122,-155,170,.41],[-114,-152,165,-.36],[168,80,170,P*.6],[-170,98,165,-.2]])A('mountain-ridge',x,-2,z,{zone:'ridge',size,fit:'span',yaw,lod:'lod2',shadow:false,name:'Distant forested mountain ridge'});
 ctx.actor?.('rstyle-classic-builder',-23.6,.13,-7.6,{zone:'pit',clip:'Idle',yaw:-P/2});
 ctx.actor?.('rstyle-street-avatar',-23.2,.13,13.05,{zone:'pit',clip:'Idle',yaw:P/4});
 ctx.actor?.('rstyle-varsity-npc',-9.8,.13,31.75,{zone:'paddock',clip:'Idle',yaw:0});
 ctx.velocityTrack=track;ctx.velocityTrackLength=track.getLength();
 flush()
 },
 update(ctx,t,dt){for(const f of ctx.velocityFlags||[]){let a=f.g.attributes.position,wind=typeof ctx.wind==='function'?ctx.wind():.3;for(let i=0;i<a.count;i++){let k=i*3,x=f.base[k],y=f.base[k+1],tip=(x+.825)/1.65;a.setZ(i,tip*(.08+.14*wind)*Math.sin(x*5.8-t*3.8+f.phase)+tip*.065*Math.sin(y*8.1+x*7.2-t*4.5));a.setY(i,y+tip*.035*Math.sin(x*6.2-t*3.5+f.phase))}a.needsUpdate=true}}
};
