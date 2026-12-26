import * as T from 'three';
import {createOriginalPlant} from './nature-botany.mjs';
import {createOriginalAnimal} from './nature-animals.mjs';
/** Understory detail pass: use verified existing tree positions as ecological anchors
 * instead of scattering foliage onto roads. Avoid every original shot eye and
 * sightline; do not replace the licensed tree, change its scale, or mutate GLBs.
 */
const PROFILES={
 'maplewood':['botany-red-maple','botany-wild-rose','botany-sword-fern','botany-feather-grass'],
 'emerald-coast':['botany-weeping-willow','botany-sword-fern','botany-feather-grass','botany-wild-rose'],
 'aurelia-sanctum':['botany-plum-blossom','botany-wild-rose','botany-feather-grass','botany-sword-fern'],
 'blackthorn':['botany-white-oak','botany-sword-fern','botany-feather-grass','botany-wild-rose'],
 'crown-and-chronicle':['botany-red-maple','botany-sword-fern','botany-feather-grass','botany-wild-rose'],
 'velocity-ridge':['botany-blue-cedar','botany-feather-grass','botany-feather-grass','botany-sword-fern'],
 'rosewater':['botany-plum-blossom','botany-wild-rose','botany-split-leaf-philodendron','botany-sword-fern'],
 'parallax':['botany-plum-blossom','botany-wild-rose','botany-feather-grass','botany-sword-fern'],
 'verdant-kingdom':['botany-white-oak','botany-sword-fern','botany-split-leaf-philodendron','botany-wild-rose'],
 'neon-harbor':['botany-golden-bamboo','botany-feather-grass','botany-split-leaf-philodendron','botany-sword-fern'],
 'meridian-interchange':['botany-red-maple','botany-feather-grass','botany-wild-rose','botany-sword-fern'],
 'saffron-expanse':['botany-date-palm','botany-water-reed','botany-feather-grass','botany-sword-fern'],
};
const ANIMALS={
 'maplewood':['nature-rabbit','nature-squirrel'],'emerald-coast':['nature-rabbit','nature-kingfisher'],'aurelia-sanctum':['nature-butterfly','nature-kingfisher'],'blackthorn':['nature-fox','nature-wolf'],'crown-and-chronicle':['nature-deer','nature-rabbit'],'velocity-ridge':['nature-rabbit'],'rosewater':['nature-butterfly','nature-squirrel'],'parallax':['nature-butterfly'],'verdant-kingdom':['nature-deer','nature-squirrel'],'neon-harbor':['nature-squirrel'],'meridian-interchange':['nature-kingfisher'],'saffron-expanse':['nature-tortoise']
};
const treeRe=/(?:oak|maple|willow|birch|pine|spruce|cedar|cypress|palm|ginkgo|bamboo|blossom|tree)/i;
const excludeRe=/(?:bench|sign|cabin|chair|table|painting|statue|street|floor|locker|cabinet|trailer|rail|post|wheel|vehicle|tower|fence|dead|spooky|stump)/i;
function sightDistance(p,shot){
 let [ax,,az]=shot.position,[bx,,bz]=shot.target,dx=bx-ax,dz=bz-az,len=dx*dx+dz*dz;
 let u=len?T.MathUtils.clamp(((p.x-ax)*dx+(p.z-az)*dz)/len,0,1):0;
 return Math.hypot(p.x-(ax+dx*u),p.z-(az+dz*u))
}
function hash(n){let r=Math.sin(n*12.9898+391.041)*43758.5453;return r-Math.floor(r)}
export function withEcologyDetail(def){
 const profile=PROFILES[def.id];if(!profile)return def;
 return {...def,build(ctx){
 const candidates=[],original=ctx.asset;
 ctx.asset=function(slug,x,y,z,opts={}){const name=String(slug);if(treeRe.test(name)&&!excludeRe.test(name)&&!opts.actor&&Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z)&&opts.size>=2&&opts.size<=11&&opts.shadow!==false&&!(opts.zone||'').startsWith('annex-'))candidates.push({x,y,z,zone:opts.zone||'common',size:opts.size,slug:name});return original(slug,x,y,z,opts)};
 try{def.build(ctx)}finally{ctx.asset=original}
 const cameras=def.shots||[],choose=[];
 const ranked=candidates.map((a,i)=>({...a,i,score:Math.min(...cameras.map(s=>Math.hypot(s.target[0]-a.x,s.target[2]-a.z)))})).filter(a=>a.score<35).sort((a,b)=>a.score-b.score);
 const safe=(p,r)=>cameras.every(s=>Math.hypot(s.position[0]-p.x,s.position[2]-p.z)>r+3&&sightDistance(p,s)>r*.45);
 const rigs=[];
 for(const c of ranked){
  if(rigs.length>=8)break;if(choose.some(p=>Math.hypot(p.x-c.x,p.z-c.z)<8))continue;
  const angle=hash(c.i+5)*Math.PI*2;
  for(let j=0;j<2;j++){
   let radial=1.5+j*.85,ax=angle+j*1.6,p={x:c.x+Math.cos(ax)*radial,z:c.z+Math.sin(ax)*radial};
   if(!safe(p,1.2))continue;
   const kind=profile[1+(c.i+j)%3],obj=createOriginalPlant(kind,c.i+j*13);if(!obj)continue;
   let sc=.35+hash(c.i*21+j)*.20;let box=new T.Box3().setFromObject(obj.object);obj.object.position.set(p.x,c.y-Math.min(0,box.min.y)*sc+.025,p.z);obj.object.scale.setScalar(sc);obj.object.rotation.y=angle+j*2;
   obj.object.name='Detailed understory · '+kind;ctx.add(obj.object,c.zone);rigs.push({rig:obj,kind});
  }
  if(rigs.length)choose.push(c);
 }
 // One distinctive hero tree in an existing grove, if there is room outside any shot eye/sightline.
 for(const c of ranked){
  if(rigs.length>=9||rigs.some(r=>r.kind===profile[0]))break;
  let angle=hash(c.i+44)*Math.PI*2,rad=5.5,p={x:c.x+Math.cos(angle)*rad,z:c.z+Math.sin(angle)*rad};
  if(!safe(p,5.8)||cameras.some(s=>Math.hypot(s.position[0]-p.x,s.position[2]-p.z)<13))continue;
  const obj=createOriginalPlant(profile[0],c.i+40);if(!obj)break;
  let sc=.55,box=new T.Box3().setFromObject(obj.object);obj.object.position.set(p.x,c.y-Math.min(0,box.min.y)*sc,p.z);obj.object.scale.setScalar(sc);obj.object.rotation.y=angle;obj.object.name='Detailed grove specimen · '+profile[0];ctx.add(obj.object,c.zone);rigs.push({rig:obj,kind:profile[0]});break;
 }
 const plantCount=rigs.length,animalKinds=ANIMALS[def.id]||[];
 for(let j=0;j<animalKinds.length;j++){
  const kind=animalKinds[j],isFly=kind==='nature-kingfisher'||kind==='nature-butterfly';let c=null,p=null,angle=0;
  for(const candidate of ranked){if(j&&choose.length&&candidate.i===choose[0].i)continue;angle=hash(candidate.i+83+j*31)*Math.PI*2;let rad=3.2+j*.75,q={x:candidate.x+Math.cos(angle)*rad,z:candidate.z+Math.sin(angle)*rad};if(safe(q,1.4)){c=candidate;p=q;break}}
  if(!c)continue;const rig=createOriginalAnimal(kind);if(!rig)continue;
  const sc=kind==='nature-butterfly'?.42:kind==='nature-kingfisher'?.78:.88;
  let bb=new T.Box3().setFromObject(rig.object),base=new T.Vector3(p.x,c.y-Math.min(0,bb.min.y)*sc+(isFly?1.2:.025),p.z);
  rig.object.position.copy(base);rig.object.scale.setScalar(sc);rig.object.rotation.y=angle;rig.object.name='Original landscape wildlife · '+kind;ctx.add(rig.object,c.zone);
  rigs.push({rig,kind,animal:true,isFly,base,angle,action:isFly?'Fly':j%2?'Look':'Feed'});
 }
 ctx.ecologyRigs=rigs;ctx.ecologyDetail={originalPlantPlacements:plantCount,originalAnimalPlacements:rigs.length-plantCount,species:[...new Set(rigs.map(x=>x.kind))],candidateAnchors:candidates.length};
 },update(ctx,t,dt){def.update?.(ctx,t,dt);for(const r of ctx.ecologyRigs||[]){if(r.isFly){const a=t*.45+r.angle;r.rig.object.position.set(r.base.x+Math.cos(a)*.8,r.base.y+Math.sin(a*1.9)*.25,r.base.z+Math.sin(a)*.8);r.rig.object.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a));}r.rig.update(t,dt,r.animal?r.action:'Breeze',ctx.wind?.()||.3)}}}
}
