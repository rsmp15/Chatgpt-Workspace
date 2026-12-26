import * as THREE from 'three';
const V=(...a)=>new THREE.Vector3(...a), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const profiles={
 neutral:{open:1,brow:.02,tilt:0,mouth:.03,gaze:0},
 worried:{open:1.1,brow:.17,tilt:.2,mouth:.12,gaze:-.18},
 surprised:{open:1.34,brow:.30,tilt:0,mouth:.76,gaze:0},
 determined:{open:.69,brow:-.16,tilt:-.28,mouth:.10,gaze:.02},
 happy:{open:.74,brow:.05,tilt:.05,mouth:.33,gaze:.06},
 sad:{open:.70,brow:.13,tilt:.24,mouth:.12,gaze:.04},
 talk:{open:.98,brow:.09,tilt:0,mouth:.45,gaze:.04}
};
export const CINEMA_SHOTS={
 wide:{title:'Establishing wide',fraction:.70,fov:48,angle:20,height:.1,travel:.11,kind:'body',dur:2.6},
 medium:{title:'Medium dialogue',fraction:.80,fov:37,angle:17,height:.04,travel:.08,kind:'medium',dur:2.3},
 close:{title:'Face close-up',fraction:.57,fov:28,angle:12,height:.04,travel:.07,kind:'face',dur:1.7},
 extreme:{title:'Extreme reaction cut',fraction:.76,fov:23,angle:-8,height:.015,travel:.045,kind:'face',dur:1.05},
 ots:{title:'Over-the-shoulder conversation',fraction:.61,fov:38,angle:-25,height:.09,travel:.045,kind:'medium',dur:1.6},
 insert:{title:'Hand / prop insert',fraction:.66,fov:31,angle:-27,height:.16,travel:.07,kind:'hand',dur:1.1},
 low:{title:'Low-angle reveal',fraction:.70,fov:37,angle:28,height:-.24,travel:.09,kind:'body',dur:1.9},
 high:{title:'High-angle vulnerability',fraction:.69,fov:42,angle:-24,height:.40,travel:.10,kind:'body',dur:1.8},
 profile:{title:'Side reaction',fraction:.57,fov:32,angle:53,height:.02,travel:.05,kind:'face',dur:1.3}
};
export const CINEMA_LOOKS={
 daylight:{key:15,fill:5,rim:12,keyColor:0xffefd6,fillColor:0xdcecff,rimColor:0xffeed0,ambient:.82,sun:.94,exposure:1.02,warmth:.014,contrast:1.07,saturation:1.02,bloom:.1},
 warm:{key:25,fill:7,rim:15,keyColor:0xffd0a4,fillColor:0xc9e6ff,rimColor:0xffd7a3,ambient:.62,sun:.83,exposure:1.03,warmth:.033,contrast:1.085,saturation:.97,bloom:.14},
 suspense:{key:24,fill:5,rim:19,keyColor:0xffd5ad,fillColor:0xa7cbff,rimColor:0x86ccff,ambient:.48,sun:.72,exposure:1.02,warmth:.005,contrast:1.095,saturation:.96,bloom:.13},
 soft:{key:15,fill:9,rim:10,keyColor:0xffebdb,fillColor:0xe0edff,rimColor:0xffe5c3,ambient:.77,sun:.90,exposure:1.03,warmth:.023,contrast:1.035,saturation:1.02,bloom:.08}
};
export const CINEMA_EXPRESSIONS=Object.keys(profiles);
function isVisible(o){for(let n=o;n;n=n.parent)if(!n.visible)return false;return true}
function within(o,root){for(let n=o;n;n=n.parent)if(n===root)return true;return false}
function localBox(mesh,space){mesh.geometry.computeBoundingBox();const bb=mesh.geometry.boundingBox, out=new THREE.Box3();mesh.updateWorldMatrix(true,false);space.updateWorldMatrix(true,false);const mat=new THREE.Matrix4().copy(space.matrixWorld).invert().multiply(mesh.matrixWorld);for(const x of [bb.min.x,bb.max.x])for(const y of [bb.min.y,bb.max.y])for(const z of [bb.min.z,bb.max.z])out.expandByPoint(V(x,y,z).applyMatrix4(mat));return out}
function shellOf(actor){let shell=actor.getObjectByName('HeadShell');return shell?.isMesh?shell:null}
function meshSphere(g,m,pos,scale){let o=new THREE.Mesh(g,m);o.position.copy(pos);o.scale.set(...scale);o.castShadow=false;return o}
const black=new THREE.MeshStandardMaterial({color:0x262129,roughness:.88}),white=new THREE.MeshStandardMaterial({color:0xf6eee3,roughness:.8}),iris=new THREE.MeshStandardMaterial({color:0x443022,roughness:.7}),glow=new THREE.MeshBasicMaterial({color:0xf9fdff}),sphere=new THREE.SphereGeometry(1,20,12);
const hiddenNames=/eye|pupil|brow|lid|lash|socket|sclera|iris|gaze|oval|arch|corner/i, eyeWear=/eyewear|glass|lens|visor|sunglass/i, hairNames=/hair|fringe|lock|crown tuft|curl|quiff|wave|scalp|lobe|taper|comb|spike/i;
const faceCache=new WeakMap();
// These are reversible overlays on cloned live models; disk GLBs are never edited. The original facial details
// and mouth clips are restored when disabled. Opaque eyewear characters retain glasses (no fake eyes painted on top).
function createFace(actor){
 const head=actor.getObjectByName('Head'),shell=shellOf(actor),face=head?.getObjectByName('Face'); if(!head||!shell||!face)return null;
 const bb=localBox(shell,head),size=bb.getSize(V()),center=bb.getCenter(V());
 const hasEyewear=face.children.some(x=>eyeWear.test(x.name))||/frost/.test(actor.name.toLowerCase());
 const canAnimateEyes=!hasEyewear, g=new THREE.Group();g.name='Cinematic expression overlay';head.add(g);g.visible=false;
 const eyes=[],brows=[],hair=[],hide=[];
 const xSep=size.x*.214,ey=size.y*.61+bb.min.y;const zw=bb.max.z+.005;
 if(canAnimateEyes){
  for(let child of face.children)if(child.isMesh&&hiddenNames.test(child.name)&&!eyeWear.test(child.name))hide.push([child,child.visible]);
  for(const sign of [-1,1]){
   const x=center.x+sign*xSep;const e=new THREE.Group();e.position.set(x,ey,zw);g.add(e);
   const ew=size.x*.088,eh=size.y*.073;
   e.add(meshSphere(sphere,black,V(0,0,0),[ew*1.15,eh*1.14,.014]));e.add(meshSphere(sphere,white,V(0,0,.009),[ew,eh,.014]));
   const p=meshSphere(sphere,iris,V(0,0,.020),[ew*.50,eh*.78,.013]);const pupil=meshSphere(sphere,black,V(0,0,.028),[ew*.29,eh*.55,.009]);const catchlight=meshSphere(sphere,glow,V(-ew*.15,eh*.23,.035),[ew*.13,eh*.12,.004]);const gaze=new THREE.Group();gaze.add(p,pupil,catchlight);e.add(gaze);eyes.push({group:e,gaze,ew,eh,sign,world:()=>e.getWorldPosition(V())});
   const br=meshSphere(sphere,black,V(x,ey+eh*1.92,zw+.003),[ew*1.12,eh*.21,.012]);g.add(br);brows.push({mesh:br,y:br.position.y,sign});
  }
  // Measure and clear only hair pieces in front of the two eye centres. Shift those pieces up as a temporary
  // close-up styling adjustment, leaving back/side hair, model silhouette and all source files intact.
  const ray=new THREE.Raycaster();head.updateWorldMatrix(true,true);const candidates=head.children.filter(o=>o.isMesh&&hairNames.test(o.name));
  for(const obj of candidates){
   let found=false;for(const e of eyes){const p=e.group.position.clone();for(const dx of [-.035,0,.035])for(const dy of [-.018,.018]){const a=head.localToWorld(V(p.x+dx,p.y+dy,zw+size.z*.55)),z=head.localToWorld(V(p.x+dx,p.y+dy,zw+.002));ray.set(a,z.clone().sub(a).normalize());ray.far=a.distanceTo(z);if(ray.intersectObject(obj,false).length)found=true}}
   if(found){let base=obj.position.clone(),change=Math.max(size.y*.23,.10);hair.push({obj,base,change});}
  }
 }
 const mouth=face.getObjectByName('Mouth'),rest=mouth?.getObjectByName('MouthRest'),speech=mouth?.getObjectByName('MouthSpeech');
 const mouthBase=mouth?.position.clone(),restScale=rest?.scale.clone(),speechScale=speech?.scale.clone();
 const lips=new THREE.Group();lips.position.set(center.x,bb.min.y+size.y*.28,zw+.006);g.add(lips);const mouthGeom=new Map();for(const [k,c] of Object.entries({neutral:-.11,worried:.27,determined:.06,happy:-.34,sad:.39})){const pts=[V(-size.x*.12,0,0),V(-size.x*.058,size.y*.06*c,0),V(0,size.y*.085*c,0),V(size.x*.058,size.y*.06*c,0),V(size.x*.12,0,0)];const mesh=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),14,size.x*.011,7,false),black);mesh.visible=false;lips.add(mesh);mouthGeom.set(k,mesh)}
 const rig={actor,head,shell,bb,size,center,g,eyes,brows,hide,hair,canAnimateEyes,mouth,rest,speech,mouthBase,restScale,speechScale,lips,mouthGeom,enabled:false};
 faceCache.set(actor,rig);return rig;
}
export function faceRig(actor){return faceCache.get(actor)||createFace(actor)}
function disableFace(r){if(!r?.enabled)return;r.enabled=false;r.g.visible=false;for(const [m,v] of r.hide)m.visible=v;for(const h of r.hair)h.obj.position.copy(h.base);if(r.rest&&r.restScale)r.rest.scale.copy(r.restScale);if(r.speech&&r.speechScale)r.speech.scale.copy(r.speechScale);if(r.mouth&&r.mouthBase)r.mouth.position.copy(r.mouthBase)}
function applyFace(r,expression='neutral',t=0,weight=1){
 if(!r)return;const f=profiles[expression]||profiles.neutral;r.enabled=true;r.g.visible=true;for(const [m] of r.hide)m.visible=false;
 for(const h of r.hair)h.obj.position.copy(h.base).add(V(0,h.change,0));
 const blinkPhase=(t+.28)%3.1,blink=blinkPhase<.16?Math.sin(Math.PI*blinkPhase/.16):0;
 for(const e of r.eyes){e.group.scale.y=Math.max(.09,lerp(1,f.open,weight)*(1-.91*blink));e.gaze.position.x=e.ew*(f.gaze*weight+.14*Math.sin(t*.9));e.gaze.position.y=e.eh*(.08*Math.sin(t*1.4));}
 for(const b of r.brows){b.mesh.position.y=b.y+r.size.y*.10*f.brow*weight;b.mesh.rotation.z=b.sign*f.tilt*weight}
 if(r.rest&&r.speech){let m=lerp(.02,f.mouth,weight);for(const [k,mesh] of r.mouthGeom)mesh.visible=k===expression&&expression!=='talk'&&expression!=='surprised';if(r.mouthGeom.has(expression)){r.rest.scale.setScalar(.001);r.speech.scale.setScalar(.001)}else{if(expression==='talk')m*=.28+.72*Math.abs(Math.sin(t*19.4)*Math.cos(t*5.8));r.rest.scale.setScalar(m>.15?.001:1);r.speech.scale.set(lerp(.45,1,m),Math.max(.001,m),Math.max(.001,m>.15?1:.001));}}

}
function worldHeadBounds(actor){let shell=shellOf(actor);return shell?new THREE.Box3().setFromObject(shell):null}
export function cinemaTarget(actor,kind='face'){
 actor.updateWorldMatrix(true,true);const all=new THREE.Box3().setFromObject(actor),bodySize=all.getSize(V()),bodyCenter=all.getCenter(V()),head=actor.getObjectByName('Head'),hb=worldHeadBounds(actor);
 if(!head||!hb)return {center:bodyCenter,height:bodySize.y,width:bodySize.x,forward:V(0,0,1).transformDirection(actor.matrixWorld),unit:bodySize.y};
 const hc=hb.getCenter(V()),hs=hb.getSize(V()),forward=V(0,0,1).transformDirection(actor.matrixWorld);
 if(kind==='face')return{center:hc.clone().addScaledVector(forward,hs.z*.24).add(V(0,hs.y*.03,0)),height:hs.y,width:hs.x,forward,unit:bodySize.y};
 if(kind==='medium')return{center:hc.clone().lerp(bodyCenter,.48),height:bodySize.y*.62,width:bodySize.x,forward,unit:bodySize.y};
 if(kind==='hand'){let hand=actor.getObjectByName('RightHand')||actor.getObjectByName('RightArm')||actor.getObjectByName('LeftHand');if(hand){let b=new THREE.Box3().setFromObject(hand),sz=b.getSize(V());return{center:b.getCenter(V()),height:Math.max(.10,sz.y),width:Math.max(.10,sz.x),forward,unit:bodySize.y}}}
 return{center:bodyCenter,height:bodySize.y,width:Math.max(bodySize.x,bodySize.z*.8),forward,unit:bodySize.y}
}
function shotPoints(actor,def,q){const hb=worldHeadBounds(actor),full=new THREE.Box3().setFromObject(actor);let box;if(def.kind==='face'&&hb)box=hb;else if(def.kind==='medium'){box=full.clone();box.min.y=q.center.y-q.height*.5;box.max.y=q.center.y+q.height*.5;}else if(def.kind==='hand')box=new THREE.Box3(q.center.clone().sub(V(q.width*.52,q.height*.52,q.width*.45)),q.center.clone().add(V(q.width*.52,q.height*.52,q.width*.45)));else box=full;let pts=[];for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])pts.push(V(x,y,z));return pts}
function screenBounds(pts,camera){const lo=V(Infinity,Infinity,Infinity),hi=V(-Infinity,-Infinity,-Infinity);for(const p of pts){let v=p.clone().project(camera);lo.min(v);hi.max(v)}return{lo,hi}}
const probe=new THREE.PerspectiveCamera(35,9/16,.08,1600);
function constrainFrame(pts,state,aspect,limit=.90){probe.aspect=aspect;probe.fov=state.fov;probe.position.set(...state.position);const target=V(...state.target);for(let i=0;i<5;i++){probe.lookAt(target);probe.updateProjectionMatrix();probe.updateMatrixWorld(true);const b=screenBounds(pts,probe),edge=Math.max(Math.abs(b.lo.x),Math.abs(b.hi.x),Math.abs(b.lo.y),Math.abs(b.hi.y));if(edge<=limit)break;probe.position.copy(target.clone().add(probe.position.clone().sub(target).multiplyScalar(Math.min(2.5,edge/limit*1.025))))}state.position=probe.position.toArray();state.focus=probe.position.distanceTo(target);return state}
export function cinemaCamera(actor,shotId,aspect=9/16,t=0,partner=null,angleOffset=0,limit=null){
 const def=CINEMA_SHOTS[shotId]||CINEMA_SHOTS.medium,q=cinemaTarget(actor,def.kind),tan=Math.tan(THREE.MathUtils.degToRad(def.fov/2)),dir=q.forward.clone();dir.y=0;dir.normalize();
 // Reserve room for dialogue gestures to prevent abrupt gesture-triggered pullbacks.
 if(shotId==='ots')q.width=Math.max(q.width,q.unit*1.08);
 let partnerDistance=0;if(shotId==='ots'&&partner){const p=cinemaTarget(partner,'face').center.clone().sub(q.center);p.y=0;partnerDistance=p.length();if(p.lengthSq()>.001)dir.copy(p.normalize())}
 const angle=THREE.MathUtils.degToRad(def.angle+angleOffset+3*(smooth(t)-.5));dir.applyAxisAngle(V(0,1,0),angle);
 const right=V().crossVectors(V(0,1,0),dir).normalize();let target=q.center.clone();
 target.addScaledVector(right,q.width*(def.kind==='face'?.035:.065));
 const hfit=q.height/(2*tan*def.fraction),wfit=q.width/(2*tan*Math.max(.42,aspect)*(def.kind==='face'?.80:.82));
 let dist=Math.max(hfit,wfit,def.kind==='face'?.45:.65,partnerDistance>0?partnerDistance+.48:0)*(1-def.travel*smooth(t));
 const position=target.clone().addScaledVector(dir,dist).add(V(0,q.unit*def.height,0)).addScaledVector(right,q.unit*.025*Math.sin(smooth(t)*Math.PI));const floor=new THREE.Box3().setFromObject(actor).min.y;position.y=Math.max(position.y,floor+q.unit*.18);
 const result=constrainFrame(shotPoints(actor,def,q),{position:position.toArray(),target:target.toArray(),fov:def.fov,frameKind:def.kind,shot:shotId},aspect,limit??(shotId==='extreme'?.95:.89));result.focus=V(...result.position).distanceTo(q.center);return result
}
function chooseAngle(scene,actor,shot,aspect,partner){
 const candidates=shot==='ots'?[0,12,-12,24,-24,36,-36,55,-55,80]:[0,18,-18,35,-35,52,-52,68,-68,94,-94,120,-120,180],d=CINEMA_SHOTS[shot]||CINEMA_SHOTS.medium;
 let best={offset:0,score:Infinity};for(const offset of candidates){if(d.kind==='face'&&Math.abs(d.angle+offset)>67)continue;let cost=0,clean=true;for(const progress of [0,.5,1]){const st=cinemaCamera(actor,shot,aspect,progress,partner,offset);probe.aspect=aspect;probe.fov=st.fov;probe.position.set(...st.position);probe.lookAt(V(...st.target));probe.updateProjectionMatrix();probe.updateMatrixWorld(true);const qa=frameQA(scene,probe,actor,shot,{aspect});cost+=qa.occluded*80+qa.notes.filter(n=>!n.includes('unavailable')).length*12;clean&&=qa.pass;}const score=cost+Math.abs(offset)*.07;if(score<best.score)best={offset,score};if(clean)break}return best.offset;
}
export function frameQA(scene,camera,actor,shotId,{portrait=false,aspect=camera.aspect}={}){
 const def=CINEMA_SHOTS[shotId]||CINEMA_SHOTS.medium, q=cinemaTarget(actor,def.kind),notes=[];
 camera.updateMatrixWorld(true);const pts=shotPoints(actor,def,q),{lo,hi}=screenBounds(pts,camera);
 const horizontalRatio=portrait&&camera.aspect>aspect?camera.aspect/aspect:1, left=lo.x*horizontalRatio,right=hi.x*horizontalRatio;
 let faceHeight=(hi.y-lo.y)/2,frameWidth=(right-left)/2;
 const center=q.center.clone().project(camera);
 if(center.z<-1||center.z>1)notes.push('Target outside camera frustum');
 if(left<-.99||right>.99||lo.y<-.99||hi.y>.99){if(def.kind==='face')notes.push('Head clipped');else if(def.kind!=='medium')notes.push('Subject clipped')}
 if(def.kind==='face'&&faceHeight<.25)notes.push('Face too small');
 const ray=new THREE.Raycaster();let targets= [q.center];const rig=faceCache.get(actor);if(def.kind==='face'&&rig?.enabled&&rig.eyes.length)targets=rig.eyes.map(e=>e.world());else if(def.kind==='body'||def.kind==='medium'){let b=new THREE.Box3().setFromObject(actor),center=b.getCenter(V());targets=[cinemaTarget(actor,'face').center,center];if(def.kind==='body')targets.push(V(center.x,lerp(b.min.y,b.max.y,.17),center.z));}
 let hidden=0;for(const target of targets){const d=target.clone().sub(camera.position),length=d.length();ray.set(camera.position,d.normalize());ray.far=length-.011;
  let hits=ray.intersectObjects(scene.children,true);let hit=hits.find(i=>i.object.isMesh&&isVisible(i.object)&&i.object.material?.transparent!==true&&(!within(i.object,actor)||hairNames.test(i.object.name)));
  if(hit)hidden++;
 }
 if(hidden)notes.push(hidden===targets.length?'Target occluded':def.kind==='face'?'One eye occluded':'Part of subject occluded');
 if(def.kind==='face'&&rig?.enabled&&!rig.canAnimateEyes)notes.push('Character preserves opaque eyewear / helmet; eye articulation unavailable');
 const hard=notes.filter(n=>!n.includes('unavailable'));
 return {pass:!hard.length,notes,headHeight:+faceHeight.toFixed(3),frameWidth:+frameWidth.toFixed(3),occluded: hidden,targets:targets.length,shot:shotId}
}
export class StoryCinema {
 constructor({scene,camera,renderer,cinema,sun,hemi}){Object.assign(this,{scene,camera,renderer,cinema,sun,hemi});this.rig=new THREE.Group();this.rig.name='Optional cinematic shot lights';scene.add(this.rig);
  this.lights=[0,1,2].map(i=>{const l=new THREE.SpotLight(0xffffff,0,9,Math.PI/5,.78,2);l.target=new THREE.Object3D();this.rig.add(l,l.target);return l});this.rig.visible=false;this.actor=null;this.current=null;this.snapshot=null;
 }
 activate(actor,options={}){
  if(!actor)return null;if(this.actor&&this.actor!==actor)disableFace(faceCache.get(this.actor));this.actor=actor;
  if(!this.snapshot)this.snapshot={sun:this.sun.intensity,hemi:this.hemi.intensity,exposure:this.renderer.toneMappingExposure,dof:this.cinema.dof,focus:this.cinema.focus};
  this.current={shot:options.shot||'close',expression:options.expression||'neutral',look:options.look||'warm',eyes:options.eyes!==false,partner:options.partner||null,offset:Number.isFinite(options.angleOffset)?options.angleOffset:null};
  this.rig.visible=true;return this.current
 }
 restore(){if(this.actor)disableFace(faceCache.get(this.actor));this.actor=null;this.current=null;this.rig.visible=false;this.lights.forEach(l=>l.intensity=0);if(this.snapshot){this.sun.intensity=this.snapshot.sun;this.hemi.intensity=this.snapshot.hemi;this.renderer.toneMappingExposure=this.snapshot.exposure;this.cinema.setShotLook(null);this.cinema.setDOF(this.snapshot.dof,this.snapshot.focus)}this.snapshot=null}
 update(t,progress=.5,aspect=this.camera.aspect){
  if(!this.current||!this.actor)return null;const a=this.actor,o=this.current,d=CINEMA_SHOTS[o.shot]||CINEMA_SHOTS.medium,look=CINEMA_LOOKS[o.look]||CINEMA_LOOKS.warm;
  if(o.eyes)applyFace(faceRig(a),o.expression,t,Math.min(1,.45+smooth(progress)*.55));else disableFace(faceCache.get(a));
  if(o.offset===null)o.offset=chooseAngle(this.scene,a,o.shot,aspect,o.partner);const state=cinemaCamera(a,o.shot,aspect,progress,o.partner,o.offset);const head=cinemaTarget(a,'face'),pos=V(...state.position),front=pos.clone().sub(head.center);front.y=0;front.normalize();const side=V().crossVectors(V(0,1,0),front).normalize(),s=Math.max(.8,head.unit/1.8);
  this.sun.intensity=this.snapshot.sun*look.sun;this.hemi.intensity=this.snapshot.hemi*look.ambient;this.renderer.toneMappingExposure=this.snapshot.exposure*look.exposure;
  const setups=[{v:front.clone().multiplyScalar(2.4*s).addScaledVector(side,-1.6*s).add(V(0,1.6*s,0)),c:look.keyColor,i:look.key},{v:front.clone().multiplyScalar(2.1*s).addScaledVector(side,1.8*s).add(V(0,.6*s,0)),c:look.fillColor,i:look.fill},{v:front.clone().multiplyScalar(-1.7*s).addScaledVector(side,.65*s).add(V(0,1.1*s,0)),c:look.rimColor,i:look.rim}];
  for(let i=0;i<3;i++){const l=this.lights[i],p=setups[i];l.position.copy(head.center).add(p.v);l.target.position.copy(head.center).add(V(0,-.15*s,0));l.color.set(p.c);l.intensity=p.i*s*s;l.distance=7*s;l.angle=i===2?.44:.52}
  const focus=d.kind==='face'||d.kind==='hand'||d.kind==='medium';this.cinema.setDOF(focus,state.focus);this.cinema.setShotLook({...look,aperture:d.kind==='face'?.010:d.kind==='hand'?.012:.006,maxblur:d.kind==='face'?.007:.0045,vignette:.13});
  state.angleOffset=o.offset;return state
 }
 qa(aspect=this.camera.aspect){return this.actor?frameQA(this.scene,this.camera,this.actor,this.current.shot,{portrait:aspect!==this.camera.aspect,aspect}):null}
}
