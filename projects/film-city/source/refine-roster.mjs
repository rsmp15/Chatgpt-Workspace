import * as T from 'three'
import fs from 'node:fs'
const folder='.detail-review'
fs.mkdirSync(folder,{recursive:true})
for(const rec of JSON.parse(fs.readFileSync('components/character-grid-fit-data.json')).characters){
 const id=rec.id.slice(7),name=id+'.glb',base=folder+'/base-'+name
 if(!fs.existsSync(base))fs.copyFileSync('models/roblox-style/'+name,base)
 const raw=fs.readFileSync(base),end=20+raw.readUInt32LE(12),j=JSON.parse(raw.subarray(20,end)),chunks=[raw.subarray(end+8)]
 let offset=chunks[0].length
 const each=(re,fn)=>j.nodes.filter(n=>re.test(n.name)).forEach(fn)
 const scale=(re,x,y=x,z=1)=>each(re,n=>n.scale=(n.scale||[1,1,1]).map((s,i)=>s*[x,y,z][i]))
 const move=(re,x,y,z=0)=>each(re,n=>n.translation=(n.translation||[0,0,0]).map((s,i)=>s+[x,y,z][i]))
 function add(a,type){
  let b=Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength),pad=(-b.length)&3
  let obj={bufferView:j.bufferViews.push({buffer:0,byteOffset:offset,byteLength:b.length})-1,count:a.count,type,componentType:a.array instanceof Uint16Array?5123:a.array instanceof Uint32Array?5125:5126}
  if(type==='VEC3'){let box=new T.Box3().setFromBufferAttribute(a);obj.min=box.min.toArray();obj.max=box.max.toArray()}
  chunks.push(b,Buffer.alloc(pad));offset+=b.length+pad;return j.accessors.push(obj)-1
 }
 function mesh(parent,label,g,color,lit=true){
  if(!g.attributes.normal)g.computeVertexNormals()
  let c=new T.Color(color),m={name:label,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...c.toArray(),1],roughnessFactor:.72,metallicFactor:0}}
  if(!lit){m.extensions={KHR_materials_unlit:{}};j.extensionsUsed=[...new Set([...(j.extensionsUsed||[]),'KHR_materials_unlit'])]}
  let p={attributes:{POSITION:add(g.attributes.position,'VEC3'),NORMAL:add(g.attributes.normal,'VEC3')},material:j.materials.push(m)-1}
  if(g.attributes.color)p.attributes.COLOR_0=add(g.attributes.color,'VEC3')
  if(g.index)p.indices=add(g.index,'SCALAR')
  let n={name:label,mesh:j.meshes.push({primitives:[p]})-1}
  j.nodes.find(o=>o.name===parent).children.push(j.nodes.push(n)-1)
 }
 function wave(points,w,col,light,label='Swept lock',parent='Head'){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),g=new T.BufferGeometry(),v=[],rgb=[],idx=[]
  for(let i=0;i<=32;i++){
   let t=i/32,q=path.getPoint(t),d=path.getTangent(t),u=new T.Vector3(-d.y,d.x,0).normalize(),b=d.clone().cross(u),r=w*Math.pow(Math.sin(Math.PI*(.11+.889*t)),.64)
   for(let k=0;k<16;k++){
    let a=k*Math.PI/8,x=Math.cos(a),z=Math.sin(a)
    v.push(...q.clone().addScaledVector(u,x*r).addScaledVector(b,z*r*.57).toArray())
    rgb.push(...new T.Color(col).lerp(new T.Color(light),(.15+.85*Math.exp(-18*(x-.28)**2))*(.68+.32*Math.cos(8*t))).toArray())
    let l=i*16+k,h=i*16+(k+1)%16;if(i)idx.push(l-16,h-16,l,h-16,h,l)
   }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(idx);mesh(parent,label,g,0xffffff,false)
 }
 function panel(parent,pts,color,label){
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex([0,1,2,0,2,3]);mesh(parent,label,g,color,false)
 }
 function tint(re,hex,em=0){
  each(re,n=>{if(n.mesh==null)return;for(let p of j.meshes[n.mesh].primitives){
   let m=structuredClone(j.materials[p.material]),c=new T.Color(hex)
   m.pbrMetallicRoughness.baseColorFactor=[...c.toArray(),1];m.emissiveFactor=c.multiplyScalar(em).toArray();p.material=j.materials.push(m)-1
  }})
 }
 if(id==='silver-dancer'){
  scale(/long flowing|front ribbon|ribbon highlight|Back silver/,1.09,.94)
  scale(/ribbon volume/,.8,.7);scale(/UpperSleeve|OuterSleeve|Forearm/,.82,1,.88)
  scale(/Hand$/,1.01,1.01);move(/hairclip/,.09,-.07,.045)
  tint(/Palm|Thumb|fingers|Forearm|Neck/,'#dddfe2',.14)
  tint(/silver hair|silver waves|curtain fringe|ribbon|crown wave|side wave/i,'#e1e5ea',.11)
  for(let s of [-1,1]){
   for(let i=0;i<4;i++){
    let a=i*.036
    wave([[0,.90-a,.11],[s*(.23+a),.92-a,.17],[s*(.49+a),.77-a,.19],[s*(.50+a),.61-a,.17],[s*(.43+a),.49-a,.13]],.071,i%2?'#74767a':'#999ca0','#ffffff')
   }
   for(let i=0;i<3;i++){
    let a=i*.067
    wave([[s*.24,.79,.25],[s*(.335+a),.52,.37],[s*(.36+a),.13,.39],[s*(.405+a),-.25,.40],[s*(.46+a),-.63+i*.09,.39],[s*(.38+a),-.84+i*.09,.36]],i===2?.013:.046,s>0?'#9a9b9e':'#797b7f',s>0?'#ffffff':'#c4c5c7')
   }
   for(let i=0;i<3;i++)wave([[0,.92,.16],[s*(.09+i*.036),.85,.34],[s*(.12+i*.05),.64,.405],[s*(.21+i*.052),.515+i*.02,.413]],.057,'#8b8c90','#ecedef')
   panel('Torso',[[s*.22,.416,.225],[s*.31,.34,.26],[s*.117,.152,.278],[0,.31,.28]],'#26262b','Folded lapel')
   panel('Torso',[[0,.30,.283],[s*.117,.21,.282],[s*.063,.12,.28],[0,.235,.284]],'#424247','Tie fold')
  }
  panel('Torso',[[-.05,.27,.287],[.05,.27,.287],[.025,.01,.279],[-.023,.01,.279]],'#16161a','Slim black tie')
 }
 if(id==='varsity-npc'){
  scale(/lens|eyewear rim|reflection/i,1.05,1.12);move(/eyewear rim/,0,-.054);scale(/Smile/,1,1.55);move(/^Mouth$/,0,-.025)
  scale(/brushed quiff/,.94,.93);scale(/TorsoShell/,1.01,1.015);scale(/Hand$/,1.07,1.06,1.04)
  tint(/purple lens/,'#5b367e',.06)
  for(let s of [-1,1])for(let i=0;i<4;i++)wave([[.13*s,.73,-.09],[.03*s,.93,.04],[s*(.21+.034*i),.81,.28],[s*(.27+.035*i),.60,.31]],.048,'#301713','#88593b')
 }
 if(id==='plaid-npc'){
  move(/^Face$/,0,.111,.012);scale(/oval eye/,.82,.83);scale(/Arched brow/,1.2,1.22);move(/Arched brow/,0,-.026)
  scale(/BlockSleeve/,1.01,.83);scale(/BlockLeg/,1,1.04)
  for(let s of [-1,1])for(let i=0;i<5;i++)wave([[0,.675+i*.038,.354],[s*.18,.735+i*.036,.318],[s*.34,.74+i*.022,.19],[s*.36,.49+i*.032,.09]],.046,'#241d16','#594834')
 }
 if(id==='bacon-npc'){
  scale(/Classic smile/,1.08,1.32);move(/^Mouth$/,0,.025)
  scale(/brown hair/,1.03,.98);scale(/Hand$/,1.09,1.06);scale(/TorsoShell/,1.01,1.01)
  for(let s of [-1,1])for(let i=0;i<4;i++)wave([[s*.02,.79,.12],[s*(.18+.03*i),.84,.31],[s*(.24+.034*i),.65,.39],[s*(.21+.045*i),.405+i*.025,.395]],.047,'#56260d','#b97637')
  panel('Torso',[[-.145,.17,.263],[.145,.17,.263],[.138,-.418,.263],[-.138,-.418,.263]],'#06365b','Blue shirt insert')
 }
 if(id==='crown-npc'){
  move(/^Face$/,0,.143,.014);scale(/Large dark pupil/,.61,.64);scale(/eyewear frame|eyewear lens/,1.1,.91)
  each(/pupil|eyewear frame|eyewear lens/,n=>n.translation[0]*=1.24)
  scale(/Tall golden crest/,1,.86);scale(/wrapped scarf/,1,.88);move(/wrapped scarf/,0,-.025)
  each(/scarf tail|scarf stripe|Scarf thread/,n=>{n.translation[0]-=.073*(.33-n.translation[1]);n.translation[2]+=.04})
 }
 if(id==='battle-dummy'){
  move(/^Face$/,0,.064,.016);scale(/Narrowed eye|Stern lid/,1.48,.82);scale(/Crooked smirk/,1.24,1.15)
  scale(/angular fringe/,1.05,.88);move(/angular fringe/,0,.147)
  for(let s of [-1,1])for(let i=0;i<8;i++){
   let a=i*.081
   wave([[0,.73,-.06],[s*.19,.83,.07],[s*.36,.9-a*.6,.13],[s*(.49+.06*Math.sin(i*4)),.92-a*.86,.13]],.049,s===1&&i===3?'#841c26':'#777787','#dddfea')
  }
  for(let i=0;i<7;i++){let x=-.29+i*.087;wave([[x*.5,.84,.19],[x-.08,.75,.345],[x,.66,.388],[x+.087,.565+.027*(i%3),.39]],.048,i===5?'#912f3c':'#878595',i===5?'#dd7478':'#d5d6df')}
  scale(/BlockSleeve/,1,1.1)
 }
 if(id==='street-avatar'){
  scale(/Smile/,1.2,1.5);move(/^Mouth$/,0,.018);scale(/^Eye$/, .79,1);move(/^Eye$/,0,.043)
  scale(/cap shell/,1.11,1.15,1.09);scale(/visor/,1.09,1.2,1.14)
  scale(/Hand$/,1.1,1.09);scale(/Sleeve|Forearm/,1.05,1,1.03);scale(/Sneaker|toe|Sole/,1.04,1.08,1.04)
  tint(/Palm|Thumb|fingers/,'#bbbfc2',.1)
 }
 if(id==='frost-boss'){
  scale(/visor eye/,1.02,1.15);move(/visor eye/,0,-.074,.045)
  scale(/arctic helmet/,.98,1.12);scale(/central arctic crest/,1,1.22)
  for(let s of [-1,1]){
   for(let i=0;i<10;i++){
    let t=i/9
    wave([[s*.43,.22,-.39],[s*.94,.41,-.39],[s*1.35,.53+.58*t,-.41],[s*(1.68-.19*t),.44+1.31*t,-.43]],.064,'#0c1722','#233745','Flight feather','Torso')
   }
   wave([[s*.42,.31,.015],[s*.6,.53,.04],[s*.65,.97,.06]],.064,'#125778','#55ccea','Glacial spur','Torso')
  }
 }
 if(id==='classic-builder'){
  scale(/White eye|Eye outline/,1.38,1.46);move(/White eye|Eye outline|Upward pupil/,0,.048,.018)
  move(/Upward pupil/,0,.004,.019);scale(/Upward pupil/,.88,.9)
  scale(/^Mouth$/,1.08,1.13);move(/^Mouth$/,0,-.017,.014);move(/Pink tongue/,0,.011,.021);scale(/Upper tooth/,.04,.04)
  tint(/Open smile/,'#65112b',.12);tint(/Pink tongue/,'#f48fb9',.16)
  scale(/BlockSleeve/,1,1.07);scale(/YellowShoe/,1,1.15)
  for(let i=0;i<7;i++){let x=-.3+i*.1;wave([[x,.72,-.17],[x-.05,.84,.12],[x+.04,.77,.32],[x+.02,.685+.04*Math.sin(i*2),.35]],.078,'#382118','#74523c')}
 }
 if(id==='classic-builder'){
  move(/Eye outline/,0,-.21,.025)
  each(/Eye outline/,n=>{let a=j.accessors[j.meshes[n.mesh].primitives[0].attributes.POSITION];n.translation[0]=a.min[0]<0?.047:-.047})
  move(/^Face$/,0,.046,.006)
  scale(/White eye/,1.08,1.04)
  move(/Pink tongue/,0,.016,.01)
  scale(/Loose brushed waves/,1,.96)
 }
 if(id==='plaid-npc'){
  move(/Arched brow/,0,-.112,.017)
  move(/Soft oval eye/,0,-.018,0)
 }
 if(id==='battle-dummy'){
  move(/Stern lid/,0,.082,.015)
  each(/Stern lid/,n=>{let a=j.accessors[j.meshes[n.mesh].primitives[0].attributes.POSITION];n.translation[0]=a.min[0]<0?.06:-.06})
  move(/Cheek crease/,.041,0,.035)
  move(/Narrowed eye|Narrow pupil/,0,.02,.016)
  move(/Crooked smirk/,-.034,-.02,0)
 }
 if(id==='crown-npc'){
  move(/Large dark pupil/,0,.032,.008)
  move(/wrapped scarf/,0,.104,.065)
  move(/Concealed smile/,0,-.084,0)
  scale(/eyewear lens/,1.04,1.03)
 }
 if(id==='street-avatar'){
  scale(/curved visor/,1,1.03,1.06);move(/curved visor/,0,-.042,.01)
  tint(/Sneaker|toe/,'#f2f2f0',.15)
 }
 if(id==='varsity-npc'){
  tint(/purple lens/,'#593274',.04)
  scale(/Hand$/,1.02,1.04)
  tint(/Rounded shoe toe/,'#ffffff',.22)
 }
 if(id==='silver-dancer'){
  each(/long flowing silver|front ribbon|ribbon highlight|Back silver/,n=>{
   let prim=j.meshes[n.mesh].primitives[0],a=j.accessors[prim.attributes.POSITION],v=j.bufferViews[a.bufferView],arr=new Float32Array(raw.buffer,raw.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0),a.count*3).slice()
   let s=Math.sign(a.max[0]+a.min[0])
   for(let i=0;i<arr.length;i+=3){
    let y=arr[i+1],t=Math.max(0,Math.min(1,(.53-y)/1.35))
    arr[i]+=s*(.095*Math.sin(t*3.35)**2+.024*Math.sin(10*t))
   }
   prim.attributes.POSITION=add(new T.BufferAttribute(arr,3),'VEC3')
  })
  for(let s of [-1,1]){
   wave([[s*.07,.905,.06],[s*.29,.937,.13],[s*.51,.884,.16],[s*.649,.788,.18]],.015,'#8b8d90','#f8f8fa')
   wave([[s*.36,.49,.32],[s*.37,.12,.38],[s*.44,-.23,.427],[s*.6,-.54,.411],[s*.64,-.66,.33]],.017,'#969699','#ffffff')
   wave([[s*.13,.83,.27],[s*.23,.73,.42],[s*.279,.49,.428],[s*.303,.224,.424],[s*.26,.10,.414]],.024,'#909193','#eeeeef')
   panel('Torso',[[s*.225,.42,.265],[s*.25,.361,.283],[s*.122,.159,.299],[0,.298,.298]],'#303036','Pointed collar')
   panel('Torso',[[0,.313,.306],[s*.092,.212,.31],[s*.055,.135,.315],[0,.235,.319]],'#55555a','Satin tie')
  }
  scale(/UpperSleeve|OuterSleeve|Forearm/,1.055,1,1)
  move(/hairclip/,.038,-.023,.019)
  tint(/Palm|Thumb|fingers|Forearm|Neck/,'#e4e6e8',.23)
 }
 if(id==='silver-dancer'){
  scale(/Back silver waves|long flowing silver/,.86,1)
  scale(/ribbon volume/,.83,.83)
  for(let s of [-1,1]){
   for(let i=0;i<4;i++){
    let t=i*.047
    wave([[s*.02,.912,.2],[s*(.18+t),.907-.36*t,.28],[s*(.36+t),.81-.34*t,.305],[s*(.42+t),.68-.24*t,.32],[s*(.405+t),.55+.18*t,.31]],.051,i%2?'#88898c':'#acadb1',s>0?'#ffffff':'#d7d8da')
   }
   for(let i=0;i<2;i++){
    let t=i*.09
    wave([[s*(.27+t),.61,.344],[s*(.31+t),.39,.401],[s*(.334+t),.08,.433],[s*(.353+t),-.24,.445],[s*(.46+t),-.66,.45],[s*(.392+t),-.851,.395]],i===0?.034:.057,s>0?'#a7a9ac':'#77797c',s>0?'#ffffff':'#c6c7ca')
   }
  }
  for(let i=0;i<5;i++){
   let x=i*.051-.126
   wave([[x*.55,.89,.22],[x-.03,.804,.375],[x-.012,.622,.429],[x+.052,.475+.016*Math.abs(i-2),.429]],.046,'#999a9e','#d8d9dd')
  }
  move(/hairclip/,-.024,0,.034)
  scale(/Hand$/,.95,.95,.95)
  each(/Elbow$|Hand$|Forearm|Sleeve/,n=>n.translation[1]*=1.073)
  scale(/UpperSleeve|Forearm/,1,1.073)
  scale(/OuterSleeve/,1,.81)
  for(let side of ['Left','Right']){
   const cuff=new T.BoxGeometry(.206,.134,.21,1,1,1);cuff.translate(0,-.387,0)
   mesh(side+'Elbow','Black wrist band',cuff,'#131316')
  }
 }
 if(id==='classic-builder'){
  scale(/Open smile/,1.09,1.03)
  scale(/Pink tongue/,.93,.74);move(/Pink tongue/,0,-.021,0)
  move(/White eye|Upward pupil|Eye outline/,0,.018,.003)
 }
 if(id==='street-avatar'){
  move(/curved visor/,0,.032,0)
  tint(/Sneaker/,'#92313a',.02)
 }
 if(id==='silver-dancer'){
  each(/Swept lock|silver hair$|front ribbon|ribbon highlight|Back silver|side wave|crown wave/,n=>{
   let prim=j.meshes[n.mesh].primitives[0],a=j.accessors[prim.attributes.POSITION],v=j.bufferViews[a.bufferView],source=Buffer.concat(chunks),arr=new Float32Array(source.buffer,source.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),a.count*3).slice()
   for(let i=0;i<arr.length;i+=3){
    let x=arr[i],y=arr[i+1],side=Math.min(1,Math.max(0,(Math.abs(x)-.21)/.16))
    if(x<0)arr[i]+=side*(.04+.092*Math.exp(-((y-.005)**2)/.145))
    else arr[i]+=side*(.078*Math.exp(-((y+.45)**2)/.067)-.03)
   }
   prim.attributes.POSITION=add(new T.BufferAttribute(arr,3),'VEC3')
  })
  for(let i=0;i<3;i++){
   let a=i*.035
   wave([[.06,.93,.18],[.19+a,.899,.282],[.304+a,.748,.366],[.377+a,.57,.328]],.023,'#c9cacf','#ffffff')
  }
  wave([[.346,.54,.411],[.391,.18,.408],[.442,-.26,.438],[.56,-.57,.43],[.566,-.738,.409]],.022,'#d8d9db','#ffffff')
  move(/RightArm$/,.038,0,0)
 }
 if(id==='classic-builder'){
  for(let s of [-1,1]){
   const pts=[[-.103,-.063],[-.099,.029],[-.063,.079],[0,.09],[.058,.07],[.093,.028],[.101,-.059]].map(([x,y])=>new T.Vector3(.125*s+x,.509+y,.399))
   mesh('Face','Curved eye contour',new T.TubeGeometry(new T.CatmullRomCurve3(pts),32,.009,8,false),'#221819',false)
  }
 }
 if(id==='crown-npc'){
  for(let s of [-1,1]){
   let x=s*.156
   const pts=[[-.134,.086],[.134,.086],[.134,-.083],[-.134,-.083],[-.134,.086]]
   for(let i=0;i<4;i++){
    let line=pts.slice(i,i+2).map(([a,b])=>new T.Vector3(x+a,.485+b,.478))
    mesh('Face','Rectangular eyeglass piping',new T.TubeGeometry(new T.LineCurve3(...line),2,.007,8),'#1a1516',false)
   }
  }
  tint(/White protruding/,'#ffffff',.07)
 }
 if(id==='frost-boss'){
  for(let s of [-1,1]){
   wave([[s*.11,.21,.345],[s*.218,.33,.356],[s*.245,.46,.355],[s*.302,.55,.31]],.012,'#080e17','#304155','Visor cheek seam')
   wave([[s*.214,.33,.355],[s*.298,.39,.328],[s*.34,.39,.26]],.009,'#0a111e','#142439','Visor branch')
   wave([[s*.14,.68,.243],[s*.28,.808,.203],[s*.352,.955,.092]],.044,'#122033','#344358','Helmet horn')
  }
 }
 if(id==='silver-dancer'){
  for(let side of ['Left','Right']){
   let sleeve=new T.CylinderGeometry(.104,.101,.189,24);sleeve.translate(0,-.015,0)
   mesh(side+'Elbow','Elbow knit',sleeve,'#222127')
   let band=new T.BoxGeometry(.205,.132,.21);band.translate(0,-.271,0)
   mesh(side+'Elbow','Pearl sleeve band',band,'#dbdbdc')
   const hand=j.nodes.find(n=>n.name===side+'Hand')

  }
  tint(/Palm|Thumb|fingers/,'#ccd0d3',.115)
  each(/Swept lock/,n=>{
   let p=j.meshes[n.mesh].primitives[0],a=j.accessors[p.attributes.POSITION]
   if(a.max[0]>.25){
    let k=j.accessors[p.attributes.COLOR_0],v=j.bufferViews[k.bufferView],src=Buffer.concat(chunks),arr=new Float32Array(src.buffer,src.byteOffset+v.byteOffset,k.count*3).slice()
    for(let i=0;i<arr.length;i++)arr[i]=Math.min(1,arr[i]*1.48)
    p.attributes.COLOR_0=add(new T.BufferAttribute(arr,3),'VEC3')
   }
  })
  move(/hairclip/,.014,.024,.012)
 }
 const h=()=>{j.buffers[0].byteLength=offset;let a=Buffer.from(JSON.stringify(j));return Buffer.concat([a,Buffer.alloc((-a.length)&3,32)])}
 let data=h(),header=Buffer.from(raw.subarray(0,20));header.writeUInt32LE(28+data.length+offset,8);header.writeUInt32LE(data.length,12)
 let bin=Buffer.from(raw.subarray(end,end+8));bin.writeUInt32LE(offset)
 fs.writeFileSync(folder+'/'+name,Buffer.concat([header,data,bin,...chunks]))
}
