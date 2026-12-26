/** Meridian Interchange: original transport production sets in a connected regional district. */
const P=Math.PI;
const locations={
 rail:[-115,-100],metro:[-115,-18],airport:[-8,-105],runway:[95,-95],heli:[100,-12],
 bus:[-115,61],street:[-23,36],freight:[-5,115],ferry:[112,106],cycle:[-107,147],cable:[-20,194],tram:[-23,-5]
};
const zones=Object.entries(locations).map(([id,[x,z]])=>({id,title:({rail:'Intercity railway station',metro:'Underground metro platform',airport:'Airport terminal and gates',runway:'Runway and aircraft apron',heli:'Helipad and rescue hangar',bus:'Regional bus depot',street:'Taxi and urban boulevard',freight:'Freight and logistics park',ferry:'Ferry terminal and waterfront',cycle:'Cycle and scooter hub',cable:'Hillside cableway',tram:'Electric tram stop'})[id],center:[x,0,z]}));
function shot(id,zone,title,description,p,t,fov=58){const [x,z]=locations[zone];return{id,zone,title,description,position:[x+p[0],p[1],z+p[2]],target:[x+t[0],t[1],z+t[2]],fov}}
const shots=[
shot('intercity','rail','Intercity | platform departure','Express train, platforms, footbridge and covered station concourse.',[5,2.2,25],[-2,2,-5],59),
shot('metro','metro','Metro | underground arrival','Deep station vault, tiled pillars, route signs, tactile platform and electric train.',[3,-5.2,19],[-2,-5.5,-7],57),
shot('terminal','airport','Airport | departures curb','Glass terminal facade, terminal entrance, baggage carts and curbside shuttle.',[18,3.25,18],[0,3.2,7],61),
shot('gates','airport','Airport | airside gate','Jet bridge, passenger jet, stair truck and airfield service equipment.',[27,4.4,-12],[10,3,-30],58),
shot('runway','runway','Runway | threshold and taxiway','Runway lights, striped threshold and airplane taxi movements.',[13.6,3.5,18],[25,2.7,-2],51),
shot('heli','heli','Helipad | emergency departure','Rescue helicopter, landing circle, approach lights and hangar.',[11.5,2.9,12],[0,1.9,-3],57),
shot('bus','bus','Bus depot | coach departures','Multiple bus bays, shelter platforms and an animated city bus on a marked lane.',[8,2.9,17],[-7,2.8,-11],57),
shot('taxi','street','Urban boulevard | taxi rank','Taxi queue, crossings, transit signage, storefronts and moving taxis.',[8,2.2,19],[-5,2,-14],59),
shot('tram','tram','Tram | avenue stop','Electric tram and overhead catenary, accessible boarding and avenue life.',[5.8,2.15,15],[-1,2,-13],58),
shot('logistics','freight','Logistics | freight yard','Loading bays, articulated trucks, shipping containers and container handling.',[26,5.2,24],[-6,3,-15],65),
shot('ferry','ferry','Ferry terminal | boarding quay','Large ferry, ticket hall, mooring posts, gangway and moving pilot boat.',[-18,3.45,20],[13,5.1,-5],61),
shot('cycle','cycle','Micromobility | bicycle and scooter hub','Protected cycleway, bike racks, e-scooter station, shaded plaza.',[5.2,2.35,15],[-2,1.6,-8],58),
shot('cable','cable','Cableway | moving gondolas','Terminal and real moving suspended cabins on a scenic rising line.',[11,4,22],[0,7,-5],63),
shot('airport-hall','airport','Airport | check-in hall','Spacious enclosed terminal with drop counters, queue lanes, display panels and concourse seating.',[-13,2.2,6],[8,2.25,-1],60),
shot('airport-baggage','airport','Airport | baggage reclaim','Dedicated arrivals hall with moving carousel, luggage and airport service counters.',[-20,2.25,-4.9],[-10,1.8,-12],59),
shot('airport-lounge','airport','Airport | departure lounge','Furnished gate lounge, aircraft-facing glazing, waiting seats and boarding desks.',[19,2.3,4.0],[10,2.05,-11],58),
shot('rail-concourse','rail','Intercity | ticket concourse','Enclosed rail ticket hall with staffed desks, kiosks, waiting seats and departure display.',[17.8,2.3,27],[18,2.3,16],58),
shot('metro-ticket','metro','Metro | entry concourse','Underground ticket gates, route maps, tiled stairs, benches and station ticket desk.',[3.1,-4.8,39.2],[4.3,-5.15,28],58),
shot('ferry-waiting','ferry','Ferry | passenger waiting lounge','Hollow terminal beside the quay with seats, snack counter, ticket windows and berth signage.',[-24.4,2.7,-6.7],[-25,2.55,-19],57)
];
const grassColor='#7f956d';
function build(ctx){
 const T=ctx.THREE,V=(...v)=>new T.Vector3(...v),r=ctx.rand;
 const groups={};for(const zone of ['common',...Object.keys(locations)]){let g=new T.Group();g.name='Meridian / '+zone;groups[zone]=g;ctx.add(g,zone)}
 let group=groups.common,zone='common', ox=0,oz=0;
 function at(id){zone=id;group=groups[id];[ox,oz]=locations[id]||[0,0]}
 const rotors=[];const materials=new Map(),cubeGeo=new T.BoxGeometry(1,1,1),cylGeo=new T.CylinderGeometry(1,1,1,12),dummy=new T.Object3D(),batches=new Map(),moving=[];
 const mat=(c,rough=.78,metal=.07,em=null)=>{let k=[c,rough,metal,em].join(':');if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(em?{emissive:em,emissiveIntensity:1.3}:{})}));return materials.get(k)};
 function inst(name,geo,color,p,s,rot=0,rough=.78,metal=.07,shadow=true,em=null){let m=mat(color,rough,metal,em),key=[zone,geo.uuid,m.uuid,shadow].join('/'),b=batches.get(key);if(!b){b={geo,m,group,items:[],name,shadow};batches.set(key,b)}dummy.position.set(p[0]+ox,p[1],p[2]+oz);dummy.rotation.set(0,rot,0);dummy.scale.set(...s);dummy.updateMatrix();b.items.push(dummy.matrix.clone())}
 function box(name,p,s,c,yaw=0,rough=.78,metal=.07,shadow=true,em=null){inst(name,cubeGeo,c,p,s,yaw,rough,metal,shadow,em)}
 function cyl(name,p,rad,h,c){inst(name,cylGeo,c,p,[rad,h,rad],0,.66,.21)}
 function own(name,g,m,p,rot=[0,0,0],shadow=true){const o=new T.Mesh(g,m);o.name=name;o.position.set(p[0]+ox,p[1],p[2]+oz);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=true;group.add(o);return o}
 function texture(base,detail,cnt=10000){let canvas=document.createElement('canvas');canvas.width=canvas.height=512;let q=canvas.getContext('2d');q.fillStyle=base;q.fillRect(0,0,512,512);for(let i=0;i<cnt;i++){q.fillStyle=detail[Math.floor(r()*detail.length)];q.fillRect(r()*512,r()*512,.5+r()*2,.5+r()*2)}let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
 const asphalt=texture('#4d5152',['#777b7b','#666b6d','#353a3b','#5d6564'],22000),pave=texture('#b1b5b0',['#a0a49e','#c4c6bb','#949b97','#d0d2ca'],22000),grass=texture('#819568',['#83996a','#70885a','#8d9a70']);
 function slab(name,x,z,w,d,y=.05,type='asphalt'){let tt=(type==='grass'?grass:type==='pave'?pave:asphalt).clone();tt.repeat.set(w/5,d/5);return own(name,new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:tt,bumpMap:tt,bumpScale:.028,roughness:.9}),[x,y,z],[-P/2,0,0],false)}
 function beam(name,a,b,w,c){let A=V(...a),B=V(...b),d=B.clone().sub(A),mid=A.clone().add(B).multiplyScalar(.5);let o=own(name,new T.BoxGeometry(w,d.length(),w),mat(c,.57,.46),mid.toArray());o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
 function asset(slug,x,y,z,size,opt={}){return ctx.asset(slug,x+ox,y,z+oz,{size,fit:'span',lod:'lod2',zone,shadow:true,...opt})}
 function actor(slug,x,y,z,yaw=0){return ctx.actor?.(slug,x+ox,y,z+oz,{zone,clip:'Idle',yaw})}
 function sign(name,sub,x,y,z,w,h,yaw=0,accent='#e5ba6c'){let c=document.createElement('canvas');c.width=768;c.height=192;let g=c.getContext('2d');g.fillStyle='#22323d';g.fillRect(0,0,768,192);g.fillStyle=accent;g.fillRect(0,0,12,192);g.fillStyle='#f8f6ed';g.font='bold 54px Arial';g.fillText(name,32,78,710);g.fillStyle='#dce2de';g.font='27px Arial';g.fillText(sub,32,136,710);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return own('Wayfinding / '+name,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),[x,y,z],[0,yaw,0],false)}
 function lamp(x,z,h=4.8,y=0){cyl('Lamp standard',[x,y+h*.5,z],.055,h,'#71818a');box('Lamp head',[x+.33,y+h,z],[.72,.12,.28],'#aab7b8');box('Lamp diffuser',[x+.33,y+h-.076,z],[.62,.045,.21],'#f6e4b6',0,.42,.1,false,'#fff0bd')}
 function road(x,z,w,d){slab('Marked asphalt road',x,z,w,d,.066);for(let zz=z-d/2+3;zz<z+d/2;zz+=6)box('Road dashed centre line',[x,.080,zz],[.11,.018,2.8],'#e8e8df',0,.7,.0,false);for(let s of [-1,1])box('Road edge line',[x+s*(w/2-.3),.082,z],[.10,.025,d],'#f1efe1',0,.7,.0,false)}
 function tiles(x,z,w,d,y=.12,cell=2.6){for(let xx=x-w/2;xx<=x+w/2+.1;xx+=cell)box('Paving expansion joint',[xx,y,z],[.027,.015,d],'#89928e',0,.95,0,false);for(let zz=z-d/2;zz<=z+d/2+.1;zz+=cell)box('Paving expansion joint',[x,y,zz],[w,.015,.025],'#8c9491',0,.95,0,false)}
 function painted(text,x,z,w,h,angle=0,y=.13,c='#f3e9cd'){let cvs=document.createElement('canvas');cvs.width=512;cvs.height=128;let g=cvs.getContext('2d');g.clearRect(0,0,512,128);g.fillStyle=c;g.font='bold 67px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,68,500);let tex=new T.CanvasTexture(cvs);tex.colorSpace=T.SRGBColorSpace;return own('Pavement marking / '+text,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),[x,y,z],[-P/2,0,angle],false)}
 function walkway(x,z,w,d,y=.11){slab('Contrasting pedestrian walkway',x,z,w,d,y,'pave');tiles(x,z,w,d,y+.012,1.65);for(let s of [-1,1])box('Walkway contrasting edge',[x+s*(w*.5-.14),y+.024,z],[.20,.03,d],'#d5bb78',0,.9,0,false)}
 function planter(x,z,y=0){asset('concrete-planter',x,y,z,2.1,{yaw:P/2,lod:'lod2'});let m=mat('#63865e',.97,0);for(let i=0;i<5;i++){let o=own('Planter foliage',new T.IcosahedronGeometry(.38,1),m,[x+(i-2)*.31,y+.76+.10*Math.sin(i),z], [0,0,0],false);o.scale.set(1,.78,1)}}
 function bollard(x,z,y=0){cyl('Safety bollard',[x,y+.49,z],.075,.98,'#d6a953');box('Reflective bollard top',[x,y+.75,z],[.16,.11,.16],'#f4e6c8',0,.55,.15,false)}
 function guard(x,z,d,y=0){for(let zz=z-d*.5;zz<=z+d*.5;zz+=2)cyl('Guardrail support',[x,y+.58,zz],.048,1.14,'#6c7c83');for(let h of [.48,1.02])box('Pedestrian waterfront guardrail',[x,y+h,z],[.07,.07,d],'#9eabb0',0,.58,.36)}
 function stationRoof(x,z,w,d,h=5,y=0){for(let xx of [x-w*.42,x+w*.42])for(let zz=z-d*.43;zz<z+d*.48;zz+=8)cyl('Canopy steel column',[xx,y+h*.5,zz],.16,h,'#b0bfc2');box('Continuous canopy roof',[x,y+h,z],[w,.28,d],'#667f8e',0,.56,.35);box('Canopy raised fascia',[x,y+h+.16,z+d*.48],[w,.36,.25],'#c8d0cb')}
 function building(x,z,w,d,h,label,hollow=false){if(hollow){box('Terminal structural floor',[x,.015,z],[w,.12,d],'#b4b8b2');box('Terminal structural ceiling',[x,h-.14,z],[w,.26,d],/INTERCITY|FERRY/.test(label)?'#576d76':'#d7dfdf');for(let side of [-1,1]){box('Hollow terminal end wall',[x+side*(w*.5-.10),h*.5,z],[.2,h,d],'#dce3e1');for(let xx=x-w/2+1;xx<x+w/2;xx+=3.1)box('Terminal glazing interior panel',[xx,h*.52,z+side*(d*.5-.04)],[2.82,h*.69,.08],'#829fa9',0,.29,.14);box('Terminal facade base',[x,.43,z+side*(d*.5-.05)],[w,.86,.12],'#a7b7b8')}}else box('Architectural concrete shell',[x,h*.5,z],[w,h,d],'#c8cdd0');box('Architectural roof cap',[x,h+.14,z],[w+.35,.3,d+.35],'#566975');for(let xx=x-w/2+1.1;xx<x+w/2-.4;xx+=2.3){box('Facade blue glass module',[xx,h*.53,z+d/2+.032],[1.82,h*.63,.075],'#3f687b',0,.29,.31);box('Facade metallic mullion',[xx-1.02,h*.52,z+d/2+.08],[.12,h*.69,.1],'#aab8bb',0,.50,.35)}for(let zz=z-d/2+1.3;zz<z+d/2;zz+=2.4){box('Glazed return facade',[x+w*.5+.035,h*.52,zz],[.075,h*.61,1.95],'#416c7e',0,.3,.34)}for(let zz=z-d/2+1.3;zz<z+d/2;zz+=2.4){box('Secondary side facade glass',[x-w*.5-.035,h*.52,zz],[.075,h*.61,1.95],'#496b76',0,.3,.22)}
 for(let xx=x-w/2+1.1;xx<x+w/2-.4;xx+=2.3){box('Rear facade glazed panel',[xx,h*.53,z-d/2-.045],[1.75,h*.56,.085],'#52798a',0,.29,.28)}
 for(let s of [-1,1]){box('Facade lower masonry band',[x,.42,z+s*(d*.5+.055)],[w,.84,.11],'#8f9996');box('Facade horizontal shadow band',[x,h*.77,z+s*(d*.5+.075)],[w,.17,.15],'#62777f')}
 box('Ground canopy',[x,2.9,z+d/2+1.05],[w+.2,.22,2.2],'#879fac');if(label)sign(label,'MERIDIAN REGIONAL TRANSPORT',x,h-.56,z+d/2+.105,w*.65,.74)}
 function rails(x,z,length,y=0){for(let zz=z-length*.5;zz<z+length*.5;zz+=.68)box('Railroad sleeper',[x,y+.065,zz],[2.35,.14,.26],'#6b6357',0,.9,.03,false);for(let s of [-1,1])box('Continuous polished rail',[x+s*.73,y+.2,z],[.11,.17,length],'#afb7b9',0,.42,.7,false)}
 function shuttle(o,a,b,seconds,phase=0,orient=false){if(o)moving.push({o,a:V(a[0]+ox,a[1],a[2]+oz),b:V(b[0]+ox,b[1],b[2]+oz),seconds,phase,orient})}
 function loop(o,pts,seconds,phase=0){if(o){let curve=new T.CatmullRomCurve3(pts.map(p=>V(p[0]+ox,p[1],p[2]+oz)),true,'centripetal');moving.push({o,curve,seconds,phase,orient:true})}}
 function tree(x,z,h=5){cyl('Tree trunk',[x,h*.24,z],.13,h*.48,'#816849');for(let i=0;i<3;i++)inst('Instanced green tree foliage',treeGeo,['#506a49','#66834c','#779851'][i],[x+(i-1)*.35,h*(.45+i*.18),z],[h*(.29-i*.055),h*(.56-i*.11),h*(.29-i*.055)],0,.95,0)}
 const treeGeo=new T.ConeGeometry(1,1,7);
 // Landscape and road connectors. Harbor water is above a recessed basin.
 at('common');slab('Regional landscape',0,25,1200,1200,-.18,'grass');for(let z of [-142,-61,20,101,182]){slab('Regional arterial road',-40,z,320,10,.018);for(let x=-190;x<130;x+=8)box('Arterial markings',[x,.03,z],[3.5,.014,.1],'#dce1d7',0,.8,0,false)}
 for(let x of [-164,-70,58,166]){slab('Regional connector',x,15,9,320,.021);for(let z=-140;z<175;z+=8)box('Connector markings',[x,.035,z],[.1,.014,3.5],'#dce1d7',0,.8,0,false)}
 for(let i=0;i<200;i++){let x=(r()-.5)*650,z=(r()-.5)*650;if(Math.abs(x)<185&&z>-160&&z<234)continue;tree(x,z,4+r()*7)}
 // Intercity railway terminal.
 at('rail');slab('Rail station forecourt',5,8,57,65,.045,'pave');for(let x of [-9,0]){slab('Rail ballast bed',x,0,4.1,70,.075,'pave');rails(x,0,70,.11)}
 for(let zz of [-25,-13,-1,11,23])asset('rail-track-straight',-9,.04,zz,10.1,{name:'Track bed infill'}); // track models align along z
 box('Long raised island platform',[-4.4,.44,0],[4.1,.80,60],'#b2b9ba');box('Platform tactile safety strip',[-2.52,.855,0],[.26,.03,59],'#efc350',0,.65,0,false);box('Platform tactile outer strip',[-6.24,.855,0],[.26,.03,59],'#efc350',0,.65,0,false);
 box('Station side passenger platform',[3.0,.44,0],[4.4,.80,59],'#b9bcba');box('Yellow boarding edge',[.94,.855,0],[.21,.03,58.5],'#efc350',0,.65,0,false);
 stationRoof(3,0,4.7,53,4.75,.85);stationRoof(-4.3,0,3.6,49,4.45,.85);
 asset('railway-station',14,0,-5,22,{yaw:-P/2,lod:'lod1'});asset('track-footbridge',-2,0,-25,15,{yaw:0,lod:'lod1'});asset('rail-signal',-11,0,21,3.5);
 let express=asset('high-speed-train',0,.42,-3,36,{lod:'lod1',vehicle:true,name:'Intercity Meridian express'});shuttle(express,[0,.42,-8],[0,.42,8],25,.15);
 asset('high-speed-train',-9,.42,-4,34,{lod:'lod2',vehicle:true,yaw:P});for(let z of [-17,-4,8,20]){asset('park-bench',4,.85,z,2);lamp(4.6,z,3.6,.85)}sign('PLATFORM 02','INTERCITY EXPRESS / NORTH LINE',3,3.5,13,3.9,.73);actor('rstyle-street-avatar',3,.86,15,0);actor('rstyle-varsity-npc',4,.86,1,P);
 // Metro box underground: surface never cuts the platforms.
 at('metro');box('Underground tile floor',[4,-7.04,0],[7.9,.18,57],'#c8ccc8');box('Metro recessed trackbed',[-2.9,-8.05,0],[4.1,.22,57],'#6e746f');rails(-2.9,0,57,-7.7);
 box('Tactile yellow boarding edge',[.16,-6.93,0],[.26,.03,56],'#e8bf44',0,.66,0,false);
 box('Back wall tiled cladding',[7.89,-4.8,0],[.17,4.5,57],'#c5d6d7');box('Opposing glazed wall',[-5.3,-4.8,0],[.23,4.5,57],'#6f8b98');
 box('Recessed metro ceiling',[1.3,-2.44,0],[13.4,.32,57],'#526675');for(let z=-25;z<=25;z+=6){box('Vault crossbeam',[1.3,-2.75,z],[13.4,.3,.48],'#8ea1aa');box('Recessed architectural strip light',[4.6,-2.73,z],[3.3,.06,.16],'#ffeccf',0,.35,.03,false,'#fff3d6');cyl('Metro station column',[6,-4.82,z],.21,4.3,'#d7dedb');asset('metro-platform-bench',5,-6.94,z,2.4,{yaw:-P/2});}
 for(let z of [-20,-5,10,24])sign('M 03  /  MERIDIAN','DOWNTOWN VIA CENTRAL',7.75,-4.1,z,3.5,.65,-P/2,'#3a9ddb');
 let metro=asset('metro-train-car',-2.9,-7.5,0,19.2,{lod:'lod1',vehicle:true});shuttle(metro,[-2.9,-7.5,-13],[-2.9,-7.5,-1],22,.25);
 asset('metro-train-car',-2.9,-7.5,23,16,{vehicle:true});asset('metro-platform-litter-bin',6,-6.93,11,.7);asset('subway-entrance',10,0,21,6,{lod:'lod1'});actor('rstyle-plaid-npc',3,-6.93,12,P);actor('rstyle-silver-dancer',5,-6.93,-3,0);
 // Airport terminal and airside gate.
 at('airport');slab('Airport public plaza',0,22,65,29,.045,'pave');road(0,29,56,13);
 building(0,-4.6,45,24.2,8.5,'TERMINAL A / DEPARTURES',true);for(let x of [-17,-10,0,10,17]){box('Airport entrance portal',[x,1.5,8.03],[2.65,2.9,.18],'#314d5a',0,.38,.26);box('Automatic glazed entrance',[x,1.65,8.15],[2.37,2.66,.12],'#547d8a',0,.22,.24);cyl('Security bollard',[x,.55,11.2],.11,1.1,'#d0c8ac');}
 for(let x=-20;x<24;x+=8){lamp(x,17,5.3);asset('park-bench',x,0,13,2)}
 sign('DEPARTURES','GATES A01-A08 / BAG DROP',0,4.2,9,16,1.3);asset('city-taxi',-12,0,23,4.8,{yaw:P/2,vehicle:true});asset('city-bus',15,0,23,10.5,{yaw:P/2,vehicle:true});asset('baggage-tractor',10,0,13.5,2.7,{yaw:P/2,vehicle:true});actor('rstyle-classic-blue',0,0,14,P);
 slab('Airport concrete aircraft apron',5,-26,66,37,.05,'pave');
 for(let x of [-18,4,25]){box('Aircraft parking lead-in',[x,.075,-27],[.15,.025,30],'#d8b74b',0,.72,0,false);box('Stop bar',[x,.077,-17],[5.5,.022,.18],'#d8b74b',0,.7,0,false);}
 asset('jet-bridge',6,0,-17,18,{lod:'lod1',yaw:P});asset('business-jet',11,0,-33,22,{lod:'lod1',vehicle:true,yaw:P/2});asset('airstair-truck',22,0,-24,6.2,{vehicle:true,yaw:P});asset('fuel-truck',-17,0,-24,7.7,{vehicle:true,yaw:P/2});asset('baggage-tractor',-5,0,-24,3,{vehicle:true,yaw:P/2});asset('traffic-cone',18,0,-20,.65);asset('traffic-cone',23,0,-20,.65);sign('A 04','AIRCRAFT SERVICE / NO PUBLIC ACCESS',-5,3.2,-8.05,4.5,.8,P);
 // Runway extends north/south; moving aircraft stays on separate parallel taxiway.
 at('runway');slab('Runway asphalt',0,0,24,102,.07);slab('Parallel aircraft taxiway',25,0,11,102,.068);
 for(let z=-46;z<49;z+=8)box('Runway center alignment stripe',[0,.091,z],[.24,.025,4],'#f8f7e7',0,.69,0,false);
 for(let side of [-1,1]){box('Runway shoulder stripe',[side*11.6,.094,0],[.22,.027,100],'#f7f7ec',0,.7,0,false);for(let z=-49;z<50;z+=4){box('Runway light base',[side*12.1,.116,z],[.30,.14,.25],'#626d6c');box('Runway edge illuminated marker',[side*12.1,.198,z],[.18,.08,.18],'#fff2d2',0,.4,.15,false,'#fffbd5');}}
 for(let side of [-1,1])for(let x=-8;x<=8;x+=2.3)box('Piano-key threshold stripe',[x,.098,side*45],[.82,.024,4.3],'#f6f6e9',0,.65,0,false);
 box('Taxiway yellow centerline',[25,.09,0],[.16,.025,100],'#f0c840',0,.7,0,false);slab('Airfield holding apron',25,-42,44,19,.073,'pave');slab('Light aircraft stand',43,19,12,17,.075,'pave');
 let jet=asset('business-jet',25,0,-6,20.7,{lod:'lod1',vehicle:true});shuttle(jet,[25,.05,-15],[25,.05,15],30,.1,true);
 asset('light-aircraft',43,0,19,11.3,{vehicle:true,lod:'lod1',yaw:P/2});asset('aircraft-hangar',-29,0,-28,28,{lod:'lod1',yaw:P/2});
 asset('fuel-truck',36,0,-39,7.6,{vehicle:true});asset('traffic-cone',20,0,39,.65);sign('RWY  18 / 36','AIRFIELD / AUTHORIZED PERSONNEL',-16,2.4,31,5.5,.95);
 // Helipad.
 at('heli');slab('Emergency response apron',0,0,45,41,.05,'pave');box('Helicopter landing slab',[0,.09,0],[15,.12,15],'#414a50');let ring=own('Helipad circular safety marking',new T.RingGeometry(5.2,5.42,64),mat('#f0eacf',.62,0),[0,.161,0],[-P/2,0,0],false);
 for(let s of [-1,1])box('H landing marking',[s*1.25,.165,0],[.38,.035,4.1],'#ffffe8',0,.63,0,false);box('H landing marking crossbar',[0,.168,0],[2.6,.035,.38],'#ffffe8',0,.64,0,false);for(let i=0;i<8;i++){let th=i*P/4;box('Helipad perimeter light',[6.8*Math.cos(th),.18,6.8*Math.sin(th)],[.24,.12,.24],'#ffe2a2',0,.42,.12,false,'#ffc96b')}
 building(0,-15,18,8,5.5,'RESCUE FLIGHT');rotors.push(asset('utility-helicopter',0,.15,0,14,{lod:'lod1',vehicle:true,yaw:P/2}));asset('ambulance',-12,0,8,6.6,{vehicle:true,yaw:P});rotors.push(asset('light-helicopter',13,0,-9,8.7,{vehicle:true,yaw:P,lod:'lod1'}));for(let x of [-18,18])lamp(x,13,5);
 // Bus depot.
 at('bus');slab('Regional coach depot',0,0,57,57,.05,'asphalt');building(-12,-22,29,9,6.6,'COACH TERMINAL');stationRoof(-14,0,10,31,4.8);
 for(let z of [-10,0,10]){box('Raised passenger island',[-14,.19,z],[7.6,.26,8.9],'#c4c9c4');asset('glass-bus-shelter',-16,.32,z,4.7,{yaw:P/2,lod:'lod1'});asset('bus-stop',-10,.32,z,2.8);sign('BAY '+(z+10)/10,'REGIONAL / CITY SERVICE',-10,2.6,z,2.8,.65,P/2)}
 for(let x of [-6,2,10]){box('Bus bay white painted lines',[x-.9,.075,5],[.11,.027,33],'#e9e6d6',0,.7,0,false);box('Bus berth stop line',[x,.078,-11],[4.2,.025,.14],'#ebebdf',0,.7,0,false);}
 asset('city-bus',-6,0,4,11.8,{vehicle:true,lod:'lod1'});asset('non-step-city-bus',2,0,-4,12.2,{vehicle:true,lod:'lod1',yaw:P});
 let bus=asset('city-bus',17,0,5,11.7,{lod:'lod1',vehicle:true});shuttle(bus,[17,.05,-14],[17,.05,17],27,.2,true);
 for(let z of [-16,16])lamp(23,z);asset('traffic-light',21,0,-25,3.8);actor('rstyle-bacon-npc',-11,.32,10,P/2);actor('rstyle-classic-red',-11,.32,0,0);
 // Taxi rank and public boulevard.
 at('street');road(0,0,13,55);for(let side of [-1,1]){slab('Paved urban sidewalk',side*9.5,0,6,55,.12,'pave');box('Raised curb',[side*6.65,.11,0],[.18,.23,55],'#b9c3c2');for(let z of [-19,-4,13,23]){lamp(side*10.7,z);tree(side*11.9,z,4.3)}}
 for(let side of [-1,1]){for(let z of [-17,0,17])building(side*18,z,10.5,13,6.5+r()*2.5,side===1?'TRANSIT CAFE':'CITY SERVICES')}
 for(let s of [-1,1])for(let x=-5.5;x<6;x+=.85)box('Zebra crossing stripe',[x,.092,s*19],[.50,.025,3.0],'#f7f4e7',0,.75,0,false);
 for(let z of [-11,-4,3])asset('yellow-taxi',-4.4,0,z,4.7,{vehicle:true,lod:'lod1',yaw:P});
 let taxi=asset('city-taxi',3.6,0,-1,4.7,{vehicle:true,lod:'lod1'});shuttle(taxi,[3.6,.05,-14],[3.6,.05,14],24,.35,true);
 asset('traffic-light',-6.5,0,18,3.8,{yaw:P/2});asset('pedestrian-crossing-sign',6.6,0,-18,2.8);asset('parking-sign',-7.5,0,-8,2.7);asset('glass-bus-shelter',9.5,.13,10,4.7,{yaw:P/2});
 sign('TAXI RANK','PICK UP / DROP OFF',-8.8,2.4,8,3.1,.65,P/2);actor('rstyle-street-avatar',9.3,.13,6,P);actor('rstyle-classic-builder',-9,.13,3,0);
 // Surface tram corridor and overhead wire.
 at('tram');slab('Tram carriageway',0,0,18,58,.05);rails(-2.3,0,57,.065);rails(2.3,0,57,.065);for(let x of [-6.6,6.6]){slab('Accessible boarding platform',x,0,3.4,34,.18,'pave');box('Raised rail platform tactile edge',[x+(x<0?1.45:-1.45),.202,0],[.18,.032,33.6],'#edc857');stationRoof(x,4,3.4,18,3.85,.2);}
 for(let z=-25;z<28;z+=10){cyl('Overhead tram catenary mast',[5.1,2.85,z],.085,5.7,'#71818c');beam('Overhead wire support',[-3.1,5.45,z],[5.1,5.6,z],.055,'#879a9b')}
 for(let x of [-2.3,2.3])beam('Continuous overhead trolley wire',[x,5.35,-28],[x,5.35,28],.034,'#4c5455');
 let tram=asset('tram',-2.3,.28,-1,25,{vehicle:true,lod:'lod1'});shuttle(tram,[-2.3,.28,-9],[-2.3,.28,9],26,.1);sign('TRAM  T2','MARINA / STATION / TERMINAL',-6.5,2.65,9,3.4,.68);asset('metro-platform-bench',6.4,.2,5,2.4,{yaw:P/2});
 // Freight logistics park with connected service access, rail spur and loading bays.
 at('freight');slab('Intermodal warehouse apron',0,0,70,66,.06);building(-8,-22,36,16,9,'MERIDIAN CARGO');
 for(let x of [-20,-13,-6,1,8]){box('Recessed roller loading door',[x,2.3,-13.92],[5.0,4.2,.16],'#505e65');for(let y=.6;y<4.1;y+=.3)box('Roller shutter panel seam',[x,y,-13.8],[4.8,.035,.06],'#87949b');box('Dock bumper',[x,1,-13.65],[5,.36,.35],'#252d31');sign('DOCK '+Math.round((x+20)/7+1),'GOODS IN / DISPATCH',x,5,-13.75,4,.62)}
 for(let x of [-22,-8,8])for(let side of [-1,1])box('Truck bay guide',[x+side*1.9,.085,4],[.12,.028,20],'#f0c658',0,.7,0,false);
 asset('semi-truck',-20,0,0,18,{vehicle:true,lod:'lod1',yaw:P});asset('semi-truck',-6,0,0,19,{vehicle:true,lod:'lod1',yaw:P});
 asset('container-stack-40-ft-two-high',21,0,-18,12.4,{lod:'lod1',yaw:P/2});asset('container-stack-20-ft-three-high',21,0,-6,9.0,{yaw:P/2});asset('shipping-container-40ft',21,0,9,12.2,{yaw:P/2,lod:'lod1'});
 asset('forklift',9,0,10,3.3,{vehicle:true,yaw:P/2,lod:'lod1'});asset('wrapped-pallet-load',3,0,-10,1.1);asset('wrapped-pallet-load',6,0,-10,1.1);
 let truck=asset('cargo-hauler-van',-12,0,20,5.8,{vehicle:true,lod:'lod1',yaw:P/2});shuttle(truck,[-22,.05,23],[22,.05,23],28,.31,true);
 asset('container-yard-floodlight-mast',30,0,-23,12);asset('container-yard-floodlight-mast',-32,0,21,12);asset('road-barrier',7,0,27,3.4,{yaw:P/2});actor('rstyle-classic-builder',12,0,-6,P/2);
 // Seaport: real water, continuous quays and working small boat approach.
 at('ferry');const seaGeo=new T.PlaneGeometry(490,480);seaGeo.rotateX(-P/2);const seaMat=new T.MeshStandardMaterial({color:'#357d92',roughness:.26,metalness:.30,map:grass,bumpMap:grass,bumpScale:.16});seaMat.map=null;
 const ripple=texture('#8a9a9e',['#4c697c','#a8c5d0','#ccdce1','#7b9aab'],12000);ripple.repeat.set(110,140);seaMat.bumpMap=ripple;
 const sea=own('Sheltered harbour animated water',seaGeo,seaMat,[249,.025,197],[0,0,0],false);ctx.transitRipple=ripple;
 box('Concrete harbour quay pier',[-14,.31,0],[35,1.0,67],'#899596');slab('Terminal paved waterfront',-14,0,34.8,66.8,.83,'pave');
 building(-25,-14,13,18,6,'FERRY TERMINAL',true);for(let z=-28;z<34;z+=5){cyl('Mooring bollard',[3.2,1.02,z],.24,.45,'#596b72');box('Dock edge wheel stop',[2.65,.99,z],[.38,.32,1.85],'#c7af65')}
 for(let z of [-22,0,22]){lamp(-2,z,4.8,.84);asset('park-bench',-4,.83,z,2.0,{yaw:P/2})}
 const ferry=asset('car-ferry',16,-2.5,-1,56,{lod:'lod1',vehicle:true,yaw:0});box('Passenger boarding gangway',[5.7,1.04,13],[7.1,.42,2.7],'#8a9da5');for(let s of [-1,1])box('Gangway passenger safety railing',[5.7,1.77,13+s*1.25],[7,.11,.1],'#e1ded4');
 let boat=asset('rigid-inflatable-boat',32,.10,15,6.8,{vehicle:true,lod:'lod1'});shuttle(boat,[29,.10,-28],[29,.10,34],32,.26,true);
 asset('container-ship',105,-3.4,-18,104,{vehicle:true,yaw:P,lod:'lod2'});asset('tugboat',53,.06,25,14,{vehicle:true,lod:'lod1',yaw:P/2});sign('FERRY BERTH 01','BOARDING / VEHICLES KEEP LEFT',-6,3.1,20,5.5,.95);actor('rstyle-varsity-npc',-5,.85,13,0);
 // Micromobility hub. Separate travel lane and multiple actual bike/scooter meshes.
 at('cycle');slab('Transit garden plaza',0,0,44,48,.05,'pave');slab('Cycle path',0,0,3.7,47,.081);box('Cycle trail green surface',[0,.089,0],[3.5,.022,46],'#588978');for(let z=-20;z<24;z+=6)box('Cycle dashed separator',[0,.115,z],[.095,.02,2.2],'#e8f0e5',0,.8,0,false);
 building(-13,-9,11,12,4.8,'BICYCLE HUB');
 for(let z of [-12,-6,0,6,12])asset('bike-rack',-5,0,z,2,{yaw:P/2});
 const bikes=['city-bicycle','road-bicycle','cargo-bicycle','mountain-bicycle','step-through-shopping-bicycle'];for(let i=0;i<bikes.length;i++)asset(bikes[i],-5.2,0,-12+i*6,1.9,{yaw:P/2,lod:'lod1'});
 for(let i=0;i<6;i++)asset('electric-kick-scooter',6,0,-10+i*2.1,1.18,{yaw:P/2,lod:'lod1'});asset('delivery-scooter',11,0,10,2,{vehicle:true,lod:'lod1'});
 for(let side of [-1,1])for(let z of [-18,-1,18]){tree(side*17,z,6);lamp(side*12,z,4.0)}
 actor('rstyle-classic-green',-8,0,3,P/2);actor('rstyle-classic-blue',8,0,7,P);sign('MICROMOBILITY','RENT / REPAIR / CHARGE',3,2.8,17,4.5,.7);
 // Hill cableway: actual lower/upper station models, paired cable routes,
 // authored suspended cabins follow cable elevations without teleporting.
 at('cable');slab('Hillside visitor forecourt',0,15,38,29,.05,'pave');asset('chairlift-bottom-station',0,0,10,12.4,{lod:'lod1'});asset('chairlift-top-station',0,14,-41,12,{lod:'lod1'});
 const hill=new T.PlaneGeometry(68,71,38,42);hill.rotateX(-P/2);let hp=hill.attributes.position;for(let i=0;i<hp.count;i++){let xx=hp.getX(i),zz=hp.getZ(i)-16,rise=Math.max(0,Math.min(1,(5-zz)/46));hp.setY(i,rise*14*Math.exp(-Math.pow(xx/32,4))-.15)}hill.computeVertexNormals();own('Rising cable railway ridge',hill,mat('#87996f',.98,0),[0,0,-16],[0,0,0],false);
 const poles=[[0,0,5],[0,4,-11],[0,9,-25],[0,14,-41]],height=8.5;const cp=[...poles.map(q=>V(ox+2.15,q[1]+height,oz+q[2])),...poles.slice().reverse().map(q=>V(ox-2.15,q[1]+height,oz+q[2]))];cp.push(cp[0].clone());const routeLength=cp.slice(1).map((q,i)=>q.distanceTo(cp[i]));const routeSum=routeLength.reduce((a,b)=>a+b,0);
 for(let i=0;i<poles.length;i++){let [x,y,z]=poles[i];cyl('Cableway steel pylon',[x,y+height*.5,z],.24,height,'#7a8c95');box('Cableway upper spreader beam',[x,y+height,z],[5.2,.22,.35],'#899ba1');for(let s of [-1,1])cyl('Cable sheave support',[s*2.4,y+height,z],.26,.45,'#4e626a')}
 for(let s of [-1,1])for(let i=1;i<poles.length;i++){let a=poles[i-1],b=poles[i];beam('Tensioned overhead cable',[s*2.15,a[1]+height,a[2]],[s*2.15,b[1]+height,b[2]],.055,'#46535a')}
 function cabin(side,phase){let g=new T.Group();g.name='Animated suspended cableway cabin';let frame=new T.Mesh(cubeGeo,mat('#b74139',.42,.18));frame.scale.set(1.8,.46,1.65);frame.position.y=-2.3;g.add(frame);let glass=new T.Mesh(cubeGeo,mat('#51798d',.22,.33));glass.scale.set(1.63,1.43,1.5);glass.position.y=-1.43;g.add(glass);let roof=new T.Mesh(cubeGeo,mat('#e0e4de',.57,.2));roof.scale.set(1.9,.19,1.76);roof.position.y=-.65;g.add(roof);let hanger=new T.Mesh(cylGeo,mat('#839296'));hanger.scale.set(.07,.65,.07);hanger.position.y=-.32;g.add(hanger);group.add(g);moving.push({o:g,cable:true,points:cp,routeLength,routeSum,seconds:44,phase})}
 cabin(1,0);cabin(1,.5);cabin(-1,.25);cabin(-1,.75);for(let z of [5,-41]){let y=z===5?8.5:22.5;beam('Cable return over terminal sheave',[-2.15,y,z],[2.15,y,z],.055,'#46535a')}sign('RIDGE CABLEWAY','SCENIC AERIAL LINE / GONDOLA',-7,3.1,16,4.8,.82);
 for(let x of [-18,18])for(let z of [13,23])tree(x,z,5.5);actor('rstyle-plaid-npc',-6,0,19,P);
 // Enclosed transit interiors with legible human-scale furniture and working baggage belt.
 function roomLight(x,y,z,color='#f4ead6',intensity=18,soft=false){const light=new T.PointLight(color,intensity,soft?13:22,2);light.position.set(ox+x,y,oz+z);group.add(light);box('Architectural recessed ceiling light',[x,y+.24,z],[2.4,.075,.34],soft?'#c0d1d1':'#f4edda',0,.5,.08,false,soft?null:'#eee0b9')}
 function insideFloor(x,z,w,d,y=.13){slab('Polished terminal floor',x,z,w,d,y,'pave');tiles(x,z,w,d,y+.011,1.45);}
 function queue(x,z,w,d,y=.14){for(let s of [-1,1])for(let zz=z-d*.5;zz<=z+d*.5;zz+=2){cyl('Queue stanchion',[x+s*w*.5,y+.49,zz],.035,.96,'#84969a');box('Queue strap',[x+s*w*.5,y+.79,zz+1],[.045,.055,1.95],'#32637e',0,.8,0,false)}}
 function display(x,y,z,w,title,line){sign(title,line,x,y,z,w,.85,0,'#8fd1ed');box('Display mounting back',[x,y,z-.11],[w+.12,.96,.14],'#333f47')}
 function luggage(x,z,c='#364858',y=.15){box('Passenger wheeled travel case',[x,y+.38,z],[.43,.76,.31],c,0,.79,.1);box('Luggage extended handle',[x,y+.85,z],[.17,.20,.045],'#92999a');for(let s of [-1,1])box('Suitcase caster',[x+s*.16,y+.06,z],[.10,.14,.12],'#30363b')}
 let beltObjects=[];
 at('airport');insideFloor(0,-4.6,44.2,23.6,.14);
 // Tall check-in hall with counters and real retail assets. Separate baggage and lounge by open-ended acoustic partitions.
 for(let x of [-16,-8,0,8,16]){box('Terminal interior structural pillar',[x,3.85,-2.0],[.36,7.3,.36],'#a8b9be');roomLight(x,6.8,2.0);roomLight(x,6.8,-11.3)}
 for(let x=-18;x<=1;x+=4.1){asset('checkout-counter',x,.15,-5,2.8,{lod:'lod1',yaw:P});asset('desktop-monitor',x,.98,-5.1,.45,{lod:'lod2'});display(x,3.6,-5.7,3.4,'CHECK IN','BAG DROP / ALL AIRLINES');queue(x,1.0,2.4,6.4);luggage(x+.8,1.8,x<0?'#344f62':'#86634f')}
 for(let x of [-17,-11,-5,1])asset('empty-mall-bench',x,.15,5.4,2.2,{lod:'lod1'});
 sign('CHECK IN / BAG DROP','DEPARTURES / GATES A01-A08',-7,4.8,3.7,8.5,1.05);actor('rstyle-varsity-npc',-12,.16,-.5,P);actor('rstyle-street-avatar',-6,.16,1.6,0);actor('rstyle-classic-green',-16,.16,-3.7,P);
 // Arrivals reclaim carousel and accessible pickup station.
 box('Baggage hall acoustic divider',[-3,2.0,-11],[.24,3.8,10.6],'#97aeb4');box('Baggage hall rear service panel',[-12,2.2,-15.75],[15.5,4.1,.15],'#b5c6c8');
 const centerX=-12.5,centerZ=-10.9;
 let carousel=new T.Shape();carousel.absellipse(0,0,4.7,2.5,0,P*2,false,0);let hole=new T.Path();hole.absellipse(0,0,2.8,.95,0,P*2,true,0);carousel.holes.push(hole);
 own('Oval baggage reclaim rubber conveyor',new T.ExtrudeGeometry(carousel,{depth:.21,bevelEnabled:false,curveSegments:40}),mat('#525d61',.72,.15),[centerX,.68,centerZ],[-P/2,0,0]);
 for(let n=0;n<55;n++){let a=n*2*P/55,xx=centerX+3.8*Math.cos(a),zz=centerZ+1.77*Math.sin(a);box('Carousel linked belt panel',[xx,.91,zz],[.48,.045,.62],'#687375',a,.81,0,false)}
 for(let j=0;j<7;j++){let o=new T.Mesh(new T.BoxGeometry(.50,.38,.32),mat(['#314e61','#784b49','#807755'][j%3]));o.name='Moving baggage suitcase';group.add(o);beltObjects.push({o,x:ox+centerX,z:oz+centerZ,phase:j/7})}
 display(centerX,3.5,-14.1,6.2,'BAGGAGE  04','ARRIVALS / NORTH TERMINAL');asset('blue-hand-trolley',-18,.15,-13,1.1,{lod:'lod1'});asset('empty-mall-bench',-19,.15,-7.8,2.1,{yaw:P/2,lod:'lod1'});actor('rstyle-classic-red',-18,.15,-9.0,P/2);
 // Departure lounge with actual furniture, charging, retail and gate podium.
 for(let x of [7.8,12.5,17.2])for(let z of [-10.5,-6.8,-3.2]){asset('empty-mall-bench',x,.15,z,2.8,{lod:'lod1',yaw:P/2});box('Lounge charging pedestal',[x+.1,.48,z+1.1],[.22,.72,.28],'#627c87');}
 asset('coffee-bar-counter',18,.15,-13,3.4,{lod:'lod1',yaw:P/2});asset('pastry-display-case',20,.15,-9,1.65,{lod:'lod1',yaw:P/2});asset('drink-vending-machine-blue',20,.15,0,1.1,{lod:'lod1',yaw:P/2});asset('checkout-counter',7,.15,-14,2.6,{lod:'lod1',yaw:P});display(9,3.65,-15,5.7,'GATE A04','BOARDING / REGIONAL EXPRESS');
 for(let x of [5,20])planter(x,3,.14);actor('rstyle-bacon-npc',15,.15,-4,P);actor('rstyle-classic-blue',6,.15,-12,P);
 sign('DEPARTURE LOUNGE','GATE A01-A08 / BOARDING',10,4.4,1.9,7.6,.95);
 // Railway concourse eastern annex, actual room shell with clear entrance side facing platforms.
 at('rail');building(18,20,17,19,5.4,'INTERCITY TICKET HALL',true);insideFloor(18,20,16.5,18.5,.14);
 for(let x of [13,18,23]){roomLight(x,4.5,20,'#e3edf0',6,true);asset('checkout-counter',x,.15,13.0,2.3,{lod:'lod1',yaw:P});asset('desktop-monitor',x,.97,13,.42);display(x,3.4,11.1,3.4,'TICKETS','INTERCITY / REGIONAL');queue(x,18.0,2.6,5);asset('empty-mall-bench',x,.15,26.0,2.8,{lod:'lod1'})}
 asset('drink-vending-machine-red',24,.15,22,1.0,{lod:'lod1',yaw:P/2});asset('ticket-gate-row',10.5,.15,22,3.0,{yaw:P/2,lod:'lod1'});actor('rstyle-classic-builder',16,.15,17,P);actor('rstyle-plaid-npc',23,.15,18.0,0);
 sign('INTERCITY DEPARTURES','PLATFORMS 01-02 / TRACK ACCESS',18,4.35,15,7.8,.8);
 for(let z of [13,17,22,27]){box('Rail concourse architectural ceiling rib',[18,5.08,z],[16.3,.24,.30],'#3e5561');for(let x of [10.0,26.0]){box('Rail concourse stone and timber wall panel',[x,1.2,z],[.15,2.30,3.65],'#8b9d9d');box('Rail concourse wood accent strip',[x,2.45,z],[.15,.22,3.65],'#a88e69')}}
 for(let z of [17,25]){asset('potted-houseplant',10.7,.15,z,.86,{fit:'height',lod:'lod2'});asset('potted-houseplant',25.4,.15,z,.86,{fit:'height',lod:'lod2'})}
 sign('PLATFORMS 01 / 02','ACCESS VIA TICKET GATES',10.25,3.35,20,4.2,.72,P/2);
 
 // Metro station entry concourse is contiguous with underground station.
 at('metro');box('Metro concourse tiled floor',[4.8,-7.04,35],[12.5,.18,15.4],'#c6d0ce');box('Metro concourse ceiling',[4.8,-2.44,35],[12.5,.26,15.4],'#758c96');for(let side of [-1,1])box('Metro concourse side wall',[4.8+side*6.1,-4.8,35],[.20,4.5,15.3],'#d1dedb');box('Metro concourse rear wall',[4.8,-4.8,42.5],[12.4,4.5,.2],'#c7d6d8');tiles(4.8,35,12,15,-6.92,1.7);
 ctx.transitTicketGate=asset('ticket-gate-row',4.5,-6.92,31.5,5.6,{lod:'lod1'});asset('checkout-counter',9,-6.92,39,2.6,{lod:'lod1',yaw:P/2});asset('metro-platform-end-stairs',-0.2,-6.92,40.9,5.5,{lod:'lod1'});for(let z of [33,38])roomLight(4.6,-2.87,z,'#e3ecf2',6,true);
 asset('metro-platform-bench',8.5,-6.92,34,2.5,{lod:'lod1',yaw:P/2});display(5,-3.6,28.5,6,'METRO M03','TICKETS / PLATFORM ACCESS');
 box('Metro interface opaque partition',[9.35,-4.8,28.25],[2.8,4.5,.18],'#9db3b9');
 for(let z of [31,36,41]){for(let x of [-1.2,10.8]){box('Metro teal glazed tile accent strip',[x,-5.3,z],[.13,.38,4.5],'#3b7287');box('Metro textured lower tile band',[x,-6.3,z],[.14,.49,4.5],'#6a8b94')}}
 sign('CITY METRO','M03 / FARE MAP / PLATFORM 02',10.65,-4.15,35.5,3.4,.75,-P/2);
 asset('metro-platform-bench',-0.6,-6.91,37,2.3,{yaw:P/2,lod:'lod1'});
 actor('rstyle-classic-green',8.7,-6.9,28.7,P);
 // Ferry waiting lounge in quay's actual hollow terminal.
 at('ferry');insideFloor(-25,-14,12.6,17.5,.90);for(let z of [-20,-14,-8]){roomLight(-24,5.1,z,'#e4edf0',5.5,true);asset('empty-mall-bench',-28.5,.92,z,2.25,{yaw:P/2,lod:'lod1'});asset('empty-mall-bench',-21.15,.92,z,2.25,{yaw:P/2,lod:'lod1'})}
 asset('checkout-counter',-25,.92,-21,2.45,{lod:'lod1',yaw:P});display(-25,3.9,-22,5.5,'FERRY BERTH 01','TICKETS / BOARDING PASSES');
 asset('coffee-bar-counter',-29.6,.92,-19.4,1.65,{yaw:P/2,lod:'lod1'});asset('drink-vending-machine-white',-20,.92,-20.7,1.1,{yaw:P/2,lod:'lod1'});actor('rstyle-silver-dancer',-21.9,.93,-15.2,P);
 for(let z of [-18,-11]){asset('leather-banquette-bench',-30.3,.92,z,1.45,{yaw:P/2,lod:'lod1'});asset('coffee-table',-28.5,.92,z,1.15,{lod:'lod1'});asset('potted-houseplant',-19.0,.92,z,.85,{fit:'height',lod:'lod2'})}
 for(let z of [-20,-14,-8]){for(let x of [-31.35,-18.65]){box('Ferry lounge wall timber accent',[x,1.5,z],[.1,1.05,5.4],'#9b805f');box('Ferry lounge wall slate accent',[x,2.19,z],[.11,.3,5.4],'#406879')};box('Maritime ceiling transverse beam',[-25,5.65,z],[12.6,.20,.33],'#415b65')}
 sign('WAITING LOUNGE','BOARDING INFORMATION / FERRY 01',-18.7,3.4,-12,4.9,.76,-P/2);sign('CAFE','COFFEE / SNACKS',-31.2,3.3,-18.0,3.4,.64,P/2);
 asset('city-litter-bin',-20,.92,-9.1,.85,{lod:'lod1'});painted('BOARDING',-25,-17,3.6,1.0,0,.95,'#7e9c9f');
 ctx.transitBelt=beltObjects;
 // Second cinematic pass: detailed surfaced plazas and signage, practical furniture and controlled safety boundaries.
 at('airport');walkway(0,12.9,5.5,26,.10);tiles(0,18,44,9,.108,1.8);
 for(let x of [-18,-9,4,13,20]){planter(x,12,.08);bollard(x,16,.08)}
 for(let x of [-18,-10,10,20]){painted('PICK UP',x,20.0,5,1.05,0,.132);box('Curbside yellow painted stopping stripe',[x,.10,18.0],[6,.026,.17],'#e4b849',0,.8,0,false)}
 asset('city-litter-bin',-7,.10,12,1.2);asset('city-litter-bin',16,.10,12,1.2);asset('blue-hand-trolley',-3,.10,10.8,1.1,{lod:'lod1'});asset('nested-shopping-trolley-row',2,.10,10.7,2.4,{yaw:P/2});
 // Airside: large concrete control joints, apron stand labels, equipment zones and terminal rear services.
 tiles(5,-26,65,37,.086,5.5);for(let x of [-18,4,25]){painted('A 0'+(x===-18?2:x===4?3:4),x,-12,3.3,1.35,0,.125,'#e5b948');box('Airside orange safety border',[x,.112,-10],[5.0,.035,.14],'#dc9955',0,.7,0,false)}
 for(let x of [-18,-13,-7]){box('Ground service utility cabinet',[x,1.05,-9.15],[1.6,1.9,.72],'#71868d');box('Cabinet vent grille',[x,1.45,-9.55],[1.1,.26,.065],'#37484f')}
 asset('wrapped-pallet-load',-23,.08,-10.0,1.5);asset('blue-hand-trolley',-20,.08,-10,1.2);asset('road-barrier',-16,.09,-8.8,2.2,{yaw:P/2});lamp(-24,-13,5.4);
 at('runway');tiles(43,19,12,17,.096,3.8);painted('18',0,37,7,4,0,.112);painted('36',0,-37,7,4,P,.112);
 for(let x of [-14,14])for(let z of [-40,40]){box('Runway edge distance board',[x,.55,z],[1.35,.9,.20],'#27363b');sign('RWY','18 / 36',x,.59,z+.11,1.2,.74)}
 slab('Taxiway shoulders',25,0,15,100,.047,'pave');for(let z=-45;z<=45;z+=7)for(let x of [19.2,30.8]){box('Taxiway blue marker',[x,.16,z],[.16,.14,.16],'#78b9e7',0,.35,.13,false,'#4c8fcf')}
 asset('temporary-mesh-fence-panel',-22,0,14,5.6,{yaw:P/2});asset('temporary-mesh-fence-panel',-22,0,19,5.6,{yaw:P/2});asset('road-barrier',33,.05,34,2.5,{yaw:P/2});
 at('heli');tiles(0,0,44,40,.071,4.3);for(let x of [-8,8])box('Ambulance apron safety strip',[x,.09,0],[.16,.032,28],'#e5b657',0,.73,0,false);
 painted('RESCUE',0,11,5,1.25,0,.11);painted('AUTHORIZED',0,14,5,1.1,0,.11);
 for(let x of [-17,-13,13,17])bollard(x,12);for(let i=0;i<6;i++)box('Helipad pedestrian crossing',[-15.2+i*.56,.114,6],[.31,.025,2.7],'#f4eee0',0,.7,0,false);
 planter(-15,-12,.06);planter(15,-12,.06);asset('city-litter-bin',17,0,-12,1.1);asset('road-barrier',-17,0,-6,2.4);asset('junction-cabinet',-8,0,-11.3,1.4);lamp(-10,13,5);lamp(10,13,5);
 at('bus');for(let x of [-6,2,10]){painted('BUS',x,14,2.6,1.7,0,.095);painted('STOP',x,18,3.15,1.4,0,.095);for(let side of [-1,1])box('Colored berth edge',[x+side*2.1,.093,3.5],[.13,.026,27.0],'#e4be55',0,.72,0,false)}
 walkway(-22,0,4.2,36,.12);for(let z of [-12,0,12]){planter(-24,z,.13);asset('city-litter-bin',-20,.12,z,1.1);asset('park-bench',-20.7,.12,z+3,2.2,{yaw:P/2})}
 for(let z of [-15,-5,5,15]){box('Depot tactile boarding strip',[-9.95,.348,z],[.26,.035,3.9],'#e0ba60',0,.7,0,false)}
 asset('parking-pay-station',-17,.32,14,1.3,{lod:'lod1'});lamp(11,24,4.6);lamp(-7,24,4.6);
 at('street');for(let side of [-1,1]){tiles(side*9.5,0,5.8,54,.138,1.45);for(let z of [-14,1,16]){planter(side*11.3,z,.14);asset('city-litter-bin',side*10.7,.14,z+3,.9)}for(let z=-24;z<25;z+=7)box('Yellow tactile curbside paving',[side*6.96,.147,z],[.48,.025,3.4],'#cfb263',0,.74,0,false)}
 painted('TAXI',-4.4,13,2.8,1.5,P,.107);painted('BUS',4.7,-10,2.6,1.4,0,.107);asset('newsstand-kiosk',-11,.13,16,2.6,{yaw:P/2,lod:'lod1'});asset('city-sidewalk-guard-fence-12-m',6.75,.13,-5,9.3,{yaw:P/2});
 at('cycle');tiles(-10,0,15.5,46,.075,1.8);tiles(10,0,15.5,46,.075,1.8);for(let side of [-1,1]){box('Protected cycleway low curb',[side*1.91,.14,0],[.15,.18,46],'#c7d0c4');for(let z of [-15,-3,9,20]){planter(side*12.1,z,.06);asset('park-bench',side*10,.07,z,2.1,{yaw:P/2});}}
 for(let z of [-16,0,16])painted('CYCLE',0,z,2.7,1.0,0,.132,'#e8f3e8');
 for(let z=-11;z<2;z+=2.1){box('E scooter marked parking slot',[6.1,.094,z],[1.08,.021,.06],'#e1c46b');box('Scooter parking stop stripe',[6.7,.095,z+.35],[.06,.024,.7],'#e1c46b')}
 asset('city-litter-bin',8,.05,14,1.0);asset('two-tier-bicycle-rack',-9,.05,-17,3.6,{lod:'lod1'});asset('junction-cabinet',10,.05,-12,1.6);asset('bike-rack',-7,.05,20,2.1);
 at('ferry');tiles(-14,0,34,66,.855,3.1);walkway(-12,8,5.5,45,.88);
 for(let z of [-22,-10,0,12,25]){planter(-9,z,.86);asset('city-litter-bin',-10,.86,z+2,1.0);asset('park-bench',-15,.86,z+4,2.1,{yaw:P/2})}
 for(let zz of [-21,1,26]){guard(2.7,zz,10,.84);for(let x of [-3,0])bollard(x,zz,.84)}
 for(let z of [-16,21]){box('Ferry waiting shelter floor',[-19,.98,z],[6.2,.25,4.2],'#9aa7a5');stationRoof(-19,z,6.4,4.5,3.4,1.05);asset('park-bench',-19,1.08,z,2.2,{yaw:P/2})}
 painted('BOARDING',-12,18,4.5,1.2,0,.92);painted('BERTH 01',-12,-6,4.9,1.3,0,.92);asset('road-barrier',-6,.84,25,2.6,{yaw:P/2});asset('junction-cabinet',-5,.84,-23,1.4);asset('blue-hand-trolley',-8,.85,13,1.1);
 // Illuminated metro platform avoids a black ceiling in an underground set.
 at('metro');for(let z of [-18,-4,10,23]){let li=new T.PointLight('#f3e4ca',13,10,2);li.position.set(ox+4.4,-2.9,oz+z);group.add(li)}
 for(let b of batches.values()){let m=new T.InstancedMesh(b.geo,b.m,b.items.length);m.name=b.name;m.castShadow=b.shadow;m.receiveShadow=true;b.items.forEach((x,i)=>m.setMatrixAt(i,x));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();b.group.add(m)}
 ctx.transitMotion=moving;ctx.transitRotors=rotors;update(ctx,0,0);
}
function update(ctx,t,dt){
 const T=ctx.THREE,axis=new T.Vector3(1,0,0),temp=new T.Quaternion();
 for(let m of ctx.transitMotion||[]){
  if(m.cable){let d=(((t/m.seconds+m.phase)%1+1)%1)*m.routeSum,i=0;for(;i<m.routeLength.length-1&&d>m.routeLength[i];i++)d-=m.routeLength[i];m.o.position.copy(m.points[i]).lerp(m.points[i+1],d/m.routeLength[i]);m.o.rotation.z=Math.sin(t*.6+m.phase*6)*.018;continue}
  const previous=m.o.position.clone();let u=((t/m.seconds+m.phase)%1+1)%1;
  if(m.curve){m.o.position.copy(m.curve.getPointAt(u));let tangent=m.curve.getTangentAt(u);m.o.rotation.y=Math.atan2(tangent.x,tangent.z)}else{
   let w=u<.5?u*2:2-u*2;w=w*w*(3-2*w);m.o.position.copy(m.a).lerp(m.b,w);
   if(m.orient){let delta=m.b.clone().sub(m.a);m.o.rotation.y=Math.atan2(delta.x,delta.z)+(u<.5?0:P)}
  }
  // Only rotate real named pivots verified in the local GLB node hierarchy.
  if(!m.wheels&&m.o.children.length){m.wheels=[];m.o.updateMatrixWorld(true);const axle=axis.clone().applyQuaternion(m.o.getWorldQuaternion(temp));m.o.traverse(n=>{if(/^wheel_(FL|FR|RL|RR)$|^wheelset_[0-9]+$/i.test(n.name)){n.getWorldQuaternion(temp);let sign=axis.clone().applyQuaternion(temp).dot(axle)<0?-1:1;let radius=n.name.startsWith('wheelset')?.36:.38;let child=n.children.find(q=>q.isMesh);if(child?.geometry){child.geometry.computeBoundingBox();let size=child.geometry.boundingBox.getSize(new T.Vector3());radius=Math.max(.12,Math.max(size.y,size.z)*.5)}m.wheels.push({n,sign,radius,base:n.quaternion.clone(),angle:0})}})}
  if(m.wheels?.length){let fwd=new T.Vector3(Math.sin(m.o.rotation.y),0,Math.cos(m.o.rotation.y));let travel=m.o.position.clone().sub(previous).dot(fwd);if(Math.abs(travel)<5)for(let wh of m.wheels){wh.angle+=travel*wh.sign/Math.max(.04,wh.radius*Math.abs(m.o.scale.x));wh.n.quaternion.copy(wh.base).multiply(new T.Quaternion().setFromAxisAngle(axis,wh.angle))}}
 }
 for(let h of ctx.transitRotors||[]){if(!h)continue;let main=h.getObjectByName('main_rotor'),tail=h.getObjectByName('tail_rotor');if(main)main.rotation.y=t*17;if(tail)tail.rotation.x=t*34}
 if(ctx.transitTicketGate?.children.length&&!ctx.transitTicketGate.userData.dimmed){ctx.transitTicketGate.userData.dimmed=true;ctx.transitTicketGate.traverse(o=>{if(!o.isMesh||!o.material)return;let fix=m=>{if(!m||!['panel_lit','ceiling','reader','go','stop'].includes(m.name))return m;let n=m.clone();n.emissiveIntensity=(m.name==='panel_lit'||m.name==='ceiling')?.10:.48;if(m.name==='panel_lit'){n.color.multiplyScalar(.56);n.emissive.multiplyScalar(.4)}return n};o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material)})}
 for(let b of ctx.transitBelt||[]){let a=(t*.12+b.phase)*P*2;b.o.position.set(b.x+3.75*Math.cos(a),1.11,b.z+1.76*Math.sin(a));b.o.rotation.y=-a}
 if(ctx.transitRipple){ctx.transitRipple.offset.x=t*.009;ctx.transitRipple.offset.y=t*.004}
}
export default {id:'meridian-interchange',title:'Meridian Interchange',description:'A complete connected regional transportation production district with intercity rail, subway, airport terminal, runway, helicopter landing, bus depot, taxi rank, tram, freight park, ferry terminal, cycling and a scenic aerial cableway.',genre:'Transportation / travel / urban logistics',sky:'day',environmentIntensity:.58,lighting:{sunColor:'#fff0d6',sunIntensity:2.85,hemiColor:'#d7eaff',hemiIntensity:1.25,groundColor:'#7b8970',exposure:1.04,fogColor:'#c3d4d9',fogNear:150,fogFar:610,sunPosition:[-85,100,65]},bounds:[-190,220,-164,236],zones,shots,groundHeight(x,z){if(Math.abs(x+115)<7&&Math.abs(z+18)<29)return -6.94;return 0},build,update};

