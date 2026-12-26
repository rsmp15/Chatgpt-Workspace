import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import * as T from 'three';import {BVHLoader} from 'three/addons/loaders/BVHLoader.js';
const base=path.dirname(fileURLToPath(import.meta.url)),modelDir=process.env.FRAME_CHARACTER_OUTPUT||path.join(base,'models','roblox-style'),sourceFile=path.join(base,'mocap','07_01.bvh');
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),down=V(0,-1,0),up=V(0,1,0);
const bvh=new BVHLoader().parse(fs.readFileSync(sourceFile,'utf8')),src=bvh.skeleton.bones[0],mix=new T.AnimationMixer(src);
const action=mix.clipAction(bvh.clip);action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true;action.play();
const names=['Hips','Spine1','Head','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase'];
const read=t=>{mix.setTime(t);src.updateMatrixWorld(true);return Object.fromEntries(names.map(n=>[n,src.getObjectByName(n).getWorldPosition(V())]));};
const heading=read(2.3).Hips.clone().sub(read(.2).Hips);const align=Q().setFromAxisAngle(up,-Math.atan2(heading.x,heading.z));
function pose(t){let p=read(t);for(let n of names)p[n].applyQuaternion(align);return p;}
function signature(p){let a=[];for(let n of names.slice(1))a.push(...p[n].clone().sub(p.Hips).toArray());return a;}
let best={score:Infinity};for(let a=.42;a<=.65;a+=1/120){const pa=signature(pose(a));for(let b=a+.96;b<=a+1.20;b+=1/120){const pb=signature(pose(b)),score=pa.reduce((s,v,i)=>s+(v-pb[i])**2,0);if(score<best.score)best={a,b,score};}}
const {a:start,b:end}=best,duration=end-start,frames=Math.round(duration*60)+1,times=Array.from({length:frames},(_,i)=>duration*i/(frames-1)),samples=times.map(t=>pose(start+t));
const hipMean=samples.reduce((s,p)=>s+p.Hips.x,0)/frames, sourceLeg=samples.map(p=>p.LeftUpLeg.distanceTo(p.LeftLeg)+p.LeftLeg.distanceTo(p.LeftFoot)).reduce((a,b)=>a+b,0)/frames;
const delta=(p,a,b)=>p[b].clone().sub(p[a]).normalize();
function basis(x,y){x.normalize();const z=x.clone().cross(y).normalize();y=z.clone().cross(x).normalize();return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));}
function readGlb(file){const b=fs.readFileSync(file),len=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+len));return {j,bin:b.subarray(28+len),original:b};}
function writeGlb(file,j,bin){const json=Buffer.from(JSON.stringify(j)),jp=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]),bp=Buffer.concat([bin,Buffer.alloc((4-bin.length%4)%4)]),h=Buffer.alloc(20),bh=Buffer.alloc(8);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+jp.length+bp.length,8);h.writeUInt32LE(jp.length,12);h.writeUInt32LE(0x4e4f534a,16);bh.writeUInt32LE(bp.length);bh.writeUInt32LE(0x004e4942,4);fs.writeFileSync(file,Buffer.concat([h,jp,bh,bp]));}
function rig(j){let objects=j.nodes.map(n=>{let o=new T.Object3D();o.name=n.name||'';if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation);if(n.scale)o.scale.fromArray(n.scale);return o});j.nodes.forEach((n,i)=>n.children?.forEach(k=>objects[i].add(objects[k])));const root=objects[j.scenes[j.scene||0].nodes[0]];return {root,objects};}
function retarget(j,id){
 const {root,objects}=rig(j),get=n=>root.getObjectByName(n),body=get('Body'),torso=get('Torso'),head=get('Head'),r15=!!get('LeftKnee'),scale=(r15?(Math.abs(get('LeftKnee').position.y)+Math.abs(get('LeftFoot').position.y)):(get('LeftLeg').getObjectByName('BlockLeg')?.scale.y||1))/sourceLeg;
 const controlled=['Torso','Head',...['Left','Right'].flatMap(s=>[s+'Arm',s+'Elbow',s+'Hand',s+'Leg',s+'Knee',s+'Foot'])].filter(n=>get(n));
 const channels=Object.fromEntries(controlled.map(n=>[n,[]])),trans=[],soles=[],srcContact=[];
 const rest=Object.fromEntries(controlled.map(n=>[n,get(n).quaternion.clone()]));
 function orientWorld(o,q){if(!o)return;o.parent.updateWorldMatrix(true,false);o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateMatrixWorld(true);}
 function aim(o,dir){if(!o)return;orientWorld(o,Q().setFromUnitVectors(down,dir.normalize()));}
 function point(o){return o.getWorldPosition(V())}
 const t0=samples[0];
 for(let i=0;i<frames;i++){
 const p=samples[i];body.position.set((p.Hips.x-hipMean)*scale*.75,0,0);body.quaternion.identity();root.updateMatrixWorld(true);
 const tq=basis(p.LeftArm.clone().sub(p.RightArm),p.Spine1.clone().sub(p.Hips));orientWorld(torso,Q().slerp(tq,.78));
 const neckDir=delta(p,'Spine1','Head');const headQ=Q().setFromUnitVectors(up,neckDir);orientWorld(head,Q().slerp(headQ,.65));
 for(const s of ['Left','Right']){
 const sign=s==='Left'?1:-1,arm=get(s+'Arm'),elbow=get(s+'Elbow'),hand=get(s+'Hand'),leg=get(s+'Leg'),knee=get(s+'Knee'),foot=get(s+'Foot');
 let ud=delta(p,s+'Arm',elbow?s+'ForeArm':s+'Hand');ud.x=sign*Math.max(sign*ud.x,.13);aim(arm,ud);
 if(elbow)aim(elbow,delta(p,s+'ForeArm',s+'Hand'));if(hand)hand.quaternion.identity();
 aim(leg,delta(p,s+'UpLeg',knee?s+'Leg':s+'Foot'));if(knee)aim(knee,delta(p,s+'Leg',s+'Foot'));
 if(foot){let f=delta(p,s+'Foot',s+'ToeBase');let horizontal=Math.hypot(f.x,f.z);let pitch=Math.atan2(f.y,horizontal)+.20;pitch=T.MathUtils.clamp(pitch,-.62,.48);const yaw=Math.atan2(f.x,f.z);orientWorld(foot,Q().setFromEuler(new T.Euler(-pitch,yaw,0,'YXZ')));}
 }
 root.updateMatrixWorld(true);
 let support={};for(const s of ['Left','Right']){
 const f=get(s+'Foot')||get(s+'Leg'),q=f.getWorldQuaternion(Q()),origin=point(f),corners=[];
 const localY=r15?-.157:-(get(s+'Leg').getObjectByName('BlockLeg')?.scale.y||1),centerZ=r15?.067:0,halfZ=r15?.245:.235;
 for(let x of [-.17,.17])for(let z of [-halfZ,halfZ])corners.push(V(x,localY,centerZ+z).multiply(f.getWorldScale(V())).applyQuaternion(q).add(origin));
 const lowest=corners.reduce((a,b)=>a.y<b.y?a:b);support[s]=lowest;
 }
 const floor=Math.min(support.Left.y,support.Right.y),y=-floor;trans.push([body.position.x,y,0]);soles.push({Left:support.Left.clone().add(V(0,y,0)),Right:support.Right.clone().add(V(0,y,0))});
 let p0=samples[Math.max(0,i-2)],p1=samples[Math.min(frames-1,i+2)];srcContact.push(Object.fromEntries(['Left','Right'].map(s=>[s,p0[s+'Foot'].distanceTo(p1[s+'Foot'])/Math.max(1/60,(Math.min(frames-1,i+2)-Math.max(0,i-2))*duration/(frames-1))])));
 for(const n of controlled)channels[n].push(get(n).quaternion.toArray());
 }
 // Blend neighboring captured endpoints into a seamless loop, keeping the middle unaltered.
 const wrapN=4;
 for(const n of controlled){const v=channels[n],mid=Q().fromArray(v[0]).slerp(Q().fromArray(v.at(-1)),.5);for(let k=0;k<wrapN;k++){const w=1-k/wrapN;v[k]=Q().fromArray(v[k]).slerp(mid,w).toArray();v[frames-1-k]=Q().fromArray(v[frames-1-k]).slerp(mid,w).toArray();}}
 // Re-evaluate the shoe sole height after loop blending. This prevents ground penetration.
 for(let i=0;i<frames;i++){body.position.set(trans[i][0],0,0);for(const n of controlled)get(n).quaternion.fromArray(channels[n][i]);root.updateMatrixWorld(true);let sp={};for(const s of ['Left','Right']){const f=get(s+'Foot')||get(s+'Leg'),q=f.getWorldQuaternion(Q()),o=point(f);let edges=[];for(let x of [-.17,.17])for(let z of [-(r15?.245:.235),(r15?.245:.235)])edges.push(V(x,r15?-.157:-(get(s+'Leg').getObjectByName('BlockLeg')?.scale.y||1),(r15?.067:0)+z).multiply(f.getWorldScale(V())).applyQuaternion(q).add(o));sp[s]=edges.reduce((a,b)=>a.y<b.y?a:b);}const y=-Math.min(sp.Left.y,sp.Right.y);trans[i][1]=y;soles[i]={Left:sp.Left.add(V(0,y,0)),Right:sp.Right.add(V(0,y,0))};}
 trans[0][0]=trans.at(-1)[0]=(trans[0][0]+trans.at(-1)[0])/2;
 // Derive forward root travel from support-foot velocity: when a foot is planted, its world position should stay fixed.
 let travel=[0],rawSpeed=(samples.at(-1).Hips.z-samples[0].Hips.z)*scale/duration;
 for(let i=1;i<frames;i++){let ds=['Left','Right'].map(s=>({s,v:(srcContact[i][s]+srcContact[i-1][s])*.5,h:Math.max(soles[i][s].y,soles[i-1][s].y)})).sort((a,b)=>a.v-b.v);let support=ds[0];let observed=soles[i-1][support.s].z-soles[i][support.s].z;let based=rawSpeed*duration/(frames-1);let w=support.h<.07&&support.v<14?.82:.32;let dz=T.MathUtils.lerp(based,T.MathUtils.clamp(observed,-.032,.18),w);travel.push(travel.at(-1)+dz);}
 const moved=travel.at(-1);let speed=moved/duration;let residual=[];for(let i=1;i<frames;i++){let s=srcContact[i].Left<srcContact[i].Right?'Left':'Right';if(soles[i][s].y<.05&&srcContact[i][s]<10){residual.push(Math.abs((soles[i][s].z+travel[i])-(soles[i-1][s].z+travel[i-1])));}}
 const report={id,rig:r15?'R15 articulated':'R6 rigid limbs',source:'CMU Graphics Lab 07_01; Bruce Hahne BVH conversion',sourceTrial:'07_01',sourceRange:[start,end],duration,frames,sourceFPS:120,bakedFPS:60,rootTravel:moved,rootSpeed:speed,supportForeAftResidualMean:residual.length?residual.reduce((a,b)=>a+b,0)/residual.length:null,groundCorrection:'Lowest modeled shoe corner rests on floor; support-based forward translation',animatedJoints:controlled};
 return {channels,trans,travel,report};
}
function addAnimations(g,ret){const {j,bin}=g;let chunks=[bin],offset=bin.length;function add(values,width){let aligned=(4-offset%4)%4;if(aligned){chunks.push(Buffer.alloc(aligned));offset+=aligned}let b=Buffer.alloc(values.length*4);values.forEach((v,i)=>b.writeFloatLE(v,i*4));const view=j.bufferViews.length;j.bufferViews.push({buffer:0,byteOffset:offset,byteLength:b.length});chunks.push(b);offset+=b.length;const acc={bufferView:view,componentType:5126,count:values.length/width,type:width===1?'SCALAR':width===3?'VEC3':'VEC4'};if(width===1){acc.min=[values[0]];acc.max=[values.at(-1)]}j.accessors.push(acc);return j.accessors.length-1;}
 const time=add(times,1),node=n=>j.nodes.findIndex(x=>x.name===n),make=(name,moving)=>{const samplers=[],channels=[];function channel(n,route,data,width){const idx=samplers.length;samplers.push({input:time,output:add(data.flat(),width),interpolation:'LINEAR'});channels.push({sampler:idx,target:{node:node(n),path:route}})};for(const [n,v] of Object.entries(ret.channels))channel(n,'rotation',v,4);channel('Body','translation',ret.trans.map((v,i)=>[v[0],v[1],moving?ret.travel[i]:0]),3);return{name,samplers,channels,extras:{source:'CMU 07_01, human motion-capture; Bruce Hahne conversion',rootMotion:moving,duration:ret.report.duration}};};
 j.animations=(j.animations||[]).filter(x=>!x.name.startsWith('Mocap Walk'));j.animations.push(make('Mocap Walk (in-place)',false),make('Mocap Walk (root motion)',true));j.buffers[0].byteLength=offset;return Buffer.concat(chunks);}
