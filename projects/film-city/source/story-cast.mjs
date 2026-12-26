import * as T from 'three'
import * as cast from './components/characters.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import fs from 'node:fs'
globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}}
const actors=[
 ['hero','Milo','Hero','hopeful','#221e26','#463644'],
 ['ivy','Ivy','Cousin','delighted','#573021','#a05934'],
 ['nico','Nico','Racer','confident','#21191b','#533939'],
 ['grandma','Grandma','Guide','warm','#98969b','#e5dfd9'],
 ['lila','Lila','Wall walker','resolute','#712d24','#bf5636'],
 ['joss','Joss','Leaf walker','curious','#69442a','#ab7040']]
const file=fs.readFileSync('models/roblox-style/varsity-npc.glb'),end=20+file.readUInt32LE(12),src=JSON.parse(file.subarray(20,end))
function floats(i){
 const a=src.accessors[i],v=src.bufferViews[a.bufferView],n={SCALAR:1,VEC3:3,VEC4:4}[a.type]
 if(a.componentType!==5126||v.byteStride)throw Error('Unexpected clip data')
 return new Float32Array(file.buffer,file.byteOffset+end+8+(v.byteOffset||0)+(a.byteOffset||0),a.count*n).slice()
}
function clips(root,idx){
 return src.animations.map((clip,ci)=>{
  const tracks=clip.channels.map(({target,sampler})=>{
   const s=clip.samplers[sampler],name=src.nodes[target.node].name,key=target.path
   if(!root.getObjectByName(name))throw Error(name)
   const times=floats(s.input),values=floats(s.output)
   if(key==='rotation')return new T.QuaternionKeyframeTrack(name+'.quaternion',times,values)
   return new T.VectorKeyframeTrack(name+'.'+(key==='translation'?'position':key),times,values)
  })
  let out=new T.AnimationClip(clip.name,-1,tracks)
  if(out.duration>1.2){
   const b=out.duration*(.32+idx*.052)
   for(let side of ['Left','Right'])tracks.push(new T.VectorKeyframeTrack(side+'Eye.scale',[0,b-.068,b,b+.028,b+.11,out.duration],[1,1,1,1,1,1,1,.085,1,1,.085,1,1,1,1,1,1,1]))
  }
  return out
 })
}
function group(p,name,x=0,y=0,z=0){let o=new T.Group();o.name=name;o.position.set(x,y,z);p.add(o);return o}
function add(p,name,g,c,x=0,y=0,z=0){
 let mat=typeof c==='string'?new T.MeshStandardMaterial({color:c,roughness:.63}):c
 let m=new T.Mesh(g,mat);m.name=name;m.position.set(x,y,z);p.add(m);return m
}
function oval(p,name,c,x,y,z,w,h,d){
 let m=add(p,name,new T.SphereGeometry(1,24,16),c,x,y,z);m.scale.set(w,h,d);return m
}
function stroke(p,name,c,pts,r){
 return add(p,name,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),24,r,9),c)
}
function strand(head,pts,w,base,shine){
 let path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),g=new T.BufferGeometry(),v=[],rgb=[],indices=[]
 for(let i=0;i<=24;i++){
  let t=i/24,d=path.getTangent(t),u=new T.Vector3(1,0,0).addScaledVector(d,-d.x).normalize(),b=d.clone().cross(u),r=w*Math.pow(Math.sin(.13+2.99*t),.54)
  for(let k=0;k<16;k++){
   let a=k*Math.PI/8,x=Math.cos(a)
   v.push(...path.getPoint(t).addScaledVector(u,x*r).addScaledVector(b,Math.sin(a)*r*.64).toArray())
   rgb.push(...new T.Color(base).lerp(new T.Color(shine),.14+.63*Math.exp(-9*(x+.23)**2)).toArray())
   let l=i*16+k,h=i*16+(k+1)%16;if(i)indices.push(l-16,h-16,l,h-16,h,l)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeVertexNormals()
 add(head,'Swept hair strand',g,new T.MeshStandardMaterial({vertexColors:true,roughness:.67,side:T.DoubleSide}))
}
const records=[]
for(const [i,[key,name,role,expression,hair,hi]] of actors.entries()){
 const id='rstyle-'+name.toLowerCase(),model=cast['create'+key[0].toUpperCase()+key.slice(1)]()
 const get=n=>model.getObjectByName(n)
 const hip=get('HumanoidRoot'),upper=get('UpperTorso'),lower=get('LowerTorso'),head=get('Head')
 const root=new T.Group();root.name='Avatar';root.userData={actor:name,role,expression,source:key}
 const body=group(root,'Body');body.add(model)
 // Bake widths into meshes and offsets so animated pivots remain orthogonal.
 function widen(parent,w,h,d,skip=()=>false){
  for(const o of parent.children){if(skip(o))continue;o.position.multiply(new T.Vector3(w,h,d));o.scale.multiply(new T.Vector3(w,h,d))}
 }
 widen(lower,1.48,1,1.25,o=>o===upper)
 widen(upper,1.52,1,1.27,o=>o.name==='Neck'||o.name.endsWith('UpperArm'))
 upper.name='Torso'
 for(let side of ['Left','Right']){
  const other=side==='Left'?'Right':'Left',s=side==='Left'?-1:1
  for(let [orig,target] of [['UpperArm','Arm'],['LowerArm','Elbow'],['Hand','Hand'],['UpperLeg','Leg'],['LowerLeg','Knee'],['Foot','Foot']]){
   let n=get(side+orig);n.name='new'+other+target
   if(target==='Arm'){n.position.x=s*.553;n.rotation.z=s*.113}
   if(target==='Leg')n.position.x=s*.193
   if(target==='Hand'){
    let skin=n.getObjectByName('Hand palm').material;n.clear()
    oval(n,'Palm',skin,0,-.061,0,.122,.095,.122)
    const grip=add(n,'Curved grip',new T.TorusGeometry(.09,.047,12,30,Math.PI*1.45),skin,0,-.139,.035)
    grip.rotation.z=-.23;grip.rotation.y=s*.45
    oval(n,'Thumb',skin,-s*.078,-.104,.093,.046,.076,.044)
   }else widen(n,target==='Foot'?1.23:1.36,1,1.17,o=>o.isGroup)
  }
 }
 model.traverse(o=>{if(o.name.startsWith('new'))o.name=o.name.slice(3)})
 if(i===3)for(let o of hip.children)if(o.name.startsWith('Skirt')){o.scale.x*=1.26;o.scale.z*=1.12;o.position.x*=1.26;o.position.z*=1.12}
 head.scale.setScalar(1.07)
 const shell=get('Sculpted block head');shell.name='HeadShell';shell.geometry=new RoundedBoxGeometry(.703,.659,.621,6,.119)
 const face=group(head,'Face'),mouth=group(face,'Mouth',0,-.145,.324),rest=group(mouth,'MouthRest'),speech=group(mouth,'MouthSpeech',0,0,.009)
 speech.scale.setScalar(.001)
 const open=i===1||i===5,eyes={}
 for(const side of [-1,1])eyes[side]=group(face,side===1?'LeftEye':'RightEye',side*.146,.046,.315)
 for(const o of [...head.children]){
  const s=Math.sign(o.position.x)||1
  if(/^(Eye white|Iris rim|Iris|Pupil|Eye catchlight)$/.test(o.name)){
   o.position.sub(eyes[s].position);eyes[s].add(o)
   if(o.name==='Eye catchlight')o.material=new T.MeshBasicMaterial({color:'#ffffff'})
  }
  if(/^(Upper lash rim|Eyebrow|Smile|Lower lip edge|Open smile cavity|Smile tooth band|Tongue accent|Quiff lock|Crown swept|Swept sculpted|Fringe sweep|Swept front|Silver hair sweep|Fringe lock)/.test(o.name))head.remove(o)
  if(o.name==='Nose')o.scale.multiplyScalar(.65)
  if(o.name==='Cheek')o.scale.multiplyScalar(.83)
 }
 for(let s of [-1,1]){
  const eye=eyes[s],w=i===2?.077:i===4?.081:.089
  stroke(eye,'Upper lid',hair,[[-.073,.025,.006],[-.043,w-.009,.011],[.015,w,.01],[.069,.036,.005]],.007)
  const [start,mid,stop]=[[.184,.177,.165],[.179,.19,.16],s<0?[.185,.174,.158]:[.163,.174,.181],[.171,.177,.156],[.155,.17,.184],s<0?[.194,.18,.153]:[.184,.177,.164]][i]
  const offset=i===5&&s<0?.012:0
  stroke(face,'Brow',i===3?'#736864':hair,[[s*.083,start+offset,.319],[s*.147,mid+offset,.318],[s*.211,stop+offset,.31]],i===3?.011:.014)
  if(i===1||i===4)stroke(eye,'Lash',hair,[[s*.052,.058,.011],[s*.076,.052,.009],[s*.087,.064,.006]],.006)
 }
 if(open){
  const w=i===1?.098:.09,h=i===1?.055:.05
  oval(rest,'Open smile','#542231',0,0,0,w,h,.015)
  oval(rest,'Tongue','#e88b8b',0,-h*.54,.012,w*.58,h*.29,.005)
  add(rest,'Upper teeth',new RoundedBoxGeometry(.109,.017,.009,3,.004),'#fff7ea',0,.022,.014)
 }else{
  const [left,mid,right]=[[.026,-.017,.033],[],[.01,-.017,.044],[.026,-.019,.033],[.01,-.017,.025]][i]
  stroke(rest,'Smile','#512129',[[-.108,left,0],[-.049,mid+.009,.003],[.006,mid,.004],[.059,mid+.015,.003],[.104,right,0]],.011)
 }
 oval(speech,'Speech mouth cavity','#461b25',0,-.004,0,.114,.077,.013)
 add(speech,'Speech upper teeth',new RoundedBoxGeometry(.155,.025,.011,2,.004),'#fff7ed',0,.038,.011)
 oval(speech,'Speech tongue','#d47b7e',0,-.044,.012,.071,.022,.006)
 if(i!==5){
  for(let k=0;k<10;k++){
   let t=k/9,x=(t-.5)*.613,s=i===2?-1:1
   let tip=[.221+.071*Math.abs(t-.35),.21+.032*Math.cos(t*6),.21+.075*t,.229+.018*Math.sin(t*4),.205+.055*Math.abs(2*t-1)][i]
   let shift=[.115,.05,-.121,.068,-.07][i]
   strand(head,[[x*.74,.272,-.227],[x*.81-shift*.33,.394,.003],[x*.85-shift,.388+(i===0?.066:i===2?.04:.012)*Math.sin(t*Math.PI),.213],[x,.312,.319],[x+shift*.48,tip,.325]],.068,hair,hi)
  }
 }else{
  const cap=get('Cap crown').material
  get('Cap crown').geometry=new RoundedBoxGeometry(.752,.203,.673,6,.097)
  get('Cap peak').geometry=new RoundedBoxGeometry(.603,.051,.336,4,.025)
  get('Cap badge').position.z=.333
  let leaf=oval(head,'Leaf badge','#d5ea8b',0,.334,.348,.053,.023,.009);leaf.rotation.z=.45
 }
 if(i===1)get('Hair clip').position.z=.38
 if(i===2)for(let s of [-1,1])stroke(head,'Racer hair accent',hi,[[s*.27,.238,.299],[s*.327,.206,.216],[s*.357,.14,.048]],.017)
 if(i===3)for(let o of head.children)if(o.name==='Glasses frame')o.position.z=.373
 root.updateMatrixWorld(true)
 let anim=clips(root,i),buffer=Buffer.from(await new GLTFExporter().parseAsync(root,{binary:true,animations:anim})),j=JSON.parse(buffer.subarray(20,20+buffer.readUInt32LE(12)))
 let path='models/roblox-style/'+id.slice(7)+'.glb'
 fs.writeFileSync('.six/'+id+'.glb',buffer)
 records.push({id,name:name+' · '+role+' — Block style',category:'characters',path,source:'story-cast.mjs',sourceName:'Roblox-style originals',desc:name+' in a new articulated block style with a '+expression+' expression.',tags:['story cast','animated',role],referenceId:key,referenceImage:'/components/story-references/'+id+'.png',meshes:j.meshes.length,triangles:j.meshes.reduce((n,m)=>n+m.primitives.reduce((s,p)=>s+j.accessors[p.indices??p.attributes.POSITION].count/3,0),0),instances:0,dimensions:new T.Box3().setFromObject(root).getSize(new T.Vector3()).toArray(),bytes:buffer.length,gltfNodes:j.nodes.length,gltfMeshes:j.meshes.length,extensions:j.extensionsUsed||[],animations:anim.map(a=>({name:a.name})),speechMouth:{clips:['Talk','Mocap Talk'],type:'Procedural mouth shapes'},license:'Frame Studio character adaptation. See separate motion source credits.',expression})
 console.log(name,anim.length,buffer.length)
}
fs.writeFileSync('.six/assets.json',JSON.stringify(records,null,2))
