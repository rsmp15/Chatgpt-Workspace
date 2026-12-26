/** Frostfall Alps — original cinematic, connected winter valley production world. */
const P=Math.PI;
const L={village:[-34,25],lodge:[32,18],forest:[-82,-13],lake:[-6,70],lift:[54,-24],trail:[91,28],springs:[-67,64],summit:[22,-88]};
const zoneTitles={village:'Winter market & village',lodge:'Ski lodge and resort',forest:'Snowy woodland and wildlife',lake:'Frozen alpine lake',lift:'Ski lift and groomed slope',trail:'Snowmobile trail',springs:'Geothermal springs & waterfall',summit:'Mountain summit cabin'};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{let u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const rad=(x,z,cx,cz)=>Math.hypot(x-cx,z-cz);
function altitude(x,z){
 let h=-.16;let v=Math.sin(x*.089+z*.067)*.51+Math.cos(z*.132-x*.049)*.36;
 let mount=smooth(1,88,-z)*Math.exp(-Math.pow((x-47)/53,4))*36;
 let west=smooth(8,80,-z)*Math.exp(-Math.pow((x+89)/40,4))*13;
 let outside=smooth(90,160,Math.max(Math.abs(x),Math.abs(z)));let deep=outside*(18+17*Math.sin(x*.013+z*.009)**2+32*Math.cos(z*.013-x*.007)**2);
 const remote=smooth(76,133,Math.max(Math.abs(x),Math.abs(z)));
 let ridges=remote*(11*Math.pow(Math.abs(Math.sin(x*.042+z*.057+Math.sin(z*.031)*.9)),.38)+8*Math.pow(Math.abs(Math.sin(z*.064-x*.039)),.52)+4*Math.sin(x*.121+z*.143));
 h+=v+mount+west+deep+ridges;
 // Flat snowfield for the actual lake, village square, lodge and loading areas.
 for(let [cx,cz,r,level] of [[-34,25,22,0],[32,18,19,0],[-6,70,24,-.42],[-67,64,13,.04],[54,-24,9,5.9],[22,-88,11,35.85]]){
   let weight=1-smooth(r*.70,r,rad(x,z,cx,cz));h=h*(1-weight)+level*weight;
 }
 // The adjoining timber chalet and high refuge sit on graded building pads.
 let lodgePad=1-smooth(.76,1.08,Math.max(Math.abs(x-16)/16,Math.abs(z-33)/15));
 h=h*(1-lodgePad)-.22*lodgePad;
 let summitPad=1-smooth(.75,1.08,Math.max(Math.abs(x-19)/13,Math.abs(z+91)/11));
 h=h*(1-summitPad)+35.85*summitPad;
 return h;
}
const zones=Object.entries(L).map(([id,[x,z]])=>({id,title:zoneTitles[id],center:[x,altitude(x,z),z]}));
function shot(id,zone,title,description,p,t,fov=58){let [x,z]=L[zone];return {id,zone,title,description,position:[x+p[0],altitude(x+p[0],z+p[2])+p[1],z+p[2]],target:[x+t[0],altitude(x+t[0],z+t[2])+t[1],z+t[2]],fov}}
const shots=[
 shot('market','village','Winter market | village square','Snow-capped wooden stalls, festive tree, lantern garlands, warm chalet windows and village life.',[2,2.65,19],[0,2.8,-4],57),
 shot('lodge','lodge','Ski lodge | arrival terrace','Warm alpine ski lodge with timber veranda, ski rack, sleds and mountains behind.',[17,3.2,19],[0,3.7,-5],59),
 shot('forest','forest','Pine forest | winter wildlife','Snowy spruce, reindeer, hare, woodland trail and a Nordic log bridge.',[1,2.2,18],[0,1.8,-12],56),
 shot('ice','lake','Frozen lake | skating rink','Reflective ice, scored skate marks, warm rink lanterns, benches and skating figures.',[5.4,2.55,20],[1,1.15,-3],58),
 shot('slope','lift','Ski slope | cableway','Groomed slope, parallel chairlift cable, actual chairs and gondolas, safety flags and snow guns.',[15,3.4,13],[0,5.5,-23],61),
 shot('snowmobile','trail','Snowmobile trail | mountain route','Packed snow trail, snowmobile shuttles, slushy banks, markers and forest.',[4.5,1.95,21],[1,1.3,7],56),
 shot('springs','springs','Thermal springs | frozen waterfall','Steaming turquoise pool, sculptural icefall, snowy boulders and wooden boardwalk.',[3.4,2.85,15.5],[0,2.1,-4],55),
 shot('summit','summit','Summit cabin | lookout','High ski cabin, viewing deck, summit cairn, warm lanterns and broad mountain panorama.',[12,3.7,12],[-3,2.6,-5],60),
 shot('lodge-lounge','lodge','Lodge | fireplace lounge','Furnished timber chalet annex with fireplace, sofas, rugs, warm lamps and mountain-facing windows.',[-16,2.0,20],[-16,1.8,10],59),
 shot('lodge-dining','lodge','Lodge | alpine dining room','Restaurant tables, chairs, timber rafters, fireplace views and service counter.',[-11.25,2.15,13.5],[-8.7,1.6,21],57),
 shot('ski-equipment','lodge','Lodge | ski equipment room','Indoor ski racks, benches, boots and rental service counter.',[-22,2.1,8],[-14,1.8,8],57),
 shot('market-shop','village','Village | festive shop interior','Enclosed warm winter gift shop with merchandise, festive lights and checkout.',[13,1.9,2.7],[13,1.55,-1.9],57),
 shot('summit-interior','summit','Summit | cabin refuge interior','Warm furnished timber refuge with stove, bunks, rugs and emergency equipment.',[-3,1.85,0],[-3,1.45,-5.1],59),
 {id:'aerial',zone:'all',title:'Frostfall Alps | valley aerial',description:'Whole connected snowy valley with lift corridor, resort, forest, lake and villages in mountain foothills.',position:[78,100,78],target:[0,8,2],fov:46}
];
function build(ctx){
 const T=ctx.THREE,V=(...a)=>new T.Vector3(...a),r=ctx.rand,matCache=new Map(),batches=new Map(),dummy=new T.Object3D();const groups={};
 for(let z of ['common',...Object.keys(L)]){let g=new T.Group();g.name='Frostfall / '+z;groups[z]=g;ctx.add(g,z)}
 let zone='common',group=groups.common,ox=0,oz=0;
 function at(id){zone=id;group=groups[id];[ox,oz]=L[id]||[0,0]}
 const boxG=new T.BoxGeometry(1,1,1),coneG=new T.ConeGeometry(1,1,8),cylG=new T.CylinderGeometry(1,1,1,10),sphereG=new T.SphereGeometry(1,9,6);
 function mat(c,rough=.83,metal=.04,em=null){let k=[c,rough,metal,em].join('/');if(!matCache.has(k))matCache.set(k,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(em?{emissive:em,emissiveIntensity:1.7}:{})}));return matCache.get(k)}
 function mesh(name,g,m,x,y,z,rotation=[0,0,0],shadow=true){let o=new T.Mesh(g,m);o.name=name;o.position.set(x+ox,y,z+oz);o.rotation.set(...rotation);o.castShadow=shadow;o.receiveShadow=true;group.add(o);return o}
 function put(name,g,c,x,y,z,s,rot=0,rough=.83,metal=.04,shadow=true,em=null){let m=mat(c,rough,metal,em),k=[zone,g.uuid,m.uuid,shadow].join('/'),b=batches.get(k);if(!b){b={g,m,group,name,shadow,items:[]};batches.set(k,b)}dummy.position.set(x+ox,y,z+oz);dummy.rotation.set(0,rot,0);dummy.scale.set(...s);dummy.updateMatrix();b.items.push(dummy.matrix.clone())}
 const box=(n,x,y,z,w,h,d,c,rot=0,rough=.83,metal=.04,shadow=true,em=null)=>put(n,boxG,c,x,y,z,[w,h,d],rot,rough,metal,shadow,em);
 function cylinder(n,x,y,z,rad,h,c){put(n,cylG,c,x,y,z,[rad,h,rad],0,.72,.08)}
 function localY(x,z){return altitude(x+ox,z+oz)}
 function asset(slug,x,z,size,opt={}){return ctx.asset(slug,x+ox,opt.y??localY(x,z),z+oz,{size,fit:'span',lod:'lod2',zone,shadow:true,...opt})}
 function actor(id,x,z,yaw=0,clip='Idle',level=null){return ctx.actor?.(id,x+ox,level??localY(x,z),z+oz,{zone,clip,yaw})}
 function canvas(w,h,paint){let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 const snowTex=canvas(512,512,(q,W,H)=>{q.fillStyle='#e1eaf0';q.fillRect(0,0,W,H);for(let i=0;i<25000;i++){q.fillStyle=['#c9d7e2','#f9fbfc','#d1dfe9','#b9c9d6'][Math.floor(r()*4)];q.fillRect(r()*W,r()*H,.25+r()*1.9,.25+r()*1.9)}});snowTex.wrapS=snowTex.wrapT=T.RepeatWrapping;snowTex.repeat.set(115,115);
 const terrainG=new T.PlaneGeometry(820,820,205,205);terrainG.rotateX(-P/2);let a=terrainG.attributes.position,colors=[],white=new T.Color('#f1f6fb'),shade=new T.Color('#bacad8'),stone=new T.Color('#798b98');
 for(let i=0;i<a.count;i++){let x=a.getX(i),z=a.getZ(i),h=altitude(x,z);a.setY(i,h);let m=white.clone().lerp(shade,(.5+.5*Math.sin(x*.074+z*.06)*Math.cos(z*.11-x*.04))*.34);let slope=Math.abs(altitude(x+2,z)-altitude(x-2,z))/4+Math.abs(altitude(x,z+2)-altitude(x,z-2))/4;m.lerp(stone,smooth(.42,1.4,slope)*.37);colors.push(m.r,m.g,m.b)}terrainG.setAttribute('color',new T.Float32BufferAttribute(colors,3));terrainG.computeVertexNormals();
 mesh('Continuous 820m winter landscape',terrainG,new T.MeshStandardMaterial({map:snowTex,bumpMap:snowTex,bumpScale:.035,vertexColors:true,roughness:.98}),0,0,0,[0,0,0],false);
 // Outer snowy mountains with nonperiodic ridge crest; full 1.6km terrain backing.
 let outerG=new T.PlaneGeometry(1600,1600,88,88);outerG.rotateX(-P/2);let op=outerG.attributes.position,oc=[];for(let i=0;i<op.count;i++){let x=op.getX(i),z=op.getZ(i),d=Math.max(Math.abs(x),Math.abs(z)),f=smooth(405,470,d),n=44+105*Math.pow(Math.abs(Math.sin(x*.007+z*.011)),.47)+76*Math.pow(Math.abs(Math.sin(z*.013-x*.005)),.55)+15*Math.sin(x*.039+z*.027);op.setY(i,-.4+f*n);let c=white.clone().lerp(shade,.26+f*.34);oc.push(c.r,c.g,c.b)}outerG.setAttribute('color',new T.Float32BufferAttribute(oc,3));outerG.computeVertexNormals();mesh('Unbroken distant mountain horizon',outerG,new T.MeshStandardMaterial({color:'#dbe7ef',vertexColors:true,roughness:1}),0,0,0,[0,0,0],false);
 const snowClumpG=new T.SphereGeometry(1,7,4);const foliageTemplates=Array.from({length:4},(_,k)=>{let g=new T.ConeGeometry(1,1,10,3,true),a=g.attributes.position;for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i),ang=Math.atan2(z,x),f=1+.14*Math.sin(ang*(k+3)+y*5+k)+.13*Math.cos(ang*5+y*4);a.setXYZ(i,x*f,y+.035*Math.sin(ang*4+k),z*f)}g.computeVertexNormals();return g});
 function snowTree(x,z,h){let y=localY(x,z),u=(Math.sin((x+ox)*12.9898+(z+oz)*78.233)*43758.5453)%1;u=Math.abs(u);let tiers=4+(u>.62?1:0),yaw=u*P*2;
 cylinder('Snow pine trunk',x,y+h*.23,z,.10+h*.006,h*.46,'#69584d');
 for(let j=0;j<tiers;j++){let f=j/tiers,wh=h*(.26-.17*f)*(.86+.28*Math.sin(u*9+j*2.4)**2),hh=h*(.37-.10*f),yy=y+h*(.31+j*.62/(tiers-1)),tw=yaw+j*.82,dx=Math.cos(tw)*h*.014,dz=Math.sin(tw)*h*.014;
 put('Irregular instanced alpine spruce bough',foliageTemplates[(j+Math.floor(u*4))%4],['#325f58','#466f60','#567a66','#52796d'][j%4],x+dx,yy,z+dz,[wh,hh,wh*(.78+.30*u)],tw,.94,0);
 for(let k=0;k<3;k++){let a=tw+k*2.094,rr=wh*(.42+.16*Math.sin(j+k+u*4)**2),cx=x+Math.cos(a)*rr,cz=z+Math.sin(a)*rr,py=yy+hh*(.08+.12*Math.cos(k+j));
 put('Asymmetric soft snow on pine branch',snowClumpG,k===1?'#d7e7ee':'#e7f0f4',cx,py,cz,[wh*.60,hh*.16,wh*.35],a,.96,0)}
 }
 put('Snow dusted alpine treetop',foliageTemplates[1],'#dae9f1',x,y+h*.92,z,[h*.078,h*.22,h*.072],yaw,.96,0)}
 
 function lamp(x,z,h=3.3,y=localY(x,z)){cylinder('Winter lamp pole',x,y+h*.5,z,.065,h,'#4d606e');box('Warm glowing lantern',x,y+h-.13,z,.36,.43,.36,'#ffe0a0',0,.31,.12,false,'#dca66a');box('Lantern cap',x,y+h+.15,z,.48,.09,.48,'#344e5d');}
 function fence(x1,z1,x2,z2){let length=Math.hypot(x2-x1,z2-z1),n=Math.ceil(length/2.25),yaw=Math.atan2(x2-x1,z2-z1);for(let i=0;i<=n;i++){let u=i/n,x=x1+(x2-x1)*u,z=z1+(z2-z1)*u,y=localY(x,z);box('Snow covered timber fence post',x,y+.45,z,.15,.94,.15,'#806b56');box('Fence post snowy cap',x,y+.94,z,.21,.10,.21,'#e5eef6');if(i<n){let w=(i+.5)/n,xx=x1+(x2-x1)*w,zz=z1+(z2-z1)*w,yy=localY(xx,zz);for(let h of [.27,.65])box('Timber horizontal fence rail',xx,yy+h,zz,.12,.13,length/n+.03,'#8b7359',yaw)}}}
 function sign(top,sub,x,y,z,w,h,yaw=0){let tx=canvas(640,192,(g,W,H)=>{g.fillStyle='#35586a';g.fillRect(0,0,W,H);g.fillStyle='#e8c68b';g.fillRect(0,0,12,H);g.fillStyle='#fff4de';g.font='bold 48px Arial';g.fillText(top,29,75,W-49);g.font='27px Arial';g.fillText(sub,29,137,W-49)});return mesh('Alpine wayfinding / '+top,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}),x,y,z,[0,yaw,0],false)}
 function ribbon(name,pts,width,color,yOffset=.06){let curve=new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,localY(x,z),z))),samples=curve.getSpacedPoints(180),ps=[],uv=[],ix=[];for(let i=0;i<samples.length;i++){const q=samples[i],t=curve.getTangentAt(i/180),n=V(-t.z,0,t.x).normalize();for(let s of [-1,1]){let p=q.clone().addScaledVector(n,width*.5*s);ps.push(p.x,localY(p.x,p.z)+yOffset,p.z);uv.push(s===-1?0:1,i/8)}if(i<180){let j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){let idx=g.index.array;for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.index.needsUpdate=true;g.computeVertexNormals()}mesh(name,g,mat(color,.95,0),0,0,0,[0,0,0],false);return curve}
 function cabin(x,z,w,d,h,name,hollow=false){let y=localY(x,z);if(hollow){box('Cabin raised wooden floor',x,y+.05,z,w,.18,d,'#a88d6e');box('Cabin timber ceiling',x,y+h-.12,z,w,.24,d,'#97765b');for(let side of [-1,1]){box('Cabin timber side wall',x+side*(w*.5-.13),y+h*.5,z,.25,h,d,'#9b7c5a');box('Cabin timber back/front lower wall',x,y+.52,z+side*(d*.5-.09),w,1.05,.18,'#82664c');box('Cabin timber back/front upper wall',x,y+h-.5,z+side*(d*.5-.09),w,1.0,.18,'#9b7c5a');for(let xx=x-w/2+.95;xx<x+w/2-.4;xx+=1.8){mesh('Transparent alpine window glazing',new T.PlaneGeometry(1.36,1.38),new T.MeshStandardMaterial({color:'#a8ccdb',roughness:.25,transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide}),xx,y+h*.55,z+side*(d*.5-.10),[0,0,0],false);box('Window timber mullion',xx-.75,y+h*.55,z+side*(d*.5-.13),.15,h*.64,.10,'#6a503d')}}}else box('Alpine timber cabin',x,y+h*.5,z,w,h,d,'#896949');for(let yy=.3;yy<h;yy+=.3)box('Wooden horizontal siding',x,y+yy,z+d*.5+.024,w+.035,.034,.055,'#6f563e');for(let xx=x-w/2+1;xx<x+w/2-.4;xx+=1.8){if(!hollow)box('Warm cabin glazed window',xx,y+h*.57,z+d/2+.061,1.15,1.35,.11,'#f2bd69',0,.35,.04,false,'#e4ad5b');box('Window snow sill',xx,y+h*.57-.69,z+d/2+.12,1.3,.14,.32,'#e5eaf0')}
 let roof=new T.ConeGeometry(1,1,4);roof.rotateY(P/4);let m=mesh('Alpine snow-loaded roof',roof,mat('#e4edf4',.93),x,y+h+(hollow?1.25:.77),z,[0,0,0]);m.scale.set(w*.83,2.1,d*.83);let chimney=box('Cottage stone chimney',x+w*.23,y+h+1.2,z-.7,.52,1.65,.53,'#737c82');if(name)sign(name,'FROSTFALL ALPS',x,y+h-.38,z+d/2+.095,w*.58,.65)}
 function globe(x,y,z,size=.1,c='#ffc991'){put('Festive illuminated bauble',sphereG,c,x,y,z,[size,size,size],0,.33,.04,false,c)}
 // Shared decorated valley landscape.
 at('common');ribbon('Valley snow packed access road',[[-110,30],[-65,25],[-34,25],[1,25],[32,18],[65,25],[97,28],[125,33]],4.8,'#b4c1c8',.12);
 ribbon('Frozen lake pedestrian access',[[-34,28],[-25,49],[-10,52],[-6,51]],2.3,'#c4d1d8',.12);ribbon('Forest entrance walking trail',[[-34,25],[-48,11],[-70,0],[-82,-13]],2.4,'#c1cfd9',.12);
 for(let i=0;i<380;i++){let x=(r()-.5)*340,z=(r()-.5)*300,skip=Object.entries(L).some(([id,[cx,cz]])=>rad(x,z,cx,cz)<(id==='forest'?20:id==='lake'?28:24));if(!skip&&!(x>30&&x<72&&z<10&&z>-99))snowTree(x,z,5+r()*7)}
 // Angular stratified snow-covered rock terraces along ridge shoulders, not on paths or settlements.
 for(let j=0;j<26;j++){let theta=j/26*P*2,x=125*Math.cos(theta),z=115*Math.sin(theta);if(z>65&&Math.abs(x)<89)continue;let y=localY(x,z),scale=3.4+3.2*Math.sin(j*1.73)**2;
 asset('rock-outcrop',x,z,scale*2.1,{yaw:theta+.32,lod:'lod2'});for(let k=0;k<3;k++){let dx=(k-1)*scale*.48,dz=Math.sin(j+k)*scale*.28;put('Uneven mountain snow shelf',sphereG,'#e6eef4',x+dx,y+scale*.44+k*.14,z+dz,[scale*.63,.30+scale*.12,scale*.48],theta+k*.53,.96,0)}
 }
 // Winter market: original timber village silhouettes, real stalls and festive furnishing.
 at('village');ribbon('Market pedestrian packed snow aisle',[[0,22],[0,11],[0,-2],[0,-17]],7,'#c9d5dd',.10);
 for(let x of [-13,13])for(let z of [-14,0,13]){cabin(x,z,8.4,7,4.25,x<0?'WINTER COTTAGE':'ALPINE INN',x===13&&z===0);lamp(x*.69,z+3);asset('firewood-stack',x-3,z+4,1.7)}
 for(let side of [-1,1])for(let z of [-6,4,14])asset('christmas-market-chalet',side*5.7,z,4.4,{lod:'lod1',yaw:side>0?-P/2:P/2});
 asset('christmas-tree',0,-10,6.5,{lod:'lod1'});for(let j=0;j<28;j++){let a=j*2.399,y=1.1+(j%7)*.56,rr=(6-y)*.24;globe(rr*Math.cos(a),y,-10+rr*Math.sin(a),.11,j%3?'#ffca84':'#cd6550')}
 for(let z of [-5,6,16]){for(let side of [-1,1])cylinder('Festoon timber pole',side*3.5,2.2,z,.075,4.4,'#745e49');for(let j=0;j<21;j++){let x=-3.5+j*.35,y=4.2-.65*Math.sin(j/20*P);globe(x,y,z,.07,j%4?'#ffd28d':'#e87659')}}
 asset('snowman',3,18,1.6,{lod:'lod1'});asset('sleigh',-3,-14,3.5,{lod:'lod1',yaw:P/2});asset('park-bench',7,-10,2.1,{yaw:P/2});sign('WINTER MARKET','HANDCRAFTS / WARM DRINKS',0,4.7,20,5.3,.88);
 actor('rstyle-plaid-npc',-2.4,6,P);actor('rstyle-varsity-npc',2.1,1,0);actor('rstyle-classic-red',-2.6,-8,P/2);
 // Actual ski lodge, snow gear and mountain terrace.
 at('lodge');asset('ski-lodge',-4,-4,28,{lod:'lod1',yaw:P/2});
 let y=localY(7,10);box('Raised cedar veranda',7,y+.17,10,19,.32,8.5,'#957d62');for(let x=-1;x<16;x+=.45)box('Veranda timber deck seams',x,y+.346,10,.034,.018,8.5,'#6f6253');
 fence(-2,14,16,14);asset('loaded-ski-rack',9,9,2,{lod:'lod1',y:y+.35});asset('loaded-ski-rack',14,9,2,{lod:'lod1',y:y+.35});
 for(let z of [4,6,8])asset('skis-in-snow',16,z,1.65,{lod:'lod1',yaw:P/4});
 asset('snowmobile',17,-5,3.3,{vehicle:true,lod:'lod1'});asset('snow-groomer',19,-13,8.8,{vehicle:true,lod:'lod1',yaw:P/4});asset('kicksled',10,14,1.8,{lod:'lod1'});
 for(let x of [6,15])lamp(x,10,3.4,y+.35);for(let x of [-14,19])snowTree(x,5,8.6);
 sign('FROSTFALL LODGE','SKI RENTAL / LIFT PASSES',6,y+2.4,15,5,.78);actor('rstyle-classic-blue',7,12,P,'Idle',y+.33);actor('rstyle-street-avatar',14,13,0,'Idle',y+.33);
 // Snow woodland with actual wildlife, local pine/spruce and log crossing.
 at('forest');ribbon('Woodland winter walking trail',[[1,25],[-2,12],[0,2],[4,-8],[2,-20]],2.1,'#bfcfd8',.10);
 for(let z=-27;z<28;z+=6)for(let s of [-1,1]){let x=s*(9+r()*8);asset(r()>.5?'snowy-pine':'snowy-spruce',x,z,5.5+r()*2.8,{fit:'height',lod:'lod2',yaw:r()*P*2});snowTree(x-s*3.5,z+2,6+r()*3)}
 for(let x of [-3,3])snowTree(x,-25,8.5);
 asset('reindeer',-4,-8,2.0,{fit:'height',lod:'lod1',yaw:P/3});asset('reindeer',-6,-14,1.85,{fit:'height',lod:'lod1',yaw:P/2});asset('roe-deer',6,-7,1.15,{fit:'height',lod:'lod1',yaw:-P/3});asset('mountain-hare',2.8,2,.46,{fit:'height',lod:'lod1',yaw:P});
 asset('fallen-log',7,7,5.7,{yaw:P/2});asset('snowy-boulder',-4,7,1.6);asset('snowy-boulder',5,-3,1.9);asset('snowy-boulder',3,17,1.1);
 fence(-4,16,-4,23);lamp(4,16,2.7);sign('PINEWOOD TRAIL','QUIET WILDLIFE CORRIDOR',-4,localY(-4,20)+2.2,20,3.5,.65,P/8);
 // Lake: packed rink edge, transparent ice surface, hand-laid skate traces.
 at('lake');const iceTex=canvas(768,768,(g,W,H)=>{g.fillStyle='#a9d0dc';g.fillRect(0,0,W,H);for(let i=0;i<11000;i++){g.fillStyle=['rgba(230,245,247,.18)','rgba(105,149,178,.17)','rgba(200,230,243,.22)'][Math.floor(r()*3)];g.fillRect(r()*W,r()*H,.5+r()*3,.5+r()*3)}});
 let iceM=new T.MeshStandardMaterial({map:iceTex,bumpMap:iceTex,bumpScale:.028,color:'#c5e7f1',roughness:.19,metalness:.25});let poly=new T.CircleGeometry(1,84);poly.rotateX(-P/2);let ice=mesh('Reflective oval frozen alpine lake',poly,iceM,0,.21,0,[0,0,0],false);ice.scale.set(20,1,17);
 for(let j=0;j<30;j++){let pts=[];let cx=(r()-.5)*17,cz=(r()-.5)*14,rx=1+r()*6,rz=1+r()*4;for(let i=0;i<29;i++){let t=i/28*P*(1.1+r()*.1),x=cx+rx*Math.cos(t),z=cz+rz*Math.sin(t);if((x/19)**2+(z/16)**2<.93)pts.push(V(x,.225,z))}if(pts.length>2){let g=new T.BufferGeometry().setFromPoints(pts);let line=new T.Line(g,new T.LineBasicMaterial({color:'#e5eef4',opacity:.50,transparent:true}));line.position.set(ox,0,oz);group.add(line)}}
 for(let i=0;i<18;i++){let t=i/18*2*P,x=20.5*Math.cos(t),z=17.5*Math.sin(t);asset('snowbank',x,z,3.6,{yaw:-t});if(i%3===0){if(i===3)lamp(x*1.43,z*1.18,3.5);else lamp(x*1.06,z*1.06,3.5)}}
 for(let x of [-9,0,9]){asset('park-bench',x,19,2.2,{lod:'lod1'});asset('hockey-skates',x+.4,18.8,.35,{fit:'height',lod:'lod1'})}
 sign('FROZEN LAKE SKATING','RECREATION / WINTER TRAIL',-6,2.5,20,5.0,.8);actor('rstyle-varsity-npc',14,17,0);actor('rstyle-plaid-npc',-10,17,P);
 const skaters=[];for(let i=0;i<2;i++){let id=['rstyle-classic-green','rstyle-classic-blue'][i],o=actor(id,i?9:-8,2,P/2,'Idle',.23);if(o)skaters.push({o,center:V(ox,.23,oz),phase:i*.5,radius:i?9:7});}
 // Ski lift route continuous over terrain; two lines, rolling chairs (actual Tevy GLBs).
 at('lift');let slopePts=[[0,22],[0,6],[0,-11],[-4,-26],[-9,-47],[-12,-64]];
 ribbon('Broad groomed alpine ski slope',slopePts,14.5,'#e3edf2',.17);
 for(let x of [-6,6])ribbon('Piste edge groomer marks',slopePts.map(([a,b])=>[a+x,b]),.18,'#b5cbd9',.20);
 asset('chairlift-bottom-station',0,3,12.3,{lod:'lod1'});asset('chairlift-top-station',-12,-63,12.2,{lod:'lod1'});
 for(let z of [-12,-26,-40,-54]){let x=-(Math.abs(z)/64)*12;asset('chairlift-line-tower',x,z,10.5,{fit:'height',lod:'lod1'});}
 function wire(a,b){let d=b.clone().sub(a),m=a.clone().add(b).multiplyScalar(.5);let o=mesh('Tensioned steel lift cable',new T.BoxGeometry(.042,d.length(),.042),mat('#526b78',.51,.43),m.x,m.y,m.z);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
 let poles=[[0,3],[0,-12],[-4,-26],[-7.5,-40],[-10,-54],[-12,-63]];
 let cablePoints=[...poles.map(([x,z])=>V(x+2.15,localY(x,z)+9.6,z)),...poles.slice().reverse().map(([x,z])=>V(x-2.15,localY(x,z)+9.6,z))];cablePoints.push(cablePoints[0].clone());
 for(let i=1;i<cablePoints.length;i++)wire(cablePoints[i-1],cablePoints[i]);
 let segments=cablePoints.slice(1).map((p,i)=>p.distanceTo(cablePoints[i])),total=segments.reduce((a,b)=>a+b,0),lifts=[];
 for(let i=0;i<8;i++){let o=asset(i%2?'chairlift-quad-chair':'gondola-cabin',2.15,3,2.6,{fit:'height',lod:'lod1',y:localY(0,3)+7.1});if(o)lifts.push({o,pts:cablePoints.map(p=>p.clone().add(V(ox,0,oz))),segments,total,phase:i/8,offset:i%2?2.65:2.6})}
 for(let z of [14,1,-13,-27,-41])for(let side of [-1,1])asset('snow-marker-pole',side*8.1-Math.abs(Math.min(z,0))*.18,z,1.85,{fit:'height'});
 asset('fan-snow-gun',12,-12,3.7,{lod:'lod1',yaw:-P/2});asset('snow-groomer',-10,-4,8.8,{vehicle:true,lod:'lod1',yaw:.22});sign('BLUE PISTE 01','LIFT / INTERMEDIATE SLOPE',8,localY(8,12)+2.6,12,4,.8);
 actor('rstyle-classic-red',11,13,P);
 // Snowmobile park: groomed one-way practice loop with safe separation.
 at('trail');let trailPts=[[-1,20],[-9,12],[-14,-2],[-9,-16],[2,-21],[12,-14],[15,-2],[10,12],[-1,20]];
 ribbon('Snowmobile tracked practice loop',trailPts,3.5,'#acbecb',.15);for(let f of [-.52,.52])ribbon('Twin packed snowmobile track groove',trailPts.map(([x,z])=>[x+f,z]),.24,'#93aebb',.18);
 let route=new T.CatmullRomCurve3(trailPts.slice(0,-1).map(([x,z])=>V(x,localY(x,z),z)),true,'centripetal'),machines=[];
 for(let i=0;i<2;i++){let o=asset('snowmobile',-1,20,3.3,{lod:'lod1',vehicle:true});if(o)machines.push({o,curve:route,phase:i*.5,ox,oz})}
 for(let x of [-17,17])for(let z of [-17,-5,10,20]){asset('snow-marker-pole',x,z,1.8,{fit:'height'});snowTree(x*1.13,z,6.8+r()*2.8)}
 for(let x of [-4,2,8])asset('snowbank',x,24,3.2,{yaw:P/2});
 asset('snow-groomer',-22,-4,8.7,{lod:'lod1',vehicle:true,yaw:P/4});asset('snowmobile',4.0,7.5,3.3,{lod:'lod1',vehicle:true,yaw:P*.24});asset('kicksled',3,3,1.8);asset('snow-shovel',5,3,1.4,{fit:'height'});sign('TRAIL LOOP','SNOWMOBILE / ONE WAY',5,localY(5,20)+2.6,20,4.3,.75);actor('rstyle-classic-builder',5,6,P/2);
 // Hot springs and cascading waterfall below a sculptural frozen rock wall.
 at('springs');let poolG=new T.CircleGeometry(1,72);poolG.rotateX(-P/2);let poolTex=canvas(512,512,(g,W,H)=>{g.fillStyle='#71b7b8';g.fillRect(0,0,W,H);for(let i=0;i<3500;i++){g.fillStyle=['#7ab8c3','#8ed5d4','#79c1c9','#579ca7'][Math.floor(r()*4)];g.fillRect(r()*W,r()*H,2+r()*15,.5+r()*2)}});poolTex.wrapS=poolTex.wrapT=T.RepeatWrapping;poolTex.repeat.set(8,8);
 let pool=mesh('Geothermal mineral pool',poolG,new T.MeshStandardMaterial({map:poolTex,bumpMap:poolTex,bumpScale:.045,color:'#a4e3dd',roughness:.22,metalness:.13}),0,.28,3,[0,0,0],false);pool.scale.set(9,1,7);
 for(let i=0;i<22;i++){let th=i/22*2*P,x=9.5*Math.cos(th),z=3+7.6*Math.sin(th);asset('snowy-boulder',x,z,1.5+r()*1.9,{yaw:th,lod:'lod2',y:.04});}
 for(let i=0;i<12;i++){let x=-10+i*1.8,z=-7+Math.abs(x)*.13;asset('rock-outcrop',x,z,4.2+r()*1.5,{yaw:r()*.8,lod:'lod2'});put('Snowy cliff snow caps',sphereG,'#e5eff6',x,3.5+r()*.8,z,[1.65,.55,1.38],r()*P)}
 let waterTex=canvas(256,512,(g,W,H)=>{g.fillStyle='#9fc6dc';g.fillRect(0,0,W,H);for(let i=0;i<3800;i++){g.fillStyle=['rgba(255,255,255,.55)','rgba(143,202,222,.45)','rgba(93,165,191,.28)'][Math.floor(r()*3)];g.fillRect(r()*W,r()*H,1+r()*2,3+r()*27)}});waterTex.wrapS=waterTex.wrapT=T.RepeatWrapping;waterTex.repeat.set(2,2);
 for(let i=0;i<3;i++){mesh('Flowing glacial waterfall',new T.PlaneGeometry(2.2,4.7),new T.MeshStandardMaterial({map:waterTex,color:'#e9f7ff',transparent:true,opacity:.82,roughness:.27,side:T.DoubleSide,depthWrite:false}),-2.2+i*2.2,2.55,-3.95+i*.12,[0,0,0],false)}
 for(let i=0;i<21;i++){let x=-4+i*.4,h=.7+r()*2.4;put('Icicle formation',coneG,'#bbd9e8',x,4.5-h*.5,-4.1,[.16+r()*.13,h,.16+r()*.13],0,.38,.13)}
 for(let i=0;i<18;i++){let x=-3.2+i*.38;put('Waterfall whitewater foam at mineral pool',sphereG,'#e1faff',x,.32,-3.2+Math.sin(i)*.40,[.35,.09,.45],0,.52,0,false)}
 for(let x=-11;x<12;x+=.55)box('Thermal boardwalk planks',x,.48,12,.52,.18,2.35,'#916f50');fence(-11,13,11,13);for(let x of [-11,10.8])lamp(x,11,2.65,.58);asset('snow-viewing-stone-lantern',-10,3,1.4);asset('snow-viewing-stone-lantern',10,3,1.4);
 sign('THERMAL SPRINGS','SCENIC BOARDWALK ONLY',-5,2.7,14,4.2,.7);actor('rstyle-street-avatar',6,12,0,'Idle',.58);
 let mistMap=canvas(128,128,(g,W,H)=>{let grad=g.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);grad.addColorStop(0,'rgba(244,252,255,.7)');grad.addColorStop(.4,'rgba(234,245,255,.29)');grad.addColorStop(1,'rgba(225,243,255,0)');g.fillStyle=grad;g.fillRect(0,0,W,H)}),steam=[];
 for(let i=0;i<29;i++){let x=(r()-.5)*11,z=3+(r()-.5)*8,m=new T.SpriteMaterial({map:mistMap,transparent:true,opacity:.27,depthWrite:false}),o=new T.Sprite(m);o.position.set(ox+x,1,oz+z);group.add(o);steam.push({o,x:ox+x,z:oz+z,phase:r(),speed:.10+r()*.08,scale:2+r()*1.5})}
 // Summit lookout with real top-station nearby and original high-mountain cabin.
 at('summit');cabin(-3,-3,10,8,4.0,'SUMMIT REFUGE',true);let sy=localY(-2,6);box('Timber summit lookout deck',-2,sy+.23,6,11,.4,5.5,'#997c60');
 for(let x=-7;x<4;x+=.47)box('Timber deck seam',x,sy+.44,6,.035,.02,5.5,'#6e5f53');fence(-7,8.8,3,8.8);
 asset('firewood-stack',-10,-3,2.4,{lod:'lod1'});asset('snow-shovel',3,1,1.45,{fit:'height'});asset('snowy-boulder',7,7,2);asset('snowy-boulder',-8,6,2);for(let x of [-6,3])lamp(x,6,2.8,sy+.45);
 sign('SUMMIT   2180 m','LOOKOUT / MOUNTAIN REFUGE',5,localY(5,7)+2.3,7,4.4,.72);actor('rstyle-classic-green',-1,6,P,'Idle',sy+.43);
 for(let x of [-20,17])for(let z of [-12,6])snowTree(x,z,5.7);
 // Fully furnished connected alpine interiors; set extension is separate from the original imported ski lodge.
 function warm(x,y,z,intensity=15){let l=new T.PointLight('#ffcf9f',intensity*.43,10,2);l.position.set(ox+x,y,oz+z);group.add(l);box('Warm pendant practical',x,y+.12,z,.31,.22,.31,'#bda17a',0,.58,.05,false)}
 function indoorDeck(x,z,w,d,y){box('Warm timber interior floorboards',x,y+.12,z,w,.24,d,'#92694b');for(let xx=x-w*.5;xx<x+w*.5;xx+=.40)box('Interior timber floor plank seams',xx,y+.25,z,.026,.018,d,'#675540',0,.9,0,false)}
 at('lodge');let ly=localY(-16,15);cabin(-16,15,19.5,18,5.3,'ALPINE CHALET',true);indoorDeck(-16,15,19.1,17.7,ly);box('Dark rubber ski equipment floor',-16,ly+.245,8.7,18.6,.022,6.4,'#535e63');for(let xx=-24;xx<=-8;xx+=3.9)box('Equipment rubber tile seam',xx,ly+.264,8.7,.025,.018,6.4,'#30393f');for(let zz of [7.5,11,15,19,22])box('Exposed chalet timber ceiling beam',-16,ly+4.98,zz,18.8,.28,.24,'#654a37');for(let xx of [-23,-16,-9])for(let zz of [10,17,22])warm(xx,ly+4.6,zz,13);
 // Split room with exposed timber open passage. The rear zone is ski rental.
 box('Interior equipment partition left',-24.3,ly+1.9,11.8,2.8,3.65,.16,'#987858');box('Interior equipment partition right',-13.9,ly+1.9,11.8,14.3,3.65,.16,'#987858');box('Interior equipment doorway header',-22,ly+3.25,11.8,1.9,.87,.18,'#987858');box('Open partition left jamb',-23,ly+1.45,11.7,.23,2.9,.26,'#654c38');box('Open partition right jamb',-20,ly+1.45,11.7,.23,2.9,.26,'#654c38');
 // Fireplace is a true local model with warm practical light, flanked by furniture.
 asset('great-hall-fireplace',-16,12.05,4.1,{fit:'height',y:ly+.26,lod:'lod1'});warm(-16,ly+2.15,13.5,18);
 asset('sofa',-20,16,3.0,{y:ly+.26,lod:'lod1',yaw:P/2});asset('armchair',-13,16,1.15,{y:ly+.26,lod:'lod1',yaw:-P/2});asset('armchair',-13,19,1.15,{y:ly+.26,lod:'lod1',yaw:-P/2});asset('coffee-table',-16.8,16.7,1.45,{y:ly+.26,lod:'lod1'});asset('persian-wool-rug',-16.8,16.7,4.2,{y:ly+.27,lod:'lod1'});asset('floor-lamp',-21.8,14.4,1.7,{fit:'height',y:ly+.26,lod:'lod1'});asset('bookshelf',-24,14.0,2.2,{fit:'height',y:ly+.26,lod:'lod1',yaw:P/2});asset('firewood-stack',-18.8,12.45,1.2,{y:ly+.26,lod:'lod1'});
 // Dining zone in the same large lodge hall, chairs and tables around the opposite wall.
 for(let zz of [15.0,20.8]){asset('four-seat-restaurant-table',-8.8,zz,1.45,{y:ly+.26,lod:'lod1'});for(let side of [-1,1])asset('dining-chair',-8.8+side*.92,zz,.86,{fit:'height',y:ly+.26,lod:'lod1',yaw:side*P/2})}
 asset('coffee-bar-counter',-12,22.3,2.8,{y:ly+.26,lod:'lod1',yaw:P});asset('drip-coffee-maker',-12.5,22.1,.40,{fit:'height',y:ly+1.18,lod:'lod1'});asset('pastry-display-case',-9.8,22.3,1.40,{y:ly+.26,lod:'lod1'});
 actor('rstyle-varsity-npc',-14.2,14.5,0,'Idle',ly+.26);actor('rstyle-plaid-npc',-10.8,18.6,P/2,'Idle',ly+.26);
 // Equipment room connects through a doorway; rental bench and storage.
 for(let x of [-24,-21,-18,-15])asset('loaded-ski-rack',x,7,1.72,{y:ly+.26,lod:'lod1',yaw:P});
 for(let x of [-21,-17,-13]){asset('locker-room-bench',x,10,1.7,{y:ly+.26,lod:'lod1'});asset('ski-boots',x+.6,9.76,.29,{fit:'height',y:ly+.26,lod:'lod1'})}
 asset('snowboard',-12,7,1.55,{y:ly+.26,lod:'lod1',yaw:P/2});asset('checkout-counter',-9,8,2.1,{y:ly+.26,lod:'lod1',yaw:P/2});actor('rstyle-classic-blue',-15,8.2,P,'Idle',ly+.26);sign('SKI RENTAL','BOOTS / SKIS / BOARD STORAGE',-16,ly+3.1,6.2,5.1,.65);
 // Village shop: actual furnishings and artisan stock.
 at('village');let my=localY(13,0);indoorDeck(13,0,8.0,6.6,my);for(let z of [-3.15,3.15])box('Market interior low timber plinth',13,my+.52,z,7.95,.92,.16,'#75543e');warm(12,my+3.25,0,13);warm(15,my+3.1,-1.5,10);
 asset('checkout-counter',15,-2,2.0,{y:my+.26,lod:'lod1',yaw:P});asset('glass-table-display-case',12,-1.6,1.6,{y:my+.26,lod:'lod1'});asset('bookshelf',10,-1.5,2.0,{fit:'height',y:my+.26,lod:'lod1',yaw:P/2});asset('christmas-tree',15.6,1.5,1.8,{fit:'height',y:my+.26,lod:'lod1'});asset('kitchen-table',12.7,.2,1.45,{y:my+.26,lod:'lod1'});asset('gingerbread-house',12.5,.2,.34,{y:my+1.16,lod:'lod1'});asset('christmas-snow-globe',13.0,.3,.14,{fit:'height',y:my+1.16,lod:'lod1'});asset('iced-christmas-cookies',13.3,.25,.25,{y:my+1.16,lod:'lod1'});actor('rstyle-classic-red',14,-.6,P,'Idle',my+.26);
 // Summit refuge cabin interior, heater, bunk, dining and emergency storage.
 at('summit');let hy=localY(-3,-3);indoorDeck(-3,-3,9.65,7.65,hy);for(let z of [-6,-2,1])box('Summit cabin exposed beam',-3,hy+3.68,z,9.4,.20,.25,'#624b39');warm(-3,hy+3.25,-3,13);asset('wood-stove',-6,-5.3,1.3,{fit:'height',y:hy+.26,lod:'lod1'});asset('firewood-stack',-4.7,-5.2,1.0,{y:hy+.26,lod:'lod1'});asset('rumpled-single-bed',.1,-5.3,2.1,{y:hy+.26,lod:'lod1'});asset('wardrobe',1,-2.8,1.95,{fit:'height',y:hy+.26,lod:'lod1',yaw:P/2});asset('sheepskin-rug',-2.5,-3,1.85,{y:hy+.27,lod:'lod1'});asset('kitchen-table',-5,-1.4,1.25,{y:hy+.26,lod:'lod1'});asset('wooden-chair',-4,-1.4,.9,{fit:'height',y:hy+.26,lod:'lod1'});asset('table-lamp',-5,-1.4,.44,{fit:'height',y:hy+1.0,lod:'lod1'});asset('first-aid-kit',-4.9,-1.1,.31,{y:hy+1.0,lod:'lod1'});actor('rstyle-classic-green',-.4,-5.25,P,'Idle',hy+.26);
 // More authorized local wildlife and varied near-ground snow flora.
 at('forest');asset('red-fox',5.7,10,.72,{fit:'height',lod:'lod1',yaw:-P/3});asset('mountain-hare',-4.8,-18,.48,{fit:'height',lod:'lod1'});asset('roe-deer',8.1,-19,1.17,{fit:'height',lod:'lod1',yaw:P/3});
 for(let j=0;j<18;j++){let x=(j%2?-1:1)*(5.5+(j%4)*1.3),z=-24+j*2.8;asset(j%3?'juniper-shrub':'bilberry-bush',x,z,.8+(j%3)*.25,{lod:'lod2'});put('Snow drifts around low winter shrubs',snowClumpG,'#dceaf1',x,localY(x,z)+.12,z,[.65,.16,.52],j*.43,.95,0)}
 // Actual animated airborne snow, continuous across the scenic valley.
 at('common');let n=2600,pos=new Float32Array(n*3),vel=new Float32Array(n);for(let i=0;i<n;i++){let x=(r()-.5)*230,z=(r()-.5)*190;pos[i*3]=x;pos[i*3+1]=altitude(x,z)+r()*34;pos[i*3+2]=z;vel[i]=.54+r()*.77}
 let sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));let snow=new T.Points(sg,new T.PointsMaterial({color:'#ffffff',size:.079,transparent:true,opacity:.78,depthWrite:false,sizeAttenuation:true}));snow.frustumCulled=false;snow.name='Continuous wind driven snow flakes';group.add(snow);
 for(let b of batches.values()){let o=new T.InstancedMesh(b.g,b.m,b.items.length);o.name=b.name;b.items.forEach((m,i)=>o.setMatrixAt(i,m));o.castShadow=b.shadow;o.receiveShadow=true;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();b.group.add(o)}
 ctx.frostfall={steam,waterTex,poolTex,skaters,lifts,machines,snow,vel};update(ctx,0,0);
}
function update(ctx,t,dt){let a=ctx.frostfall;if(!a)return;
 for(let m of a.steam){let u=(t*m.speed+m.phase)%1;m.o.position.set(m.x+u*.8+Math.sin(t*.3+m.phase*6)*.27,.55+u*3.8,m.z+u*.42);m.o.scale.setScalar(m.scale*(.65+u));m.o.material.opacity=Math.sin(u*P)*.38}
 a.waterTex.offset.y=t*.19;a.poolTex.offset.x=t*.006;a.poolTex.offset.y=t*.007;
 for(let s of a.skaters){let th=t*.18+s.phase*P*2;s.o.position.set(s.center.x+Math.sin(th)*s.radius,s.center.y,s.center.z+Math.cos(th)*s.radius*.70);s.o.rotation.y=Math.atan2(Math.cos(th)*s.radius,-Math.sin(th)*s.radius*.70)}
 for(let c of a.lifts){let d=((t/68+c.phase)%1)*c.total,i=0;while(i<c.segments.length-1&&d>c.segments[i])d-=c.segments[i++];c.o.position.copy(c.pts[i]).lerp(c.pts[i+1],d/c.segments[i]);c.o.position.y-=c.offset;c.o.rotation.y=c.pts[i+1].clone().sub(c.pts[i]).z<0?P:0;c.o.rotation.z=Math.sin(t*.7+c.phase*6)*.017}
 for(let m of a.machines){let u=(t/35+m.phase)%1,p=m.curve.getPointAt(u),d=m.curve.getTangentAt(u);m.o.position.set(m.ox+p.x,altitude(m.ox+p.x,m.oz+p.z)+.11,m.oz+p.z);m.o.rotation.y=Math.atan2(d.x,d.z)}
 let p=a.snow.geometry.attributes.position.array,w=ctx.wind?.()??.5;for(let i=0;i<a.vel.length;i++){let j=i*3;p[j]+=dt*w*.8;p[j+1]-=dt*a.vel[i];p[j+2]+=dt*.12;if(p[j]>115)p[j]=-115;if(p[j+2]>95)p[j+2]=-95;if(p[j+1]<altitude(p[j],p[j+2]))p[j+1]=altitude(p[j],p[j+2])+33}a.snow.geometry.attributes.position.needsUpdate=true;
}
export default {id:'frostfall-alps',title:'Frostfall Alps',description:'A connected original winter alpine valley with festive market village, real ski lodge and lift, groomed slope, snowy wildlife forest, reflective skating lake, snowmobile loop, geothermal springs waterfall, mountain summit refuge and scenic aerial.',genre:'Winter / Alpine / holiday / nature',sky:'golden',environmentIntensity:.67,lighting:{sunColor:'#ffe3c3',sunIntensity:2.7,hemiColor:'#d8e9ff',hemiIntensity:1.45,groundColor:'#b6c9db',exposure:1.04,fogColor:'#c5d6e6',fogNear:150,fogFar:710,sunPosition:[-78,62,28]},bounds:[-140,150,-126,110],zones,shots,groundHeight:altitude,build,update};
