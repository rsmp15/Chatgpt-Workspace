import * as THREE from 'three';
/** Reusable technical-art layer: baked portable tones and an optional close-up
 * procedural shader. No image downloads, no renderer dependencies, no UV requirement. */
const roleRules=[
 ['glass',/window glass|windscreen|windshield|glass pane|glazing|lens|glasses frame/],
 ['water',/water surface|water sheet|water cascade|water plane|ripple|waterfall flow/],
 ['foliage',/canopy foliage|leaf spray|foliage|needle skirt|evergreen tier|ivy leaf|leaves|leaf tile|leaf sphere/],
 ['bark',/bark|trunk|woody branches|branch wood|root wood/],
 ['ground',/grass species|grass patch|terrain platform|ground cover|earth patch|soil|meadow|grass tile|grass sphere/],
 ['cloth',/upper torso|lower torso|sleeve|hood|trouser|waistband|shirt|blouse|cardigan|jacket|denim|bib|fabric|carpet|woven|blanket|pillow|flag cloth|flag fabric|scarf|skirt/],
 ['rubber',/rubber|tire|sole stripe|tread|sole shell/],
 ['skin',/skin|head shape|head base|nose|ear shell|cheek|forearm skin|hand|neck/],
 ['leather',/sneaker upper|shoe upper|yellow toe|heel upper|leather|backpack/],
 ['wood',/wood|timber|floor seam|plank|picket|bench slat|deck board|headboard|desk leg|desk top/],
 ['masonry',/stone|cliff|brick|marble|mortar|masonry|plaster|asphalt|concrete|cobble|column shaft|pedestal|roof tile|wall back|wall side|facade|façade|exterior wall|building shell|floor tile/],
 ['metal',/steel|metal|hinge|bolt|machine|vent|chrome|pole|rim|rail|bracket|gondola frame/],
 ['paint',/car body|paint|slide chute|vehicle body|door panel|awning/]
];
const profiles={
 foliage:[.94,0,.32,.18,17],bark:[.96,0,.31,.19,20],ground:[.94,0,.30,.17,18],cloth:[.92,0,.13,.12,42],rubber:[.93,0,.12,.07,36],skin:[.54,0,.12,.025,31],leather:[.65,0,.16,.09,38],wood:[.76,0,.21,.16,14],masonry:[.87,0,.30,.16,16],glass:[.14,.04,.035,0,1],water:[.15,.02,.04,0,1],metal:[.38,.65,.09,.025,22],paint:[.36,.08,.08,.02,19]
};
const geometries=new WeakMap(),materials=new WeakMap(),owned=new WeakSet();
function roleFor(mesh){
 const name=mesh.name.toLowerCase();
 for(const [role,regex] of roleRules)if(regex.test(name))return role;
 return null;
}
function material(base,role){
 let by=materials.get(base);if(!by)materials.set(base,by=new Map());if(by.has(role))return by.get(role);
 const [rough,metal,,,]=profiles[role];
 const m=base.clone();m.name=role+' / '+(base.name||'authored surface');
 m.roughness=rough;m.metalness=Math.max(base.metalness||0,metal);
 if(role==='glass')m.envMapIntensity=1.25;else if(role==='water')m.envMapIntensity=1.3;else if(role==='cloth'||role==='rubber')m.envMapIntensity=.55;else if(role==='metal')m.envMapIntensity=1.1;else m.envMapIntensity=.8;
 m.vertexColors=true;by.set(role,m);owned.add(m);return m;
}
function vertexGeometry(base,role){
 if(base.attributes.color)return base;
 let by=geometries.get(base);if(!by)geometries.set(base,by=new Map());if(by.has(role))return by.get(role);
 const out=base.clone(),p=out.attributes.position,n=out.attributes.normal;
 const amplitude=profiles[role][2],colors=new Float32Array(p.count*3);
 base.computeBoundingBox();const bb=base.boundingBox,sy=Math.max(.001,bb.max.y-bb.min.y);
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const ny=n?n.getY(i):0,vert=(y-bb.min.y)/sy;
  let value=.92+amplitude*(.3*ny+.25*(vert-.4)+.28*Math.sin(x*12.7+z*7.8+y*4.2)*Math.cos(y*9.9-z*13.7));
  if(role==='foliage'||role==='ground')value+=.06*ny;
  value=THREE.MathUtils.clamp(value,.62,1);
  const warm=role==='foliage'?.035:role==='masonry'?.025:0;
  colors[i*3]=value;colors[i*3+1]=Math.min(1,value+warm);colors[i*3+2]=Math.max(.2,value-warm);
 }
 out.setAttribute('color',new THREE.BufferAttribute(colors,3));by.set(role,out);return out;
}
/** Use before GLB export and in preview. Names and transforms do not change. */
export function finishAsset(root){
 root.traverse(mesh=>{
 if(!mesh.isMesh||Array.isArray(mesh.material)||!mesh.material?.isMeshStandardMaterial||mesh.material.isShaderMaterial||mesh.userData.noArtFinish||mesh.material.userData.noArtFinish)return;
 if(mesh.material.transparent||mesh.material.transmission>0||mesh.material.emissiveIntensity>1.2)return;
 const role=roleFor(mesh);if(!role)return;
 if(mesh.userData.artRole)return;
 mesh.geometry=vertexGeometry(mesh.geometry,role);
 mesh.material=material(mesh.material,role);mesh.userData.artRole=role;
 });return root;
}
/** Procedural fine-scale material detail. Pure PBR+COLOR_0 remains available in GLB.
 * Enable only in viewer, so exported data is portable to Blender and other engines. */
export function enableSurfaceDetail(root){
 root.traverse(o=>{
 const m=o.material,role=o.userData.artRole;if(!role||!m||m.userData.aaaPreview||!profiles[role][3])return;
 const [, , ,amp,scale]=profiles[role];m.userData.aaaPreview=true;
 const grain=role==='bark'||role==='wood'? 'vec3(7.0,0.55,7.0)' : role==='cloth'?'vec3(1.0,1.0,1.0)':'vec3(1.0)';
 m.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 vArtPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvArtPos = position;');
 shader.fragmentShader='varying vec3 vArtPos;\n'+shader.fragmentShader;
 const detail=`vec3 artP=vArtPos * ${scale.toFixed(1)} * ${grain};
 float artN=sin(artP.x+sin(artP.z*0.67))*sin(artP.y*1.31+cos(artP.x*0.35))*cos(artP.z*1.27+artP.y*0.4);
 float artN2=sin(artP.x*2.27+artP.y*2.01)*sin(artP.z*2.67-artP.y*1.21);
 float detailMask=1.0-smoothstep(0.4,2.8,length(fwidth(artP)));
 float artGrain=(artN*0.65+artN2*0.35)*detailMask;
 diffuseColor.rgb *= 1.0 + artGrain * ${amp.toFixed(3)};`;
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+detail);
 };
 m.customProgramCacheKey=()=> 'frame-technical-art-'+role;m.needsUpdate=true;
 });return root;
}
