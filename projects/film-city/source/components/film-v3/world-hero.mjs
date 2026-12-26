/** Helix Metropolis â€” original superhero rescue-city backlot; authored original costumes, rigs, motion and FX. */
import {ORIGINAL_CAST,createOriginalCharacter,updateOriginalHero} from "./hero-characters.mjs";
export {ORIGINAL_CAST,createOriginalCharacter};
const PI=Math.PI,TAU=2*PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export default {
 id:'helix-metropolis',title:'Helix Metropolis',genre:'Superhero / futuristic city / rescue',
 description:'Original superhero alliance HQ with three connected furnished floors, command chamber, reception, heliport, sports recovery facility, research workshops, storage, transit, park and interdimensional gateway.',
 sky:'golden',environmentIntensity:.72,lighting:{sunColor:'#ffd5a0',sunIntensity:2.65,hemiColor:'#c5dfff',hemiIntensity:1.48,groundColor:'#5a6874',exposure:1.04,fogColor:'#9eafd0',fogNear:155,fogFar:480,sunPosition:[-62,57,34]},
 bounds:[-113,113,-107,106],
 zones:[{id:'hq',title:'HELIX headquarters',center:[0,6,-34]},{id:'command',title:'Operations briefing',center:[0,13,-34]},{id:'roof',title:'Aerial response deck',center:[0,42,-34]},{id:'training',title:'Kinetic training hall',center:[-38,2,-35]},{id:'laboratory',title:'Quantum lab',center:[38,2,-35]},{id:'rescue',title:'City rescue district',center:[37,1,34]},{id:'transit',title:'Harborline transit',center:[0,1,40]},{id:'portal',title:'Aether Gateway promenade',center:[-40,2,31]},{id:'mezzanine',title:'Team resource and lounge floor',center:[0,9,-34]},{id:'circulation',title:'HQ stair and elevator core',center:[16,6,-36]},{id:'clinic',title:'Recovery and changing annex',center:[-38,2,-56]},{id:'workshop',title:'Research workshop and inventory',center:[38,2,-56]},{id:'park',title:'Civic greenway and animals',center:[57,1,10]}],
 shots:[
 {id:'helix-tower',title:'Helix metropolis / establishing',description:'Aerial overview of the headquarters, transit boulevard, research wings, rescue district and portal plaza.',position:[47,68,65],target:[-2,15,-16],fov:53,zone:'all'},
 {id:'alliance-lobby',title:'Alliance headquarters / welcome plaza',description:'Street-level colonnade, luminous emblem, garden planters and costumed sentinel.',position:[3.5,2.8,-9.1],target:[-2.1,3.9,-20.2],fov:65,zone:'hq'},
 {id:'war-room',title:'Operations chamber / holographic district',description:'Heroes examine a luminous 3D city simulation, consoles and skyline.',position:[7.85,14.55,-27.1],target:[-1.1,14.05,-35.1],fov:66,zone:'command'},
 {id:'aerial-pad',title:'Aerial response deck / armored flyer',description:'Original armored hero performs a hover next to landing lights and a civilian utility helicopter.',position:[10.8,45.7,-21.6],target:[-5.1,43.6,-35.5],fov:65,zone:'roof'},
 {id:'kinetic-gym',title:'Kinetic training hall / speed specialist',description:'Sprint lanes, reaction pads, sports equipment and a costumed runner practicing.',position:[-45.7,3.05,-26.8],target:[-37.2,2.1,-37.5],fov:65,zone:'training'},
 {id:'quantum-lab',title:'Quantum laboratory / scientist hero',description:'Instrument islands, hovering containment crystal, character and drone.',position:[43.6,3.1,-23.6],target:[37.3,2.3,-37.8],fov:66,zone:'laboratory'},
 {id:'city-rescue',title:'Civilian rescue / stone guardian',description:'Mineral-skinned hero, rescue vehicles, cordoned fictional damaged architecture and flashing beacons.',position:[29.2,3.2,49.1],target:[41.4,2.4,32.3],fov:61,zone:'rescue'},
 {id:'harborline-transit',title:'Harborline boulevard / commuter support',description:'Bus, covered stop, street kiosk, crosswalk and original utility hero.',position:[-8,2.7,48.1],target:[1.5,2.1,29.2],fov:63,zone:'transit'},
 {id:'aether-gateway',title:'Aether Gateway / portal promenade',description:'Original mystic, luminous portal ring, stone stairs, reflecting pool and urban gardens.',position:[-49.8,3.7,47.5],target:[-39.7,3.7,27.4],fov:61,zone:'portal'},
 {id:'hero-profile',title:'Solstice / character portrait',description:'Eye-level close-up of an original hero with cape motion and articulation.',position:[-3.2,2.45,-12.6],target:[-3.2,2.12,-16.6],fov:43,zone:'hq'},
 {id:'reception-interior',title:'Helix lobby / welcome and visitor check-in',description:'Walk-in reception, visitor seating, greenery and warm practical fixtures.',position:[-7.3,2.65,-27.6],target:[.4,2.3,-39.3],fov:66,zone:'hq'},
 {id:'tower-connector',title:'Helix HQ / multi-floor stair and lift',description:'Open stairwell with switchback flights, rails and connected entrances.',position:[18.2,3.3,-31.2],target:[15.3,3.9,-39.8],fov:68,zone:'circulation'},
 {id:'team-lounge',title:'Alliance mezzanine / team lounge and cafe',description:'Modern furnished lounge, cafe, reading wall and floor glazing.',position:[-8.6,9.36,-26.5],target:[-5.1,8.65,-36],fov:66,zone:'mezzanine'},
 {id:'wardrobe-suite',title:'Alliance mezzanine / suit fitting and locker room',description:'Locker banks, benches and fitting displays.',position:[7.9,9.25,-26.75],target:[5.9,8.68,-36.3],fov:66,zone:'mezzanine'},
 {id:'command-suite',title:'Operations suite / analytics and meeting zone',description:'Collaborative workstations and multi-screen information wall.',position:[-9.4,14.42,-27.8],target:[-2.6,14.1,-39.1],fov:65,zone:'command'},
 {id:'recovery-clinic',title:'Kinetic annex / recovery and wellness clinic',description:'Furnished physio recovery, medical supplies, stretch mats and seating.',position:[-45.4,2.8,-50.3],target:[-40,2.1,-59.6],fov:66,zone:'clinic'},
 {id:'lab-workshop',title:'Quantum annex / precision maintenance workshop',description:'Research tables, microscope tools and technician staging.',position:[44.6,2.75,-50.4],target:[37.3,2.25,-59.2],fov:67,zone:'workshop'},
 {id:'lab-inventory',title:'Quantum annex / labelled logistics storage',description:'Inventory shelves, laboratory instruments and inspection station.',position:[29,2.8,-50.6],target:[30.7,2.2,-62.6],fov:66,zone:'workshop'},
 {id:'civic-greenway',title:'Helix civic gardens / city animals and greenery',description:'Flowering beds, fountain, animated pigeons and park dog.',position:[49.5,2.8,18.4],target:[57.7,1.7,7],fov:63,zone:'park'}
 ],
 groundHeight(){return .08},
 build(ctx){
 const T=ctx.THREE,r=ctx.rand,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),materials=new Map(),batch=new Map(),root={},dummy=new T.Object3D(),box=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,16,12),ico=new T.IcosahedronGeometry(1,0),cylinder=new T.CylinderGeometry(1,1,1,16),effects=[],heroRigs=[];
 const M=(c,rough=.62,metal=.1,em=null,ei=1)=>{let k=[c,rough,metal,em,ei].join('/');if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(em?{emissive:em,emissiveIntensity:ei}:{})}));return materials.get(k)}
 for(let z of ['common','hq','command','roof','training','laboratory','rescue','transit','portal','mezzanine','circulation','clinic','workshop','park']){let g=new T.Group();g.name='Helix Metropolis / '+z;root[z]=g;ctx.add(g,z)}
 const pale='#c5d2d2',dark='#182a3c',navy='#203449',navy2='#314e61',cyan='#3ce4ed',amber='#ffc976',glass='#376b86',red='#ee675b',white='#e7e5dc';
 function C(name,x,y,z,w,h,d,c,zone='common',yaw=0,shadow=true,rough=.61,metal=.11,em=null,ei=1){
 let m=M(c,rough,metal,em,ei),k=zone+'/'+m.uuid+'/'+shadow,b=batch.get(k);if(!b){b={zone,m,name,shadow,items:[]};batch.set(k,b)}dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,0);dummy.scale.set(w,h,d);dummy.updateMatrix();b.items.push(dummy.matrix.clone())}
 function G(name,geo,mat,p,scale=[1,1,1],rot=[0,0,0],parent=root.common,shadow=true){const o=new T.Mesh(geo,mat);o.name=name;o.position.set(...p);o.scale.set(...scale);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
 function P(name,p,s,mat,parent,rot=[0,0,0],geo=box){return G(name,geo,mat,p,s,rot,parent,true)}
 function CY(name,x,y,z,rt,h,c,zone='common',em=null,ei=1){return G(name,cylinder,M(c,.49,.3,em,ei),[x,y,z],[rt,h,rt],[0,0,0],root[zone])}
 function disc(name,x,y,z,rr,h,mat,zone='common'){return G(name,cylinder,mat,[x,y,z],[rr,h,rr],[0,0,0],root[zone])}
 function ring(name,x,y,z,rr,c,zone='common',horizontal=true,em=null,ei=1,thickness=.09){return G(name,new T.TorusGeometry(rr,thickness,10,72),M(c,.42,.4,em,ei),[x,y,z],[1,1,1],horizontal?[PI/2,0,0]:[0,0,0],root[zone],false)}
 function group(name,p,parent=root.common){let o=new T.Group();o.name=name;o.position.set(...p);parent.add(o);return o}
 function A(slug,x,y,z,size,zone='common',yaw=0,fit='height',lod='lod2',vehicle=false,name){return ctx.asset(slug,x,y,z,{size,zone,yaw,fit,lod,vehicle,name:name||slug,shadow:!['silver-birch','office-tower','pencil-building','public-housing-slab'].includes(slug)})}
 function light(name,p,color,intensity,distance,parent=root.common){let o=new T.PointLight(color,intensity,distance,2);o.name=name;o.position.set(...p);parent.add(o);return o}
 function txt(s,sub='',fg='#a6f8ff',bg='#172137',size=256){let canvas=document.createElement('canvas');canvas.width=size*2;canvas.height=size;let g=canvas.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,canvas.width,canvas.height);g.strokeStyle=fg;g.globalAlpha=.47;g.lineWidth=3;g.strokeRect(13,13,canvas.width-26,canvas.height-26);g.globalAlpha=1;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font='bold '+Math.floor(size*.21)+'px Arial';g.fillText(s,canvas.width*.5,size*(sub?.42:.5),canvas.width*.9);if(sub){g.font='500 '+Math.floor(size*.094)+'px Arial';g.fillText(sub,canvas.width*.5,size*.68,canvas.width*.88)}const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return new T.MeshBasicMaterial({map,toneMapped:false})}
 function sign(name,x,y,z,w,h,s,sub,zone='common',rot=[0,0,0],fg='#a6f8ff',bg='#172137'){return G(name,new T.PlaneGeometry(w,h),txt(s,sub,fg,bg),[x,y,z],[1,1,1],rot,root[zone],false)}
 function turf(x,z,w,d,zone='common'){C('Planted bed',x,.14,z,w,.28,d,'#526b59',zone);for(let s of [-1,1]){C('Planter coping',x+s*(w/2-.10),.31,z,.20,.15,d,pale,zone);C('Planter coping',x,.31,z+s*(d/2-.10),w,.15,.20,pale,zone)}}
 // Vast rolling distant terrain prevents a square black horizon.
 let g=new T.PlaneGeometry(1350,1350,54,54);g.rotateX(-PI/2);let gp=g.attributes.position,cols=[],cA=new T.Color('#647980'),cB=new T.Color('#3b5457');for(let i=0;i<gp.count;i++){let x=gp.getX(i),z=gp.getZ(i),d=Math.max(Math.abs(x)-117,Math.abs(z)-117),a=clamp(d/155,0,1);gp.setY(i,-.18+a*a*(8+6*Math.sin(x*.017+z*.021)+4*Math.sin(z*.032-x*.019)));let c=cA.clone().lerp(cB,.38+.2*Math.cos(x*.05+z*.029));cols.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();G('Continuous city terrain and horizon hills',g,new T.MeshStandardMaterial({vertexColors:true,roughness:.96}),[0,0,0],[1,1,1],[0,0,0],root.common,false);
 let data=new Uint8Array(128*128*4);for(let i=0;i<128*128;i++){let v=(i*98717^(i>>>2)*1919)>>>0,val=126+(v%65);data[i*4]=data[i*4+1]=data[i*4+2]=val;data[i*4+3]=255}let tex=new T.DataTexture(data,128,128,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(38,38);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;G('Textured urban asphalt',new T.PlaneGeometry(228,220),new T.MeshStandardMaterial({color:'#4a5160',map:tex,bumpMap:tex,bumpScale:.06,roughness:.75}),[0,-.03,-2],[1,1,1],[-PI/2,0,0],root.common,false);
 for(let [x,z,w,d] of [[0,-34,28,48],[-38,-35,31,30],[38,-35,31,30],[40,33,29,31],[-40,31,31,31],[0,44,15,26]]){C('Urban foundation pad',x,.041,z,w,.18,d,pale);C('Pad slab seam',x,.139,z,w-.36,.016,d-.36,'#9eacb4','common',0,false)}
 for(let i=-103;i<=103;i+=4.7){C('Avenue center marker',i,.022,6,2.6,.022,.13,'#d6bc78','common',0,false);C('North south lane marker',-20,.021,i,.12,.022,2.6,white,'common',0,false)}
 for(let z of [-6,17,58])for(let i=-3;i<=3;i++)C('Painted pedestrian crossing',-20+i*.91,.025,z,.56,.018,3.8,white,'common',0,false);
 for(let x of [20,-20])for(let z of [-57,-12,20,70])A('city-street-lamp',x,.04,z,6.4,'common',x>0?-PI/2:PI/2);
 for(let x of [-58,-32,32,58])for(let z of [-15,12,55]){if(z!==12||Math.abs(x)===58)A('concrete-planter',x,.1,z,1.0);if(z!==12&&Math.abs(x)===58)A('silver-birch',x,.15,z-2,6.2,'common',r()*TAU)}
 function skyline(x,z,w,d,h,palette,detail=true){let [base,win,frame]=palette;C('Stepped city highrise',x,h*.5,z,w,h,d,base);C('Roof mechanical penthouse',x,h+1.05,z,w*.55,2.1,d*.52,frame);C('Roof coping',x,h+.18,z,w+.4,.32,d+.4,frame);
 for(let q of [-1,1]){C('Vertical facade accent',x+q*(w*.485),h*.5,z,w*.045,h,d+.1,frame);if(detail)for(let i=1;i<h-1;i+=3.05){C('Glazed horizontal window ribbon',x,i,z+q*(d/2+.014),w*.88,1.68,.035,win,'common',0,false,.23,.52);C('Glazed horizontal window ribbon',x+q*(w/2+.014),i,z,.035,1.68,d*.89,win,'common',0,false,.23,.52)}}
 if(detail)for(let s of [-1,1])for(let i=-w*.35;i<w*.44;i+=2.1)C('Window mullion',x+i,h*.51,z+s*(d/2+.05),.14,h*.94,.08,frame,'common',0,false);
 if(detail){
  C('Street podium setback',x,1.65,z,w+1.15,3.25,d+1.11,frame,'common',0,true,.58,.13);
  for(let i=-w*.37;i<w*.43;i+=2.45){C('Ground floor recessed display window',x+i,1.63,z+d*.5+.568,1.75,2.2,.09,'#254558','common',0,false,.23,.35);C('Ground-floor window canopy',x+i,3.08,z+d*.5+.69,1.88,.17,.7,frame,'common',0,false)}
  for(let i=-d*.35;i<d*.43;i+=2.6)C('Street-facing side glazing',x+w*.5+.58,1.63,z+i,.08,2.22,1.9,'#335166','common',0,false,.24,.35);
  let k0=Math.floor((h-4)/3.05);
  for(let k=1;k<k0;k+=2)for(let i=-w*.36;i<w*.43;i+=2.6)if(r()<.22)C('Warm occupied-window panel',x+i,1+3.05*k,z+d*.5+.06,1.2,1.18,.035,'#f9c588','common',0,false,.32,.25,'#ffc991',.18);
  for(let side of [-1,1])C('Facade corner vertical metal seam',x+side*(w*.5-.45),h*.51,z+d*.5+.095,.20,h*.97,.10,frame,'common',0,false);
  C('Roof deck equipment slab',x+w*.19,h+.27,z-d*.24,w*.29,.45,d*.23,'#526470','common');
 }else{
  for(let y=3;y<h-1;y+=4.1){C('Distant economical glazed band',x,y,z+d*.5+.03,w*.90,1.6,.047,win,'common',0,false,.26,.32);C('Distant economical flank band',x+w*.5+.03,y,z,.047,1.6,d*.9,win,'common',0,false,.26,.32)}
 }
 if(h>40){CY('Antenna mast',x,h+2.8,z,.09,4.4,frame);CY('Antenna marker',x,h+5.15,z,.17,.35,red,'common',red,.8)}}
 const pals=[['#597082','#3b6581','#8da1b3'],['#b2c3c6','#42647c','#718391'],['#89909b','#50758c','#404f61'],['#6b7988','#547789','#a9bdc5']];
 for(let [x,z,w,d,h] of [[-77,-78,22,21,41],[0,-82,21,17,60],[69,-76,18,24,54],[98,-53,16,17,35],[-100,-40,18,22,52],[95,7,23,19,45],[-99,11,21,22,37],[-73,74,22,22,41],[75,79,23,26,48],[2,94,24,14,32],[-27,-97,16,17,34],[36,-98,22,13,38]])skyline(x,z,w,d,h,pals[Math.floor(r()*pals.length)]);
 for(let [x,z,h] of [[-139,-138,66],[-74,-153,50],[0,-155,70],[77,-153,60],[139,-143,48],[-155,-65,49],[150,-58,50],[-152,33,50],[150,35,68],[-130,123,52],[133,132,66],[0,160,52]])skyline(x,z,25+r()*17,22+r()*15,h,pals[Math.floor(r()*pals.length)],false);
 // Mid-rise buildings provide street-level scale and richer depth around the open backlot.
 for(let [x,z,w,d,h] of [[-74,-13,12,20,18],[-76,17,16,16,24],[72,-7,12,18,16],[72,34,14,19,20],[-38,-73,15,16,19],[39,-73,14,15,23],[-22,80,14,15,17],[28,81,15,16,20]])skyline(x,z,w,d,h,pals[Math.floor(r()*pals.length)]);
 // Connected pavements, median greenery, crosswalks, planters and service lanes.
 for(let x of [-16.0,16.0]){C('Pale HQ pedestrian sidewalk',x,.095,-25,2.9,.19,64,'#a8b8bd');C('Sidewalk dark curb',x+(x<0?-1.55:1.55),.19,-25,.14,.14,64,'#70868f');for(let z=-54;z<=5;z+=2.6)C('Walkway stone expansion joint',x,.205,z,2.9,.012,.035,'#84969d','common',0,false)}
 for(let z of [0,12]){C('Arterial pedestrian sidewalk',0,.08,z,96,.17,2.6,'#a9b8ba');for(let x=-47;x<48;x+=2.8)C('Arterial pavement expansion joints',x,.17,z,.045,.012,2.6,'#829ba2','common',0,false)}
 for(let x of [-57,57]){C('Outer boulevard green verge',x,.03,10,7,.13,29,'#55736a');for(let z of [0,9,18]){A('silver-birch',x,.14,z,5.8,'common',r()*TAU);A('park-bench',x+(x<0?2.1:-2.1),.13,z+2.6,.95,'common',x<0?PI/2:-PI/2)}}
 for(let x of [-12,12])for(let z of [-5,14]){A('concrete-planter',x,.19,z,1.11,'common',0);A('park-bench',x+(x<0?1.8:-1.8),.18,z+1.7,.96,'common',0)}
 for(let x of [-8.2,8.2])for(let z of [-7.8,-4.7])C('Boulevard bollard',x,.56,z,.24,.7,.24,navy,'common');
 for(let x of [-29.7,26.7]){A('city-street-lamp',x,.19,12,5.4,'common',0);A('street-recycling-bin',x-1.1,.19,12,1.05,'common')}
 A('police-car',-22.8,.09,-5.3,5.15,'common',PI/2,'span','lod2',true,'Traffic assistance vehicle');
 A('cargo-hauler-van',28.2,.10,6.5,5.5,'common',PI/2,'span','lod2',true,'Delivery van');
 A('office-tower',-61,.1,-49,38,'common',.15);A('pencil-building',64,.1,-46,29,'common',.3);A('public-housing-slab',-65,.1,44,35,'common',PI/2,'span');
 // Tower lobby shell and accessible command-room floor.
 C('Helix base podium',0,.35,-34,27,.55,24,dark,'hq');C('Lobby floor',0,.67,-34,25,.16,22,pale,'hq');C('Rear lobby',0,3.55,-44.7,25,5.65,.65,navy,'hq');C('Lobby west wall',-12,3.53,-34,.55,5.8,22,navy,'hq');
 C('Lobby east rear wall',12,3.53,-40.0,.55,5.8,9.9,navy,'hq');C('Lobby east forward wall',12,3.53,-27.45,.55,5.8,8.8,navy,'hq');C('Lobby passage header',12,5.16,-33.55,.55,2.2,3.4,navy,'hq');
 for(let x of [-10.8,-6.8,6.8,10.8]){C('Lobby cantilever columns',x,3.74,-23.5,.63,6.1,.73,pale,'hq');C('Column accent strip',x,3.61,-23.09,.08,5.33,.05,cyan,'hq',0,false,.35,.15,cyan,1.3)}
 C('Helix lobby overhang',0,6.4,-22.3,26,.62,4.7,navy,'hq');C('Luminous fascia',0,6.55,-19.89,18,.14,.06,cyan,'hq',0,false,.3,.1,cyan,1.1);
 for(let z of [-22.25,-21.7,-21.15,-20.6])C('Entry broad stairs',0,.1+(-z-20.6)*.15,z,17,.2+(-z-20.6)*.3,.55,'#9eb0b8','hq');
 sign('Alliance flagship entry sign',0,6.72,-19.80,9,1.25,'HELIX ALLIANCE','CIVILIAN RESPONSE DIVISION','hq');
 for(let x of [-8,8]){turf(x,-18,4.2,2.15,'hq');A('silver-birch',x,.29,-18,4.8,'hq',x);A('park-bench',x,.14,-15.8,.88,'hq');A('sofa',x,.69,-29,1.05,'hq',x<0?PI/2:-PI/2,'height','lod1')}
 for(let x of [-9,-6,6,9])A('concrete-planter',x,.69,-36,1.18,'hq',PI/2);
 // Framed civic entry promenade, tactile paving and seating bays.
 for(let x of [-12.8,12.8]){C('HQ stone edging wall',x,.28,-15,0.35,.30,9.8,pale,'hq');for(let z of [-16.8,-11.7]){A('concrete-planter',x*.9,.15,z,1.05,'hq',PI/2);A('park-bench',x*.78,.15,z,.91,'hq',x<0?PI/2:-PI/2)}}
 for(let z=-20.5;z<-9.8;z+=1.48)C('Promenade crosswise tile seam',0,.155,z,24.6,.013,.035,'#a1adb1','hq',0,false);
 for(let x=-12.1;x<12.1;x+=1.55)C('Promenade longitudinal tile seam',x,.158,-15,.035,.012,10.0,'#a1adb1','hq',0,false);
 C('Central civic entrance carpet band',0,.164,-15,5.4,.013,9.8,'#889fa7','hq',0,false,.63);
 for(let x of [-2.75,2.75]){C('Linear entrance ground inlay',x,.176,-15,.11,.018,9.75,navy2,'hq',0,false,.63,.22);C('Luminous entrance accents',x,.198,-19,.11,.018,1.6,cyan,'hq',0,false,.34,.3,cyan,.65)}
 for(let x of [-6.8,6.8]){C('Entry square stone seat',x,.45,-13.4,2.5,.58,.67,'#859ba6','hq');C('Entry wood slat seat inset',x,.79,-13.4,2.4,.08,.60,'#65747b','hq');A('street-recycling-bin',x+1.7,.18,-13.4,.9,'hq',0)}
 C('Lobby reception counter',0,1.26,-39,7.8,1.15,1.7,navy,'hq');C('Reception faÃ§ade',0,1.25,-38.09,6.9,.53,.06,glass,'hq');sign('Reception sign',0,3.3,-43.99,8,1.25,'HELIX','WELCOME / RESPONSE / SCIENCE','hq');
 for(let x of [-4,4])A('office-chair',x,.69,-40.4,1.05,'hq',PI);
 C('Tower north core',0,23,-43.8,24,33.2,2.5,navy,'hq');C('Tower west spine',-11.7,23,-34,1,33,20.6,navy2,'hq');C('Tower east rear spine',11.7,23,-39.78,1,33,9.1,navy2,'hq');C('Tower east front spine',11.7,23,-27.77,1,33,8.3,navy2,'hq');C('Tower east upper spine',11.7,28.4,-33.55,1,22,3.4,navy2,'hq');
 C('Tower upper glazed volume',0,30.8,-34,22.8,20.1,18.6,glass,'hq',0,true,.28,.42);
 for(let y of [7,11.9,17.9,22,26,30,34,38,41]){C('Floor slab',0,y,-34,24.2,.36,21.8,dark,'hq');C('Floor luminous ribbon',0,y-.24,-22.96,24,.13,.12,cyan,'hq',0,false,.33,.25,cyan,y===11.9?.92:.42)}
 for(let x=-11.2;x<=11.3;x+=2.8){C('Front tower mullion',x,29.95,-23.02,.13,23.1,.20,pale,'hq',0,false);C('Lower faÃ§ade window',x+.65,9.3,-23.05,1.8,3.8,.1,glass,'hq',0,false,.23,.43);C('Warm upper window band',x+.7,20.2,-23.04,1.4,.8,.05,amber,'hq',0,false,.25,.4,amber,.38)}
 for(let x of [-11.1,11.1])for(let z=-42;z<-24;z+=2.8)C('Side glazing structural mullion',x,29.7,z,.12,23,.13,pale,'hq',0,false);
 C('Crown face plate',0,39.1,-22.86,8.8,4,.22,navy,'hq');
 let crown=group('Original Helix diamond emblem',[0,39.15,-22.67],root.hq);for(let s of [-1,1])for(let q of [-1,1])P('Diamond perimeter arm',[s*.85,q*.72,0],[2.17,.15,.13],M(cyan,.3,.2,cyan,2.1),crown,[0,0,-s*q*.68]);P('Emblem star',[0,0,0],[.53,.53,.14],M(white,.28,.2,cyan,1.3),crown,[0,0,PI/4]);
 C('Crown frame',0,41,-34,26,.4,24,navy,'roof');C('Accessible roof deck',0,41.6,-34,26,.95,24,'#748795','roof');
 // Operational briefing chamber: glazing is not a transparent fog sheet.
 C('Command room floor',0,12.23,-34,22.7,.30,19.3,'#738898','command');C('Command rear wall',0,15.2,-43.06,22.5,5.6,.34,navy,'command');C('Command west interior panel',-11,15.1,-34,.22,5.2,18.8,navy,'command');
 C('Command east rear panel',11,15.1,-39.35,.22,5.2,8.3,navy,'command');C('Command east front panel',11,15.1,-27.65,.22,5.2,8.4,navy,'command');C('Command east passage header',11,16.51,-33.55,.22,2.42,3.4,navy,'command');C('Acoustic ceiling',0,17.63,-34,22.2,.18,18.6,'#c2ced4','command');
 for(let x of [-8,-3,3,8])C('Ceiling diffuser',x,17.5,-34,2.1,.08,15.6,white,'command',0,false,.32,.05,cyan,.48);
 for(let x=-10.8;x<=11;x+=3.05){C('Panoramic mullion',x,15,-23.1,.16,5.1,.18,pale,'command');C('Panoramic sill',x,12.46,-23.03,2.85,.16,.17,navy,'command',0,false)}
 const frontGlass=new T.MeshBasicMaterial({color:'#3883a8',transparent:true,opacity:.115,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 for(let x=-9.25;x<=9.25;x+=3.05)G('Lightly tinted panoramic command glass',new T.PlaneGeometry(2.88,4.90),frontGlass,[x,15.0,-23.02],[1,1,1],[0,0,0],root.command,false);
 // Repeated warm façade ceiling downlight apertures and exterior mullion seams.
 for(let x of [-9.7,-6.5,-3.3,0,3.3,6.5,9.7]){C('Recessed entry canopy downlight',x,6.025,-21.95,.37,.045,.37,amber,'hq',0,false,.35,.1,amber,.64);C('Facade lower frame accent',x,7.75,-22.93,.12,1.1,.14,pale,'hq',0,false)}
 C('Operations screen wall',0,15.2,-42.81,19.8,4.8,.17,'#172638','command');sign('Master map header',0,16.98,-42.69,11.8,.73,'HELIX RESPONSE NETWORK','LIVE DISTRICT STATUS','command');
 for(let x of [-6.6,0,6.6]){C('Command console frame',x,14.87,-42.64,5.9,2.8,.13,glass,'command');G('Wall command monitor',new T.PlaneGeometry(5.65,2.56),txt(x===0?'HARBORLINE':x<0?'AIR RESPONSE':'CIVILIAN SAFE',x===0?'DISTRICT 04 / CLEAR':x<0?'DECK 01 / READY':'TEAMS ON CALL'),[x,14.87,-42.56],[1,1,1],[0,0,0],root.command,false)}
 let HZ=-34.5;disc('Hologram platform',0,12.56,HZ,3.8,.32,M(dark,.38,.52),'command');ring('Hologram ring',0,12.79,HZ,3.52,cyan,'command',true,cyan,2.1,.085);disc('Holo console',0,13.02,HZ,2.72,.62,M(glass,.34,.5),'command');
 let holo=group('Procedural 3D district hologram',[0,13.42,HZ],root.command),hm=new T.MeshBasicMaterial({color:'#51c9e9',transparent:true,opacity:.81,wireframe:true});
 for(let [x,z,w,h,d] of [[0,-.25,.56,1.55,.65],[-1.1,-.3,.45,.98,.56],[1,-.5,.61,1.23,.4],[-1.24,1.12,.55,.66,.74],[1,1.02,.6,.78,.56],[0,.98,.54,.57,.52]])P('Holographic simulated building',[x,h*.5,z],[w,h,d],hm,holo);
 for(let j=0;j<3;j++)G('Holo scanning ring',new T.TorusGeometry(2.15+j*.13,.023,6,64),new T.MeshBasicMaterial({color:cyan,transparent:true,opacity:.54}),[0,.18+j*.55,0],[1,1,1],[PI/2,0,0],holo,false);
 effects.push(t=>{holo.rotation.y=t*.12;holo.position.y=13.44+.07*Math.sin(t*1.8)});
 for(let x of [-8,8])for(let z of [-31,-38.3]){A('office-desk',x,12.4,z,1.05,'command',x<0?PI/2:-PI/2,'height','lod1');A('desktop-monitor',x,13.46,z,.51,'command',x<0?PI/2:-PI/2,'height','lod1');A('office-chair',x+(x<0?1:-1),12.4,z,1.06,'command',x<0?-PI/2:PI/2,'height','lod1')}
 light('Holo cyan glow',[0,15.2,HZ],'#71eaff',18,12,root.command);light('Command warm practical',[0,16.65,-40.5],'#ffdaac',45,15,root.command);
 // Roof heliport.
 let roofY=42.075;disc('Civilian helicopter landing disc',-2,roofY+.05,-33,8.5,.12,M('#344a5a',.65,.16),'roof');ring('Helipad circle',-2,roofY+.13,-33,7.2,amber,'roof',true,null,1,.09);
 for(let x of [-3.44,-.56])C('Helipad H vertical',x,roofY+.13,-33,.43,.04,3.7,white,'roof',0,false);C('Helipad H crossbar',-2,roofY+.13,-33,3.2,.04,.46,white,'roof',0,false);
 for(let k=0;k<12;k++){let a=k*TAU/12,l=ring('Landing deck glowing marker',-2+8.3*Math.cos(a),roofY+.14,-33+8.3*Math.sin(a),.13,cyan,'roof',true,cyan,2.2,.045);effects.push(t=>l.scale.setScalar(.9+.12*Math.sin(t*2.7+k*.6)))}
 for(let x of [-12.5,12.5]){C('Roof safety barrier',x,roofY+.35,-34,.22,.72,24,pale,'roof');for(let z=-44;z<=-23;z+=2.7)C('Rail support',x,roofY+.94,z,.09,1.5,.09,navy,'roof');C('Handrail',x,roofY+1.68,-34,.10,.10,23,navy,'roof')}
 for(let z of [-45.7,-22.3]){C('Roof perimeter half wall',0,roofY+.36,z,25,.71,.22,pale,'roof');C('Roof railing',0,roofY+1.45,z,25,.11,.11,navy,'roof')}
 A('utility-helicopter',-4.1,roofY+.12,-34.8,12,'roof',-.19,'span','lod1',true,'Unarmed utility helicopter');A('rooftop-satellite-dish-large',9.7,roofY,-41.8,2.3,'roof',.4,'height','lod1');for(let x of [8.7,10.1])A('steel-drum',x,roofY,-42.5,.88,'roof');A('tool-chest-bench',8.2,roofY,-43.8,1.4,'roof',PI,'height','lod1');C('Communications mast',9.8,roofY+2.3,-44.2,.32,4.5,.32,pale,'roof');CY('Communications beacon',9.8,roofY+4.7,-44.2,.28,.43,red,'roof',red,1.4);
 // Shared architectural pavilion module, independently dressed interiors.
 function pavilion(zone,cx,cz,accent,title,sub){C('Floor slab',cx,.24,cz,28,.30,26,pale,zone);C('Interior floor',cx,.46,cz,26.7,.15,24.8,'#687e8c',zone);C('Rear wall left segment',cx-4.35,4.65,cz-12.1,18.1,8.4,.43,navy,zone);C('Rear wall right segment',cx+10.2,4.65,cz-12.1,6.4,8.4,.43,navy,zone);C('Rear passage lintel',cx+6,6.1,cz-12.1,2.8,5.25,.43,navy,zone);
 for(let s of [-1,1]){C('Side wall',cx+s*13.4,4.65,cz,.38,8.4,24.3,dark,zone);for(let k=-10;k<11;k+=4.6){C('Acoustic panel',cx+s*13.15,4.35,cz+k,.08,3.9,3.7,navy2,zone);C('Interior luminous vertical trim',cx+s*13.07,4.35,cz+k,.07,3.6,.07,accent,zone,0,false,.3,.12,accent,.72)}for(let x of [cx+s*12.5,cx+s*7.6])C('Entry support',x,4.62,cz+11.8,.48,8.1,.62,pale,zone)}
 C('Roof cap',cx,8.8,cz,28,.45,25.5,navy,zone);C('Front fascia',cx,8.05,cz+12.75,28,1.15,.31,navy2,zone);C('Fascia light',cx,7.47,cz+12.93,26,.12,.045,accent,zone,0,false,.3,.22,accent,1);sign(title+' identity',cx,8.14,cz+12.94,12,.9,title,sub,zone,[0,0,0],accent,navy);
 for(let x of [cx-9,cx-3,cx+3,cx+9])C('Ceiling light diffuser',x,8.49,cz,1.35,.075,19.1,white,zone,0,false,.32,.05,accent,.75);for(let x of [-1,1])light('Interior soft practical',[cx+x*7,6.9,cz-3],'#b2defc',32,19,root[zone])}
 pavilion('training',-38,-35,amber,'KINETIC LAB','MOVEMENT & COORDINATION');pavilion('laboratory',38,-35,cyan,'QUANTUM LAB','ENERGY RESEARCH');
 // Kinetic training hall: real prop furniture, lane geometry and fictional motion drills.
 C('Cushioned indoor sprint lane',-38,.548,-35,7.2,.03,22.6,'#253e56','training',0,false);
 for(let x of [-41.5,-38,-34.5])C('Sprint lane markings',x,.578,-35,.11,.018,22.5,cyan,'training',0,false,.42,.08,cyan,.26);
 for(let z=-45;z<=-25;z+=4)C('Timing bar',-38,.58,z,7,.013,.10,white,'training',0,false);
 for(let z of [-40.5,-35.5,-30.5]){for(let x of [-42.7,-33.4])C('Padded marker post',x,1.02,z,.44,.96,.44,navy2,'training');C('Soft obstacle',-41.1,.83,z,1.76,.42,.40,amber,'training')}
 for(let x of [-47,-45.2])A('treadmill',x,.54,-44.4,1.37,'training',0,'height','lod1');for(let z of [-41,-38.1])A('weight-bench',-48,.54,z,.52,'training',PI/2);
 A('dumbbell-rack',-47.7,.54,-33.7,1,'training',PI/2,'height','lod1');for(let x of [-47.2,-43.8])A('locker-room-bench',x,.54,-27,.48,'training');
 for(let z of [-44,-40,-36,-32,-28]){CY('Reaction pad support',-27.4,2,z,.12,2.7,pale,'training');let p=G('Pulse response training target',new T.CylinderGeometry(.64,.64,.15,28),M(amber,.48,.23,amber,.65),[-27.4,3.06,z],[1,1,1],[0,0,PI/2],root.training);effects.push(t=>p.scale.setScalar(1+.065*Math.sin(t*4+z)))}
 sign('Kinetic timing wall',-38,5.45,-46.83,11,2.3,'SPRINT LAB','COORDINATION / AGILITY / TIMING','training',[0,0,0],amber,navy);
 // Quantum lab: tabular instruments, animated crystal and containment structure.
 for(let x of [29.9,46.2])for(let z of [-42,-34.5,-27.4])A('lab-island-bench',x,.54,z,1.9,'laboratory',x<38?PI/2:-PI/2,'height','lod1');
 for(let x of [28,32,44,48])A('lab-drawer-bench',x,.54,-44.9,1.08,'laboratory');
 for(let x of [30,46.2]){A('desktop-monitor',x,1.62,-34.4,.48,'laboratory',0,'height','lod1');A('benchtop-centrifuge',x,1.62,-42.35,.35,'laboratory',0,'height','lod1');A('test-tube-rack',x+.45,1.63,-27.45,.21,'laboratory',PI/2,'height','lod1')}
 A('lab-sink-bench',49,.54,-44.6,1.4,'laboratory',-PI/2,'height','lod1');A('lab-chest-freezer',27,.54,-40.9,.91,'laboratory',PI/2,'height','lod1');A('server-room',38,.54,-45.6,2.6,'laboratory',0,'height','lod1');
 const LC=group('Quantum research containment chamber',[38,.54,-35.8],root.laboratory);
 P('Lower octagonal platform',[0,.24,0],[2.8,.48,2.8],M(navy,.45,.45),LC,[0,PI/4,0],new T.CylinderGeometry(1,1,1,8));P('Upper octagonal crown',[0,5.1,0],[2.15,.32,2.15],M(navy,.46,.51),LC,[0,PI/4,0],new T.CylinderGeometry(1,1,1,8));
 G('Fictional transparent containment sheath',new T.CylinderGeometry(1.59,1.59,4.29,36,1,true),new T.MeshPhysicalMaterial({color:'#80dbf1',transparent:true,opacity:.085,roughness:.21,metalness:.09,side:T.DoubleSide,depthWrite:false}),[0,2.76,0],[1,1,1],[0,0,0],LC,false);
 for(let k=0;k<8;k++){let a=k*TAU/8;P('Titanium strut',[1.84*Math.cos(a),2.68,1.84*Math.sin(a)],[.13,4.65,.13],M(pale,.28,.5),LC)}
 for(let y of [.6,4.91])G('Cyan containment lighting ring',new T.TorusGeometry(1.71,.055,8,48),M(cyan,.3,.35,cyan,2.2),[0,y,0],[1,1,1],[PI/2,0,0],LC,false);
 let crystal=G('Floating original turquoise crystal',new T.OctahedronGeometry(.95),M('#57f2df',.24,.34,cyan,1.72),[0,2.85,0],[.85,1.45,.85],[.35,.23,.2],LC,false),orbits=[];
 for(let k=0;k<3;k++)orbits.push(G('Quantum visualization orbit',new T.TorusGeometry(1.1+k*.16,.032,7,48),M(k===1?amber:cyan,.4,.35,k===1?amber:cyan,1.2),[0,2.83,0],[1,1,1],[.4*k,.9*k,0],LC,false));
 effects.push(t=>{crystal.rotation.y=t*.7;crystal.position.y=2.85+.12*Math.sin(t*1.9);orbits.forEach((o,k)=>{o.rotation.set(t*.4+k*.9,t*.6+k*.5,k*.85);o.position.y=crystal.position.y})});light('Research cyan light',[38,3.2,-35.8],cyan,25,9,root.laboratory);
 sign('Quantum status',38,6.45,-46.84,10.5,1.7,'CONTAINMENT ONLINE','SIMULATION / RESEARCH','laboratory');
 // Fictional civilian rescue scene. Damaged masonry staged without violence or casualties.
 C('Rescue service apron',40,.16,30,25,.08,26,'#818b92','rescue');C('Masonry surviving rear wall',45,5,20,21,9.7,.64,'#9b9fa4','rescue');
 for(let i=0;i<5;i++){let x=36+i*4.6;C('Remaining structural pillar',x,4.2,22.1,.58,8.15,.68,'#a1adb5','rescue');for(let y of [3,6.5]){C('Steel framed window',x,y,20.41,2.95,1.8,.07,'#4a6478','rescue',0,false,.32,.32);C('Window bar',x,y,20.48,3.05,.11,.10,pale,'rescue',0,false)}}
 C('Partial right masonry wall',54,2.9,26.1,.62,5.5,12.4,'#949d9d','rescue');
 for(let i=0;i<38;i++){let x=49+r()*4,z=23+r()*8,y=.25+r()*.48;G('Scattered theatrical concrete chip',ico,M(i%4===0?'#7b8893':'#a2aca9',.91,.01),[x,y,z],[.17+r()*.60,.18+r()*.43,.17+r()*.46],[r()*PI,r()*TAU,r()*PI],root.rescue)}
 A('rubble-heap-medium',51,.16,23.8,1.7,'rescue',.4,'height','lod1');A('rubble-heap-small',49,.14,29.7,.78,'rescue',-.3,'height','lod1');
 for(let z of [23.5,26.7,29.9,33.1])A('steel-crowd-control-barrier',55,.16,z,1.08,'rescue',PI/2);for(let x of [33,36,39,42,45])A('traffic-cone',x,.16,39.5,.72,'rescue');for(let x of [34.5,37.2,39.9])A('steel-crowd-control-barrier',x,.16,42,1.06,'rescue');
 A('ambulance',32.9,.1,33.6,6.6,'rescue',PI/2,'span','lod1',true,'Civilian ambulance');A('fire-engine',39.1,.1,25.7,8.6,'rescue',PI/2,'span','lod1',true,'Fire department engine');A('tow-truck',44.3,.1,44.3,7,'rescue',PI/2,'span','lod1',true,'Civilian recovery vehicle');
 A('wooden-crate',34,.17,30.6,.6,'rescue');A('first-aid-kit',34,.78,30.6,.25,'rescue',0,'height','lod1');A('fire-extinguisher',45,.17,37.9,.52,'rescue',.65,'height','lod1');A('road-barrier',44,.17,39.5,4.3,'rescue',0,'span');
 sign('Rescue command signage',40.2,2.7,39.9,5.7,1.15,'RESCUE POINT','KEEP ACCESS CLEAR','rescue',[0,0,0],white,'#394e60');
 for(let [x,y,z] of [[32.7,2.95,33.6],[38.4,3.25,25.7]]){let b=CY('Portable blinking beacon',x,y,z,.16,.22,red,'rescue',red,2),bb=light('Reflected beacon pulse',[x,y+.12,z],red,9,6,root.rescue);effects.push(t=>{bb.intensity=3+10*Math.pow(.5+.5*Math.sin(t*5.8+x),3);b.rotation.y=t*5})}
 // Actual urban bus shelter and local vehicle props.
 C('Transit boarding platform',0,.15,39,14,.25,23,pale,'transit');C('Transit tactile surface',4.9,.295,39,.6,.04,21,amber,'transit',0,false);C('Bus lane',8,.015,37,6.4,.045,47,'#46525e','transit',0,false);for(let z=15;z<62;z+=4.8)C('Transit divider',11.3,.047,z,.10,.018,2.8,white,'transit',0,false);
 for(let x of [-5,1])for(let z of [34,43])C('Shelter stainless support',x,1.92,z,.16,3.35,.16,navy2,'transit');C('Shelter canopy roof',-2,3.65,38.5,7.2,.20,10.4,navy,'transit');C('Shelter practical light',-2,3.47,38.5,1,.08,9,white,'transit',0,false,.45,.02,cyan,.55);
 for(let z of [34,43]){C('Shelter screen lower panel',-2,.94,z,5.9,1.22,.08,'#8aafb9','transit',0,false,.24,.22);for(let x of [-4,-2,0])C('Shelter slender window mullion',x,2.03,z,.08,2.4,.07,navy2,'transit',0,false)}
 sign('Harborline route signage',-2,3.9,43.79,5.3,.76,'HARBORLINE','STOP 04 / HELIX PLAZA','transit');for(let z of [36.5,40.6])A('park-bench',-2,.31,z,.96,'transit');
 A('city-bus',8,.1,33.5,11.8,'transit',PI,'span','lod1',true,'Harborline city bus');A('bus-stop',4.8,.30,43.5,2.8,'transit');A('newsstand-kiosk',-4,.28,24.3,2.6,'transit',0,'height','lod1');A('street-food-stall-cart',-7,.12,26.4,2.28,'transit',0,'height','lod1');A('street-recycling-bin',-.8,.31,45.9,1.1,'transit');
 A('cargo-hauler-van',16,.05,48.7,5.5,'transit',0,'span','lod2',true);A('traffic-light',-9,.05,54,3.5,'transit',PI/4);A('traffic-signal-mast',10,.05,56.3,6.7,'transit',-PI/2);for(let z of [23,48])for(let i=-3;i<=3;i++)C('Urban zebra crossing',8+i*.72,.055,z,.46,.024,3.25,white,'transit',0,false);
 // Portal promenade: original arch with shader-animated fictional effect.
 let PX=-40,PZ=28;for(let i=0;i<3;i++)disc('Gateway stone terrace step',PX,.30+i*.25,PZ,9.6-i*1.05,.5,M(i%2?'#96adb7':'#afbec0',.58,.12),'portal');disc('Gateway inner court',PX,1.02,PZ,7.26,.10,M('#223a51',.38,.44),'portal');
 ring('Concentric light inlay',PX,1.105,PZ,7.02,cyan,'portal',true,cyan,.8,.055);ring('Concentric inner ring',PX,1.111,PZ,5.20,cyan,'portal',true,cyan,.52,.047);
 for(let i=0;i<10;i++){let a=i*TAU/10,x=PX+7.8*Math.cos(a),z=PZ+7.8*Math.sin(a);CY('Gateway bollard',x,1.5,z,.19,.76,navy,'portal');CY('Gateway glowing cap',x,1.93,z,.21,.13,cyan,'portal',cyan,1.7)}
 let portal=group('Aether Gateway original sculpture',[PX,5.48,PZ-1.7],root.portal);
 G('Machined portal outer rim',new T.TorusGeometry(4.17,.42,12,96),M(navy2,.35,.52),[0,0,0],[1,1,1],[0,0,0],portal);
 const inner=G('Luminous inner arch',new T.TorusGeometry(3.81,.095,12,96),M(cyan,.29,.25,cyan,2.25),[0,0,.15],[1,1,1],[0,0,0],portal,false),glyph=group('Animated original angular glyphs',[0,0,.26],portal);
 for(let k=0;k<24;k++){let a=k*TAU/24;P('Ring indicator',[3.92*Math.cos(a),3.92*Math.sin(a),0],[.19,.42,.10],M(k%4===0?amber:cyan,.31,.27,k%4===0?amber:cyan,1.65),glyph,[0,0,a-PI/2])}
 const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float time; void main(){vec2 p=v*2.-1.;float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float w=sin(14.*r-3.*time+4.*sin(a*3.+time*.7))*.5+.5;float w2=sin(21.*r+2.*a+time*1.7)*.5+.5;float edge=1.-smoothstep(.84,1.,r);vec3 c=mix(vec3(.04,.17,.29),vec3(.12,.95,.89),pow(w,.85)*.72+pow(w2,4.)*.2);float al=.44+.34*w+.15*w2;gl_FragColor=vec4(c,edge*al);}'});
 G('Animated fictional portal swirl',new T.CircleGeometry(3.75,96),pm,[0,0,.05],[1,1,1],[0,0,0],portal,false);effects.push(t=>{pm.uniforms.time.value=t;glyph.rotation.z=t*.085;inner.scale.setScalar(1+.012*Math.sin(t*1.56))});
 for(let s of [-1,1]){C('Portal structural fin',PX+s*3.7,2.30,PZ-1.7,1.2,2.6,1.7,navy2,'portal');C('Portal fin luminous trim',PX+s*3.7,2.28,PZ-.83,.13,1.8,.08,cyan,'portal',0,false,.23,.12,cyan,1.3)}
 for(let x of [PX-13,PX+13]){turf(x,PZ+4,3.7,13,'portal');for(let z of [22,31,38])A('silver-birch',x,.29,z,4.9,'portal',r()*TAU);for(let z of [23,35])A('park-bench',x+(x<PX?2.5:-2.5),.1,z,.9,'portal',x<PX?PI/2:-PI/2);A('city-street-lamp',x,.11,PZ+10,4.6,'portal',PI)}
 const poolMat=new T.MeshStandardMaterial({color:'#275f7f',roughness:.19,metalness:.45,transparent:true,opacity:.94,side:T.DoubleSide});
 for(let x of [PX-10.7,PX+10.7]){C('Reflecting pool stone basin',x,.23,PZ-2,2.8,.42,14,pale,'portal');G('Reflecting blue pool water',new T.PlaneGeometry(2.48,13.45),poolMat,[x,.51,PZ-2],[1,1,1],[-PI/2,0,0],root.portal,false)}
 for(let i=0;i<32;i++){let a=i*TAU/32;C('Gateway radial paving seam',PX+9.01*Math.cos(a),.568,PZ+9.01*Math.sin(a),.045,.012,1.14,'#6c8593','portal',-a+PI/2,false)}
 for(let x of [PX-5.2,PX+5.2]){A('concrete-planter',x,.14,PZ+10.5,1.10,'portal',0);A('park-bench',x,.15,PZ+12,.94,'portal',0);A('street-recycling-bin',x+(x<PX?-1.1:1.1),.14,PZ+12,.92,'portal')}
 sign('Gateway interpretation sign',PX+7.9,2.30,PZ+7.7,4.9,1.2,'AETHER GATEWAY','HELIX / FICTIONAL SCIENCE','portal',[0,-.2,0]);light('Portal reflected teal',[PX,4.4,PZ+1.1],cyan,21,12,root.portal);
 // Original articulated stylized heroes, differentiated suit themes and facial geometry.

 // Three connected HQ floors, independent decorated zones and coherent circulation.
 function tileFloor(name,x,y,z,w,d,zone,base='#76909c',seamC='#586e78',step=1.5){C(name,x,y-.025,z,w,.05,d,base,zone,0,true,.55,.09);for(let a=-w/2+step;a<w/2-.04;a+=step)C('Tiled longitudinal seam',x+a,y+.004,z,.018,.008,d,seamC,zone,0,false);for(let a=-d/2+step;a<d/2-.04;a+=step)C('Tiled transverse seam',x,y+.005,z+a,w,.008,.018,seamC,zone,0,false)}
 function frameDoor(name,x,y,z,w,h,zone,axis='x'){let isX=axis==='x';for(let q of [-1,1])C(name+' jamb',x+(isX?q*w*.5:0),y+h*.5,z+(isX?0:q*w*.5),isX?.13:.20,h,isX?.20:.13,pale,zone);C(name+' lintel',x,y+h,z,isX?w+.13:.20,.14,isX?.20:w+.13,pale,zone)}
 const interiorMetal='#375664';
 // Lower lobby reception, check-in desks, visitor lounges and actual interior furnishings.
 tileFloor('Reception porcelain floor',0,.765,-34,23.5,20.5,'hq','#a9bac1','#81939b',1.75);
 for(let x of [-7.9,7.9]){A('coffee-table',x+(x<0?.8:-.8),.77,-31.7,.48,'hq',PI/2,'height','lod1');A('armchair',x,.77,-34.1,.90,'hq',x<0?PI/2:-PI/2,'height','lod1');A('floor-lamp',x,.77,-26.9,1.7,'hq',0,'height','lod1');A('potted-houseplant',x+(x<0?.7:-.7),.77,-27.8,1.3,'hq',.4,'height','lod1');A('flatweave-kilim-rug',x,.78,-31,3.5,'hq',PI/2,'span','lod1')}
 for(let x of [-2.6,2.6]){A('desktop-monitor',x,1.86,-39,.49,'hq',PI,'height','lod1');A('office-desk-phone',x+(x<0?-.66:.66),1.86,-39.35,.13,'hq',PI,'height','lod1');A('snake-plant-in-concrete-pot',x,.79,-43.2,.93,'hq')}
 for(let x of [-8,8]){C('Reception illuminated architectural inset',x,3.4,-44.22,.18,3.9,.075,cyan,'hq',0,false,.30,.12,cyan,.95);sign('Lobby directory',x,2.8,-43.98,4.4,1.4,x<0?'VISITOR DIRECTORY':'HELIX OPERATIONS',x<0?'CHECK IN / LOUNGE':'LIFT / OPERATIONS / RESPONSE','hq')}
 for(let x of [-9.2,9.2])C('Lobby ceiling linear practical',x,6.79,-33.9,1.2,.07,16.5,white,'hq',0,false,.4,.05,amber,.40);
 light('Reception warm fill',[0,5.9,-36],'#ffddbc',35,13,root.hq);light('Lobby soft fill',[0,5.8,-27],'#a5d6ec',27,14,root.hq);
 // Mezzanine actual floor at 7.2 m: lounge on west, wardrobe on east, central passage.
 tileFloor('Mezzanine polished porcelain',0,7.195,-34,22.6,20,'mezzanine','#a5b7be','#8399a2',1.25);
 C('Mezzanine ceiling',0,11.71,-34,22.6,.14,19.6,'#b6c6cc','mezzanine');C('Mezzanine rear wall',0,9.48,-43.1,22.2,4.3,.18,navy,'mezzanine');C('Mezzanine west wall',-10.99,9.48,-34,.16,4.3,18.4,navy,'mezzanine');
 for(let z of [-40.5,-27.4])C('Mezzanine east side wall',11,9.47,z,.15,4.34,z<-35?7.9:8.1,navy,'mezzanine');
 for(let x of [-8,-4,0,4,8])C('Mezzanine ceiling luminaire',x,11.59,-34,1.12,.06,15.8,white,'mezzanine',0,false,.34,.08,x<0?amber:cyan,.52);
 for(let z of [-40,-37.2,-34.4])C('Mezzanine acoustic partition',.75,9.52,z,.22,4.64,2.79,'#78929e','mezzanine');frameDoor('Lounge access',.75,7.20,-29.9,2.8,2.85,'mezzanine','z');frameDoor('East circulation access',11.53,7.2,-33.55,3.2,2.88,'mezzanine','z');
 sign('Lounge feature wall',-5.4,10.06,-43.0,8.4,1.35,'HELIX LOUNGE','REST / RESOURCES / MENTORING','mezzanine',[0,0,0],amber,navy);sign('Fitting directory',5.9,10.05,-43.0,8.6,1.35,'SUIT PREPARATION','WARDROBE / FITTING / STORAGE','mezzanine');
 A('corner-sofa',-6.3,7.20,-35.5,1.04,'mezzanine',PI/2,'height','lod1');A('sofa',-6.2,7.20,-39,1.02,'mezzanine',PI,'height','lod1');A('coffee-table',-6.5,7.20,-36.9,.52,'mezzanine',0,'height','lod1');A('flatweave-kilim-rug',-6.4,7.205,-37,3.4,'mezzanine',0,'span','lod1');
 for(let x of [-8.85,-3.3]){A('armchair',x,7.20,-35.8,.91,'mezzanine',x<-5?PI/2:-PI/2,'height','lod1');A('floor-lamp',x,7.20,-38.4,1.71,'mezzanine',0,'height','lod1')}
 for(let x of [-9.4,-7.3,-5.2,-3.1])A('bookshelf',x,7.20,-42.45,2.25,'mezzanine',0,'height','lod1');
 for(let z of [-28.5,-30.3,-32.1])A('coffee-bar-counter',-10.17,7.20,z,1.05,'mezzanine',PI/2,'height','lod1');
 A('drip-coffee-maker',-10.19,8.28,-30.28,.40,'mezzanine',PI/2,'height','lod1');A('refrigerator',-10.18,7.20,-26.8,1.81,'mezzanine',PI/2,'height','lod1');
 for(let z of [-29.0,-31.4]){A('marble-high-bistro-table',-7.6,7.2,z,1.03,'mezzanine',0,'height','lod1');for(let k of [-1,1])A('bar-stool',-7.6+k*.85,7.2,z,.72,'mezzanine',k<0?PI/2:-PI/2,'height','lod1')}
 for(let q of [[-9.7,-24.9],[-1.8,-41.4],[2.6,-24.9],[10.02,-39.2]])A('snake-plant-in-concrete-pot',q[0],7.20,q[1],1.1,'mezzanine',0,'height','lod1');
 for(let x of [2.0,3.38,4.75,6.13,7.51,8.88])A('locker-room-tall-lockers',x,7.2,-42.20,2.1,'mezzanine',0,'height','lod1');for(let z of [-33.7,-36.3])A('locker-room-coat-rail-bench',10.0,7.20,z,1.76,'mezzanine',-PI/2,'height','lod1');
 for(let x of [3.6,7.5])A('locker-room-bench',x,7.20,-39.6,.49,'mezzanine',0,'height','lod1');
 A('drink-vending-machine-blue',10.0,7.2,-27.2,1.87,'mezzanine',-PI/2,'height','lod1');A('laundry-basket',9.8,7.20,-40.5,.49,'mezzanine',0,'height','lod1');
 C('Wardrobe fitting display wall',5.6,9.42,-34.8,5.6,3.1,.16,navy,'mezzanine');for(let x of [3.7,5.6,7.5]){C('Suit display plinth',x,7.43,-34.35,1.45,.42,1,interiorMetal,'mezzanine');C('Fitting light',x,10.08,-34.33,1.3,.09,.09,cyan,'mezzanine',0,false,.3,.22,cyan,.90)}
 light('Lounge practical warm fill',[-5,10.6,-34],'#ffdbb2',25,12,root.mezzanine);light('Wardrobe practical fill',[5,10.6,-35],'#d1ebfc',23,12,root.mezzanine);
 // Vertical circulation has connected .75/7.20/12.39 floor entrances and real individual stairs.
 for(let [yy,level] of [[.75,'Reception'],[7.20,'Team suite'],[12.39,'Operations']])frameDoor(level+' stair entrance',11.96,yy,-33.55,3.4,3.05,'circulation','z');
 let coreX=16.55,coreZ=-36.1,fl=[.75,7.20,12.39];
 C('Stair core ground slab',coreX,.40,coreZ,8.3,.59,17.0,navy2,'circulation');C('Stair core rear wall',coreX,7.65,-44.5,8.3,14.5,.30,navy,'circulation');C('Core far outer perimeter',20.65,7.65,coreZ,.22,14.5,16.85,navy,'circulation');C('Core roof slab',coreX,15.05,coreZ,8.5,.43,17.2,navy2,'circulation');
 for(let x of [12.8,14.8,16.8,18.8,20.5])C('Stair tower front mullion',x,7.65,-27.68,.12,14.6,.12,pale,'circulation');
 const stairGlass=new T.MeshBasicMaterial({color:'#397899',transparent:true,opacity:.09,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 G('Glazed stair tower skin',new T.PlaneGeometry(8.2,14.5),stairGlass,[16.55,7.65,-27.73],[1,1,1],[0,0,0],root.circulation,false);
 for(let i=0;i<fl.length;i++){let yy=fl[i];tileFloor('Connected elevator landing corridor',16.55,yy,-32.15,8.1,8.8,'circulation','#8ea4ac','#6a818c',1.22);
 C('Lift doorway frame',19.2,yy+1.15,-30.0,.19,2.3,2.85,pale,'circulation');C('Lift left sliding panel',19.085,yy+1.21,-30.61,.055,2.16,1.14,glass,'circulation',0,false,.35,.54);C('Lift right sliding panel',19.085,yy+1.21,-29.39,.055,2.16,1.14,glass,'circulation',0,false,.35,.54);C('Lift tactile call panel',19.0,yy+1.14,-28.43,.07,.23,.18,interiorMetal,'circulation');C('Lift call indicator',18.95,yy+1.18,-28.43,.025,.05,.095,cyan,'circulation',0,false,.28,.12,cyan,1.0);
 sign('Level route directory',19.04,yy+2.88,-30,1.95,.72,'LEVEL '+String(i).padStart(2,'0'),i===0?'RECEPTION':i===1?'TEAM SUITE':'OPERATIONS','circulation',[0,-PI/2,0]);
 C('Connecting bridge floor',12.3,yy-.07,-33.55,1.55,.14,3.35,pale,'circulation');
 // Rail openings aligned with staircase flights, rather than blocking access.
 for(let x of [12.7,16.1,20.36]){C('Landing rail short arm',x,yy+.82,-35.36,.45,.09,.1,navy,'circulation');C('Landing guard upright',x,yy+.42,-35.36,.065,.84,.07,navy,'circulation')}
 }
 function flight(x,z0,z1,y0,y1){let n=Math.ceil((y1-y0)/.205),dy=(y1-y0)/n,dz=(z1-z0)/n;for(let i=0;i<n;i++){let y=y0+dy*(i+1),z=z0+dz*(i+.5);C('Solid staircase tread',x,y-.085,z,2.72,.17,Math.abs(dz)+.024,navy2,'circulation');C('Nonslip contrast nosing',x,y+.006,z+Math.sign(dz)*(Math.abs(dz)*.45),2.56,.025,.061,amber,'circulation',0,false);if(i%3===0)for(let q of [-1,1])C('Stair rail upright',x+q*1.24,y+.46,z,.075,.90,.075,pale,'circulation')}for(let q of [-1,1]){let d=V(0,y1-y0,z1-z0),m=V(x+q*1.24,(y0+y1)*.5+.88,(z0+z1)*.5),a=G('Continuous stair rail',box,M(pale,.39,.35),m.toArray(),[.075,d.length(),.075],[0,0,0],root.circulation,false);a.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}}
 for(let i=0;i<2;i++){let lo=fl[i],hi=fl[i+1],mid=(lo+hi)*.5;flight(14.28,-36.05,-41.6,lo,mid);C('Intermediate common switchback landing',16.08,mid-.07,-42.46,6.72,.14,2.3,pale,'circulation');flight(17.95,-41.6,-36.05,mid,hi);C('Upper flight landing connection',17.95,hi-.055,-35.62,2.76,.11,.98,pale,'circulation');C('Intermediate outer rail',16.08,mid+.88,-43.57,6.72,.08,.08,navy,'circulation')}
 for(let i=0;i<3;i++)light('Stair landing luminaire',[16.7,fl[i]+2.58,-31],'#bce7ef',12,8,root.circulation);
 // Operational planning and office equipment at command level.
 for(let x of [-7.8,7.8]){A('bookshelf',x,12.39,-41.65,1.95,'command',0,'height','lod1');A('office-desk-phone',x,13.46,-31.45,.12,'command',0,'height','lod1');A('snake-plant-in-concrete-pot',x,12.39,-25.8,.99,'command')}
 A('office-laser-printer',-9.0,13.46,-31.0,.30,'command',0,'height','lod1');
 sign('Operations analytical board',-10.82,15.2,-36.5,6.2,2.35,'TEAM ANALYTICS','DISTRICTS / STATUS / RESOURCES','command',[0,PI/2,0]);sign('Operations workflow sideboard',10.82,15.15,-36.45,5.2,1.85,'RESPONSE WORKFLOW','CIVILIAN SUPPORT / EQUIPMENT','command',[0,-PI/2,0]);

 // Physically linked training and laboratory annexes; each independently furnished, route via rear passage.
 function annex(zone,cx,accent,title,colors){let z=-56.15;
 tileFloor(title+' satin interior floor',cx,.545,z,26.8,17.6,zone,colors[0],colors[1],1.2);
 C('Annex structural rear wall',cx,3.05,z-8.75,27.3,5.3,.30,navy2,zone);
 for(let side of [-1,1]){C('Annex side structural wall',cx+side*13.45,3.05,z,.33,5.3,17.5,navy,zone);for(let zz of [-61.3,-57.1,-52.9]){C('Annex interior acoustic panel',cx+side*13.25,2.85,zz,.064,2.51,3.55,interiorMetal,zone);C('Annealed luminous mullion',cx+side*13.18,2.8,zz,.045,2.46,.055,accent,zone,0,false,.3,.18,accent,.7)}}
 C('Annex access wall left',cx-4.4,3.0,-47.55,18.1,5.3,.30,navy2,zone);C('Annex access wall right',cx+10.25,3.0,-47.55,6.4,5.3,.30,navy2,zone);C('Annex access header',cx+6,4.35,-47.55,2.8,2.6,.30,pale,zone);frameDoor('Annex accessible passage',cx+6,.54,-47.47,2.65,2.9,zone,'x');C('Threshold to pavilion',cx+6,.525,-47.16,2.78,.08,1.2,pale,zone);
 C('Annex roof canopy',cx,5.62,z,27.6,.35,17.9,navy,zone);C('Annex acoustic ceiling',cx,5.40,z,26.9,.10,17.3,'#bac9cc',zone);for(let x of [cx-9,cx-3,cx+3,cx+9])C('Annex luminaire',x,5.33,z,1.16,.075,14.3,white,zone,0,false,.32,.05,accent,.63);
 for(let side of [-1,1])light('Annex broad practical fill',[cx+side*6.4,4.85,z-1],'#c1e4ee',21,12,root[zone]);
 sign('Annex title board',cx,4.49,-64.68,11,1.05,title,'HELIX ALLIANCE / STAFF FACILITY',zone,[0,0,0],accent,navy);
 }
 annex('clinic',-38,amber,'KINETIC RECOVERY',['#9caeb2','#70868d']);
 annex('workshop',38,cyan,'QUANTUM SERVICE WORKSHOP',['#8da5af','#617783']);
 // Training recovery suite, changing room and exercise rehearsal props.
 C('Clinic changing room light partition',-31.25,2.4,-61.0,.22,3.7,7.35,'#91a7b0','clinic');C('Clinic changing rear screen',-28.4,2.4,-57.4,5.5,3.7,.18,'#8da4ae','clinic');
 frameDoor('Recovery changing access',-31.25,.54,-55.9,2.65,2.85,'clinic','z');sign('Changing room sign',-28.5,3.21,-57.28,3.8,.66,'CHANGING & LOCKERS','STAFF FACILITIES','clinic');
 for(let x of [-29.6,-28.2,-26.8])A('locker-room-two-tier-lockers',x,.55,-63.9,2.02,'clinic',0,'height','lod1');
 A('locker-room-shower-bay',-26.1,.55,-61.25,2.53,'clinic',-PI/2,'height','lod1');A('locker-room-wash-trough',-29.6,.55,-58.45,2.1,'clinic',PI,'height','lod1');
 A('locker-room-bench',-27.8,.55,-61.2,.49,'clinic',PI/2,'height','lod1');A('laundry-basket',-26,.55,-57.85,.4,'clinic');
 for(let x of [-46.7,-44.9,-43.1]){A('slate-exercise-mat',x,.553,-60.9,1.85,'clinic',0,'span','lod1');A('rolled-teal-exercise-mat',x,.55,-62.4,.63,'clinic',0,'span','lod1')}
 for(let z of [-60,-55.8]){A('weight-bench',-47.4,.55,z,.49,'clinic',PI/2,'height','lod1');A('dumbbell-rack',-49.4,.55,z,.96,'clinic',PI/2,'height','lod1')}
 A('power-rack',-48.15,.55,-63.15,2.22,'clinic',PI/2,'height','lod1');A('first-aid-kit',-34.6,1.47,-63.95,.34,'clinic',0,'height','lod1');A('lab-drawer-bench',-35.8,.55,-63.95,1.0,'clinic',0,'height','lod1');
 A('wheelchair',-34.4,.55,-61.15,.93,'clinic',.7,'height','lod1');A('stainless-wall-hand-sink',-38.9,.55,-64.0,.83,'clinic',0,'height','lod1');
 A('sofa',-37.1,.55,-60.55,.97,'clinic',PI,'height','lod1');A('armchair',-35.6,.55,-58.7,.88,'clinic',-.6,'height','lod1');A('coffee-table',-37,.55,-58.9,.47,'clinic',0,'height','lod1');A('potted-houseplant',-32.5,.55,-50.2,1.3,'clinic');
 A('drink-vending-machine-white',-29.1,.55,-50.1,1.81,'clinic',0,'height','lod1');sign('Recovery instruction graphic',-42,3.34,-64.65,6,1.09,'RECOVERY ZONE','WARM-UP / MOBILITY / COOLDOWN','clinic',[0,0,0],amber,navy);
 // Secondary research workshop and separated inventory aisle.
 C('Inventory partition',33.45,2.55,-60.9,.21,4.0,7.0,'#7995a3','workshop');frameDoor('Storeroom entry',33.45,.55,-55.65,2.60,2.88,'workshop','z');
 for(let x of [29,31.2])for(let z of [-62.0,-59.0])A('steel-pallet-rack',x,.55,z,2.20,'workshop',PI/2,'height','lod1');
 for(let x of [28.1,31.7])for(let j=0;j<3;j++){let z=-62.6+j*1.42;A('cardboard-boxes',x,.55,z,.74,'workshop',.08*j,'height','lod2');if(j%2===0)A('wooden-crate',x,.55,z+ .69,.59,'workshop')}
 for(let z of [-53,-56.2])A('tool-chest-bench',46.9,.55,z,1.72,'workshop',-PI/2,'height','lod1');
 for(let x of [37.2,41.2,45.3]){A('salvage-workbench',x,.55,-63.7,1.49,'workshop',0,'height','lod1');A('bench-vise',x+.43,1.52,-63.4,.19,'workshop',0,'height','lod1');A('steel-drum',x-.9,.55,-63.55,.64,'workshop')}
 for(let x of [37.6,42.4]){A('lab-island-bench',x,.55,-58.8,1.82,'workshop',0,'height','lod1');A('compound-microscope',x,1.62,-58.48,.49,'workshop',PI,'height','lod1');A('test-tube-rack',x+.4,1.62,-58.45,.19,'workshop',PI/2,'height','lod1');A('benchtop-centrifuge',x-.48,1.62,-59.0,.36,'workshop',PI,'height','lod1')}
 A('lab-sink-bench',48.7,.55,-63.1,1.52,'workshop',-PI/2,'height','lod1');A('lab-chest-freezer',48.6,.55,-60.6,.94,'workshop',-PI/2,'height','lod1');A('specimen-jar-shelf',25.7,.55,-55.2,1.76,'workshop',PI/2,'height','lod1');A('specimen-jar-shelf',25.7,.55,-57.4,1.76,'workshop',PI/2,'height','lod1');
 A('office-desk',34.8,.55,-53.9,1.08,'workshop',PI/2,'height','lod1');A('desktop-monitor',34.8,1.63,-53.9,.52,'workshop',PI/2,'height','lod1');A('office-chair',35.9,.55,-53.8,1.05,'workshop',-PI/2,'height','lod1');
 sign('Inventory section title',29.3,3.75,-64.67,4.9,.8,'STORAGE A','INVENTORY / LAB SUPPLIES','workshop');sign('Workshop storage labels',34.0,3.20,-60,5.0,.94,'INVENTORY AISLE','EQUIPMENT / SUPPLIES','workshop',[0,PI/2,0]);
 // Civic greenway: layered beds, shade and practical small-scale animated city wildlife.
 const pkX=57,pkZ=9;
 C('Park raised verdant land',pkX,.13,pkZ,16.4,.30,27.8,'#4d6a50','park');
 tileFloor('Park accessible walkway',pkX,.312,pkZ,3.9,26.2,'park','#95a9a4','#718a83',1.45);
 C('Park transverse sitting apron',pkX,.31,4.2,14.6,.037,5.8,'#98aaa6','park');
 for(let x of [pkX-5.4,pkX+5.4])for(let z of [-1.5,9.8,18.9]){turf(x,z,3.1,5.2,'park');A('silver-birch',x,.30,z,5.9,'park',r()*TAU,'height','lod2');for(let dz of [-1.5,1.5]){A('wildflower-patch',x,.30,z+dz,.46,'park',r()*TAU,'height','lod2');A('bracken-fern',x+(x<pkX?-.9:.9),.3,z+dz*.7,.79,'park',r()*TAU,'height','lod2')}}
 for(let x of [pkX-3.6,pkX+3.6])for(let z of [4.3,13.9])A('park-bench',x,.34,z,.95,'park',x<pkX?PI/2:-PI/2,'height','lod1');
 for(let x of [pkX-7,pkX+7])for(let z of [-3,2,8,14,20])A('clipped-hedge-straight',x,.30,z,1.08,'park',PI/2,'height','lod2');
 for(let x of [pkX-3.1,pkX+3.1]){A('street-recycling-bin',x,.32,17.1,.93,'park',0);A('city-street-lamp',x,.32,-3,4.1,'park',x<pkX?PI/2:-PI/2);}
 A('bike-rack',pkX+1.7,.32,19.3,.86,'park',0,'height','lod1');A('city-bicycle',pkX+1.7,.32,18.4,1.08,'park',PI/2,'height','lod1');
 // Shallow fountain with concentric waves and stylized particle arcs.
 const waterM=new T.MeshStandardMaterial({color:'#417f9a',metalness:.32,roughness:.21,transparent:true,opacity:.94});
 disc('Fountain stone circular base',pkX,.57,4.2,2.12,.50,M(pale,.62,.08),'park');disc('Fountain water pool',pkX,.847,4.2,1.90,.05,waterM,'park');ring('Fountain stone coping',pkX,.85,4.2,2.03,pale,'park',true,null,1,.095);
 CY('Fountain central ornamental column',pkX,1.05,4.2,.30,.65,navy2,'park');disc('Fountain top bowl',pkX,1.43,4.2,.60,.17,M(pale,.64,.08),'park');
 for(let k=0;k<3;k++){let q=ring('Subtle fountain ripples',pkX,.887,4.2,.61+k*.46,'#b1d9da','park',true,null,1,.012);effects.push(t=>q.scale.setScalar(1+.09*Math.sin(t*2.4+k*.9)))}
 let splashes=[];for(let k=0;k<20;k++){let o=G('Animated small fountain droplet',sphere,new T.MeshBasicMaterial({color:'#a4dbe4',transparent:true,opacity:.7}),[pkX,1.55,4.2],[.026,.036,.026],[0,0,0],root.park,false);splashes.push({o,a:k*TAU/20,off:k*.037})}
 effects.push(t=>{for(let p of splashes){let u=(t*.74+p.off)%1,rr=.32+1.38*u;p.o.position.set(pkX+rr*Math.cos(p.a),1.43+1.3*4*u*(1-u)-.57*u,4.2+rr*Math.sin(p.a))}});
 // Original procedural pigeons: articulated neck, wings, feet; pecking and hopping.
 let birds=[];for(let i=0;i<7;i++){
 let x=pkX+((i%2)?1:-1)*(2.55+r()*1.75),z=8.0+r()*9,p=group('Original park pigeon '+(i+1),[x,.34,z],root.park);
 let gray=M(i%2?'#627a89':'#889397',.78,.02),neckM=M('#4d777c',.52,.12),darkBird=M('#3f5366',.78,.03),beakM=M('#bc9b70',.76,.02);
 P('Pigeon rounded body',[0,.175,0],[.145,.15,.23],gray,p,[0,0,0],sphere);P('Pigeon dark tail',[0,.175,-.17],[.135,.055,.22],darkBird,p,[.10,0,0],sphere);
 let hd=group('Pigeon articulated neck',[0,.241,.125],p);P('Pigeon iridescent neck',[0,.06,-.018],[.092,.11,.09],neckM,hd,[0,0,0],sphere);P('Small rounded pigeon head',[0,.13,.015],[.093,.085,.09],gray,hd,[0,0,0],sphere);
 for(let q of [-1,1]){P('Pigeon dark eye',[q*.073,.143,.041],[.021,.021,.021],M('#273239'),hd,[0,0,0],sphere);P('Pigeon rose feet',[q*.048,.045,.034],[.027,.076,.039],beakM,p);P('Pigeon toes',[q*.048,.012,.075],[.035,.018,.103],beakM,p)}
 P('Pigeon little beak',[0,.12,.095],[.028,.05,.055],beakM,hd,[PI/2,0,0],new T.ConeGeometry(1,1,8));let wings=[];
 for(let q of [-1,1]){let w=group('Pigeon folding wing pivot',[q*.11,.19,.007],p);P('Wings',[q*.072,0,-.024],[.105,.048,.19],darkBird,w,[0,0,q*.21],sphere);P('Wing lighter stripe',[q*.11,.013,-.017],[.043,.027,.14],gray,w,[0,0,q*.1],sphere);wings.push(w)}
 birds.push({p,hd,wings,x,z,phase:r()*TAU})
 }
 effects.push(t=>birds.forEach((b,i)=>{let u=t*.46+b.phase,hop=Math.pow(Math.max(0,Math.sin(u*3.1)),6)*.065;b.p.position.set(b.x+.27*Math.sin(u),.34+hop,b.z+.38*Math.cos(u));b.p.rotation.y=u*.35+i;b.hd.rotation.x=.35+.46*Math.sin(t*2.45+i);b.wings[0].rotation.z=.10+hop*4;b.wings[1].rotation.z=-.1-hop*4}));
 // Original friendly park dog, rounded muzzle, ears, jointed legs, tail and collar.
 let dog=group('Original urban dog / friendly companion',[57,.34,13.2],root.park),dogM=M('#c1986e',.81,.015),dogWhite=M('#e0ccb2',.82,.015),dogDark=M('#6c4e37',.83,.015);
 P('Dog rounded torso',[0,.46,0],[.285,.27,.52],dogM,dog,[0,0,0],sphere);P('Dog lighter chest',[0,.44,.29],[.247,.245,.15],dogWhite,dog,[0,0,0],sphere);
 let dogHead=group('Dog head turn pivot',[0,.55,.42],dog);P('Dog sculpted head',[0,.08,.03],[.23,.195,.225],dogM,dogHead,[0,0,0],sphere);P('Dog muzzle',[0,.019,.197],[.17,.12,.155],dogWhite,dogHead,[0,0,0],sphere);P('Dog nose',[0,.052,.321],[.088,.056,.061],M('#383838'),dogHead,[0,0,0],sphere);
 for(let q of [-1,1]){P('Dog floppy ear',[q*.20,.08,-.02],[.089,.25,.125],dogDark,dogHead,[0,0,q*.30],sphere);P('Dog eye',[q*.151,.111,.177],[.045,.048,.036],M('#262e2e'),dogHead,[0,0,0],sphere);P('Dog eye glint',[q*.152,.125,.203],[.012,.013,.01],M(white),dogHead,[0,0,0],sphere)}
 P('Dog collar',[0,-.08,-.111],[.28,.055,.25],M('#4c8792'),dogHead,[0,0,0],sphere);P('Dog collar tag',[0,-.105,.17],[.055,.078,.018],M(amber,.42,.22),dogHead);
 let tail=group('Dog wagging tail pivot',[0,.52,-.39],dog);P('Tail curved segment',[0,.11,-.12],[.055,.19,.058],dogM,tail,[PI*-.26,0,0],sphere);P('Tail lighter tip',[0,.226,-.19],[.043,.094,.047],dogWhite,tail,[PI*-.32,0,0],sphere);
 let legs=[];for(let [q,z] of [[-1,-.29],[1,-.29],[-1,.29],[1,.29]]){let a=group('Dog articulated shoulder/hip',[q*.178,.38,z],dog);P('Dog leg',[0,-.16,0],[.057,.32,.071],dogM,a,[0,0,0],sphere);P('Dog paw',[0,-.32,.035],[.074,.071,.11],dogDark,a,[0,0,0],sphere);legs.push(a)}
 effects.push(t=>{let a=t*.55;dog.position.set(57.0+.44*Math.sin(a),.357+.015*Math.sin(t*6),13.2+1.75*Math.cos(a));dog.rotation.y=Math.sin(a)>0?PI:0;dogHead.rotation.y=.21*Math.sin(t*1.3);dogHead.rotation.x=.045*Math.sin(t*2.4);tail.rotation.y=.40*Math.sin(t*5.4);for(let i=0;i<4;i++)legs[i].rotation.x=.38*Math.sin(t*6+((i===0||i===3)?0:PI))});
 ctx.helixAnimalMetrics={originalAnimalIdentities:2,animatedAnimals:8,pigeons:7,dogs:1};
 function hero(key,x,y,z,yaw,zone,overrideMode){
 const result=createOriginalCharacter(key,{THREE:T,position:[x,y,z],yaw,parent:root[zone],mode:overrideMode,phase:r()*TAU,mergeStatic:true});
 heroRigs.push(result.rig);return result.rig
 }
 hero('captain',-3.2,.12,-16.7,0,'hq');hero('guardian',4.1,12.39,-34.7,-.55,'command','guard');hero('captain',-4.3,12.39,-36,.70,'command','brief');
 hero('flyer',3.5,roofY+.2,-28.2,.45,'roof');hero('runner',-38,.585,-36,.08,'training');hero('scout',40.6,.58,-31,.55,'laboratory');hero('stone',43.3,.21,34,.18,'rescue');hero('mediator',-.8,.31,36.2,.62,'transit');hero('mystic',PX+1.5,1.13,PZ+3.45,.15,'portal');
 hero('mediator',-1.2,.77,-38.0,.08,'hq','brief');hero('flyer',5.65,7.65,-34.28,0,'mezzanine','captain');hero('guardian',-39.5,.55,-56.8,.25,'clinic','captain');hero('scout',39.6,.55,-56.3,.42,'workshop','scan');
 // Original harmless floating research drone, independent transform animation.
 let drone=group('Circuit Finch floating research drone',[42.2,2.5,-29.8],root.laboratory);
 P('Diamond central drone shell',[0,0,0],[.64,.32,.46],M(navy2,.32,.44),drone,[0,0,.08]);P('Optical face LED',[0,.015,.245],[.24,.095,.06],M(cyan,.24,.28,cyan,1.9),drone);
 for(let s of [-1,1]){P('Stabilizer arm',[s*.42,0,0],[.46,.09,.14],M(pale,.3,.5),drone);let rr=G('Floating stabilization ring',new T.TorusGeometry(.20,.045,8,32),M(cyan,.33,.29,cyan,1.5),[s*.65,0,0],[1,1,1],[PI/2,0,0],drone,false);effects.push(t=>rr.rotation.z=t*3*s)}
 effects.push(t=>{drone.position.set(42.2+.42*Math.sin(t*.7),2.65+.22*Math.sin(t*1.65),-29.8+.30*Math.cos(t*.7));drone.rotation.y=.28*Math.sin(t*.9)});
 ctx.actor?.('rstyle-classic-builder',36.1,.16,37.8,{zone:'rescue',clip:'Idle',yaw:.7});ctx.actor?.('rstyle-street-avatar',-2,.30,41.6,{zone:'transit',clip:'Idle',yaw:.72});
 for(const b of batch.values()){let o=new T.InstancedMesh(box,b.m,b.items.length);o.name=b.name;b.items.forEach((m,i)=>o.setMatrixAt(i,m));o.instanceMatrix.needsUpdate=true;o.castShadow=b.shadow;o.receiveShadow=true;o.computeBoundingSphere();root[b.zone].add(o)}
 ctx.helixFx=effects;ctx.helixHeroes=heroRigs;ctx.helixHeroNames=ORIGINAL_CAST.map(c=>c.name);ctx.helixWorldMetrics={authoredHeroRigs:heroRigs.length,authoredHeroIdentities:ctx.helixHeroNames.length,animatedEffects:effects.length};
 },
 update(ctx,t,dt){
 for(let f of ctx.helixFx||[])f(t);
 for(let h of ctx.helixHeroes||[])updateOriginalHero(h,t,typeof ctx.wind==='function'?ctx.wind():.3);
 }
};
