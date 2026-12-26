/** Reusable original Helix character factory; no world scenery, no external avatars.
 * Return object is a Group you can wrap in your own staging transform.
 * update(time,dt,action,wind): action may be omitted or a catalog action string.
 */
import * as THREE_NS from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const PI=Math.PI,TAU=PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const costumes={
 captain:{name:'Solstice',body:'#205371',trim:'#cbd6ce',primary:'#f0b86c',skin:'#eab78d',hair:'#302f33',cape:'#173947',scale:1,mode:'captain',look:'hair'},
 flyer:{name:'Aerofoil',body:'#456477',trim:'#a2b4c3',primary:'#83e7e6',skin:'#c99d7d',hair:'#2c374d',scale:1.03,mode:'hover',look:'helmet'},
 guardian:{name:'Prism Ward',body:'#27565a',trim:'#81bfad',primary:'#6cf2b3',skin:'#9e7159',hair:'#163a3c',cape:'#375b50',scale:1.02,mode:'guard',look:'curly'},
 runner:{name:'Silver Surge',body:'#33364f',trim:'#a5b5d4',primary:'#f9c665',skin:'#b77d5c',hair:'#242835',scale:.96,mode:'sprint',look:'visor'},
 stone:{name:'Basalt',body:'#5a6269',trim:'#858f8c',primary:'#7bdfb7',skin:'#838881',hair:'#4d565c',scale:1.3,mode:'lift',look:'stone'},
 scout:{name:'Circuit Finch',body:'#536484',trim:'#b0c5e4',primary:'#99e3ff',skin:'#d5a77b',hair:'#374354',scale:.93,mode:'scan',look:'visor'},
 mystic:{name:'Lumen Weaver',body:'#413e66',trim:'#8579a8',primary:'#c2b4ff',skin:'#dba480',hair:'#302d43',cape:'#544370',scale:1.06,mode:'mystic',look:'hood'},
 mediator:{name:'Harbor Keeper',body:'#34586a',trim:'#a3cad2',primary:'#f0d28d',skin:'#a96e50',hair:'#503328',scale:.99,mode:'wave',look:'hair'}};
 function buildHero(key,x,y,z,yaw,parent,overrideMode,phase,THREE){
 const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),root={main:parent},materials=new Map(),box=new RoundedBoxGeometry(1,1,1,1,.095),sphere=new T.SphereGeometry(1,18,14),ico=new T.IcosahedronGeometry(1,0),white='#e7e5dc',cyan='#3ce4ed';
 const M=(c,rough=.62,metal=.1,em=null,ei=1)=>{let k=[c,rough,metal,em,ei].join('/');if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...(em?{emissive:em,emissiveIntensity:ei}:{})}));return materials.get(k)};
 function group(name,p,parent){let o=new T.Group();o.name=name;o.position.set(...p);parent?.add(o);return o}
 function G(name,geo,mat,p,scale=[1,1,1],rot=[0,0,0],parent,shadow=true){let o=new T.Mesh(geo,mat);o.name=name;o.position.set(...p);o.scale.set(...scale);o.rotation.set(...rot);o.castShadow=shadow;o.receiveShadow=true;parent?.add(o);return o}
 function P(name,p,s,mat,parent,rot=[0,0,0],geo=box){return G(name,geo,mat,p,s,rot,parent,true)}
 let c=costumes[key],p=group(c.name+' / original articulated hero',[x,y,z],parent);p.rotation.y=yaw;p.scale.setScalar(c.scale);p.userData.fictionalHero={name:c.name,role:key,animation:overrideMode||c.mode,original:true};
 // Memory-light woven micro-relief and roughness maps, deterministic and entirely authored.
 let weaveData=new Uint8Array(64*64*4),metalData=new Uint8Array(64*64*4);
 for(let j=0;j<64;j++)for(let i=0;i<64;i++){let k=(j*64+i)*4,hash=((i*73856093)^(j*19349663))>>>0,w=120+((i^j)&1)*38+(hash%23),m=132+(hash%37)+Math.round(8*Math.sin(i*.5));for(let l=0;l<3;l++){weaveData[k+l]=w;metalData[k+l]=m}weaveData[k+3]=metalData[k+3]=255}
 function relief(data,repeat){let t=new T.DataTexture(data,64,64,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
 const weave=relief(weaveData,2),metaltex=relief(metalData,1.5);
 let B=M(c.body,key==='flyer'?.37:.66,key==='flyer'?.42:.07),TR=M(c.trim,.44,.42),SK=M(c.skin,.69,.035),HR=M(c.hair,.88,.025),EM=M(c.primary,.34,.26,c.primary,.82),DK=M('#202a38',.71,.08),EYE=M('#ebf5f3',.49,.02),PUP=M('#16212b',.48,.02),IR=M(({captain:'#53766d',guardian:'#527955',runner:'#704c32',stone:'#7ff5c1',scout:'#4b789b',mystic:'#947cbf',mediator:'#76583c',flyer:'#5e9da2'})[key],.42,.06);
 for(let mat of [B,DK]){mat.bumpMap=key==='flyer'?metaltex:weave;mat.bumpScale=key==='flyer'?.004:.012;mat.roughnessMap=weave;mat.needsUpdate=true}
 TR.bumpMap=metaltex;TR.bumpScale=.004;TR.roughnessMap=metaltex;TR.needsUpdate=true;
 SK.bumpMap=metaltex;SK.bumpScale=.0025;SK.needsUpdate=true;
 const seam=M(c.trim,.69,.08),clothAccent=M(c.cape||c.body,.82,.04);clothAccent.bumpMap=weave;clothAccent.bumpScale=.01;
 const secondary=M(({captain:'#476e85',flyer:'#294452',guardian:'#183b3e',runner:'#536079',stone:'#48555b',scout:'#42546b',mystic:'#2a2746',mediator:'#223c4d'})[key],.51,.14);

 // Foot height = .95 - .14 - .40 - .33 - .117 - .0225 = -.0595; root correction in update.
 let hips=group('Pelvis hip pivot',[0,1.01,0],p),body=group('Thorax pivot',[0,.18,0],hips);
 P('Tailored suit pelvis',[0,0,0],[.78,.31,.43],B,hips);P('Tailored breastplate',[0,.37,0],[.87,.72,.45],B,body);P('Structural collar',[0,.76,0],[.67,.11,.49],TR,body);P('Waist belt',[0,.08,.005],[.88,.10,.475],DK,body);
 for(let s of [-1,1]){P('Chest segmented accent',[s*.26,.42,.236],[.12,.51,.025],TR,body,[0,0,s*.19]);P('Side suit strip',[s*.427,.38,0],[.028,.56,.38],EM,body)}
 P('Shaped inner torso lining',[0,.32,-.03],[.83,.67,.47],secondary,body);
 for(let side of [-1,1]){
  P('Layered upper chest panel',[side*.212,.52,.244],[.36,.28,.047],key==='flyer'?TR:secondary,body,[0,0,side*.13]);
  P('Tailored collar seam',[side*.229,.72,.253],[.31,.055,.034],seam,body,[0,0,side*.23]);
  P('Ribbed lower breast panel',[side*.228,.25,.236],[.315,.17,.045],secondary,body,[0,0,side*.07]);
  for(let j=0;j<3;j++)P('Stitched torso seam',[side*(.28+j*.035),.19+j*.15,.251],[.024,.11,.026],seam,body,[0,0,side*.12]);
 }
 P('Layered central utility belt band',[0,.05,.250],[.81,.13,.058],secondary,body);
 for(let side of [-1,1]){for(let j=0;j<2;j++){P('Utility belt pocket',[side*(.18+j*.165),.053,.287],[.132,.102,.082],DK,body);P('Pocket lid seam',[side*(.18+j*.165),.092,.329],[.125,.029,.014],TR,body)}}
 P('Utility belt buckle',[0,.052,.298],[.16,.125,.065],TR,body);P('Buckle inset',[0,.052,.34],[.095,.065,.023],EM,body);
 let chest=group('Original diamond insignia',[0,.40,.254],body);P('Diamond emblem',[0,0,0],[.22,.22,.047],EM,chest,[0,0,PI/4]);P('Center node',[0,0,.031],[.085,.085,.04],M(white,.38,.12),chest,[0,0,PI/4]);
 let neck=group('Neck turn pivot',[0,.80,0],body);P('Neck stem',[0,.025,0],[.23,.17,.23],SK,neck);let head=group('Facial pose pivot',[0,.30,0],neck);
 const fs=({captain:[.55,.55,.45],flyer:[.55,.53,.46],guardian:[.55,.52,.46],runner:[.53,.56,.45],stone:[.61,.57,.49],scout:[.52,.53,.45],mystic:[.54,.57,.45],mediator:[.56,.54,.45]})[key];
 P('Rounded blocky facial core',[0,0,0],fs,SK,head);
 for(let side of [-1,1]){P('Sculpted outer ear',[side*(fs[0]*.5+.016),-.025,-.008],[.088,.162,.128],SK,head,[0,0,side*-.07]);P('Ear interior cartilage',[side*(fs[0]*.5+.032),-.025,.043],[.038,.092,.043],M(c.skin,.81,.02),head,[0,0,side*-.1])}
 if(c.look!=='helmet')for(let side of [-1,1])P('Subtle cheek plane',[side*.162,-.069,.218],[.151,.103,.035],SK,head,[0,0,side*.12]);

 let eyes=[],eyebrows=[];
 function faceEye(side,x=side*.117,y=.055,z=.248){
  let e=group('Independent eyelid and gaze pivot '+side,[x,y,z],head);
  P('Dark upper lash socket',[0,0,-.003],[.135,.096,.021],HR,e,[0,0,side*.018],sphere);
  P('Rounded eye sclera',[0,-.004,.007],[.116,.077,.026],EYE,e,[0,0,0],sphere);
  P('Colored iris',[side*.005,-.003,.027],[.055,.063,.018],IR,e,[0,0,0],sphere);
  P('Gaze pupil',[side*.005,-.003,.039],[.032,.041,.009],PUP,e,[0,0,0],sphere);
  P('Primary eye catchlight',[-.009,.013,.047],[.016,.018,.007],M(white,.32,.02),e,[0,0,0],sphere);
  P('Secondary catchlight',[.010,-.015,.046],[.007,.009,.005],M(white,.32,.02),e,[0,0,0],sphere);eyes.push(e)
  let b=P('Sculpted expressive brow',[x,y+.085,z+.003],[.133,.030,.026],HR,head,[0,0,side*(key==='stone'?.18:key==='captain'?.10:.07)]);eyebrows.push(b);
 }
 if(c.look==='helmet'){
 P('Layered helmet crown',[0,.23,-.018],[.62,.18,.54],TR,head);
 P('Helmet central aerodynamic ridge',[0,.292,-.005],[.17,.065,.52],secondary,head);
 for(let side of [-1,1]){P('Helmet ear shell',[side*.288,-.025,-.023],[.122,.48,.42],B,head);P('Ear shell inset disc',[side*.355,-.011,-.015],[.052,.21,.21],TR,head,[0,0,PI/2],sphere);P('Helmet temple light',[side*.32,.11,.175],[.052,.043,.129],EM,head);P('Segmented jaw armor',[side*.21,-.15,.166],[.17,.16,.16],TR,head,[0,0,side*.18])}
 P('Helmet rear collar',[0,-.18,-.11],[.54,.12,.35],TR,head);
 P('Recessed layered visor frame',[0,.072,.252],[.546,.199,.064],secondary,head);
 P('Broad tinted visor panel',[0,.07,.291],[.51,.156,.050],M('#183647',.20,.58),head);
 for(let side of [-1,1]){let e=group('Visor eyelid pivot '+side,[side*.125,.073,.319],head);P('Visor light expressive eyelid',[0,0,0],[.146,.047,.016],EM,e,[0,0,side*.10]);P('Inset glint',[side*-.026,.015,.011],[.048,.011,.007],M(white,.30,.23,white,.24),e);eyes.push(e)}
 P('Helmet lower central grille',[0,-.16,.256],[.18,.072,.038],DK,head);
 for(let i=-2;i<=2;i++)P('Mask grille ridge',[i*.027,-.16,.28],[.012,.048,.012],TR,head)
 }else if(c.look==='visor'){
 // Runner wears aerodynamic half goggles; research hero wears squared dual optical lenses.
 P('Short haircut top',[0,.241,-.033],[.56,.16,.48],HR,head);P('Short haircut back',[0,.038,-.215],[.52,.33,.105],HR,head);
 if(key==='runner'){for(let i=0;i<6;i++)P('Swept runner hair lock',[-.22+i*.083,.186+i*.011,.174],[.098,.17,.16],HR,head,[0,0,-.36+i*.06])}
 else {for(let i=0;i<7;i++)P('Side-parted scientist hair lock',[-.225+i*.072,.199+.045*Math.cos(i*.6),.165],[.11,.15,.15],HR,head,[0,0,.18-i*.04]);P('Science headset boom',[.292,-.074,.197],[.037,.034,.175],secondary,head);P('Science ear sensor',[.296,.019,-.01],[.07,.20,.17],TR,head);P('Headset status LED',[.336,.082,.026],[.018,.034,.067],EM,head)}
 for(let side of [-1,1]){
  faceEye(side,side*.123,.054,.247);
  P('Distinct optical goggle backing frame',[side*.122,.063,.214],[.211,.16,.029],secondary,head,[0,0,key==='runner'?side*.13:0]);
  // Keep facial irises in front of frame, use rounded lower and upper rims rather than an obscuring sheet.
  for(let q of [-1,1])P('Optical lens rim segment',[side*.122,.063+q*.077,.293],[.202,.025,.023],TR,head,[0,0,key==='runner'?side*.13:0]);
  P('Outer temple goggle trim',[side*.227,.064,.268],[.025,.143,.055],EM,head,[0,0,side*-.1]);
  P('Inner goggle rim',[side*.021,.063,.268],[.024,.144,.036],TR,head);
 }
 P('Goggle bridge',[0,.06,.277],[.055,.028,.047],secondary,head);
 P('Sculpted nose',[0,-.04,.252],[.067,.080,.054],SK,head);
 }else{
 if(c.look==='hood'){P('Hood crest',[0,.25,-.025],[.64,.18,.55],B,head);for(let s of [-1,1])P('Hood cheek drape',[s*.282,.015,-.06],[.13,.52,.44],B,head);P('Hood rear',[0,0,-.24],[.62,.53,.15],TR,head)}
 else if(c.look==='stone'){for(let k=0;k<7;k++){let a=k*TAU/7;P('Faceted cranial rock plate',[.18*Math.cos(a),.249+.055*Math.sin(k),.14*Math.sin(a)],[.22,.16,.24],M(k%2?c.trim:c.hair,.91,.03),head,[k*.11,a,k*.08],ico)}}
 else{P('Swept hairstyle crown',[0,.234,-.038],[.58,.19,.49],HR,head);P('Hairstyle back',[0,.04,-.211],[.53,.39,.11],HR,head);for(let j=0;j<5;j++)P('Individual sculpted lock',[-.22+j*.1,.18+.035*Math.sin(j),.175],[.125,.18,.15],HR,head,[0,0,-.22+j*.11]);if(c.look==='curly')for(let j=0;j<9;j++){let a=j*TAU/9;P('Curly lock',[.24*Math.cos(a),.22,.18*Math.sin(a)],[.13,.12,.12],HR,head,[0,0,0],sphere)}}
 for(let side of [-1,1])faceEye(side,side*.122,.058,key==='stone'?.266:.248);
 P('Sculpted nose',[0,-.048,key==='stone'?.271:.249],[.073,.082,.060],SK,head);
 if(key==='captain'){for(let i=0;i<6;i++)P('Sweeping layered hair strand',[-.20+i*.077,.241+Math.sin(i*.55)*.04,.16],[.102,.105,.18],HR,head,[0,0,-.27+i*.04])}
 if(key==='mediator'){P('Shaped miniature goatee',[0,-.224,.235],[.17,.069,.031],HR,head);P('Upper lip moustache left',[-.061,-.101,.249],[.115,.024,.020],HR,head,[0,0,-.085]);P('Upper lip moustache right',[.061,-.101,.249],[.115,.024,.020],HR,head,[0,0,.085])}
 if(key==='mystic'){for(let i=0;i<5;i++)P('Hood crest braided trim',[-.243+i*.12,.265+.018*Math.sin(i*.6),.196],[.14,.043,.066],TR,head,[0,0,-.1+i*.05]);P('Hood brow gemstone',[0,.263,.256],[.086,.098,.035],EM,head,[0,0,PI/4])}
 if(key==='stone')for(let side of [-1,1]){P('Basalt cheek facet',[side*.211,-.089,.216],[.135,.14,.121],TR,head,[.22,side*.19,side*.12],ico);P('Basalt jaw slab',[side*.195,-.213,.123],[.174,.13,.187],secondary,head,[.13,side*.12,side*.15],ico);P('Mineral crack in brow',[side*.203,.175,.253],[.048,.071,.021],EM,head,[0,0,side*.46])}

 }
 let mouth=group('Animated dialogue pivot',[0,-.145,key==='stone'?.274:.258],head);
 const lip=M(key==='stone'?'#546966':key==='guardian'?'#6d453b':'#8d5a50',.68,.02),inside=M('#362a30',.89,.01);
 P('Subtle outer lip contour',[0,0,0],[.151,.051,.026],lip,mouth,[0,0,0],sphere);
 P('Dark mouth cavity',[0,.001,.013],[.124,.029,.012],inside,mouth,[0,0,0],sphere);
 const teeth=P('Inner tooth hint',[0,.009,.022],[.085,.010,.006],M('#e3deda',.57,.02),mouth,[0,0,0],sphere);
 if(c.look==='helmet')mouth.visible=false;

 let shoulders=[],elbows=[],hands=[],thighs=[],knees=[],boots=[],fingers=[];
 for(let s of [-1,1]){
 let arm=group('Shoulder articulated pivot '+s,[s*.573,.64,0],body);shoulders.push(arm);P('Shoulder armor',[0,-.08,0],[.34,.26,.46],TR,arm,[0,0,-s*.055]);P('Upper arm',[0,-.29,0],[.27,.42,.34],B,arm);
 P('Rounded shoulder joint',[0,.015,0],[.25,.24,.25],DK,arm,[0,0,0],sphere);P('Layered outer pauldron',[s*.065,-.071,.012],[.285,.157,.472],secondary,arm,[0,0,-s*.12]);
 P('Pauldron border',[s*.125,-.147,.023],[.064,.04,.425],seam,arm);
 P('Upper arm stitched accent',[s*.143,-.30,.021],[.026,.32,.13],EM,arm);

 let elbow=group('Elbow articulated pivot '+s,[0,-.49,0],arm);elbows.push(elbow);P('Forearm gauntlet',[0,-.19,.018],[.28,.34,.35],TR,elbow);P('Wrist accent strip',[0,-.31,.03],[.29,.065,.35],EM,elbow);
 P('Flexible elbow joint',[0,.005,.01],[.23,.20,.28],DK,elbow,[0,0,0],sphere);P('Layered forearm armor shell',[0,-.155,.187],[.236,.241,.066],secondary,elbow,[.03,0,0]);
 for(let j=0;j<3;j++)P('Forearm armor seam',[0,-.079-j*.067,.229],[.176,.016,.013],seam,elbow);
 P('Wrist hinge collar',[0,-.354,0],[.24,.082,.26],secondary,elbow)

 let hand=group('Wrist articulated pivot '+s,[0,-.36,.01],elbow);hands.push(hand);P('Rounded glove palm',[0,-.08,.015],[.245,.174,.246],DK,hand);
 let ds=[];for(let i=0;i<4;i++){let f=group('Finger flex pivot '+i,[-.087+i*.057,-.148,.063],hand);P('Glove digit '+i,[0,-.057,.008],[.052,.127-(i===3?.022:0),.079],DK,f);P('Finger knuckle armor',[0,-.012,.048],[.046,.042,.025],TR,f);ds.push(f)}
 let thumb=group('Opposed thumb pivot',[s*-.113,-.044,.099],hand);P('Sculpted opposed thumb',[0,-.048,.014],[.081,.105,.105],DK,thumb,[0,0,s*-.22]);P('Palm seam',[0,-.08,.142],[.159,.033,.018],secondary,hand);fingers.push({digits:ds,thumb});

 let th=group('Hip articulated pivot '+s,[s*.205,-.14,0],hips);thighs.push(th);P('Upper suit leg',[0,-.195,0],[.34,.43,.37],B,th);P('Outer thigh brace',[s*.171,-.18,0],[.06,.34,.31],TR,th);P('Flexible hip joint',[0,.006,0],[.28,.24,.32],DK,th,[0,0,0],sphere);
 P('Layered thigh panel',[s*.047,-.226,.188],[.235,.263,.045],secondary,th,[0,0,s*.035]);P('Thigh fabric seam',[s*-.096,-.22,.211],[.018,.29,.012],seam,th);

 let kn=group('Knee articulated pivot '+s,[0,-.40,0],th);knees.push(kn);P('Knee armor',[0,-.015,.045],[.35,.14,.36],TR,kn);P('Lower boot shaft',[0,-.20,0],[.33,.33,.34],B,kn);P('Knee flex hinge',[0,0,-.004],[.27,.21,.31],DK,kn,[0,0,0],sphere);P('Inset knee protection',[0,-.032,.213],[.242,.176,.055],secondary,kn);P('Shin guard panel',[0,-.183,.193],[.23,.192,.055],TR,kn);P('Shin visible accent',[0,-.18,.228],[.057,.17,.018],EM,kn);P('Boot ankle collar',[0,-.322,.01],[.36,.075,.36],DK,kn);

 let foot=group('Ankle articulated pivot '+s,[0,-.33,.02],kn);boots.push(foot);P('Boot toe',[0,-.045,.079],[.37,.16,.52],DK,foot);P('Boot sole trim',[0,-.117,.079],[.38,.045,.53],TR,foot);
 P('Toe protective cap',[0,-.029,.242],[.335,.111,.158],secondary,foot);
 for(let j=0;j<5;j++)P('Sculpted outsole nonslip tread',[0,-.134,-.08+j*.087],[.324,.023,.049],DK,foot);
 for(let j=0;j<3;j++)P('Instep suit seam',[0,.048,-.015+j*.07],[.246,.018,.023],seam,foot);

 }
 if(c.look==='stone'){
 let st=[M('#707c77',.95,.01),M('#858f87',.91,.01),M('#4d5b5a',.94,.02)];
 for(let j=0;j<13;j++)P('Mineral torso plate',[(j%3-1)*.25,.13+j%4*.15,.239],[.21,.15,.095],st[j%3],body,[.07*j,.11*j,.16*j],ico);
 for(let s=0;s<2;s++){for(let j=0;j<3;j++){P('Rock shoulder plate',[0,-.06-j*.15,.14],[.21,.15,.12],st[j],shoulders[s],[.2*j,.3*j,.1*j],ico);P('Rock gauntlet slab',[0,-.06-j*.1,.19],[.18,.13,.11],st[j],elbows[s],[.2*j,.1*j,.2*j],ico)}P('Glowing mineral elbow inset',[0,-.19,.25],[.13,.12,.035],EM,elbows[s],[0,0,PI/4])}
 }
 // Distinct silhouettes and functional fictional equipment for each role.
 if(key==='captain'){P('Captain diagonal chest sash',[-.018,.46,.287],[.13,.61,.028],EM,body,[0,0,-.52]);P('Command comm badge',[.255,.627,.287],[.092,.061,.036],TR,body);P('Badge inlay',[.255,.628,.313],[.054,.026,.017],EM,body)}
 if(key==='flyer'){P('Armored dorsal housing',[0,.43,-.286],[.61,.61,.23],TR,body);P('Dorsal inset vent panel',[0,.43,-.417],[.37,.43,.046],secondary,body);for(let i=0;i<4;i++)P('Dorsal cooling ridge',[0,.29+i*.08,-.447],[.30,.025,.02],seam,body);for(let i=0;i<2;i++){P('Boot fictional lift shroud',[0,-.06,-.14],[.31,.17,.16],TR,boots[i]);P('Boot lift indicator',[0,-.04,-.234],[.15,.055,.037],EM,boots[i])}}
 if(key==='guardian'){for(let side of [-1,1]){P('Prism shoulder mantle',[side*.38,.69,-.006],[.27,.16,.50],TR,body,[0,0,side*.22]);P('Prism faceted wrist crystal',[0,-.18,.252],[.116,.141,.071],EM,elbows[side>0?1:0],[0,0,PI/4],ico)}}
 if(key==='runner'){for(let i=0;i<2;i++){P('Runner sport glove contrast',[0,-.077,.155],[.178,.096,.045],EM,hands[i]);P('Running boot heel reflector',[0,-.075,-.204],[.27,.080,.025],EM,boots[i]);P('Swooped arm aerodynamic panel',[0,-.23,-.18],[.22,.25,.049],secondary,shoulders[i],[.16,0,0]);P('Sport kneecap bright stripe',[0,-.032,.249],[.16,.047,.025],EM,knees[i])}}
 if(key==='stone'){for(let i=0;i<2;i++){for(let j=0;j<3;j++){P('Basalt layered shin basalt plate',[.025*Math.sin(j),-.073-j*.088,.218],[.15,.10,.089],TR,knees[i],[j*.2,.12,j*.35],ico)}P('Mineral chest fissure',[i? .16:-.16,.38,.292],[.061,.31,.023],EM,body,[0,0,i?.33:-.25])}}
 if(key==='scout'){P('Portable scout researcher backpack',[0,.43,-.306],[.53,.49,.235],TR,body);P('Research pack data panel',[0,.43,-.442],[.32,.28,.03],secondary,body);for(let j=0;j<3;j++)P('Research pack signal indicator',[-.105+j*.105,.46,-.468],[.051,.115,.018],EM,body);P('Scout compact utility belt pouch',[.435,.06,-.01],[.14,.2,.27],DK,body);}
 if(key==='mystic'){for(let side of [-1,1]){P('Layered robe skirt flap',[side*.205,-.10,.193],[.35,.35,.085],clothAccent,hips,[.06,0,side*.12]);P('Robe embroidered front hem',[side*.205,-.237,.251],[.31,.041,.026],TR,hips,[0,0,side*.10]);P('Mystic mantle shoulder',[side*.31,.69,.03],[.31,.15,.49],clothAccent,body,[0,0,side*.15])}P('Mystic necklace gem',[0,.66,.292],[.108,.145,.044],EM,body,[0,0,PI/4],ico)}
 if(key==='mediator'){for(let side of [-1,1]){P('Civil-response vest pocket',[side*.23,.21,.29],[.205,.16,.078],TR,body);P('Civil-response pocket flap',[side*.23,.271,.338],[.183,.037,.018],secondary,body);P('Reflective safety vest strip',[side*.34,.415,.286],[.056,.48,.025],EM,body)}P('Radio square side pack',[-.389,.52,.255],[.12,.21,.08],DK,body);P('Radio antenna',[-.39,.689,.255],[.018,.12,.019],TR,body);P('Radio LED',[-.39,.581,.303],[.047,.035,.014],EM,body)}
 let cape=null;if(c.cape){
 let width=key==='mystic'?1.01:key==='guardian'?.93:.82,length=key==='mystic'?1.41:key==='guardian'?1.33:1.31,geom=new T.PlaneGeometry(width,length,18,26);geom.translate(0,-length*.5,0);
 let ap=geom.attributes.position,colors=[],baseC=new T.Color('#ffffff'),edgeC=new T.Color(c.trim);
 for(let i=0;i<ap.count;i++){let x=ap.getX(i),y=ap.getY(i),a=clamp(-y/length,0,1),edge=Math.abs(x)>width*.43||a>.92;ap.setXYZ(i,x*(.82+.34*a),y-.045*a*Math.cos(x*8),-.035*Math.cos(x*10)*(a*.3+.7));let C=edge?edgeC:baseC;colors.push(C.r,C.g,C.b)}
 geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();
 cape=G('Tailored animated cloth cape with edge binding',geom,new T.MeshStandardMaterial({color:c.cape,roughness:.80,metalness:.025,side:T.DoubleSide,vertexColors:true,bumpMap:weave,bumpScale:.008}),[0,.72,-.27],[1,1,1],[0,0,0],body,false);
 cape.userData.base=new Float32Array(geom.attributes.position.array);cape.userData.length=length;
 for(let side of [-1,1]){P('Cape clasp',[side*.31,.67,-.22],[.16,.14,.10],TR,body);P('Cape clasp rivet',[side*.31,.67,-.281],[.054,.054,.018],EM,body,[0,0,PI/4])}
 }
 let fx=[],holding=null,mode=overrideMode||c.mode;
 if(mode==='hover'){for(let i=0;i<2;i++){let f=group('Fictional lift visualization '+i,[0,-.15,.03],boots[i]);let jet=G('Luminous stabilizer plume',new T.ConeGeometry(.12,.63,14),new T.MeshBasicMaterial({color:cyan,transparent:true,opacity:.68,depthWrite:false}),[0,-.28,0],[1,1,1],[PI,0,0],f,false);fx.push(jet)}for(let s of [-1,1]){P('Winglet armor support',[s*.42,.38,-.37],[.38,.52,.18],TR,body,[0,0,s*.22]);P('Cyan stabilization fin',[s*.63,.36,-.39],[.16,.39,.075],EM,body)}}
 else if(mode==='guard'||mode==='mystic'){let f=group('Animated fictional energy sphere',[0,-.17,.18],hands[1]),color=mode==='mystic'?'#c9b2ff':'#7ef8b8';fx.push(G('Fictional levitating energy orb',sphere,new T.MeshBasicMaterial({color,transparent:true,opacity:.75}),[0,-.09,.02],[.20,.20,.20],[0,0,0],f,false));for(let j=0;j<2;j++)fx.push(G('Orb halo ring',new T.TorusGeometry(.27+j*.05,.013,6,40),new T.MeshBasicMaterial({color,transparent:true,opacity:.9}),[0,-.09,.02],[1,1,1],[j*.8,.7,0],f,false))}
 else if(mode==='lift'){holding=group('Harmless stylized foam rubble prop',[0,-.20,.18],hands[1]);P('Raised architectural concrete fragment',[0,-.04,.3],[.68,.32,.52],M('#a2adaa',.94,.03),holding,[0,.12,.34],ico)}
 else if(mode==='scan'){holding=group('Research tablet',[0,-.12,.20],hands[1]);P('Tablet matte case',[0,-.05,.02],[.28,.36,.045],DK,holding,[PI/2,0,0]);P('Tablet luminous display',[0,-.02,.025],[.235,.29,.025],EM,holding,[PI/2,0,0])}
 let rig={root:p,hips,body,neck,head,eyes,eyebrows,mouth,teeth,shoulders,elbows,hands,thighs,knees,boots,fingers,cape,fx,mode,home:V(x,y,z),yaw,phase,holding,hero:c.name};return rig
 }

export const ORIGINAL_CAST=Object.freeze(Object.entries(costumes).map(([role,c])=>Object.freeze({id:'helix-'+role,name:c.name,role,defaultAction:({captain:'Idle',hover:'Hover',guard:'Guard',sprint:'Run',lift:'Lift',scan:'Scan',mystic:'Mystic',wave:'Wave'})[c.mode],actions:[...new Set(['Idle','Talk','Wave','Run',({captain:'Idle',hover:'Hover',guard:'Guard',sprint:'Run',lift:'Lift',scan:'Scan',mystic:'Mystic',wave:'Wave'})[c.mode]])]})));
export function updateOriginalHero(h,t,wind=.3,selectedMode=null){

 let t0=t+h.phase,s=Math.sin(t0),mode=selectedMode||h.mode;for(const f of h.fx)f.visible=mode===h.mode;if(h.holding)h.holding.visible=mode===h.mode;h.root.position.copy(h.home);h.root.rotation.y=h.yaw;h.hips.position.y=1.01;h.hips.rotation.set(0,0,0);h.body.rotation.set(-.01,.045*s,0);h.neck.rotation.set(.025*Math.sin(t0*.9),.09*Math.sin(t0*.54),.03*Math.sin(t0*.68));h.head.rotation.set(0,0,0);h.shoulders.forEach((a,i)=>a.rotation.set(.035*Math.sin(t0*1.05+i),0,(i===0?1:-1)*.075));h.elbows.forEach(e=>e.rotation.set(-.10,0,0));h.hands.forEach(w=>w.rotation.set(0,0,0));h.thighs.forEach(a=>a.rotation.set(0,0,0));h.knees.forEach(a=>a.rotation.set(0,0,0));h.boots.forEach(a=>a.rotation.set(0,0,0));
 if(mode==='hover'){h.root.position.y=h.home.y+.72+.17*Math.sin(t0*1.8);h.root.rotation.y=h.yaw+.13*Math.sin(t0*.55);h.shoulders[0].rotation.z=.37;h.shoulders[1].rotation.z=-.37;h.elbows[0].rotation.x=-.32;h.elbows[1].rotation.x=-.22;h.thighs[0].rotation.x=.12;h.thighs[1].rotation.x=-.16;h.knees[0].rotation.x=.17;h.knees[1].rotation.x=.23;for(let f of h.fx)f.scale.y=.82+.34*Math.sin(t0*6.3)}
 else if(mode==='sprint'){let u=Math.sin(t*.8),v=Math.cos(t*.8);h.root.position.z=h.home.z+u*4.2;h.root.rotation.y=h.yaw+PI*(.5-.5*Math.tanh(v*6));h.body.rotation.x=.18+.06*Math.abs(v);h.hips.position.y=1.01+.034*Math.sin(t0*15.4);for(let i=0;i<2;i++){let p=t0*7.7+i*PI,a=Math.sin(p);h.shoulders[i].rotation.x=-a*.72;h.shoulders[i].rotation.z=i===0?.12:-.12;h.elbows[i].rotation.x=-.72-.1*Math.cos(p);h.thighs[i].rotation.x=a*.68;h.knees[i].rotation.x=Math.max(0,Math.cos(p)*.8);h.boots[i].rotation.x=-.14*Math.sin(p)}}
 else if(mode==='lift'){h.shoulders[1].rotation.set(-2.16-.1*Math.sin(t0*1.3),0,-.31);h.elbows[1].rotation.x=-.25;h.shoulders[0].rotation.set(-.42,0,.26);h.elbows[0].rotation.x=-.52;h.body.rotation.set(-.07,.07*Math.sin(t0*.85),-.035);h.neck.rotation.x=-.06}
 else if(mode==='guard'||mode==='mystic'){if(mode==='mystic')h.root.position.y=h.home.y+.28+.105*Math.sin(t0*1.7);h.shoulders[1].rotation.x=-.94-.12*Math.sin(t0*1.4);h.elbows[1].rotation.x=-.76;h.shoulders[0].rotation.z=.3;h.elbows[0].rotation.x=-.25;h.hands[1].rotation.x=.18;for(let i=0;i<h.fx.length;i++){let f=h.fx[i];if(i===0)f.scale.setScalar(.19+.025*Math.sin(t0*3.2));else f.rotation.set(t0*.73+i,t0*.59+i*.7,t0*.2)}}
 else if(mode==='scan'){h.shoulders[1].rotation.x=-.54;h.elbows[1].rotation.x=-1.03;h.shoulders[0].rotation.x=-.65;h.elbows[0].rotation.x=-1.1;h.hands[0].rotation.y=.18*Math.sin(t0*3);h.neck.rotation.x=.17+.038*Math.sin(t0*.9)}
 else if(mode==='wave'){h.shoulders[1].rotation.set(-.61,0,-.65);h.elbows[1].rotation.x=-1.12;h.hands[1].rotation.z=.36*Math.sin(t0*3);h.neck.rotation.y=.10*Math.sin(t0*.6)}
 else if(mode==='brief'){h.shoulders[0].rotation.x=-.86-.1*Math.sin(t0*1.4);h.elbows[0].rotation.x=-.64;h.shoulders[1].rotation.z=-.13;h.neck.rotation.y=-.17}
 else{h.shoulders[0].rotation.z=.14;h.shoulders[1].rotation.z=-.14;h.elbows[0].rotation.x=-.13;h.elbows[1].rotation.x=-.19}
 let bl=Math.pow(Math.max(0,Math.cos(t0*.63)),75),blink=1-.92*bl,speaking=(mode==='brief'||mode==='wave')?(.55+.53*Math.max(0,Math.sin(t0*4.7))):.54+.15*Math.sin(t0*1.9);
 for(let e of h.eyes)e.scale.y=blink;for(let i=0;i<h.eyebrows.length;i++)h.eyebrows[i].rotation.z=(i===0?-1:1)*(.06+.04*Math.sin(t0*.82));h.mouth.scale.set(1+.05*Math.sin(t0*1.2),speaking,1);h.teeth.visible=speaking>.72;
 for(let i=0;i<h.fingers.length;i++){let d=h.fingers[i],open=mode==='wave'&&i===1?1:mode==='guard'||mode==='mystic'?0.65:mode==='lift'?0.25:mode==='scan'?0.40:.35;
 for(let j=0;j<d.digits.length;j++)d.digits[j].rotation.x=-.85*(1-open)-.095*Math.sin(t0*1.6+j*.28);d.thumb.rotation.x=-.25*(1-open);d.thumb.rotation.z=(i===0?1:-1)*(.12+.1*open)}
 // Plant the lowest boot sole for terrestrial moves and respect an independently transformed stage wrapper.
 if(mode!=='hover'&&mode!=='mystic'){
 let rootY=h.root.getWorldPosition(new THREE_NS.Vector3()).y,scaleY=h.root.getWorldScale(new THREE_NS.Vector3()).y;
 h.root.updateMatrixWorld(true);let min=Infinity;for(let b of h.boots){for(let z of [-.15,.30])min=Math.min(min,b.localToWorld(new THREE_NS.Vector3(0,-.145,z)).y)}
 if(Number.isFinite(min)&&scaleY>0)h.hips.position.y+=clamp((rootY-min)/scaleY,-.18,.18);
 }

 if(h.cape){let geo=h.cape.geometry,ap=geo.attributes.position,b=h.cape.userData.base,windVal=typeof wind==='number'?wind:.3;for(let i=0;i<ap.count;i++){let j=i*3,x=b[j],y=b[j+1],a=clamp(-y/h.cape.userData.length,0,1),run=mode==='sprint'||mode==='hover'?.32:0;ap.setXYZ(i,x*(1+.09*a)+.035*a*Math.sin(y*7-t0*1.7),y+.065*a*Math.sin(x*7-t0*2.1),b[j+2]-.04-a*(.14+.18*windVal+run)+a*.12*Math.sin(y*5+x*8-t0*2.8)+.035*a*Math.sin(x*15-t0*3.1))}ap.needsUpdate=true;geo.computeVertexNormals()}
}
const ACTION_MODES={Idle:'captain',Talk:'brief',Wave:'wave',Run:'sprint',Hover:'hover',Guard:'guard',Lift:'lift',Scan:'scan',Mystic:'mystic'};

/** Merge static repeated suit details only within each existing articulated pivot.
 * Optional for placed background/world rigs; studio standalone characters keep individual named geometry.
 */
function optimizeRigStatic(rig,T){
 const exclude=new Set([rig.cape,rig.teeth,...rig.eyebrows,...rig.fx].filter(Boolean)),groups=[];
 rig.root.traverse(o=>{if(o.isGroup)groups.push(o)});
 for(let parent of groups){let bins=new Map();for(let o of [...parent.children]){
  if(!o.isMesh||exclude.has(o)||Array.isArray(o.material)||o.geometry.morphAttributes&&Object.keys(o.geometry.morphAttributes).length)continue;
  let attrs=Object.keys(o.geometry.attributes).sort().join(','),k=[o.material.uuid,attrs,!!o.geometry.index,o.castShadow,o.receiveShadow].join('/');
  if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o);
 }
 for(let bin of bins.values()){if(bin.length<3)continue;let copies=bin.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix)}),geo=mergeGeometries(copies,false);for(let g of copies)g.dispose();if(!geo)continue;
 let first=bin[0],mesh=new T.Mesh(geo,first.material);mesh.name='Batched static suit detail / '+first.name;mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.userData.componentNames=bin.map(o=>o.name);for(let o of bin)parent.remove(o);parent.add(mesh);
 }}
}
export function createOriginalCharacter(id,options={}){
 const key=id.startsWith('helix-')?id.slice(6):id;
 if(!costumes[key])throw new Error('Unknown original Helix character '+id);
 const def=ORIGINAL_CAST.find(x=>x.role===key),T=options.THREE||THREE_NS,pos=options.position||[0,0,0];
 const rig=buildHero(key,...pos,options.yaw||0,options.parent||null,options.mode,options.phase||0,T);
 if(options.mergeStatic)optimizeRigStatic(rig,T);
 const result={object:rig.root,rig,actions:def.actions,defaultAction:def.defaultAction,update:(t,dt,action,wind=.3)=>{
 let mode=action&&def.actions.includes(action)?ACTION_MODES[action]:null;updateOriginalHero(rig,t,wind,mode)
 }};
 return result;
}
