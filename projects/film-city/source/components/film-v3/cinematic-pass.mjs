import * as THREE from 'three';
import {EffectComposer} from './postprocessing/EffectComposer.js';
import {RenderPass} from './postprocessing/RenderPass.js';
import {BokehPass} from './postprocessing/BokehPass.js';
import {OutputPass} from './postprocessing/OutputPass.js';
import {ShaderPass} from './postprocessing/ShaderPass.js';
import {UnrealBloomPass} from './postprocessing/UnrealBloomPass.js';
import {GTAOPass} from './postprocessing/GTAOPass.js';

/** Camera-grade pipeline: environment-based indirect lighting, GTAO contact occlusion,
 * selective HDR bloom, depth of field and restrained color grading.
 * This is rasterized IBL + AO, not a path-traced multiple-bounce GI renderer. */
const GradeShader={
 uniforms:{tDiffuse:{value:null},strength:{value:.75},warmth:{value:.02},vignette:{value:.17},grain:{value:.016},time:{value:0},saturation:{value:1.07},contrast:{value:1.035},natural:{value:0}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float strength,warmth,vignette,grain,time,saturation,contrast,natural;varying vec2 vUv;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){vec4 src=texture2D(tDiffuse,vUv);vec3 c=src.rgb;float l=dot(c,vec3(.2126,.7152,.0722));vec3 grade=mix(vec3(l),c,saturation);
 grade=(grade-.18)*contrast+.18;grade*=vec3(1.+warmth,1.,1.-warmth);float sh=(1.-smoothstep(.015,.23,l))*natural;grade=mix(grade,grade*vec3(.95,1.01,1.025),sh);grade=max(grade,vec3(0.));
 float vig=smoothstep(.16,.78,length((vUv-.5)*vec2(1.05,.87)));grade*=1.-vignette*vig;
 float n=hash(floor(gl_FragCoord.xy)+floor(time*20.))-.5;grade+=n*grain*min(1.,sqrt(max(l,.01)));
 gl_FragColor=vec4(mix(c,max(vec3(0.),grade),strength),src.a);}`
};
export class CinematicPipeline {
 constructor(renderer,scene,camera){this.renderer=renderer;this.scene=scene;this.camera=camera;this.enabled=true;this.quality='medium';this.dof=false;this.focus=12;this.composer=null;this.ibl=new Map();this.pmrem=new THREE.PMREMGenerator(renderer);this.profile='day';this.width=1;this.height=1;this.ratio=1;this.useAO=false;this.error=null;this.shotLook=null}
 build(){if(this.composer)return;const r=this.renderer,c=new EffectComposer(r);this.composer=c;this.renderPass=new RenderPass(this.scene,this.camera);c.addPass(this.renderPass);
 this.ao=new GTAOPass(this.scene,this.camera,Math.max(1,this.width>>1),Math.max(1,this.height>>1),undefined,{radius:1.6,thickness:.42,samples:8,distanceExponent:1.2},{radius:5,samples:8});
 this.ao.output=GTAOPass.OUTPUT.Default;this.ao.blendIntensity=.37;const setAO=this.ao.setSize.bind(this.ao);this.ao.setSize=(w,h)=>setAO(Math.max(1,Math.floor(w*.5)),Math.max(1,Math.floor(h*.5)));c.addPass(this.ao);
 this.bloom=new UnrealBloomPass(new THREE.Vector2(this.width,this.height),.19,.55,1.10);c.addPass(this.bloom);
 this.bokeh=new BokehPass(this.scene,this.camera,{focus:this.focus,aperture:.013,maxblur:.010});c.addPass(this.bokeh);
 this.grade=new ShaderPass(GradeShader);c.addPass(this.grade);this.output=new OutputPass();c.addPass(this.output);this.resize(this.width,this.height,this.ratio);this.sync()}
 setProfile(id='day'){this.profile=id;if(this.composer)this.sync()}
 setQuality(q='medium'){this.quality=q;if(this.composer)this.sync()}
 setEnabled(on=true){this.enabled=!!on;if(this.composer)this.sync()}
 setAO(on=false){this.useAO=!!on;if(this.composer)this.sync()}
 setDOF(on,focus=this.focus){const changed=this.dof!==!!on;this.dof=!!on;this.focus=focus;if(this.composer){if(changed)this.sync();else this.setFocus(focus)}}
 setShotLook(look){this.shotLook=look||null;if(this.composer){if(!look)this.sync();else this.applyShotLook()}}
 applyShotLook(){if(!this.composer||!this.shotLook)return;const look=this.shotLook;for(const k of ['warmth','contrast','saturation','vignette'])if(Number.isFinite(look[k]))this.grade.uniforms[k].value=look[k];if(Number.isFinite(look.bloom))this.bloom.strength=look.bloom;if(Number.isFinite(look.aperture))this.bokeh.uniforms.aperture.value=look.aperture;if(Number.isFinite(look.maxblur))this.bokeh.uniforms.maxblur.value=look.maxblur}
 setFocus(f){this.focus=Number(f);if(this.bokeh)this.bokeh.uniforms.focus.value=this.focus}
 sync(){if(!this.composer)return;const isNight=this.profile==='night'||this.profile==='neon-harbor'||this.profile==='blackthorn',isGolden=['golden','aurelia-sanctum','crown-and-chronicle','rosewater','verdant-kingdom'].includes(this.profile),isNatural=this.profile==='epoch';
 this.ao.enabled=(this.enabled&&(this.quality==='cinematic'||isNatural&&this.quality==='high'))||this.useAO;this.ao.blendIntensity=isNatural?.48:.37;this.bloom.enabled=this.enabled&&this.quality!=='low';this.bloom.strength=isNatural?.075:isNight?.28:isGolden?.19:.14;this.bloom.threshold=isNatural?1.48:isNight?.92:1.20;this.bloom.radius=isNatural?.31:.42;
 this.bokeh.enabled=this.dof;this.bokeh.uniforms.focus.value=this.focus;this.bokeh.uniforms.aperture.value=.013;this.bokeh.uniforms.maxblur.value=.010;this.grade.enabled=this.enabled;this.grade.uniforms.strength.value=this.quality==='low'?.58:.83;this.grade.uniforms.warmth.value=isNatural?.018:isGolden?.045:isNight?-.012:.014;this.grade.uniforms.vignette.value=isNatural?.19:isNight?.24:.16;this.grade.uniforms.grain.value=isNatural?.009:this.quality==='cinematic'?.023:.012;this.grade.uniforms.saturation.value=isNatural?.82:1.07;this.grade.uniforms.contrast.value=isNatural?1.085:1.035;this.grade.uniforms.natural.value=isNatural?1:0;this.output.enabled=true;this.applyShotLook()}
 setSkyTexture(tex,{intensity=.56,key=tex?.uuid}={}){if(!tex||!key)return;try{let map=this.ibl.get(key);if(!map){map=this.pmrem.fromEquirectangular(tex);this.ibl.set(key,map)}this.scene.environment=map.texture;this.scene.environmentIntensity=intensity}catch(e){this.error='IBL: '+e.message}}
 resize(w,h,ratio=1){this.width=Math.max(1,w);this.height=Math.max(1,h);this.ratio=ratio;if(this.composer){this.composer.setPixelRatio(ratio);this.composer.setSize(this.width,this.height)}}
 render(t=performance.now()*.001){const r=this.renderer;r.info.autoReset=false;r.info.reset();try{if((this.enabled&&this.quality!=='low')||this.dof||this.useAO){this.build();this.grade.uniforms.time.value=t;this.composer.render()}else r.render(this.scene,this.camera)}catch(e){this.error=e.message;this.enabled=false;this.dof=false;this.useAO=false;r.render(this.scene,this.camera)}finally{r.info.autoReset=true}}
 stats(){return {finish:this.enabled,quality:this.quality,gtao:!!this.ao?.enabled,bloom:!!this.bloom?.enabled,dof:!!this.bokeh?.enabled,grade:!!this.grade?.enabled,tevyIBL:this.ibl.size,errors:this.error?[this.error]:[]}}
 dispose(){for(const rt of this.ibl.values())rt.dispose();this.ibl.clear();this.pmrem.dispose();if(this.composer){for(const p of this.composer.passes)p.dispose?.();this.composer.dispose()}}
}
