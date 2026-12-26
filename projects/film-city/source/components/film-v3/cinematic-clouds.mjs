import * as THREE from 'three';
let sharedNoise=null;
function noiseVolume(){if(sharedNoise)return sharedNoise;const n=48,d=new Uint8Array(n*n*n);let seed=89344;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=seed>>>24}const t=new THREE.Data3DTexture(d,n,n,n);t.format=THREE.RedFormat;t.type=THREE.UnsignedByteType;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;sharedNoise=t;return t}
const vert=`out vec3 vWorld;void main(){vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const frag=`precision highp sampler3D;in vec3 vWorld;out vec4 fragColor;
#define gl_FragColor fragColor
uniform sampler3D noiseTex;uniform float time,baseY,thickness,cover,opacity,detailSteps,night;uniform vec3 sunDir,cloudTint;
float density(vec3 p){vec3 q=vec3(p.x*.00155,p.y*.0065,p.z*.00155)+vec3(time*.0016,0.,time*.0006);float a=texture(noiseTex,q).r;float b=texture(noiseTex,q*2.07).r;float c=texture(noiseTex,q*4.07).r;float n=a*.68+b*.24+c*.08;float h=(p.y-baseY)/thickness;float shape=smoothstep(0.,.24,h)*(1.-smoothstep(.69,1.,h));return max(0.,n-cover)*shape*3.7;}
void main(){vec3 rd=normalize(vWorld-cameraPosition);if(abs(rd.y)<.003)discard;float a=(baseY-cameraPosition.y)/rd.y,b=(baseY+thickness-cameraPosition.y)/rd.y;float lo=max(.1,min(a,b)),hi=min(1050.,max(a,b));if(hi<=lo)discard;
 float ds=(hi-lo)/detailSteps;vec3 col=vec3(0.);float trans=1.;float jitter=.5;float distant=1.-smoothstep(550.,1040.,lo);float grazing=smoothstep(.035,.16,abs(rd.y));
 for(int i=0;i<18;i++){if(float(i)>=detailSteps)break;vec3 p=cameraPosition+rd*(lo+(float(i)+jitter)*ds);float d=density(p);if(d>.002){float blocking=density(p+sunDir*10.)+density(p+sunDir*21.)*.37;float lit=exp(-blocking*2.7);float g=.3+.7*lit;float silver=pow(max(0.,dot(rd,sunDir)),6.)*.28;vec3 light=cloudTint*(g+silver)*(1.-night*.79);float al=1.-exp(-d*ds*.045);col+=trans*al*light;trans*=1.-al;if(trans<.025)break;}}
 float alpha=(1.-trans)*opacity*distant*grazing;if(alpha<.003)discard;gl_FragColor=vec4(col/max(1.-trans,.001),alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
/** True sampled 3D volumetric density in a height slab, bounded ray marching
 * with simple directional self-shadowing and dynamic wind. Panoramas still show through. */
export class VolumetricCloudLayer{
 constructor(scene){this.scene=scene;this.material=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,uniforms:{noiseTex:{value:noiseVolume()},time:{value:0},baseY:{value:115},thickness:{value:38},cover:{value:.53},opacity:{value:.52},detailSteps:{value:10},sunDir:{value:new THREE.Vector3(-.5,.8,.4).normalize()},cloudTint:{value:new THREE.Color('#f3f0e7')},night:{value:0}},vertexShader:vert,fragmentShader:frag,side:THREE.BackSide,transparent:true,depthWrite:false,toneMapped:true});
 this.mesh=new THREE.Mesh(new THREE.SphereGeometry(715,40,24),this.material);this.mesh.name='Volumetric cloud slab (3D density)';this.mesh.frustumCulled=false;this.mesh.renderOrder=1;scene.add(this.mesh);this.profile='day';this.enabled=true;this.quality='medium'}
 setProfile(profile='day',sun=[-40,48,28]){this.profile=profile;const u=this.material.uniforms,night=profile==='night'||profile==='neon-harbor'||profile==='blackthorn';u.night.value=night?1:0;u.baseY.value=profile==='epoch'?185:profile==='aurelia-sanctum'?105:profile==='emerald-coast'?115:135;u.thickness.value=profile==='epoch'?28:profile==='aurelia-sanctum'?34:42;u.cloudTint.value.set(night?'#bbc7de':profile==='golden'||profile==='aurelia-sanctum'?'#ffe7ce':'#f2f2ea');u.cover.value=profile==='epoch'?.38:night?.62:.58;u.opacity.value=profile==='epoch'?.065:night?.16:.25;u.sunDir.value.set(...sun).normalize();this.mesh.position.y=0}
 setQuality(q){this.quality=q;this.material.uniforms.detailSteps.value=q==='cinematic'?18:q==='high'?16:12;this.mesh.visible=this.enabled&&q!=='low'}
 setEnabled(on){this.enabled=!!on;this.mesh.visible=this.enabled&&this.quality!=='low'}
 update(t,camera){this.material.uniforms.time.value=t;this.mesh.position.copy(camera.position)}
 dispose(){this.scene.remove(this.mesh);this.mesh.geometry.dispose();this.material.dispose()}
}
