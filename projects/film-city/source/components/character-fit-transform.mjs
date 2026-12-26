// Independent shape adjustments. Mesh dimensions and joint offsets, not animated parent scales.
const limbNames=['LeftArm','RightArm','LeftLeg','RightLeg'];const isLimb=n=>limbNames.includes(n);
export const defaults={headW:1,headH:1,headD:1,hairW:1,hairH:1,torsoW:1,torsoH:1,torsoD:1,armW:1,armL:1,legW:1,legL:1,wingW:1,wingH:1,wingLeftW:1,wingLeftH:1,wingRightW:1,wingRightH:1,propL:1,propAngle:1,handSize:1,shoeSize:1,faceW:1,faceH:1,faceX:0,faceY:0,mouthW:1,mouthH:1,mouthY:0,hairX:0,hairY:0,legSpacing:1};
export function snapshotRig(root){const map=new Map();root.traverse(o=>map.set(o,{p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()}));return map;}
export function resetRig(map){for(const [o,b] of map){o.position.copy(b.p);o.quaternion.copy(b.q);o.scale.copy(b.s);}}
function applyChildren(parent,scale,skip=()=>false){if(!parent)return;for(const o of parent.children){if(skip(o))continue;o.position.multiplyScalar(1);o.position.set(o.position.x*scale[0],o.position.y*scale[1],o.position.z*scale[2]);o.scale.set(o.scale.x*scale[0],o.scale.y*scale[1],o.scale.z*scale[2]);}}
function resizeSegment(node,sx,sy,sz,nextName){if(!node)return;let next=nextName?node.getObjectByName(nextName):null;applyChildren(node,[sx,sy,sz],o=>o===next);if(next)next.position.y*=sy;return next;}
export function applyShape(root,profile={}){const p={...defaults,...profile},body=root.getObjectByName('Body'),torso=root.getObjectByName('Torso'),head=root.getObjectByName('Head');if(!body||!torso||!head)return;
 // Keep reference geometry independently editable; all limb pivots stay rotation-only.
 let legShift=0;
 for(const side of ['Left','Right']){const leg=body.getObjectByName(side+'Leg'),knee=leg?.getObjectByName(side+'Knee');if(!leg)continue;const foot=knee?.getObjectByName(side+'Foot');const originalL=knee?Math.abs(knee.position.y)+Math.abs(foot?.position.y||0):1;legShift=originalL*(p.legL-1);leg.position.y+=legShift;leg.position.x*=Math.sqrt(p.legW*p.torsoW)*p.legSpacing;resizeSegment(leg,p.legW,p.legL,1,side+'Knee');if(knee){resizeSegment(knee,p.legW,p.legL,1,side+'Foot');if(foot)foot.scale.multiplyScalar(p.shoeSize);}}
 torso.position.y+=legShift+(p.torsoH-1)*.41;
 applyChildren(torso,[p.torsoW,p.torsoH,p.torsoD],o=>o===head||isLimb(o.name));
 head.position.y*=p.torsoH;head.scale.set(head.scale.x*p.headW,head.scale.y*p.headH,head.scale.z*p.headD);
 // Face landmarks are bounded independently of the overall head scale. The mouth parent retains visual motion children.
 const face=head.getObjectByName('Face'),mouth=head.getObjectByName('Mouth');if(face){face.scale.x*=p.faceW;face.scale.y*=p.faceH;face.position.x+=p.faceX;face.position.y+=p.faceY+.40*(1-p.faceH);}if(mouth){mouth.scale.x*=p.mouthW;mouth.scale.y*=p.mouthH;mouth.position.y+=p.mouthY;}
 // Head ornament volumes can be resized separately without changing face position.
 for(const o of head.children){if(o.name==='Face'||o.name.startsWith('HeadShell'))continue;o.position.x=o.position.x*p.hairW+p.hairX;o.position.y=.65+(o.position.y-.65)*p.hairH+p.hairY;o.scale.x*=p.hairW;o.scale.y*=p.hairH;}
 for(const side of ['Left','Right']){const arm=torso.getObjectByName(side+'Arm');if(!arm)continue;const elbow=arm.getObjectByName(side+'Elbow');arm.position.x*=p.torsoW*Math.sqrt(p.armW);arm.position.y*=p.torsoH;resizeSegment(arm,p.armW,p.armL,p.armW,side+'Elbow');if(elbow){resizeSegment(elbow,p.armW,p.armL,p.armW,side+'Hand');const hand=elbow.getObjectByName(side+'Hand');if(hand)hand.scale.multiplyScalar(p.handSize);}}
 for(const o of torso.children)if(o.name.replaceAll('_',' ').startsWith('Sculpted overlapping dark feather')){o.geometry?.computeBoundingBox();const left=(o.geometry?.boundingBox?.max.x||0)<0;const w=p.wingW*(left?p.wingLeftW:p.wingRightW),hh=p.wingH*(left?p.wingLeftH:p.wingRightH);o.scale.x*=w;o.scale.y*=hh;o.position.y+=.20*(1-hh);}let prop;torso.traverse(o=>{if(o.name.replaceAll('_',' ').startsWith('Decorative ice accessory'))prop=o;});if(prop){prop.scale.y*=p.propL;prop.rotation.z*=p.propAngle;}
 // Waist is a separate mesh on the root for articulated rigs.
 for(const o of body.children)if(o.name.startsWith('Waist')){o.position.y+=legShift;o.scale.x*=p.torsoW;o.scale.z*=p.torsoD;}
 root.updateMatrixWorld(true);
}
export function applyReferencePose(root,p={}){for(const [s,k] of [['Left','l'],['Right','r']]){const a=root.getObjectByName(s+'Arm');if(a){a.rotation.x=p[k+'x']||0;a.rotation.z=(s==='Left'?1:-1)*(p[k+'z']||0);a.rotation.y=p[k+'y']||0;}}const head=root.getObjectByName('Head');if(head){head.rotation.y=p.hy||0;head.rotation.x=p.hx||0;}root.updateMatrixWorld(true);}


// Semantic material tints retain original authored texture artwork and improve reference-view color balance.
export function semanticMaterial(name){if(!name)return null;if(name.startsWith('skin-'))return 'skin';if(name.startsWith('hair-'))return 'hair';if(name.startsWith('pants-')||/-leg[LR](?:-wrap)?$/.test(name))return 'pants';if(name.startsWith('top-')||/-(?:torso|arm)(?:-wrap)?$/.test(name))return 'top';return null;}
export function snapshotMaterials(root){let m=new Map();root.traverse(o=>{if(o.isMesh)for(const a of [].concat(o.material||[])){if(a.color&&!m.has(a))m.set(a,a.color.clone());}});return m;}
export function applyMaterialTints(root,tints={},baseline=snapshotMaterials(root)){for(const [m,b] of baseline){m.color.copy(b);const t=tints[semanticMaterial(m.name)];if(t)m.color.setRGB(Math.min(1,b.r*t[0]),Math.min(1,b.g*t[1]),Math.min(1,b.b*t[2]));}}