const ids=process.argv.slice(2);if(!ids.length)throw Error('Specify model IDs or all');const manifest=JSON.parse(fs.readFileSync(path.join(modelDir,'manifest.json'),'utf8'));const selected=ids.includes('all')?manifest.assets.map(x=>x.id.replace('rstyle-','')):ids;const backup=process.env.FRAME_CHARACTER_WALK_BACKUP||path.join(base,'.mocap-backup');fs.mkdirSync(backup,{recursive:true});if(!fs.existsSync(path.join(backup,'manifest.json')))fs.copyFileSync(path.join(modelDir,'manifest.json'),path.join(backup,'manifest.json'));
let reports=[];for(const id of selected){let file=path.join(modelDir,id+'.glb'),original=path.join(backup,id+'.glb');if(!fs.existsSync(original)||!readGlb(file).j.animations.some(a=>a.name.startsWith('Mocap Walk')))fs.copyFileSync(file,original);let g=readGlb(original),ret=retarget(g.j,id),bin=addAnimations(g,ret);writeGlb(file,g.j,bin);let verified=readGlb(file);if(verified.j.animations.length!==9||!verified.j.animations.at(-1).channels.length)throw Error('Animation append failed '+id);const rec=manifest.assets.find(x=>x.id==='rstyle-'+id);rec.bytes=fs.statSync(file).size;rec.animations=verified.j.animations.map(x=>({name:x.name}));rec.motionCapture=ret.report;rec.desc=(rec.desc||'Original articulated character').replace(/seven motion clips(?: and visual comparison)?[.]?/i,'seven procedural clips, two human motion-capture walk variants, and visual comparison.');reports.push(ret.report);console.log(JSON.stringify(ret.report));}
manifest.source='Independent reference-based character geometry, seven procedural motion clips, and two CMU-derived walk variants per model. No Roblox model binaries imported.';fs.writeFileSync(path.join(modelDir,'manifest.json'),JSON.stringify(manifest,null,2));fs.writeFileSync(path.join(process.env.FRAME_CHARACTER_METADATA||path.join(base,'components'),'motion-lab-manifest.json'),JSON.stringify({assets:manifest.assets.filter(a=>a.motionCapture).map(({id,name,path,motionCapture})=>({id,name,path,motionCapture}))},null,2));fs.writeFileSync(path.join(process.env.FRAME_CHARACTER_REPORTS||path.join(base,'mocap'),'retarget-report.json'),JSON.stringify(reports,null,2));

