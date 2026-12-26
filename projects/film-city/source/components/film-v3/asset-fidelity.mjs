import * as T from 'three';
/** Micro-surface fidelity for supplied local models. Original mesh geometry,
 * albedo/face textures, skin tone, rig hierarchy and animation remain unchanged.
 * Maps are only added when a usable UV attribute exists and a material doesn't
 * already have an authored normal map. */
const N=64;
const fract=x=>x-Math.floor(x),hash=(x,y)=>fract(Math.sin(x*127.1+y*311.7)*43758.5453);
const H={
 fabric:(x,y)=>Math.sin(x*Math.PI/2)*.16+Math.sin(y*Math.PI/2)*.16+(hash(x,y)-.5)*.045,
 denim:(x,y)=>Math.sin((x+y)*Math.PI/2)*.21+Math.sin((x-y)*Math.PI/4)*.11+(hash(x,y)-.5)*.045,
 hair:(x,y)=>Math.sin(x*Math.PI/2)*.14+Math.sin(y*Math.PI/16+x*.3)*.035,
 skin:(x,y)=>(hash(x,y)-.5)*.045+Math.sin(x*.35+y*.7)*.025,
 bark:(x,y)=>Math.sin(x*.8+Math.sin(y*.19)*2)*.27+Math.sin(x*2+y*.1)*.09+(hash(x,y)-.5)*.12,
 leaves:(x,y)=>Math.sin(x*.32)*.13+Math.sin(y*.8+Math.abs(x-32)*.33)*.08+(hash(x,y)-.5)*.06,
 fur:(x,y)=>Math.sin(x*.85+Math.sin(y*.15)*.8)*.19+(hash(x,y)-.5)*.06,
 scale:(x,y)=>Math.sin(x*.5+Math.floor(y/6)*Math.PI)*.15+Math.sin(y*1.05)*.18
};
function map(kind){
 const f=H[kind],a=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let dx=f((x+1)%N,y)-f((x-1+N)%N,y),dy=f(x,(y+1)%N)-f(x,(y-1+N)%N),n=new T.Vector3(-dx,-dy,1).normalize();let k=(y*N+x)*4;a[k]=Math.round((n.x*.5+.5)*255);a[k+1]=Math.round((n.y*.5+.5)*255);a[k+2]=Math.round((n.z*.5+.5)*255);a[k+3]=255}
 let t=new T.DataTexture(a,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.colorSpace=T.NoColorSpace;t.repeat.set(kind==='skin'?3:6,kind==='hair'?3:6);t.needsUpdate=true;t.name='Original micro-normal '+kind;return t
}
export function applyImportedFidelity(root,record){
 if(!root||!record||root.userData.fidelityApplied)return;
 const actor=record.id?.startsWith('rstyle-'),nature=record.category==='nature',animal=record.category==='animals';
 if(!actor&&!nature&&!animal)return;const maps=new Map(),seen=new Set();
 const get=k=>{if(!maps.has(k))maps.set(k,map(k));return maps.get(k)};
 let count=0;
 root.traverse(o=>{if(!o.isMesh||!o.geometry?.attributes?.uv)return;
 for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(!m?.isMeshStandardMaterial||seen.has(m))continue;seen.add(m);
  const label=(m.name+' '+o.name).toLowerCase();let kind=null,scale=.12;
  if(actor){
   if(/eye|pupil|mouth|teeth|tongue|face|smile|speech|decal|mark|badge|logo/.test(label))continue;
   if(/hair|strand|scalp/.test(label)){kind='hair';scale=.12;m.roughness=Math.max(.46,Math.min(.74,m.roughness));}
   else if(/skin|headshell|neck|blockarm|hand/.test(label)){kind='skin';scale=.08;m.roughness=Math.max(.5,Math.min(.76,m.roughness));}
   else if(/pant|legl|legr|jean|denim|trouser/.test(label)){kind='denim';scale=.13;m.roughness=Math.max(.77,m.roughness);}
   else if(/shirt|sleeve|torso|paint-|top-|cloth|fabric|jacket|vest|wrap|cap/.test(label)){kind='fabric';scale=.13;m.roughness=Math.max(.74,m.roughness);}
  }else if(nature){
   if(/trunk|bark|twig|branch|wood|stem/.test(label)){kind='bark';scale=.14;m.roughness=Math.max(.76,m.roughness);}
   else if(/leaf|leaves|foliage|needle|petal|frond|grass|shrub|green/.test(label)){kind='leaves';scale=.10;m.roughness=Math.max(.65,m.roughness);}
  }else if(animal&&!/eye|mouth|teeth|claw|beak|hoof/.test(label)){
    if(/fin|fish|scale|shell/.test(label))kind='scale';else if(/fur|feather|body|head|leg|tail|wing/.test(label))kind='fur';
    if(kind){scale=.12;m.roughness=Math.max(.64,m.roughness);}
  }
  if(kind&&!m.normalMap){m.normalMap=get(kind);m.normalScale.set(scale,scale);count++}
  if(kind){m.needsUpdate=true}
 }
 });
 root.userData.fidelityApplied=true;root.userData.fidelityNormalSlots=count;
}
