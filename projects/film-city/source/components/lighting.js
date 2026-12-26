import * as THREE from 'three';
export function makeLighting(mode='day',quality='cinematic') {
 const rig=new THREE.Group();rig.name='Lighting rig '+mode;
 const P={day:{ambient:'#c9d9f4',amb:.08,sky:'#dceaff',ground:'#a49176',h:.63,sun:'#fff0d0',i:2.55,fill:'#a9d0ff',f:.56},dusk:{ambient:'#dfc3c5',amb:.07,sky:'#a6bde8',ground:'#807174',h:.46,sun:'#ffb56d',i:2.90,fill:'#8bb5ee',f:.80},night:{ambient:'#aec3fc',amb:.09,sky:'#547fcd',ground:'#343849',h:.42,sun:'#c1d8ff',i:1.35,fill:'#ffbc7f',f:1.2}};
 const p=P[mode]||P.day;
 const a=new THREE.AmbientLight(p.ambient,p.amb);a.name='Indirect ambience';rig.add(a);
 const hemi=new THREE.HemisphereLight(p.sky,p.ground,p.h);hemi.name='Sky bounce';rig.add(hemi);
 const sun=new THREE.DirectionalLight(p.sun,p.i);sun.name='Warm sunlight';sun.position.set(-6,10,7);sun.castShadow=true;const res=quality==='draft'?512:quality==='balanced'?1024:2048;sun.shadow.mapSize.set(res,res);sun.shadow.camera.near=.5;sun.shadow.camera.far=70;sun.shadow.bias=-.00012;sun.shadow.normalBias=.018;sun.shadow.radius=quality==='draft'?1:3;rig.add(sun,sun.target);
 const fill=new THREE.DirectionalLight(p.fill,p.f);fill.name='Cool rim';fill.position.set(7,5,-6);rig.add(fill);
 return rig;
}
export function makeCamera(aspect=1){const c=new THREE.PerspectiveCamera(37,aspect,.025,160);c.name='Cinematic perspective';c.position.set(5,3.6,7);return c;}
export function fitCamera(camera,target,controls,style='three-quarter'){
 const box=new THREE.Box3().setFromObject(target),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
 const landscape=size.x>size.y*2||size.z>size.y*2;
 const vector=style==='front'?new THREE.Vector3(0,.085,1):style==='detail'?new THREE.Vector3(.26,.12,1):landscape?new THREE.Vector3(.70,.64,.94):new THREE.Vector3(.46,.30,1);
 vector.normalize();const up=new THREE.Vector3(0,1,0),right=new THREE.Vector3().crossVectors(up,vector).normalize(),cameraUp=new THREE.Vector3().crossVectors(vector,right).normalize();
 const tanV=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)),tanH=tanV*Math.max(.4,camera.aspect);
 let distance=0;for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
 const p=new THREE.Vector3(x,y,z).sub(center);distance=Math.max(distance,p.dot(vector)+Math.max(Math.abs(p.dot(cameraUp))/(tanV*.78),Math.abs(p.dot(right))/(tanH*.86)));
 }
 distance=Math.max(.8,distance)*(style==='detail'?.62:1);
 camera.position.copy(center).addScaledVector(vector,distance);camera.near=Math.max(.015,distance*.003);camera.far=Math.max(130,distance*14);camera.updateProjectionMatrix();
 if(target.userData.cinematicScene&&style==='three-quarter'){const look=new THREE.Vector3(0,2.75,-1.85);const shot=new THREE.Vector3(5.8,5.6,13.8);if(camera.aspect<1.1)shot.multiplyScalar(1.25);camera.position.copy(shot);if(controls){controls.target.copy(look);controls.update();return {size,center:look};}camera.lookAt(look);return {size,center:look};}
 if(controls){controls.target.copy(center);controls.maxDistance=Math.max(30,distance*6);controls.minDistance=Math.max(.12,Math.max(...size)*.08);controls.update();}else camera.lookAt(center);
 return {size,center};
}
