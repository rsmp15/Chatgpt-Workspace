/** Neon Harbor â€” a hand-authored cinematic urban backlot.
 * All named GLBs are local, CC0 Tevy catalog assets. Set dressing and signs
 * are original authored geometry / procedural surface textures. Meter scale.
 */
const P=Math.PI;
export default {
  id:'neon-harbor', title:'Neon Harbor', genre:'Modern city / sci-fi',
  description:'Rain-dark waterfront metropolis with a lit arterial, intimate lantern alley and modern quay. Original nocturnal city set with practical neon signs, textured facades, traffic and an elevated skyline.',
  sky:'night', environmentIntensity:.28,
  lighting:{sunColor:'#b6bce2',sunIntensity:.46,hemiColor:'#8199cf',hemiIntensity:.85,groundColor:'#3b334b',exposure:1.34,fogColor:'#18243d',fogNear:53,fogFar:178,sunPosition:[-30,60,25]},
  bounds:[-53,53,-62,56],
  zones:[
    {id:'avenue',title:'North Quay Avenue',center:[0,0,0]},
    {id:'alley',title:'Lantern Passage',center:[19,0,-10]},
    {id:'harbor',title:'Harbor Promenade',center:[0,0,36]}
  ],
  shots:[
    {id:'avenue',title:'Rain-lit avenue',description:'Wet asphalt, neon blade signs, city traffic and the Port 09 overpass.',position:[-1.65,2.65,32.6],target:[.7,4.2,-24],fov:59,zone:'avenue'},
    {id:'lantern',title:'Lantern passage',description:'Close street-level light, layered bar fronts, vending machines and hanging lamps.',position:[8.6,2.2,-11.8],target:[33,2.85,-9.8],fov:63,zone:'alley'},
    {id:'quay',title:'Midnight quay',description:'Waterfront promenade, waterside stalls and the neon city skyline.',position:[26,3.1,39.1],target:[-9,4.3,41.6],fov:66,zone:'harbor'},
    {id:'establishing',title:'Harbor city aerial',description:'A broad establishing angle over the arterial, dock, side street and high-rise skyline.',position:[39,83,65],target:[-9,8,-8],fov:58,zone:'harbor'},
    {id:'sora-cafe-interior',title:'Sora Cafe | inside',description:'Full-depth cafe, warm timber furniture, pastry case, coffee counter and planted neon windows.',position:[-11.1,2.05,4.4],target:[-17.4,1.62,7.9],fov:61,zone:'avenue'},
    {id:'city-diner-interior',title:'City Diner | inside',description:'Rainy street-facing night diner with real booths, food counter, pendant lights and table settings.',position:[11.2,2.0,-32.2],target:[17.7,1.62,-35.9],fov:61,zone:'avenue'},
    {id:'night-market-interior',title:'Night Market | inside',description:'Full-depth covered retail shop with produce, refrigeration, merchandise and checkout.',position:[11.05,2.06,-24.85],target:[17.8,1.62,-23.95],fov:58,zone:'avenue'},
    {id:'orbit-residence-interior',title:'Orbit | residential studio',description:'Furnished city studio apartment with seating, kitchenette, sleeping area and warm night lighting.',position:[-11.6,2,-27.8],target:[-17.5,1.45,-24.2],fov:60,zone:'avenue'}
  ],
  build(ctx){
    const T=ctx.THREE, V=(...a)=>new T.Vector3(...a), r=ctx.rand, choices=(arr)=>arr[Math.floor(r()*arr.length)];
    const groups={common:new T.Group(),avenue:new T.Group(),alley:new T.Group(),harbor:new T.Group()};
    for(const [name,g] of Object.entries(groups)){g.name='Neon Harbor / '+name;ctx.add(g,name)}
    const materials=new Map(),batches=new Map(),uniBox=new T.BoxGeometry(1,1,1);
    const tmp=new T.Object3D();
    function material(color,rough=.68,metal=.06,emit=null,ei=1){
      const key=[color,rough,metal,emit,ei].join('/');
      if(!materials.has(key)){
        const wall=rough===.77||rough===.81||rough===.84||rough===.79;
        materials.set(key,new T.MeshStandardMaterial({color,roughness:rough,metalness:metal,...(wall&&wallTex?{map:wallTex,bumpMap:wallTex,bumpScale:.028}:{}),...(emit?{emissive:emit,emissiveIntensity:ei}:{})}));
      }
      return materials.get(key)
    }
    function cube(name,p,s,color,zone='common',yaw=0,shadow=true,rough=.68,metal=.06,em=null,ei=1){
      const m=material(color,rough,metal,em,ei),key=zone+'/'+m.uuid+'/'+shadow;
      let b=batches.get(key);if(!b){b={m,zone,shadow,transforms:[],name};batches.set(key,b)}
      tmp.position.set(...p);tmp.scale.set(...s);tmp.rotation.set(0,yaw,0);tmp.updateMatrix();b.transforms.push(tmp.matrix.clone())
    }
    function flush(){
      for(const b of batches.values()){const m=new T.InstancedMesh(uniBox,b.m,b.transforms.length);m.name=b.name;b.transforms.forEach((a,i)=>m.setMatrixAt(i,a));m.instanceMatrix.needsUpdate=true;m.castShadow=b.shadow;m.receiveShadow=true;m.computeBoundingSphere();groups[b.zone].add(m)}
    }
    function mesh(name,geo,mat,p,zone='common',rot=[0,0,0],shadow=true){
      const o=new T.Mesh(geo,mat);o.name=name;o.position.set(...p);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=true;groups[zone].add(o);return o
    }
    function cylinder(name,p,r1,r2,h,col,zone='common',shadow=true){
      return mesh(name,new T.CylinderGeometry(r1,r2,h,10),material(col,.55,.15),p,zone,[0,0,0],shadow)
    }
    function beam(name,a,b,width,col,zone='common',em=null){
      const d=V(...b).sub(V(...a)), q=V(...a).add(V(...b)).multiplyScalar(.5);
      let o=new T.Mesh(new T.BoxGeometry(width,d.length(),width),material(col,.48,.45,em,em?2:1));o.name=name;o.position.copy(q);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());o.castShadow=false;o.receiveShadow=true;groups[zone].add(o);return o
    }
    function canvas(w,h,fn){
      const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
    }
    let wallTex=canvas(256,256,(g,n)=>{g.fillStyle='#d0cdd0';g.fillRect(0,0,n,n);for(let i=0;i<2500;i++){let v=178+Math.floor(r()*65);g.fillStyle='rgba('+v+','+(v-1)+','+v+',.24)';g.fillRect(r()*n,r()*n,1+r()*6,1+r()*4)}
      for(let j=0;j<8;j++){let y=j*32;for(let i=-1;i<5;i++){let x=i*64+(j%2)*32;let v=178+Math.floor(r()*58);g.fillStyle='rgba('+v+','+(v-2)+','+(v+2)+',.36)';g.fillRect(x+1,y+1,62,29);g.strokeStyle='#aaa5aa65';g.strokeRect(x+1,y+1,62,29)}}
      for(let i=0;i<22;i++){let x=r()*n,y=r()*n;g.strokeStyle='#807d8730';g.lineWidth=.5+r()*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*5,y+5+r()*31);g.stroke()}
    });wallTex.wrapS=wallTex.wrapT=T.RepeatWrapping;wallTex.repeat.set(5,9);
    function surface(type,w,h){
      const t=canvas(512,512,(g,n)=>{
        g.fillStyle=type==='road'?'#252b36':type==='paving'?'#4c5360':'#1f2634';g.fillRect(0,0,n,n);
        for(let i=0;i<24000;i++){let q=type==='road'?28+Math.floor(r()*48):type==='paving'?72+Math.floor(r()*34):29+Math.floor(r()*26);g.fillStyle='rgba('+q+','+(q+1)+','+(q+6)+','+(.09+r()*.35)+')';g.fillRect(r()*n,r()*n,1+r()*4,1+r()*3)}
        if(type==='paving'){
          g.lineWidth=2;g.strokeStyle='#2c333e';
          for(let y=0;y<=n;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(n,y);g.stroke();for(let x=-64;x<n;x+=96){let xx=x+((y/64)%2)*48;g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+64);g.stroke()}}
          g.strokeStyle='#a0a3ac55';g.lineWidth=1;for(let y=2;y<n;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(n,y);g.stroke()}
        }else{
          for(let i=0;i<150;i++){const x=r()*n,y=r()*n;g.strokeStyle='rgba(7,11,20,'+(.10+r()*.18)+')';g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*32,y+12+r()*35);g.stroke()}
          for(let i=0;i<120;i++){let x=r()*n,y=r()*n;g.fillStyle='rgba(132,150,182,'+(r()*.10)+')';g.fillRect(x,y,1+r()*16,1+r()*3)}
        }
      });t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/(type==='road'?5.5:4),h/(type==='road'?5.5:4));return t
    }
    function floor(name,x,z,w,d,type='road',y=.015,zone='common'){
      const tex=surface(type,w,d),m=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:type==='road'?.037:.045,color:'#d2d9e7',roughness:type==='road'?.34:.60,metalness:type==='road'?.14:.06});
      mesh(name,new T.PlaneGeometry(w,d),m,[x,y,z],zone,[-P/2,0,0],false)
    }
    // Rain-wet street and continuous street furniture strip. The cross street
    // is not layered over the arterial, avoiding z-fighting at the junction.
    floor('Rain-dark main arterial',0,-7,12,82,'road',.012);
    floor('Rain-wet stone alley',23,-10.5,34,6.8,'paving',.014,'common');
    floor('West pavement',-7.75,-7,3.5,82,'paving',.135);
    floor('East pavement north',7.7,-29,3.4,35,'paving',.135);
    floor('East pavement south',7.7,12.7,3.4,35.2,'paving',.135);
    floor('Lantern alley north walk',23,-14.7,34,1.5,'paving',.137);
    floor('Lantern alley south walk',23,-6.3,34,1.5,'paving',.137);
    floor('West buildings service foundations',-21,-8,23,84,'paving',.006);
    floor('East buildings service foundations north',23,-31,28,31,'paving',.006);
    floor('East buildings service foundations south',24,15,30,37,'paving',.006);
    floor('Harbor public plaza',0,36.4,340,8.7,'paving',.165);
    // Ground stretches to the fog horizon without exposing a hard renderer edge.
    floor('Continuous city ground',0,-71,340,223,'paving',-.20);
    floor('Continuous far-bank city ground',0,139,340,118,'paving',-.20);
    floor('Distant urban backing',0,-42,118,154,'road',-.11);
    cube('West continuous curbstone',[-6.03,.071,-7],[.20,.15,82],'#8692a0','common',0,false,.82); cube('East north curbstone',[6.03,.071,-31],[.20,.15,34],'#8692a0','common',0,false,.82); cube('East south curbstone',[6.03,.071,13.5],[.20,.15,41],'#8692a0','common',0,false,.82);
    for(let z=-45;z<34;z+=4.4){
      if(z>=-15.5&&z<=-5.0)continue;
      cube('Painted lane divider',[0,.024,z],[.13,.025,1.8],'#c7b89b','common',0,false,.4)
    }
    for(let z of [-20,21,31]){
      for(let i=0;i<13;i++)cube('Zebra crossing',[-5.45+i*.87,.029,z],[.54,.018,2.45],'#c7d0cd','common',0,false,.47)
      cube('Stop line',[0,.029,z-1.62],[11.45,.02,.15],'#a1afba','common',0,false)
    }
    for(let z of [-32,8,28])for(const x of [-5.6,5.6])cube('Curb parking marks',[x,.026,z],[.12,.015,3.7],'#b59d66','common',0,false);
    cube('Central alley drainage channel',[23,.028,-10.5],[34,.016,.18],'#232d3a','alley',0,false,.52,.19);
    for(let x=11;x<38;x+=5.1){cube('Alley drainage grate',[x,.048,-10.5],[.52,.04,.41],'#57616d','alley',0,false,.65,.38);for(let k=0;k<5;k++)cube('Alley drainage slot',[x-.19+k*.096,.072,-10.5],[.036,.012,.33],'#1e2531','alley',0,false)}
    // A soft colour smear is used as a restrained local wet-ground reflection.
    // It is a physically-inspired spill from individual practical luminaires,
    // not a full bright rectangular fake mirror across the road.
    const falloff=canvas(128,256,(g,w,h)=>{
      const im=g.createImageData(w,h);for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const u=(xx/w-.5)*2,v=(yy/h-.5)*2,dist=u*u*2.4+v*v*.82;const warp=.73+.14*Math.sin(yy*.22+xx*.7)+r()*.13;let a=Math.max(0,1-dist);a*=a*warp;const i=(yy*w+xx)*4;im.data[i]=255;im.data[i+1]=255;im.data[i+2]=255;im.data[i+3]=Math.round(a*95)}g.putImageData(im,0,0)
    });
    function spill(x,z,w,d,c,zone='common',y=.039,alpha=.80){
      const m=new T.MeshBasicMaterial({color:c,map:falloff,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
      const o=mesh('Wet neon ground wash',new T.PlaneGeometry(w,d),m,[x,y,z],zone,[-P/2,0,0],false);o.renderOrder=2
    }
    const neon=['#22cbe8','#d64cf7','#fa8562','#edbd48','#4595ff','#fa467f'];
    const shopGlass=new T.MeshPhysicalMaterial({color:'#8aafc6',transparent:true,opacity:.23,roughness:.25,metalness:.18,depthWrite:false,side:T.DoubleSide});
    const darkWindow=material('#1c2635',.28,.44),warmWindow=material('#413b49',.38,.15,'#ffb777',.72),coolWindow=material('#33415c',.3,.18,'#7eabff',.35),violetWindow=material('#302e50',.32,.24,'#d096fa',.47);
    // Inset facade tilings. All small window/trim components are instanced across
    // the world; individual signs are readable and have original graphics.
    const signCache=new Map();
    function signTexture(text,color,sub,vertical=false){
      const key=[text,color,sub,vertical].join('|');if(signCache.has(key))return signCache.get(key);
      const tex=canvas(vertical?256:512,vertical?512:160,(g,w,h)=>{
        g.fillStyle='#101521';g.fillRect(0,0,w,h);g.strokeStyle=color;g.lineWidth=5;g.shadowBlur=16;g.shadowColor=color;g.strokeRect(10,10,w-20,h-20);g.shadowBlur=0;
        g.fillStyle=color;g.shadowColor=color;g.shadowBlur=13;g.textAlign='center';g.textBaseline='middle';
        if(vertical){let lines=text.split(' ');if(lines.length===1&&text.length>5)lines=[text.slice(0,3),text.slice(3)];g.font='bold 54px Arial';lines.forEach((line,i)=>g.fillText(line,w*.5,h*(.33+i*.18),w-35));}
        else{g.font='bold 52px Arial';g.fillText(text,w*.5,sub?h*.42:h*.49,w-40)}
        if(sub){g.font='600 17px Arial';g.fillStyle='#eaf3ff';g.shadowBlur=3;g.fillText(sub,w*.5,h*.78,w-28)}
      });
      signCache.set(key,tex);return tex
    }
    function sign(name,pos,w,h,text,color,yaw,zone='common',sub='',vertical=false){
      const tex=signTexture(text,color,sub,vertical),ma=new T.MeshBasicMaterial({map:tex,side:T.FrontSide,toneMapped:false});mesh(name,new T.PlaneGeometry(w,h),ma,pos,zone,[0,yaw,0],false);if(vertical){const back=[pos[0]-.02*Math.sin(yaw),pos[1],pos[2]-.02*Math.cos(yaw)];mesh(name+' reverse',new T.PlaneGeometry(w,h),ma,back,zone,[0,yaw+P,0],false)}
    }
    function brightBox(name,p,s,col,zone,yaw=0){cube(name,p,s,'#282b3b',zone,yaw,false,.22,.32,col,2.3)}
    function local(center,yaw,p){const c=Math.cos(yaw),s=Math.sin(yaw);return[center[0]+p[0]*c+p[2]*s,p[1]+center[1],center[2]-p[0]*s+p[2]*c]}
    function block(name,x,z,w,d,h,yaw,idx,params={}){
      const zone=params.zone||'common',c=[x,0,z],body=['#293742','#5d5059','#334550','#394452','#54555b','#3b354b'][idx%6],trim=['#758193','#686379','#7e8494'][idx%3];
      const turn=(p)=>local(c,yaw,p), b=(label,p,s,col,sh=true,rough=.67,metal=.10,em=null,ei=1)=>cube(label,turn(p),s,col,zone,yaw,sh,rough,metal,em,ei);
      const f=d/2, floors=Math.max(2,Math.floor((h-4)/2.75));
      b(name+' upper building shell',[0,(h+3.5)/2,0],[w,h-3.5,d],body,true,.77);
      if(!params.openGround){b('Ground rear structural wall',[0,1.75,-d/2+.2],[w,3.5,.42],body,true,.77);
      for(const side of [-1,1])b('Ground service return',[side*(w/2-.15),1.75,0],[.30,3.5,d],body,true,.77)}
      b('Building slab',[0,.12,0],[w+.26,.24,d+.27],'#343a45');
      b('Ground floor fascia',[0,3.65,f+.055],[w+.12,.58,.18],'#282c36',true);
      b('Parapet profile',[0,h-.06,0],[w+.40,.28,d+.34],trim,true);
      for(const u of [-w/2+.18,w/2-.18])b('Recess corner pier',[u,h*.53,f+.07],[.34,h,.19],trim,false);
      for(let i=1;i<=floors;i++){
        const yy=4.25+2.67*i;if(yy+1.1>h-.1)break;
        b('Concrete spandrel band',[0,yy-1.16,f+.085],[w,.13,.18],trim,false);
        const cols=Math.max(2,Math.floor(w/1.62)),paneW=(w-.82)/cols;
        for(let j=0;j<cols;j++){
          let u=-w*.5+.41+(j+.5)*paneW,wc=r()>.7?choices([warmWindow,coolWindow,violetWindow]):darkWindow;
          // Instanced recess is dark, lit central glazing and thin mullions.
          b('Window masonry recess',[u,yy,f+.092],[paneW*.71,1.66,.10],'#18222e',false,.71);
          const pp=turn([u,yy,f+.155]),key=zone+'/'+wc.uuid+'/false';let batch=batches.get(key);if(!batch){batch={m:wc,zone,shadow:false,transforms:[],name:'Night facade glazing'};batches.set(key,batch)}
          tmp.position.set(...pp);tmp.scale.set(paneW*.61,1.43,.034);tmp.rotation.set(0,yaw,0);tmp.updateMatrix();batch.transforms.push(tmp.matrix.clone());
          b('Window center mullion',[u,yy,f+.187],[.047,1.46,.045],'#535963',false,.5,.25);
          b('Sill',[u,yy-.85,f+.14],[paneW*.76,.075,.2],trim,false)
        }
      }
      // Ground-floor recessed tinted shopfront with metal surrounds and little
      // interior warm rectangles. Separate from upper floors for believable scale.
      const shop=params.shop||'AFTER HOURS',nc=params.neon||neon[idx%neon.length];
      if(!params.fullRoom){b('Store interior rear wall',[0,1.70,f-2.9],[w-.52,3.14,.16],idx%2?'#6d5a48':'#465060',false,.84);
      b('Store interior ceiling',[0,3.26,f-1.43],[w-.38,.13,2.86],'#42434a',false,.70);
      b('Store interior tiled floor',[0,.16,f-1.43],[w-.40,.14,2.9],'#827461',false,.59);
      b('Store interior ceiling lamps',[0,3.13,f-1.07],[w-.85,.045,.095],'#c7c2b6',false,.35,.08,'#ffd8a6',.95);
      const displayPalette=['#a96b48','#4e8195','#bb9c60','#ac6175','#56688d','#a9a595'];
      for(let k=0;k<5;k++){let u=(k-2)*(w-.82)/5;
        b('Shop interior cabinet',[u,.62,f-2.3],[(w-.84)/5-.12,.92,.48],k%2?'#6f5647':'#414950',false,.7);
        b('Cabinet top',[u,1.12,f-2.27],[(w-.74)/5,.09,.60],'#a79480',false,.5);
        for(let j=0;j<3;j++){let v=u+(j-1)*.34;b('Displayed product or book',[v,1.31+(.05*(j%2)),f-2.24],[.23,.35+.09*(j%2),.24],choices(displayPalette),false,.55)}
        if(idx%3!==0)b('Upper interior shelf',[u,1.94,f-2.61],[(w-.82)/5,.08,.45],'#9d876f',false,.55);
        else b('Café counter edge',[u,.97,f-.83],[(w-.78)/5,.13,.62],'#9c795b',false,.57)
      }
      }else{b('Full depth interior ceiling',[0,3.39,0],[w-.4,.14,d-.3],'#3f4650',false,.75);b('Full depth interior floor',[0,.18,0],[w-.35,.13,d-.4],'#737a7a',false,.56);b('Interior far wall lining',[0,1.82,-d*.5+.43],[w-.45,3.1,.12],'#5e6b70',false,.84);for(let side of [-1,1])b('Full room interior side lining',[side*(w*.5-.36),1.74,0],[.12,3.0,d-.48],'#5b6269',false,.84)}
      b('Front shop upper lintel',[0,2.98,f+.11],[w-.55,.34,.19],'#222b38',true,.53,.30);
      b('Front shop low plinth',[0,.30,f+.10],[w-.55,.38,.18],'#394653',true,.64,.16);
      for(let j=0;j<4;j++){
        let u=(j-1.5)*(w-.75)/4;
        mesh('Real transparent shop glazing',new T.PlaneGeometry((w-.78)/4-.12,2.44),shopGlass,turn([u,1.64,f+.18]),zone,[0,yaw,0],false);
        if(j===1){b('Entry door dark rail',[u,1.62,f+.224],[.085,2.43,.07],'#38424d',false,.46,.35);b('Entry door handle',[u+.27,1.33,f+.27],[.075,.27,.06],'#b8bec8',false,.36,.65)}
        if(j===3&&idx%2===0&&!params.fullRoom){b('Display counter near glass',[u,.74,f-.5],[(w-.78)/4-.24,1.04,.56],'#816d5d',false,.57);b('Display top',[u,1.29,f-.5],[(w-.76)/4-.18,.09,.62],'#ccbca5',false,.5)}
        b('Lower kick plate',[u,.55,f+.22],[(w-.8)/4-.13,.12,.06],'#6b7480',false);
        b('Shop entrance mullion',[u+(w-.8)/8,1.7,f+.23],[.075,2.55,.07],'#818a97',false,.45,.55);
        b('Visible shop shelf',[u,1.31,f+.24],[(w-.83)/4-.30,.09,.055],'#d5a57b',false,.6,.05,'#94673d',.35)
      }
      b('Canopy slab',[0,3.13,f+.63],[w+.15,.16,1.23],idx%2?'#39424e':'#453947',true,.5,.3);
      b('Neon canopy rim',[0,3.20,f+1.25],[w+.1,.055,.075],'#354456',false,.22,.3,nc,2.7);
      let signPos=turn([0,3.73,f+.205]);
      sign('Shop sign: '+shop,signPos,w-.80,.60,shop,nc,yaw,zone,params.sub||'');
      // Vertical blade sign faces traffic; front fascia remains usable close-up.
      let blade=turn([w/2-.45,5.38,f+1.12]),by=yaw+P/2;
      b('Dark blade-sign bracket',[w/2-.45,5.40,f+.62],[.075,.065,1.05],'#535963',false,.5,.41);
      b('Lower blade-sign bracket',[w/2-.45,4.51,f+.63],[.075,.057,1.03],'#535963',false,.5,.41);
      b('Facade cornice shadow line',[0,4.52,f+.13],[w+.07,.12,.27],'#202935',false,.62,.08);
      b('Facade cornice molding',[0,4.66,f+.18],[w+.06,.13,.17],trim,false,.49,.15);
      for(let u of [-w*.34,0,w*.34]){
        b('Decorative facade pilaster base',[u,4.98,f+.12],[.28,.58,.17],trim,false,.66,.09);
        b('Decorative fascia louver panel',[u,4.99,f+.226],[.92,.29,.04],'#242f3b',false,.51,.22);
        for(let k=0;k<6;k++)b('Fascia louver slit',[u-.35+k*.14,4.99,f+.26],[.047,.25,.025],'#74808a',false,.35,.36)
      }
      if(idx%3!==1){
        let aw=idx%2===0?'#6f323d':'#315e70';
        b('Fabric shop entrance awning',[0,2.87,f+.73],[w*.39,.14,1.14],aw,true,.85);
        for(let j=0;j<7;j++)if(j%2===0)b('Awning stitched stripes',[(j-3)*w*.054,2.935,f+.73],[w*.047,.03,1.14],'#c5ad87',false,.91);
        for(let u of [-w*.17,w*.17]){const a=turn([u,2.86,f+.19]),b2=turn([u,2.74,f+1.24]);beam('Awning support strut',a,b2,.044,'#78838e',zone)}
      }
      if(idx%4===0)sign('Small printed store notice',turn([-w*.33,1.51,f+.295]),.73,.97,'OPEN','#9edfd7',yaw,zone,'WELCOME',true);
      sign('Vertical sign '+shop,blade,.76,2.18,params.blade||shop.split(' ')[0],nc,by,zone,'',true);
      if(params.ac!==false)for(let u of [-w*.31,w*.31]){
        b('Exterior ventilation module',[u,h*.70,f+.22],[.95,.57,.43],'#626971',false,.64,.28);
        for(let v=0;v<5;v++)b('Vent grille slot',[u-.33+v*.16,h*.70,f+.45],[.055,.4,.035],'#252d35',false)
      }
      // Return elevations avoid blank walls from side streets and aerial views.
      const sideCount=Math.max(2,Math.floor(d/1.9));
      for(let side of [-1,1]){
        for(let yy=6.7;yy<h-1.25;yy+=2.67){
          b('Side return spandrel',[side*(w/2+.04),yy-1.04,0],[.10,.12,d],trim,false);
          for(let j=0;j<sideCount;j++){let dz=-d*.5+.55+(j+.5)*(d-1.10)/sideCount,lit=r()>.73,col=lit?'#736259':'#202d3c';
            b('Side window surround',[side*(w/2+.055),yy,dz],[.12,1.64,1.12],'#121d2a',false,.64);
            b('Side window glazing',[side*(w/2+.145),yy,dz],[.05,1.40,.89],col,false,.27,.20,lit?(r()>.5?'#e5af6e':'#6d9cdd'):null,lit?.55:1);
            b('Side window sill',[side*(w/2+.16),yy-.87,dz],[.22,.08,1.19],trim,false)
          }
        }
        if(params.waterfront||idx%3===1){
          for(let j=0;j<4;j++){let dz=(j-1.5)*(d-.9)/4;
            b('Return ground-floor glass recess',[side*(w/2+.03),1.63,dz],[.12,2.60,(d-1)/4-.12],'#172635',false,.41);
            b('Warm waterfront return shop window',[side*(w/2+.115),1.67,dz],[.04,2.38,(d-1)/4-.30],'#47505e',false,.27,.1,params.waterfront?'#ffbe81':'#647a9d',params.waterfront?.75:.35);
            b('Side pane mullion',[side*(w/2+.17),1.67,dz],[.05,2.39,.058],trim,false,.45,.3)
          }
          b('Side awning slab',[side*(w/2+.55),3.11,0],[1.12,.15,d-.14],'#344453',true,.55,.17);
          b('Side awning light fringe',[side*(w/2+1.11),3.18,0],[.06,.055,d-.12],'#364351',false,.28,.22,nc,1.65);
          if(params.waterfront)sign('Waterfront return shop sign',turn([side*(w/2+1.16),3.57,1.55]),Math.min(4.55,d-.5),.57,idx%2?'HARBOR CAFE':'QUAY LOUNGE',nc,yaw+side*P/2,zone,'COFFEE  •  NIGHT TERRACE');
        }
        else {b('Ground utility door',[side*(w/2+.09),1.2,-d*.23],[.19,2.36,1.02],'#586373',false,.52,.2);for(let j=0;j<7;j++)b('Louvered service grille',[side*(w/2+.17),1.45+j*.13,d*.17],[.055,.047,1.05],'#89939a',false)}
      }
      if(idx%3===0){for(let q=0;q<2;q++){let yy=h-2.3-q*2.7;b('Facade balcony platform',[0,yy-1.05,f+.62],[w*.62,.16,1.08],'#515c6b',true,.62);b('Balcony safety rail',[0,yy-.64,f+1.11],[w*.64,.09,.075],'#8897a5',false,.4,.55);for(let j=-3;j<=3;j++)b('Balcony upright',[j*w*.086,yy-.83,f+1.11],[.055,.42,.055],'#697582',false)}}
      // Roof equipment and weathered corner rails.
      b('Rooftop ventilation block',[w*.20,h+.44,-d*.14],[w*.26,.88,d*.24],'#3e4652',false);
      b('Rooftop equipment cap',[w*.20,h+.93,-d*.14],[w*.29,.11,d*.27],'#79808b',false);
      for(const edge of [-1,1]){
        b('Roof perimeter parapet',[edge*(w/2-.14),h+.36,0],[.27,.61,d+.22],trim,true,.68);
        b('Roof perimeter parapet',[0,h+.36,edge*(d/2-.14)],[w,.61,.27],trim,true,.68);
      }
      for(let j=0;j<3;j++){let u=-w*.30+j*w*.23,zz=d*.24-(j%2)*d*.33;
        b('Rooftop HV duct housing',[u,h+.45,zz],[1.1,.63,1.08],'#59646f',false,.53,.36);
        b('Rooftop fan grille',[u,h+.80,zz],[.82,.045,.82],'#242f3c',false,.51,.4);
        for(let k=0;k<5;k++)b('Rooftop fan metal braces',[u-.30+k*.15,h+.83,zz],[.045,.035,.68],'#9ca5b0',false,.37,.58);
        b('Rooftop conduit run',[u,h+.14,0],[.15,.09,d*.75],'#535c67',false,.51,.4)
      }
      if(idx%2===0){
        b('Roof access stair shelter',[-w*.20,h+.55,-d*.18],[1.55,1.10,1.45],'#4b535c',true,.81);
        const mast=turn([-w*.33,h+1.65,d*.22]);cylinder('Roof radio antenna',mast,.035,.043,3.2,'#818b96',zone,false);
        const a=turn([-w*.33-.55,h+2.80,d*.22]),b2=turn([-w*.33+.55,h+2.80,d*.22]);beam('Roof antenna crossbar',a,b2,.038,'#939fae',zone);
        brightBox('Aviation marker',turn([-w*.33,h+3.25,d*.22]),[.11,.10,.11],'#ff5449',zone);
      }
      if(Math.abs(x)<18&&Math.abs(z)<40){
        const side=Math.sign(x);spill(side*3.9,z,2.4+idx%2,6.8,nc,zone,.042,.71);
      }
    }
    let west=['BLUE LANTERN','SILVER SCREEN','SORA CAFE','PORTAL BOOKS','LATE NIGHT','ORBIT HOTEL','NOVA AUDIO'];
    let east=['NOVA NOODLES','AFTERGLOW','NORTH QUAY','NIGHT MARKET','CITY DINER'];
    [27.6,17.5,7.1,-3.5,-14.2,-25,-35.5].forEach((z,i)=>block('West street block '+i,-15.0,z,9.8,10.4,14+((i+2)%4)*3.2,P/2,i,{shop:west[i],blade:west[i].split(' ')[0],neon:neon[(i+1)%neon.length],sub:i%3===0?'OPEN LATE':'',waterfront:i===0,fullRoom:i===2||i===5}));
    [27.4,16.8,6.2,-24.2,-35.0].forEach((z,i)=>block('East street block '+i,15.0,z,9.7,10.3,15+((i+1)%4)*3.6,-P/2,i+3,{shop:east[i],blade:east[i].split(' ')[0],neon:neon[(i+3)%neon.length],sub:i%2?'24 HOURS':'',waterfront:i===0,fullRoom:i===3||i===4}));
    // Side passage shells behind Tevy storefront modules. They stop short of
    // the pedestrian access and provide a three-layer view down the lane.
    for(let i=0;i<3;i++){
      const x=18+i*7.25;
      block('Lantern alley north shell',x,-20.1,6.85,8.2,11.3+i*1.8,0,i+2,{shop:['BLUE HOUR','NOODLE HOUSE','TEA ROOM'][i],neon:neon[i],zone:'common',ac:true,openGround:i===0});
      block('Lantern alley south shell',x,-.81,6.85,8.8,13.4+i*1.4,P,i+6,{shop:['ARCADIA','KARAOKE','DUMPLINGS'][i],neon:neon[(i+3)%6],zone:'common',ac:true})
    }
    // The parallel set walls run behind custom-framed practical storefronts.
    // Dark masonry ties the real imported shop-front bays into a coherent alley.
    for(let zz of [-14.1,-6.9]){
      cube('Alley weathered brick base',[28,1.4,zz],[23,2.8,.24],'#3d3640','common',0,true,.84);
      cube('Alley upper floor backing',[28,6.4,zz],[23,6.5,.3],'#394250','common',0,true,.81);
    }
    for(let i=0;i<6;i++){
      const x=13.1+i*4.35, col=neon[i%3];
      beam('Alley cable suspension',[x,4.3,-14.4],[x,4.3,-6.7],.032,'#555b6c','alley');
      const p=[x,3.86,-10.5],geo=new T.CylinderGeometry(.21,.21,.36,12),ma=material('#a94438',.46,.02,'#f98052',1.15);
      mesh('Hanging lantern',geo,ma,p,'alley',[0,0,0],false);
      cylinder('Lantern dark cap',[x,4.065,-10.5],.18,.18,.055,'#2d3035','alley',false);
      cylinder('Lantern bottom cap',[x,3.65,-10.5],.18,.18,.055,'#2d3035','alley',false);
      spill(x,-10.5,3.6,2.8,i%2===0?'#fc5d79':'#f9a04f','alley',.04,.8);
      brightBox('Alley practical LED trim',[x,3.8,-14.13],[2.8,.07,.09],col,'alley');
      brightBox('Alley practical LED trim',[x,3.8,-6.85],[2.8,.07,.09],neon[(i+2)%6],'alley')
    }
    // Cloth district banners and vertical foliage humanize the masonry.
    // A single leaf geometry and three instanced colors keep the foliage cheap.
    function ivyWall(x,z,baseY,length,side,zone){
      let leafGeo=new T.BufferGeometry();
      leafGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.09,.07,.018,-.065,.17,.027,0,.24,.032,.065,.17,.027,.09,.07,.018,0,.10,.052],3));
      leafGeo.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);leafGeo.computeVertexNormals();
      const mats=[material('#3b6546',.91,.01),material('#547c4c',.91,.01),material('#6a8a52',.91,.01)],lists=[[],[],[]];mats.forEach(m=>m.side=T.DoubleSide);
      for(let j=0;j<7;j++){
        const start=x+(j-3)*.23,len=length*(.64+r()*.36),count=Math.round(len*17),path=[];
        for(let k=0;k<count;k++){
          const f=k/(count-1),xx=start+Math.sin(f*4.8+j)*.12+Math.sin(f*10+j)*.06,yy=baseY-len*f,zz=z+side*(.012+r()*.05);
          if(k%4===0)path.push([xx,yy,zz]);const aa=(k%2===0?-1:1)*(.35+r()*.8);
          tmp.position.set(xx+aa*.085,yy,zz+side*.045);tmp.rotation.set(0,side<0?P:0,aa*.69);tmp.scale.setScalar(.65+r()*.65);tmp.updateMatrix();lists[(k+j)%3].push(tmp.matrix.clone());
        }
        for(let k=1;k<path.length;k++)beam('Fine ivy tendril',path[k-1],path[k],.018,'#436546',zone);
      }
      for(let k=0;k<3;k++){let o=new T.InstancedMesh(leafGeo,mats[k],lists[k].length);o.name='Climbing ivy leaves';lists[k].forEach((m,i)=>o.setMatrixAt(i,m));o.computeBoundingSphere();groups[zone].add(o)}
    }
    ivyWall(11.4,-14.02,3.83,2.1,1,'alley');ivyWall(34.8,-7.03,3.85,2.3,-1,'alley');
    ivyWall(14.6,32.36,3.94,2.7,1,'harbor');ivyWall(16.4,32.36,3.92,2.5,1,'harbor');
    const flagTex=canvas(128,240,(g,w,h)=>{g.fillStyle='#315d70';g.fillRect(0,0,w,h);g.fillStyle='#d6a76c';g.fillRect(0,0,7,h);g.fillRect(w-7,0,7,h);g.fillStyle='#e4c18f';g.font='bold 19px Arial';g.textAlign='center';g.fillText('NORTH',w/2,58);g.fillText('QUAY',w/2,84);g.strokeStyle='#e4c18f';g.lineWidth=2;g.beginPath();g.arc(w/2,h*.63,26,0,2*P);g.stroke();for(let i=0;i<3;i++){g.beginPath();g.moveTo(w*.30,h*.57+i*13);g.quadraticCurveTo(w*.43,h*.52+i*13,w*.54,h*.58+i*13);g.lineTo(w*.69,h*.57+i*13);g.stroke()}});
    ctx.neonFlags=[];
    function smallBanner(x,y,z,yaw,zone){
      const g=new T.PlaneGeometry(.76,1.48,10,15),m=new T.MeshStandardMaterial({map:flagTex,side:T.DoubleSide,roughness:.84,metalness:0});
      mesh('North Quay cloth flag',g,m,[x,y,z],zone,[0,yaw,0],false);ctx.neonFlags.push({g,base:g.attributes.position.array.slice(),phase:r()*6});
      const dx=Math.cos(yaw)*.43,dz=-Math.sin(yaw)*.43;beam('Cloth banner support',[x-dx,y+.76,z-dz],[x+dx,y+.76,z+dz],.035,'#929da5',zone)
    }
    for(const z of [25.2,13.5,-16.1])smallBanner(-8.75,4.78,z,P/2,'avenue');
    for(const z of [23.3,7.9,-22.5])smallBanner(8.73,4.78,z,-P/2,'avenue');
    for(const x of [-18,-3,12,26]){cylinder('Promenade banner mast',[x,1.82,39.50],.048,.065,3.3,'#647281','harbor',false);smallBanner(x+.44,2.52,39.48,0,'harbor')}
    const pennantGeo=new T.BufferGeometry();pennantGeo.setAttribute('position',new T.Float32BufferAttribute([-.18,0,0,.18,0,0,0,-.35,.035],3));pennantGeo.computeVertexNormals();
    const pennantColors=['#a6524f','#607f87','#cd9958','#9a717d'].map(c=>new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.94}));
    for(let i=0;i<5;i++){let x=13.3+i*5.2;for(let j=0;j<4;j++)mesh('Alley festival cloth pennant',pennantGeo,pennantColors[(i+j)%4],[x,4.27,-13.75+j*1.8],'alley',[0,0,0],false)}
    // A practical market gate terminates the alley perspective; previously
    // the camera looked directly into the specular highlight of a bare wall.
    cube('Alley terminal shutter back',[39.2,2.0,-10.5],[.36,4.0,6.7],'#39404d','alley',0,true,.81);
    for(let j=0;j<15;j++)cube('Roller shutter rib',[38.97,.34+j*.19,-10.5],[.08,.043,2.83],'#68727e','alley',0,false,.42,.34);
    cube('Market gate header',[38.62,3.95,-10.5],[.68,.47,6.8],'#44414c','alley',0,true,.55,.18);
    for(const z of [-13.5,-7.5]){cube('Market gate side pillar',[38.6,1.90,z],[.7,3.8,.38],'#68707f','alley',0,true,.67);brightBox('Gate column lamp',[38.19,2.40,z],[.045,.72,.29],'#dd8950','alley')}
    sign('Lantern market end sign',[38.22,3.94,-10.50],5.8,.73,'LANTERN MARKET','#ffc36f',-P/2,'alley','LATE NIGHT FOOD  •  QUIET STREET');
    sign('Alley wall menu',[18.7,2.19,-14.01],1.03,1.27,'MENU','#eabe85',0,'alley','COFFEE',true);
    sign('Alley wall poster',[28.3,2.30,-6.96],1.05,1.44,'ARCADE','#e18aff',P,'alley','OPEN',true);
    for(let x of [10.6,20.1,31.9])for(let z of [-13.35,-7.65]){
      cube('Alley wall kick rail',[x,.32,z],[1.4,.13,.13],'#858995','alley',0,false,.62,.28);
      for(let a=0;a<3;a++)cube('Stacked alley wooden fruit crate',[x+a*.45,.27+(a===1?.22:0),z+(a%2)*.38],[.42,.44,.39],choices(['#866d51','#aa8762','#69594b']),'alley',.12*a,true,.79);
    }
    for(let x of [14,24,33])for(let z of [-12.45,-8.55]){
      cube('Alley service manhole',[x,.034,z],[.52,.025,.72],'#3b414b','alley',0,false,.64,.42);
      for(let j=0;j<4;j++)cube('Manhole hatch grille',[x-.18+j*.12,.051,z],[.045,.014,.61],'#777b83','alley',0,false)
    }
    // A glazed transit portal and elevated gantry form the avenue's skyline anchor.
    for(let x of [-8.1,8.1]){
      cube('Port aerial concourse tower',[x,5.2,-43],[2.2,10.4,2.25],'#354451', 'common',0,true,.52,.24);
      brightBox('Concourse structural edge',[x,5.2,-41.84],[.08,9.3,.09],'#35b4df','common')
    }
    cube('Elevated transit deck',[0,8.9,-43],[17.0,1.1,5.4],'#333f4b','common',0,true,.49,.25);
    cube('Glazed transit concourse',[0,10.5,-43],[17.1,2.8,5.0],'#2a4055','common',0,true,.33,.24,null);
    for(let i=0;i<15;i++){
      const x=(i-7)*1.09;
      cube('Concourse lit glazing',[x,10.56,-40.44],[.92,2.17,.08],'#4d6477','common',0,false,.26,.15,'#446a91',.50);
      cube('Transit glazing mullion',[x-.48,10.56,-40.35],[.065,2.48,.12],'#a0a7b1','common',0,false,.4,.6)
    }
    brightBox('Concourse under-light strip',[0,8.36,-40.22],[17,.08,.10],'#36d8ef','common');
    sign('Port district entrance sign',[0,9.37,-40.15],8.7,1.02,'PORT 09','#5cd7ff',0,'common','NORTH QUAY TRAFFIC CONCOURSE');
    // Distant custom silhouette band is intentionally subordinate to main assets.
    for(let i=0;i<11;i++){
      const x=-47+i*9.5,h=19+Math.floor(r()*23),z=-53-r()*6;
      cube('Skyline dark tower mass',[x,h*.5,z],[6.1+r()*4,h,8.5+r()*4],choices(['#172b3d','#252d4d','#253341']),'common',0,false,.79,.11);
      for(let yy=4;yy<h-1;yy+=3.05)for(let u=-2.2;u<=2.2;u+=2.2)if(r()>.52)brightBox('Distant night window',[x+u,yy,z+5.9],[.62,.75,.035],r()>.5?'#e4b780':'#6d9ec6','common')
    }
    // Extended contiguous city grid: secondary masses have readable four-sided
    // instanced fenestration, cornices and roof equipment, not blank walls.
    function skylineBlock(x,z,w,d,h,phase=0){
      const body=choices(['#303b4c','#3b4253','#454754','#324456','#4d4550']),trim=choices(['#687586','#535d70','#77828b']);
      cube('Secondary textured city building',[x,h/2,z],[w,h,d],body,'common',0,false,.77,.10);
      cube('Secondary roof top',[x,h+.16,z],[w+.30,.30,d+.30],trim,'common',0,false,.62);
      cube('Secondary roof penthouse',[x+w*.12,h+1.05,z-d*.12],[w*.38,1.8,d*.28],'#3e4959','common',0,false,.81);
      cube('Secondary roof lift cap',[x+w*.12,h+2.01,z-d*.12],[w*.42,.18,d*.32],trim,'common',0,false,.61);
      for(let side of [-1,1]){cube('Secondary parapet',[x+side*(w*.5-.11),h+.41,z],[.23,.61,d],trim,'common',0,false);cube('Secondary parapet',[x,h+.41,z+side*(d*.5-.11)],[w,.61,.23],trim,'common',0,false)}
      for(let yy=3.4;yy<h-1.12;yy+=3.05)for(let side of [-1,1]){
        if(yy%6.1<3){cube('Secondary horizontal spandrel',[x,yy-1.02,z+side*(d*.5+.05)],[w,.12,.15],trim,'common',0,false);cube('Secondary side spandrel',[x+side*(w*.5+.05),yy-1.02,z],[.15,.12,d],trim,'common',0,false)}
        const nx=Math.max(3,Math.floor(w/2.35)),nz=Math.max(3,Math.floor(d/2.35));
        for(let j=0;j<nx;j++){let u=x-w*.5+.5+(j+.5)*(w-1.)/nx,lit=r()>.69;
          cube('Distant front window bay',[u,yy,z+side*(d*.5+.068)],[.91,1.38,.13],'#192633','common',0,false,.60);
          if(lit)cube('Distant warm office glazing',[u,yy,z+side*(d*.5+.149)],[.69,1.12,.045],'#626779','common',0,false,.42,.08,r()>.46?'#e0b771':'#789bc9',.42)
        }
        for(let j=0;j<nz;j++){let u=z-d*.5+.5+(j+.5)*(d-1.)/nz,lit=r()>.72;
          cube('Distant side window bay',[x+side*(w*.5+.068),yy,u],[.13,1.38,.91],'#192633','common',0,false,.60);
          if(lit)cube('Distant lit office glazing',[x+side*(w*.5+.149),yy,u],[.045,1.12,.69],'#626779','common',0,false,.42,.08,r()>.46?'#d6ae73':'#729ecd',.39)
        }
      }
      if(phase%3===0){cylinder('Distant rooftop radio mast',[x+w*.34,h+2.0,z],.036,.063,3.6,'#8c97a2','common',false);brightBox('Distant roof aircraft light',[x+w*.34,h+3.8,z],[.12,.12,.12],'#fa5348','common')}
    }
    for(let side of [-1,1])for(let i=0;i<5;i++){
      // The eastern tower at z=-10 previously obscured the entire passage end.
      if(side===1&&i===2)continue;
      skylineBlock(side*(34+i%2*8),-40+i*15,9.5,10.4,20+Math.floor(r()*17),i);
    }
    for(let side of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      let x=side*(61+j*23),z=-63+i*28;
      skylineBlock(x,z,13+r()*3,14+r()*4,17+r()*21,i+j)
    }
    for(let i=0;i<9;i++)skylineBlock(-98+i*24,-100-(i%3)*6,13+r()*5,15+r()*5,22+r()*30,i);
    for(let side of [-1,1]){
      for(let x of [52,73,96]){floor('Secondary district avenue',x*side,-28,6.8,142,'road',-.095);for(let z=-91;z<38;z+=9.2)cube('Distant lane strip',[x*side,-.079,z],[.11,.018,2.65],'#8d938d','common',0,false)}
      for(let z of [-78,-49,-21,7,34]){floor('Secondary cross street',side*82,z,57,5.6,'road',-.092);for(let x=53;x<111;x+=9)cube('Cross street lane mark',[side*x,-.080,z],[2.4,.014,.103],'#929c9e','common',0,false)}
    }
    // Harbor water, inset quay wall, timber pier, mooring hardware and embankment.
    // World-space wave normal, Fresnel response, and rough elongated shoreline
    // glints. The animated shader avoids a costly mirrored-camera render.
    const waveMat=new T.ShaderMaterial({uniforms:{clock:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`
      uniform float clock; varying vec3 vWorld;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
      float wave(vec2 p){
        vec2 w=vec2(n2(p*.27+vec2(clock*.018,0.)),n2(p*.31-vec2(7.2,clock*.014)))-.5;
        vec2 q=p+w*1.8;float coarse=n2(q*vec2(.43,1.57)+vec2(-clock*.045,clock*.09))-.5;
        float fine=n2(q*vec2(2.2,5.1)+vec2(clock*.10,-clock*.14))-.5;
        return coarse*.12+fine*.026+sin(q.y*2.3+q.x*.18+coarse*2.7+clock*.68)*.033;
      }
      float wash(vec2 p,float x,float z,float w,float span){vec2 k=(p-vec2(x,z))/vec2(w,span);return exp(-dot(k,k)*2.6);}
      void main(){
        vec2 q=vWorld.xz;float a=wave(q),b=wave(q+vec2(.15,0.)),c=wave(q+vec2(0.,.15));
        vec3 n=normalize(vec3(-(b-a)*1.65,1.,-(c-a)*1.65)),v=normalize(cameraPosition-vWorld);
        float fres=pow(1.-max(dot(n,v),0.),3.4);vec3 refl=reflect(-v,n);
        float horizon=pow(max(0.,1.-abs(refl.y)),4.1);
        vec3 rgb=mix(vec3(.008,.025,.037),vec3(.029,.051,.083),fres)+horizon*vec3(.013,.016,.036);
        float spe=pow(max(dot(reflect(-normalize(vec3(-.45,.72,.53)),n),v),0.),48.);
        rgb+=vec3(.048,.075,.11)*spe*.65;
        float rip=pow(n2(q*vec2(2.1,3.9)+vec2(clock*.15,-clock*.08)),2.6);
        float streak=n2(q*vec2(1.1,5.1)+vec2(-clock*.1,clock*.17)),fleck=.18+.82*pow(streak,2.8);
        vec2 jq=q+vec2(a*2.1,b*.36);
        rgb+=wash(jq,-23.5,48.,1.15,10.0)*vec3(.018,.25,.34)*fleck;
        rgb+=wash(jq,0.,47.,1.02,8.5)*vec3(.015,.17,.28)*fleck;
        rgb+=wash(jq,17.,47.5,1.3,9.6)*vec3(.24,.085,.04)*fleck;
        rgb+=wash(jq,-31.,71.,1.5,8.0)*vec3(.16,.095,.045)*rip;
        rgb+=wash(jq,10.,72.,1.8,9.0)*vec3(.050,.095,.22)*rip;
        float bank=exp(-abs(q.y-41.45)*1.4)*n2(q*vec2(2.2,3.6)+clock*.05);
        rgb+=vec3(.03,.055,.065)*bank*.40+vec3(.022,.035,.041)*(rip*.36);
        gl_FragColor=vec4(rgb,1.);#include <tonemapping_fragment>
#include <colorspace_fragment>
      }`.replace(');#include',');\n#include'),side:T.DoubleSide});
    ctx.neonWater=waveMat;
    mesh('Animated harbor wave surface',new T.PlaneGeometry(350,45),waveMat,[0,-.58,63.2],'common',[-P/2,0,0],false);
    // Opposite bank: industrial harbor silhouettes and working quay backdrop,
    // staged beyond the navigable waterfront rather than an empty horizon.
    cube('Far quay platform',[0,-.29,88],[340,1.10,17],'#424b5c','common',0,false,.79);
    cube('Far quay retaining wall',[0,-.27,79.25],[340,1.3,.86],'#566372','common',0,false,.81);
    for(let i=0;i<13;i++){let x=-72+i*11.5,h=8.2+Math.floor(r()*17),z=87+r()*5;
      cube('Opposite waterfront office',[x,h/2,z],[9.4,h,8],choices(['#293849','#34394e','#3a4759']),'common',0,false,.79);
      for(let y=2.8;y<h-1;y+=2.6)for(let u of [-3,-1,1,3])if(r()>.34)cube('Far bank lit office window',[x+u,y,z-4.03],[.73,.93,.055],'#596979','common',0,false,.38,.09,r()>.60?'#ffc484':'#87b4e5',.57)
      cube('Far building rooftop crown',[x,h+.15,z],[9.7,.33,8.25],'#627083','common',0,false,.61);
      if(i%2===0)brightBox('Far bank skyline marker',[x,h+.47,z],[.13,.17,.13],'#ff6b4b','common');
    }
    for(let i=0;i<15;i++){let x=-153+i*21.5;skylineBlock(x,111+(i%3)*8,12+r()*4,14+r()*5,17+r()*21,i+20)}
    for(let x of [-48,38]){
      for(let a of [x-1.35,x+1.35])for(let z of [81,86])beam('Far dock crane leg',[a,0,z],[x,14,83.5],.14,'#637383','common');
      beam('Far dock crane main jib',[x,14,83.5],[x+11,13.3,78.5],.23,'#687d93','common');
      beam('Far dock crane truss brace',[x,16,85],[x+11,13.3,78.5],.11,'#61778d','common');
      beam('Far dock crane suspension',[x+7.1,13.5,80.2],[x+7.1,3.0,80.2],.04,'#67798f','common');
      brightBox('Crane obstruction marker',[x,15.9,84.8],[.19,.19,.14],'#f26d50','common');
    }
    for(let x=-60;x<=60;x+=12){cylinder('Far bank practical lamp mast',[x,2.65,79.1],.055,.085,5.3,'#656d79','common',false);brightBox('Far bank working lamp',[x,5.25,79.0],[.24,.15,.23],'#ffc185','common')}
    cube('Granite seawall',[0,-.25,41],[340,1.05,.83],'#505765','common',0,true,.80);
    cube('Quay coping',[0,.25,40.94],[340,.23,.45],'#8e96a1','common',0,true,.65);
    for(let i=-28;i<=28;i+=4){cube('Quay seam',[i,-.25,41.44],[.07,.76,.035],'#283844','common',0,false)}
    for(let x of [-25,9]){
      cube('Timber harbor pier deck',[x,.04,45.5],[5.2,.24,9.2],'#75634c','harbor',0,true,.86);
      for(let z=41.1;z<50;z+=.62)cube('Dock plank seam',[x,.176,z],[5.12,.025,.045],'#342f2d','harbor',0,false,.84);
      for(let dz of [41.4,45.2,49.5])for(let dx of [-2.25,2.25]){cylinder('Timber pile',[x+dx,-.15,dz],.15,.19,1.8,'#5f4d40','harbor');sphereCap(x+dx,.78,dz)}
    }
    function sphereCap(x,y,z){mesh('Mooring cap',new T.SphereGeometry(.18,10,6),material('#b7ada4',.48,.35),[x,y,z],'harbor',[0,0,0],false)}
    for(let x=-29;x<=29;x+=3.5){
      cylinder('Quay metal railing post',[x,.72,40.25],.055,.055,1.2,'#596674','harbor',false);
      if(x<28)beam('Quay guard rail',[x,1.22,40.25],[x+3.5,1.22,40.25],.05,'#667685','harbor')
    }
    for(let x of [-25,-11,11,25]){spill(x,37.7,5.0,4.4,neon[(Math.abs(x)+3)%6],'harbor',.182,.7);spill(x,45.4,3.7,8.0,neon[(Math.abs(x)+3)%6],'harbor',-.565,.42)}
    sign('Waterfront wayfinding',[-3.5,2.8,34.3],6.7,.95,'NIGHT HARBOR','#48ddff',0,'harbor','FERRY TERMINAL  â€¢  QUAY WALK');
    for(const x of [-6.3,-.65])cylinder('Wayfinding support',[x,1.46,34.26],.08,.08,2.65,'#485663','harbor');
    cube('Harbor terminal kiosk volume',[-23.5,2.0,34.3],[7.6,3.9,4.6],'#344657','harbor',0,true,.46,.12);
    cube('Kiosk window fascia',[-23.5,2.0,36.66],[6.8,2.4,.10],'#415e68','harbor',0,false,.20,.35,'#5e9cae',.65);
    sign('Ferry kiosk neon',[-23.5,3.74,36.76],7.4,.65,'FERRY 24','#66e4ec',0,'harbor','TICKETS â€¢ INFORMATION');
    brightBox('Ferry kiosk canopy',[ -23.5,3.51,37.07],[7.6,.10,.14],'#70d9f1','harbor',0);
    // Point lights are unshadowed, restrained practicals. They support readable
    // foreground shadows from the main key/sky without costly per-lamp shadowmaps.
    function pt(p,c,intensity,range,zone){let l=new T.PointLight(c,intensity,range,2);l.position.set(...p);l.castShadow=false;groups[zone].add(l)}
    pt([-6.9,3.7,17.2],'#35cfff',35,13,'avenue');pt([6.6,3.7,5.3],'#f15add',33,11,'avenue');
    pt([-6.5,3.8,-23],'#ffad63',34,13,'avenue');pt([18,3.0,-13.0],'#ffad78',14,8,'alley');pt([28.4,2.75,-7.9],'#d987ab',9,6.8,'alley');pt([37.0,3.15,-12.8],'#ffb16b',9,6.0,'alley');
    pt([-20,3.1,38.0],'#4cdaff',26,13,'harbor');pt([6,3.4,35.9],'#f2c873',20,11,'harbor');
    for(let z of [-33,-20,6,17,28])for(let x of [-6.1,6.1]){
      spill(x,z,3.1,5.1,'#d8bc90','avenue',.045,.40)
    }
    // Real local asset placement. Vehicle yaw follows the avenue's Z axis,
    // imported buildings fill behind the original intentional facade frontage.
    const A=(slug,x,y,z,opt={})=>ctx.asset(slug,x,y,z,{zone:'avenue',lod:'lod1',fit:'height',shadow:true,...opt});
    A('office-tower',-32,0,-31,{size:46,yaw:P/2,lod:'lod2',name:'North Quay office tower'});
    A('korean-apartment-tower',34,0,-30,{size:43,yaw:-P/2,lod:'lod2',name:'East district high-rise'});
    A('apartment-block',-31,0,13,{size:17,yaw:P/2,lod:'lod2',name:'Harbor apartments'});
    A('parking-garage',32,0,21,{size:19,fit:'span',yaw:-P/2,lod:'lod2',name:'Parking structure'});
    A('corner-shop-block',-34,0,-5,{size:14.5,fit:'height',yaw:P/2,lod:'lod2',name:'Street corner block'});
    A('noodle-kiosk',8.18,.145,-17,{size:2.8,yaw:-P/2,name:'Robot noodle kiosk'});
    A('newsstand-kiosk',-8.08,.15,26.2,{size:2.45,yaw:P/2,name:'Corner newsstand'});
    A('drink-vending-machine-blue',-9.02,.14,12.8,{size:1.82,yaw:P/2,name:'Blue drink vending'});
    A('drink-vending-machine-red',8.83,.14,-25.9,{size:1.80,yaw:-P/2,name:'Red drink vending'});
    A('vertical-sign-tower-led',-9.37,4.2,-5.0,{size:3.8,yaw:P/2,shadow:false,name:'West tenant sign stack'});
    A('vertical-sign-tower-medium',9.27,5.4,13.9,{size:3.8,yaw:-P/2,shadow:false,name:'East tenant sign stack'});
    A('glass-bus-shelter',7.75,.145,21.8,{size:4.4,fit:'span',yaw:P/2,lod:'lod1',name:'Transit stop'});
    A('subway-entrance',-7.76,.145,-30.2,{size:4.8,fit:'span',yaw:P/2,name:'Metro stair entry'});
    for(let z of [-34,-22,-2,9,28])for(let x of [-6.91,6.91])A('city-street-lamp',x,.142,z,{size:5.75,yaw:x<0?P/2:-P/2,lod:'lod2',name:'Street practical lamp'});
    for(let [x,z,yaw] of [[-6.75,-13.6,0],[6.75,-5.4,P],[6.75,20.2,P],[-6.75,24.0,0]])A('traffic-light',x,.145,z,{size:3.65,yaw,lod:'lod2',name:'Traffic signal'});
    for(let [x,z] of [[-7.2,8],[7.3,27],[-7.4,-21]])A('fire-hydrant',x,.145,z,{size:.72,lod:'lod2',name:'Hydrant'});
    for(let [x,z] of [[-7.15,17.5],[7.35,8.2],[-7.3,-12.3],[7.35,-32]])A('street-recycling-bin',x,.14,z,{size:.88,lod:'lod2',name:'Street litter bin'});
    for(let z of [-17,-14,-7,-3,19,23,28,31])for(let x of [-6.18,6.18])A('black-steel-street-bollard',x,.12,z,{size:.81,lod:'lod2',shadow:false,name:'Curbside bollard'});
    A('city-taxi',-3.25,.031,7.3,{size:4.65,fit:'span',vehicle:true,yaw:P,name:'Parked city taxi'});
    A('yellow-taxi',3.2,.031,-9.3,{size:4.85,fit:'span',vehicle:true,yaw:0,name:'Yellow cab'});
    A('hatchback',-3.45,.031,-25.7,{size:4.1,fit:'span',vehicle:true,yaw:P,name:'City hatchback'});
    A('delivery-van',3.53,.031,-34.3,{size:5.4,fit:'span',vehicle:true,yaw:0,name:'Night delivery van'});
    A('city-bus',3.67,.031,5.2,{size:10.5,fit:'span',vehicle:true,yaw:0,lod:'lod1',name:'Local bus'});
    A('delivery-scooter',-8.27,.14,-10.9,{size:1.26,vehicle:true,yaw:.22,lod:'lod2',name:'Delivery scooter'});
    for(let [x,z] of [[-7.87,19.85],[7.92,10.7],[-7.95,-19.3]])A('concrete-planter',x,.144,z,{size:1.25,fit:'height',yaw:P/2,lod:'lod2',name:'Street planting'});
    A('city-bicycle',-8.29,.15,4.2,{size:1.10,yaw:.15,lod:'lod2',name:'Cafe commuter bicycle'});
    A('city-bicycle',7.87,.15,15.0,{size:1.07,yaw:P-.2,lod:'lod2',name:'Transit commuter bicycle'});
    A('cardboard-boxes',10.8,.14,-12.8,{zone:'alley',size:.74,lod:'lod2',name:'Alley delivery boxes'});
    A('beer-crate-stack-full',14.2,.14,-7.77,{zone:'alley',size:.69,lod:'lod2',name:'Bar supply crate stack'});
    A('soda-crate-pair',26.7,.14,-7.76,{zone:'alley',size:.48,lod:'lod2',name:'Alley drink crates'});
    A('food-stall-stool',28.7,.14,-8.45,{zone:'alley',size:.56,lod:'lod2',name:'Street dining stool'});
    A('food-stall-stool',29.55,.14,-8.4,{zone:'alley',size:.56,lod:'lod2',name:'Street dining stool'});
    // Four distinct original Tevy storefront variants are combined along the alley;
    // their height is staged to the pedestrian scale and the outer wall.
    [
      ['neon-alley-bar-front-green-tile',16.2,-14.65,0],
      ['neon-alley-bar-front-plaster-and-tin',24.0,-14.65,0],
      ['neon-alley-bar-front-plaster',32.0,-14.65,0],
      ['neon-alley-bar-front-tin',16.2,-6.39,P],
      ['neon-alley-bar-front-green-tile',24.0,-6.39,P],
      ['neon-alley-bar-front-plaster-and-tin',32.0,-6.39,P]
    ].forEach(([slug,x,z,yaw])=>A(slug,x,.15,z,{zone:'alley',size:5.9,yaw,lod:'lod1',name:'Lantern passage bar frontage'}));
    A('drink-vending-machine-red',12.3,.14,-13.41,{zone:'alley',size:1.78,yaw:0,name:'Alley red vending'});
    A('drink-vending-machine-white',13.4,.14,-13.41,{zone:'alley',size:1.78,yaw:0,name:'Alley white vending'});
    A('dumpster',38.2,.03,-12.15,{zone:'alley',size:1.08,yaw:0,name:'Alley dumpster'});
    A('street-food-stall-cart',27.3,.025,-12.9,{zone:'alley',size:2.27,yaw:0,name:'Lantern food cart'});
    A('street-food-counter',36.35,.14,-7.62,{zone:'alley',size:1.12,yaw:P,name:'Late-night food counter'});
    A('round-steel-street-table',23.1,.14,-8.0,{zone:'alley',size:.73,name:'Outdoor cafe table'});
    A('restaurant-chair',22.4,.14,-8.0,{zone:'alley',size:.81,yaw:P/2,lod:'lod2',shadow:false,name:'Cafe chair'});
    A('restaurant-chair',23.75,.14,-8.0,{zone:'alley',size:.81,yaw:-P/2,lod:'lod2',shadow:false,name:'Cafe chair'});
    A('park-bench',-13,.18,37.0,{zone:'harbor',size:1.65,fit:'span',yaw:0,lod:'lod2',name:'Quay bench'});
    A('park-bench',13,.18,37.0,{zone:'harbor',size:1.65,fit:'span',yaw:0,lod:'lod2',name:'Quay bench'});
    A('park-bench',22,.18,37.0,{zone:'harbor',size:1.65,fit:'span',yaw:0,lod:'lod2',name:'Quay bench'});
    A('street-food-stall-cart',17,.18,35.4,{zone:'harbor',size:2.3,yaw:0,name:'Harbor snack stall'});
    A('street-food-stall-cart',-15,.18,35.3,{zone:'harbor',size:2.3,yaw:0,name:'Quayside snack stall'});
    A('canal-narrowboat',-11,-.98,46.1,{zone:'harbor',size:15,fit:'span',yaw:P/2,lod:'lod2',name:'Night ferry moored in basin'});
    A('speedboat',22,-.84,45.8,{zone:'harbor',size:7.1,fit:'span',yaw:P/2,lod:'lod2',name:'Harbor speedboat'});
    for(let x of [-28,-18,-8,2,12,22,30])A('city-street-lamp',x,.18,39.3,{zone:'harbor',size:4.9,yaw:P,lod:'lod2',name:'Promenade lamp'});
    A('concrete-planter',7.1,.18,35.7,{zone:'harbor',size:1.18,yaw:P/2,lod:'lod2',name:'Quay concrete planter'});
    A('concrete-planter',25.8,.18,36.7,{zone:'harbor',size:1.18,yaw:0,lod:'lod2',name:'Promenade planting'});
    A('bakers-awning-stall',-2.8,.18,35.5,{zone:'harbor',size:2.05,yaw:P,lod:'lod2',name:'Waterfront kiosk'});
    A('harbour-office',-46,.10,88,{zone:'harbor',size:13.7,fit:'height',yaw:P,lod:'lod2',shadow:false,name:'Opposite quay harbor office'});
    A('shipping-container-20ft',41,.07,80.8,{zone:'harbor',size:5.3,fit:'span',yaw:P/2,lod:'lod2',shadow:false,name:'Distant dock container'});
    A('shipping-container-20ft',48,.07,80.8,{zone:'harbor',size:5.3,fit:'span',yaw:P/2,lod:'lod2',shadow:false,name:'Distant dock container'});
    A('potted-aspidistra',-8.9,.15,20.0,{size:.83,lod:'lod2',name:'Potted storefront greenery'});
    A('potted-red-geranium',-8.91,.15,17.9,{size:.55,lod:'lod2',name:'Shop door geranium'});
    A('potted-pruned-pine-large',8.6,.15,14.3,{size:.85,lod:'lod2',name:'Urban cafe planting'});
    A('potted-aspidistra',12.7,.15,-7.86,{zone:'alley',size:.78,lod:'lod2',name:'Lantern bar plant'});
    A('potted-red-geranium',25.25,.15,-13.15,{zone:'alley',size:.52,lod:'lod2',name:'Night market flower pot'});
    A('potted-houseplant',35.2,.15,-7.65,{zone:'alley',size:.91,lod:'lod2',name:'Tea shop greenery'});
    A('potted-pruned-pine-large',-12.7,.18,35.8,{zone:'harbor',size:.92,lod:'lod2',name:'Waterfront tree pot'});
    A('potted-houseplant',24.05,.18,36.3,{zone:'harbor',size:1.03,lod:'lod2',name:'Cafe terrace planting'});
    A('silver-birch',32.9,.18,35.5,{zone:'harbor',size:4.8,lod:'lod2',shadow:false,name:'Quay street tree'});
    A('silver-birch',-33.1,.18,35.2,{zone:'harbor',size:4.9,lod:'lod2',shadow:false,name:'Quay street tree'});
    ctx.actor?.('rstyle-street-avatar',-7.58,.145,17.0,{zone:'avenue',clip:'Idle',yaw:P/2});
    ctx.actor?.('rstyle-varsity-npc',7.59,.145,10.1,{zone:'avenue',clip:'Idle',yaw:-P/2});
    ctx.actor?.('rstyle-plaid-npc',20.2,.14,-6.25,{zone:'alley',clip:'Mocap Talk',yaw:P});
    ctx.actor?.('rstyle-silver-dancer',10.45,.18,38.0,{zone:'harbor',clip:'Idle',yaw:0});
    // Four full-depth furnished rooms within actual street frontage shells. Each room uses its real building's transform.
    const rooms={cafe:{center:[-15,0,7.1],yaw:P/2},diner:{center:[15,0,-35.0],yaw:-P/2},market:{center:[15,0,-24.2],yaw:-P/2},residence:{center:[-15,0,-25],yaw:P/2}};
    function RA(room,slug,x,y,z,size,fit='span',yaw=0,lod='lod1'){let q=rooms[room],a=local(q.center,q.yaw,[x,y,z]),o=A(slug,...a,{size,fit,yaw:q.yaw+yaw,lod,zone:'avenue',name:'Interior / '+slug});if(o&&/fridge|vending|pendant-lamp/.test(slug)){(ctx.neonInteriorEmitters??=[]).push(o)}return o}
    function RB(room,name,x,y,z,w,h,d,c,rough=.68,em=null){let q=rooms[room];cube(name,local(q.center,q.yaw,[x,y,z]),[w,h,d],c,'avenue',q.yaw,true,rough,.08,em,em?.9:1)}
    function RL(room,x,y,z,col='#ffcb9c',intensity=12){let q=rooms[room],p=local(q.center,q.yaw,[x,y-.42,z]);pt(p,col,intensity*.43,6.6,'avenue');cube('Interior matte low-glare light fitting',local(q.center,q.yaw,[x,y+.16,z]),[.30,.10,.30],'#b6ab98','avenue',q.yaw,false,.65,.04,null,0);cube('Subtle recessed interior diffuser',local(q.center,q.yaw,[x,y+.10,z]),[.19,.025,.19],'#d8c7a8','avenue',q.yaw,false,.68,.04,'#c3a37d',.12)}
    function RS(room,text,sub,x,y,z,w,h){let q=rooms[room];sign('Interior menu / '+text,local(q.center,q.yaw,[x,y,z]),w,h,text,'#e9c294',q.yaw,'avenue',sub)}
    function RC(room,id,x,y,z,yaw=0,clip='Idle'){let q=rooms[room],p=local(q.center,q.yaw,[x,y,z]);ctx.actor?.(id,...p,{zone:'avenue',clip,yaw:q.yaw+yaw})}
    function roomFloor(room,color){for(let x=-4.4;x<4.6;x+=.50)RB(room,'Interior timber floor seam',x,.263,0,.025,.012,9.6,color,.67)}
    for(let q of Object.keys(rooms)){roomFloor(q,q==='diner'?'#59636a':'#5d544d');for(let x of [-2.65,2.65])for(let z of [-2.9,2.25])RL(q,x,2.89,z,q==='market'?'#d3e7f0':'#ffe3c3',q==='market'?8.0:9.0)}
    for(let room of ['cafe','diner','market','residence']){let q=rooms[room];pt(local(q.center,q.yaw,[0,1.85,4.35]),room==='market'?'#65bbc9':room==='residence'?'#9ba8e8':'#f0aa7b',3.7,5.2,'avenue');pt(local(q.center,q.yaw,[0,2.25,.75]),room==='market'?'#d8e8ef':'#f4dfc4',1.8,4.8,'avenue')}
    // Sora Cafe: espresso counter, snack display, real stools/chairs and warm lived-in details.
    RA('cafe','coffee-bar-counter',-2.5,.27,-3.5,1.65);RA('cafe','pastry-display-case',1.0,.27,-3.4,1.68);
    RA('cafe','drip-coffee-maker',-2.7,1.58,-3.3,.37,'height');RA('cafe','oak-kitchen-open-shelf',0,1.2,-4.45,1.5,'height');RS('cafe','SORA CAFE','ESPRESSO / TEA / DESSERT',0,2.55,-4.35,5.4,.69);
    for(let z of [-1.0,2.05]){RA('cafe','marble-bistro-table',-2.75,.27,z,1.06);RA('cafe','bentwood-cafe-chair',-3.6,.27,z,.98,'height',P/2);RA('cafe','bentwood-cafe-chair',-1.9,.27,z,.98,'height',-P/2);RA('cafe','takeaway-coffee-cup',-2.75,1.02,z,.19,'height',0,'lod2')}
    RA('cafe','leather-banquette-bench',3.7,.27,-1.7,2.2,'span',P/2);RA('cafe','marble-bistro-table',2.7,.27,-1.6,.95);RA('cafe','potted-houseplant',3.55,.27,3.7,.86,'height');RA('cafe','potted-aspidistra',-3.95,.27,3.8,.85,'height');RC('cafe','rstyle-street-avatar',-1,.28,-.6,P/2);RC('cafe','rstyle-classic-green',-.9,.28,-3.1,P);
    // City Diner: practical booths, dining tables, prep and service equipment.
    for(let z of [-2.8,.05,2.85]){RA('diner','leather-banquette-bench',-3.45,.27,z,1.60,'span',P/2);RA('diner','two-seat-restaurant-table',-2.0,.27,z,.95);RA('diner','restaurant-chair',-1.1,.27,z,.88,'height',-P/2)}
    RA('diner','coffee-bar-counter',2.7,.27,-3.4,1.7,'span',P/2);RA('diner','stainless-prep-table-long',3.55,.27,-1.4,2.3,'span',P/2);RA('diner','refrigerator',3.65,.27,-4.0,1.9,'height',-P/2);RA('diner','drink-vending-machine-red',3.7,.27,2.2,1.66,'height',-P/2);RA('diner','dome-pendant-lamp',-.7,2.35,.05,.53,'height');RS('diner','CITY DINER','OPEN ALL NIGHT / DAILY SPECIAL',0,2.55,-4.4,6,.73);
    RC('diner','rstyle-varsity-npc',-.2,.28,1.1,P);RC('diner','rstyle-classic-red',1.8,.28,-2.2,P/2);
    // Night Market: real shelves, refrigerated display and checkout, aisle stays clear.
    for(let z of [-2.8,-.2,2.5]){RA('market','grocery-shelf-run',-3.35,.27,z,2.30,'span',P/2);RA('market','produce-display',2.7,.27,z,1.6,'span',P/2)}
    RA('market','glass-door-fridge-row',0,.27,-4.0,4.1);RA('market','checkout-counter',2.8,.27,3.8,2.05);RA('market','nested-shopping-trolley-row',-3.7,.27,4.3,1.6);RS('market','NIGHT MARKET','FRESH / DAILY / OPEN 24 H',0,2.65,-4.41,6.1,.74);RC('market','rstyle-plaid-npc',.8,.28,-.2,P/2);RC('market','rstyle-classic-builder',2.3,.28,3.1,P);
    // Residence: a real furnished studio in the hotel building, partitioned sleep and kitchenette.
    RA('residence','sofa',-3.2,.27,1.1,2.5,'span',P/2);RA('residence','coffee-table',-1.7,.27,1.15,1.25);RA('residence','shaggy-area-rug',-1.35,.28,1.10,3.25);RA('residence','floor-lamp',-3.8,.27,3.2,1.65,'height');RA('residence','bookshelf',-3.6,.27,-2.1,2.05,'height',P/2);
    RA('residence','double-bed',1.9,.27,-3.1,2.55);RA('residence','wardrobe',3.7,.27,-3.7,2.05,'height',-P/2);RB('residence','Partial studio sleeping partition',.1,1.15,-2.8,.13,2.0,3.45,'#64717a',.77);
    RA('residence','kitchen-base-unit-sink',3.75,.27,.65,1.24,'span',-P/2);RA('residence','kitchen-base-unit-drawers',3.75,.27,2.15,1.24,'span',-P/2);RA('residence','refrigerator',3.74,.27,3.55,1.90,'height',-P/2);RA('residence','kitchen-table',.95,.27,2.1,1.45);RA('residence','wooden-chair',.65,.27,3.17,.87,'height');RA('residence','potted-houseplant',-4.0,.27,-4.0,1.1,'height');RC('residence','rstyle-silver-dancer',-1.15,.28,-.65,0);
    // Layered urban greenery: actual CC0 leafed plants and planted beds, retaining clear sidewalks and traffic.
    for(let [x,z,yaw] of [[-8.83,1.3,P/2],[8.83,2.15,-P/2],[-8.87,-28.0,P/2],[8.84,25.8,-P/2]]){A('potted-houseplant',x,.145,z,{size:.92,yaw,lod:'lod2'});A('potted-red-geranium',x,.145,z+.8,{size:.49,yaw,lod:'lod2'})}
    for(let x of [-29,-20,-5,5,19,29]){A('concrete-planter',x,.18,33.35,{zone:'harbor',size:1.68,fit:'span',lod:'lod2',yaw:P/2});A('juniper-shrub',x,.39,33.35,{zone:'harbor',size:1.04,fit:'span',lod:'lod2'});A('lady-fern',x+.4,.42,33.35,{zone:'harbor',size:.48,fit:'height',lod:'lod2'})}
    A('ginkgo-tree',-35,.18,34.2,{zone:'harbor',size:5.2,fit:'height',lod:'lod2',shadow:false});A('ginkgo-tree',35,.18,34.2,{zone:'harbor',size:5.0,fit:'height',lod:'lod2',shadow:false});
    ivyWall(18.8,-14.02,3.95,1.9,1,'alley');ivyWall(29.1,-7.03,3.91,2.0,-1,'alley');
    ctx.actor?.('rstyle-classic-blue',-7.6,.145,2.9,{zone:'avenue',clip:'Idle',yaw:P/2});ctx.actor?.('rstyle-bacon-npc',-16.5,.18,37.7,{zone:'harbor',clip:'Idle',yaw:0});
    flush()
  },
  update(ctx,t){for(let g of ctx.neonInteriorEmitters||[]){if(g.children.length&&!g.userData.lowGlare){g.userData.lowGlare=true;g.traverse(o=>{if(!o.isMesh||!o.material)return;let fix=m=>{if(!m?.emissive||m.emissiveIntensity<=.3)return m;let n=m.clone();n.emissiveIntensity=m.emissiveIntensity*.25;return n};o.material=Array.isArray(o.material)?o.material.map(fix):fix(o.material)})}}if(ctx.neonWater?.uniforms?.clock)ctx.neonWater.uniforms.clock.value=t;
    for(const f of ctx.neonFlags||[]){const p=f.g.attributes.position;for(let i=0;i<p.count;i++){let k=i*3,x=f.base[k],y=f.base[k+1];let drop=1-(y+.74)/1.48;p.setZ(i,.055*drop*Math.sin(x*8.2+t*1.9+f.phase)+.026*drop*Math.sin(y*7.1+t*2.6));}p.needsUpdate=true;}
  }
};
