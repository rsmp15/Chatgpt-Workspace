import * as THREE from 'three';
import {createRockyCliff,createHangingIvy} from './terrain-aaa.js';
import {createMarbleColumn,createMarbleStatue,createMarbleArch,createCeremonialFlag,createOrnateLamp} from './architecture-aaa.js';
import {createWaterfall,createClouds,createGodRays} from './atmosphere-aaa.js';
import {createDeciduousTree,createGrassPatch,createFlowerBed,createShrub} from './nature.js';
import {createHero,createIvy} from './characters.js';
import {box} from './extras.js';
import {cc0Assets} from './cc0-assets.js';

function place(root,model,x,y,z,s=1,yaw=0){
 model.scale.multiplyScalar(s);model.rotation.y=yaw;model.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(model),c=b.getCenter(new THREE.Vector3());
 const wrapper=new THREE.Group();wrapper.name=model.name;model.position.set(-c.x,-b.min.y,-c.z);wrapper.position.set(x,y,z);wrapper.add(model);root.add(wrapper);return wrapper;
}
function pbr(color,roughness=.82){return new THREE.MeshStandardMaterial({color,roughness});}
function ground(root,name,dimensions,y,color){
 const m=new THREE.Mesh(new THREE.BoxGeometry(...dimensions),pbr(color));m.name=name;m.position.y=y;m.receiveShadow=true;root.add(m);return m;
}
function layPavers(root){
 const colors=['#b2a995','#cec6b6','#c5bdad','#aaa18e','#d4cbb9']; const g=new THREE.BoxGeometry(.79,.06,.79);
 const mats=colors.map(c=>pbr(c,.89)),sets=colors.map(()=>[]);
 for(let x=0;x<10;x++)for(let z=0;z<9;z++){const i=(x*13+z*7)%5;sets[i].push([-5.6+x*.81,.045,-2.9+z*.81]);}
 sets.forEach((arr,i)=>{const m=new THREE.InstancedMesh(g,mats[i],arr.length),o=new THREE.Object3D();m.name='Weathered marble pavers '+(i+1);arr.forEach((p,j)=>{o.position.set(...p);o.updateMatrix();m.setMatrixAt(j,o.matrix)});m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.receiveShadow=true;root.add(m);});
}
async function external(root,load,id,p,s=1,yaw=0){const a=cc0Assets.find(x=>x.id===id);if(!a||!load)return;let model=await load(a.model);model.name='CC0 / '+a.name;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});place(root,model,...p,s,yaw);}
export async function createSanctuary(load){
 const g=new THREE.Group();g.name='The Sunlit Sanctuary | cinematic environment';g.userData.cinematicScene=true;
 ground(g,'Garden terrain',[16.8,.36,12.7],-.18,'#657b48');layPavers(g);
 // Composition: a marble portal on the left, misty cascade to its right, shaded garden foreground.
 place(g,createMarbleArch(),-3.05,.08,-2.9,1.05);
 place(g,createMarbleColumn({height:4.35,seed:5}),-6.1,.08,-3.35,.94);
 place(g,createMarbleColumn({height:4.35,seed:7}),-.15,.08,-3.35,.94);
 place(g,createMarbleStatue(),-4.7,.11,.05,.80,.25);
 place(g,createOrnateLamp(),-6.05,.08,2.5,.70);
 place(g,createOrnateLamp(),.1,.08,3.05,.70);
 place(g,createCeremonialFlag({color:0x9a3f36}),-6.1,.08,-1.15,.80,.05);
 place(g,createCeremonialFlag({color:0x49657b}),-.6,.08,-1.25,.80,-.18);
 // The cliff is a polygonized SDF, not a stack of primitive spheres.
 const cliff=createRockyCliff({seed:39,cell:.115});place(g,cliff,4.25,0,-3.9,1.27);
 const water=createWaterfall({width:2.45,height:5.2,seed:48});water.position.set(4.1,.015,-.95);g.add(water);
 const ivy=createHangingIvy({seed:52,width:1.5,height:2.75,strands:10});ivy.position.set(-5.3,2.3,-2.12);g.add(ivy);
 for(const [x,z,scale,seed] of [[-7.2,-5.0,.82,5],[7.1,-5.0,.84,7],[7.2,3.7,.68,9]])place(g,createDeciduousTree({seed,detail:.50}),x,0,z,scale);
 for(const [x,z,seed] of [[-7,4.7,11],[-6.5,-.30,15],[1.9,4.9,31],[6.85,.5,13]]){
   place(g,createGrassPatch({seed}),x,0,z,1.15);place(g,createFlowerBed({seed}),x+.22,0,z-.55,.60);
 }
 place(g,createShrub({seed:122}),7.4,0,1.5,.85);
 place(g,createHero(),-2.2,.10,2.3,.66,.24);
 place(g,createIvy(),-.9,.10,2.55,.65,-.19);
 // Licensed CC0 world dressing in additions, not replacing authored hero surfaces.
 await Promise.all([
   external(g,load,'cc0-griffin',[-.65,.10,-.45],.57,.05),
   external(g,load,'cc0-forest-floor',[6.5,0,3.5],.86,.24),
   external(g,load,'cc0-lichen-rock',[2.1,0,2.2],.83,.65),
   external(g,load,'cc0-lantern',[-4.55,2.55,-1.74],.68,0),
   external(g,load,'cc0-willow',[-7.0,0,-4.5],.44,.4)
 ]);
 const cloud=createClouds({size:.85});cloud.position.set(4.2,6.3,-7.5);g.add(cloud);
 const rays=createGodRays({origin:[-6,6.6,-4.3],target:[-1.0,.28,2.6],count:3,spread:.42,radius:.12,strength:.32});g.add(rays);
 return g;
}
