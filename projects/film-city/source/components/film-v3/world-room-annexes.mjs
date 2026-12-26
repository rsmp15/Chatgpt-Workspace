import * as T from 'three';
/** Large practical interior wings for the original worlds. Built at an isolated
 * stage coordinate, with a continuous shared corridor, door openings and real
 * room shells. No modifications to the original authored placements.
 */
const P=(slug,x,z,size,fit='height',yaw=0,y=0)=>({slug,x,z,size,fit,yaw,y});
const set=(id,title,style,props,description)=>({id,title,style,props,description});
const repeat=(slug,xs,z,size,fit='height',yaw=0,y=0)=>xs.map(x=>P(slug,x,z,size,fit,yaw,y));
const seats=(x,z)=>[P('dining-table',x,z,2.9,'span'),P('dining-chair',x-1.45,z,.98,'height',90),P('dining-chair',x+1.45,z,.98,'height',-90),P('dining-chair',x,z-1.25,.98,'height',180),P('dining-chair',x,z+1.25,.98)];
const book=(z=-6.7)=>repeat('library-oak-bookcase',[-6.5,-3.3,3.3,6.5],z,2.8);
const lounge=(x,z)=>[P('sofa',x,z-1.6,3.1,'span'),P('armchair',x-2.2,z+.3,1.3,'span',90),P('armchair',x+2.2,z+.3,1.3,'span',-90),P('coffee-table',x,z+.1,1.45,'span'),P('persian-wool-rug',x,z+.1,4.1,'span',0,.015)];
const S={
 'maplewood':[
 set('maple-family-home','Maplewood family living & kitchen','romance',[...lounge(-4,-1),...seats(4,3),P('kitchen-base-unit-sink',2,-7,1.2,'span'),P('kitchen-base-unit-drawers',3.6,-7,1.2,'span'),P('kitchen-base-unit-door',5.2,-7,1.2,'span'),P('refrigerator',7,-7,2,'height'),P('cooker',0.5,-7,1.1),P('white-kitchen-wall-cabinet',3,-8,2.5,'span',0,2.3),P('black-microwave-oven',4,-7,.5,'span',0,1.05),P('cream-dome-kettle',2,-7,.4,'height',0,1.05),P('lake-landscape-painting',-5,-8,2.2,'span',0,2.9),P('wall-clock',0,-8,.6,'span',0,3.4),P('floor-lamp',-7,4,1.8)],'Large furnished residential soundstage with a full accessible kitchen, dining area, sofa seating and decor.'),
 set('maple-learning-hub','Maplewood school learning hub','coast',[...repeat('scholars-writing-desk',[-6,-2,2,6],-2,1.65,'span'),...repeat('wooden-chair',[-6,-2,2,6],0,1),...repeat('scholars-writing-desk',[-6,-2,2,6],2.7,1.65,'span'),...repeat('wooden-chair',[-6,-2,2,6],4.4,1),P('office-desk',0,-5.8,2.7,'span'),P('desktop-monitor',0,-5.8,.52,'height',0,.83),P('office-chair',0,-4.5,1.05),P('library-oak-bookcase',-7,-6,2.5),P('library-oak-bookcase',7,-6,2.5),P('school-corridor-lockers',-8.9,2,3.3,'span',90),P('potted-houseplant',8,6,1.6),P('wall-clock',0,-8,.65,'span',0,3.4)],'Expanded school classroom with eight workstations, teacher desk, lockers, storage and study furniture.'),
 set('maple-health-clinic','Maplewood clinic and reception','race',[P('reception-desk',-4,-3,3.5,'span'),P('desktop-monitor',-4,-3,.5,'height',0,1),P('office-chair',-4,-4.5,1.05),P('park-bench',-4,1,2.4,'span'),P('park-bench',-4,4,2.4,'span'),P('abandoned-hospital-gurney',5,-1,2.4,'span'),P('abandoned-iv-stand',6.5,-1,1.7),P('torn-hospital-privacy-screen',2.9,-1,1.8),P('wheelchair',6,3,1.1),P('office-desk',5,-5,2,'span'),P('desktop-monitor',5,-5,.45,'height',0,.8),P('office-chair',5,-3.5,1.1),P('potted-houseplant',-7,5,1.6),P('chest-of-drawers',7,-5,1.2)],'A working clinic stage with reception, waiting area, equipped examination bedside and consult workstation.')
 ],
 'emerald-coast':[
 set('keeper-quarters','Lighthouse keeper’s quarters','coast',[...lounge(-2,0),P('wood-stove',6,-6,1.6),P('double-bed',5,-1,2.7,'span'),P('chest-of-drawers',7,-3,1.25),P('coast-at-dusk-painting',-4,-7.9,1.55,'span',0,2.65),P('wooden-interior-door',8.8,4,2.25,'height',90),P('table-lamp',1,-1,.6,'height',0,.57),P('floor-lamp',-6,-2,1.8),P('linen-curtains-on-rod',-6,-7.8,3,'span',0,2.1),P('wardrobe',6,4,2.25),P('round-jute-rug',4,2,2.1,'span'),P('rolled-parchment-map',-1,0,.65,'span',0,.6),P('wall-clock',3,-8,.58,'span',0,3.05)],'A fully furnished keeper’s living and sleeping quarters with sea-view alcove, stove and chart table.'),
 set('harbour-chandlery','Harbour chandlery & chart room','coast',[P('oak-trestle-table',0,-2,3.1,'span'),P('rolled-parchment-map',-.5,-2,.9,'span',0,.82),P('storm-lantern',1,-2,.48,'height',0,.85),P('wooden-chair',0,0,.9),...repeat('wooden-barrel',[-7,-5,5,7],-6,1.2),...repeat('pine-supply-crate',[-5.5,-3.6,3.6,5.5],5.2,1.25,'span'),P('salvage-workbench',-6,-4,2.8,'span'),P('bookshelf',5,-6,2.4),P('knobbed-conch-shell',5,1,.65,'span'),P('tall-glass-display-case',5,3,2.5),P('fishmongers-table',-5,1,2.4,'span'),P('storm-lantern',-6,1,.7)],'Harbour supply workshop with workbench, nautical charts, crates, display and supplies.'),
 set('seaside-inn','Seaside inn dining hall','coast',[...seats(-4,-2),...seats(4,-2),P('tavern-bar-counter',0,-6.7,5,'span'),P('back-bar-shelves',0,-8,2.6),...repeat('bar-stool',[-2,0,2],-4.8,.95),P('grand-piano',-6.5,4,2.8,'span',90),P('braided-oval-rug',0,3,4.2,'span'),P('coast-at-dusk-painting',5,-8,2.3,'span',0,2.7),P('red-folding-bistro-chair',6,3,1),P('tall-stoneware-vase',6.5,6,1.1)],'Large inn restaurant with a proper bar, two dining groups, piano and a common lounge.')
 ],
 'aurelia-sanctum':[
 set('marble-council','Marble council chamber','celestial',[P('marble-altar',0,-5,3.2,'span'),...repeat('museum-fluted-column',[-7.5,-5.5,5.5,7.5],-6,4.8),P('carved-oak-armchair',0,-3,1.65,'height',180),P('crimson-runner-rug',0,1,6.8,'span'),...repeat('carved-oak-armchair',[-5,-3,3,5],2,1.4,'height',180),P('brass-candlestick',-2.5,-5,1.35),P('brass-candlestick',2.5,-5,1.35),P('tall-stoneware-vase',-6,5,1.3),P('tall-stoneware-vase',6,5,1.3)],'A grand coffered royal room with marble dais, columns, council seating and gilded lamps.'),
 set('celestial-archive','Celestial archive & reading room','celestial',[...book(),P('oak-trestle-table',0,0,3.6,'span'),...repeat('wooden-chair',[-1.6,0,1.6],1.65,1),P('open-book',0,0,.65,'span',0,.82),P('lying-book-stack',1,0,.55,'span',0,.82),P('scholars-writing-desk',-5,2,2.3,'span',90),P('library-scroll-rack',5,1,2.4),P('crimson-runner-rug',0,4,4.5,'span'),P('brass-candlestick',-6,4,1.15),P('brass-candlestick',6,4,1.15)],'Tall archive filled with books and scrolls, central study table, writing alcoves and warm lamps.'),
 set('oracle-atrium','Oracle’s winter garden atrium','celestial',[P('marble-altar',0,-4,2.4,'span'),P('cyan-crystal-shard',0,-4,2,'height',0,.9),...repeat('cracked-marble-bench',[-5,-2,2,5],3,2.1,'span'),P('tall-glass-display-case',6,-5,2.5),P('violet-crystal-cluster',-4,-5,1.7),P('bird-of-paradise-plant',-7,0,2.8),P('elephant-ear-plant',7,0,2.8),P('potted-houseplant',-5,5,1.35),P('potted-houseplant',5,5,1.35),P('brass-candlestick',-2,-4,1.15),P('brass-candlestick',2,-4,1.15)],'Large ceremonial glass-like atrium, living interior greenery, oracle crystal and marble benches.')
 ],
 'blackthorn':[
 set('manor-library','Blackthorn manor library','gothic',[...book(),P('scholars-writing-desk',-4,0,2.5,'span'),P('carved-oak-armchair',-4,2,1.25),P('open-book',-4,0,.6,'span',0,.86),P('great-hall-fireplace',4,-6,3.5,'span'),...lounge(3,1),P('stormy-sea-oil-painting',0,-8,2.2,'span',0,3.05),P('brass-candlestick',0,4,1.1),P('tall-stoneware-vase',7,4,1.25)],'Deep library with tall oak shelving, writing desk, hearth and a reading lounge.'),
 set('manor-drawing','Grand manor drawing room','gothic',[...lounge(0,-1),P('grand-piano',-6,-3,3.6,'span',90),P('great-hall-fireplace',5,-6,4,'span'),P('carved-oak-armchair',5,1,1.3),P('carved-oak-armchair',-5,4,1.3),P('persian-wool-rug',0,2.5,5.5,'span'),P('brass-candlestick',-3,-4,1.4),P('brass-candlestick',3,-4,1.4),P('still-life-oil-painting',-3,-8,1.8,'span',0,3),P('tall-stoneware-vase',7,5,1.35)],'Tall drawing room for eerie dramatic conversations, piano, hearth, upholstered furniture and portraits.'),
 set('chapel-sacristy','Chapel sacristy & vestry','gothic',[P('crypt-altar-with-candles',0,-5,3.2,'span'),...repeat('oak-plank-bench',[-5,-2,2,5],1,2.7,'span'),P('library-scroll-rack',-6,-4,2.4),P('wooden-crate',6,-4,1.3,'span'),P('wooden-barrel',4,-6,1.3),P('candle-cluster',0,-5,.5,'height',0,1.1),P('brass-candlestick',-2,-4,1.2),P('brass-candlestick',2,-4,1.2),P('sealed-parchment-scroll',-6,0,.6,'span'),P('tall-stoneware-vase',6,4,1.3)],'Enclosed candlelit chapel annex including altar, scrolls, furniture and benches.')
 ],
 'velocity-ridge':[
 set('engineering-garage','Race engineering garage','race',[P('formula-car',0,-1,5.4,'span'),P('pit-jack',1.5,-1,1.1,'span'),P('race-tyre-stack',-6,-4,1.5),P('race-tyre-stack',6,-4,1.5),P('tyre-trolley',-6,1,1.2),P('tool-chest-bench',-6,-6,3.2,'span'),P('tilt-back-tyre-changer',6,-1,1.7),P('wheel-balancer-with-wheel',6,2,1.75),P('salvage-workbench',-4,4,2.8,'span'),P('desktop-monitor',-4,4,.45,'height',0,.9),P('traffic-cone',-2,4,.7),P('traffic-cone',2,4,.7)],'Wide engineering bay with formula car, tyres, wheel equipment, workbenches and pit tools.'),
 set('driver-briefing','Driver briefing lounge','race',[...lounge(-4,0),P('big-screen',0,-7,5,'span',0,2.7),P('office-desk',4,-2,2.4,'span'),P('desktop-monitor',4,-2,.55,'height',0,.8),P('office-chair',4,-.5,1.1),P('gold-cup-trophy',6,-4,.75,'height',0,1.05),P('tall-glass-display-case',6,-4,2.3),P('red-plaza-bistro-table',5,3,1.5,'span'),P('red-folding-bistro-chair',4,4,1),P('red-folding-bistro-chair',6,4,1),P('potted-houseplant',-7,5,1.8)],'Driver debrief room with seating, replay display, desk, trophy case and refreshments.'),
 set('strategy-operations','Race strategy operations suite','race',[...repeat('office-desk',[-5,-1.7,1.7,5],-4,2.3,'span'),...repeat('desktop-monitor',[-5,-1.7,1.7,5],-4,.52,'height',0,.78),...repeat('office-chair',[-5,-1.7,1.7,5],-2.4,1.1),P('big-screen',0,-7.6,6,'span',0,3.1),P('office-desk',0,3,3,'span'),P('laptop',-.5,3,.4,'span',0,.83),P('microphone-set',1,3,.65,'height',0,.83),P('potted-houseplant',-7,5,1.6),P('potted-houseplant',7,5,1.6)],'A furnished live timing and media room with multiple workstations and an elevated display.')
 ],
 'rosewater':[
 set('bridal-suite','Rosewater bridal preparation suite','romance',[P('double-bed',-4,-3,3.1,'span'),P('chest-of-drawers',-6,1,1.3),P('leaning-oak-floor-mirror',-1,-5,1.85),P('wardrobe',-6,-6,2.4),P('sofa',4,-2,3.2,'span'),P('armchair',5,1,1.35,'span',-30),P('coffee-table',3,0,1.35,'span'),P('round-velvet-cushion',4,-2,.46,'span',0,.65),P('shaggy-area-rug',3,1,4.8,'span'),P('ribbed-white-vase',3,0,.45,'height',0,.65),P('dried-flowers-in-jug',4,3,1),P('linen-curtains-on-rod',0,-7.8,4,'span',0,2.5),P('floor-lamp',6,-3,1.8)],'A large private changing/sleeping suite with full-length mirror, wardrobes, upholstered seating, flowers and textiles.'),
 set('grand-reception','Grand reception banquet room','romance',[...seats(-5,-2.5),...seats(4,-2.5),...seats(-5,3.2),...seats(4,3.2),P('grand-piano',6.5,-6,2.7,'span',90),P('mahogany-bar-counter',0,-7,5,'span'),P('back-bar-shelves',0,-8,2.4),P('tall-stoneware-vase',-7,-7,1.2),P('tall-stoneware-vase',7,4,1.2),P('marble-bistro-table',0,4,1.7,'span')],'A fully furnished spacious banquet room with four table groups, piano, bar and flower accents.'),
 set('villa-breakfast','Villa breakfast and salon','romance',[...lounge(-4,0),...seats(4,1),P('coffee-bar-counter',4,-6,3.4,'span'),P('drip-coffee-maker',4,-6,.48,'height',0,.9),P('pastry-display-case',2,-6,1.2,'span',0,.88),P('potted-houseplant',-7,5,1.6),P('floor-lamp',-6,-4,1.8),P('celadon-bud-vase',-4,0,.5,'height',0,.65),P('lake-landscape-painting',0,-8,2.4,'span',0,2.8),P('sheer-linen-curtains-open',-5,-7.8,3.2,'span',0,2.4)],'Private villa salon and breakfast service with soft lounges, counter, table and textiles.')
 ],
 'parallax':[
 set('clockmaker-workshop','Chronolith clockmaker’s atelier','surreal',[P('oak-trestle-table',0,-2,3.5,'span'),P('wall-clock',-5,-8,1.1,'span',0,2.6),P('wall-clock',0,-8,1.4,'span',0,3.1),P('wall-clock',5,-8,.95,'span',0,3),P('salvage-workbench',-6,-3,3.1,'span'),P('scholars-writing-desk',6,-3,2.1,'span'),P('library-oak-bookcase',-6,4,2.6),P('crimson-runner-rug',0,3,5.2,'span'),P('open-parchment-scroll',0,-2,.8,'span',0,.9),P('brass-candlestick',2,-2,.8,'height',0,.9),P('violet-crystal-cluster',6,4,1.55),P('carved-oak-armchair',0,3,1.4)],'A dreamlike enclosed clockwork workshop with different clocks, workbenches and drafting stations.'),
 set('mirror-gallery-room','Hall of impossible reflections','surreal',[...repeat('leaning-oak-floor-mirror',[-7,-4,4,7],-6,2.7),P('round-brass-mirror',0,-8,3,'span',0,2.5),...repeat('museum-fluted-column',[-7.5,-5.5,5.5,7.5],2.5,4.5),P('violet-crystal-cluster',-5,4,2.2),P('cyan-crystal-shard',5,4,2.2),P('round-jute-rug',0,2,5,'span'),P('carved-oak-armchair',0,-1,1.65),P('tall-glass-display-case',6,5,2.3)],'Enclosed optical gallery with reflective framed glass, layered pillars and geometric crystals.'),
 set('dream-inn','Dreamland sleeping chamber','surreal',[P('double-bed',-4,-3,3,'span'),P('leaning-oak-floor-mirror',-6,2,2),P('wardrobe',-6,-6,2.3),...lounge(4,0),P('wall-clock',0,-8,1.25,'span',0,3),P('violet-crystal-cluster',6,-6,2.2),P('color-field-abstract-painting',4,-8,1.8,'span',0,2.9),P('floor-lamp',6,4,1.7),P('tall-stoneware-vase',-5,6,1.15)],'A furnished surreal private chamber with shifting artwork, crystalline light and tactile textiles.')
 ],
 'verdant-kingdom':[
 set('academy-library','Academy grand library','verdant',[...book(),P('oak-trestle-table',0,-2,4,'span'),...repeat('wooden-chair',[-2,0,2],0,1.04),P('open-spellbook',0,-2,.85,'span',0,.88),P('library-scroll-rack',-6,2,2.6),P('scholars-writing-desk',6,2,2.4,'span'),P('brass-candlestick',-5,5,1.2),P('brass-candlestick',5,5,1.2),P('hanging-vine-curtain',-6,-7.8,2.5,'span',0,3),P('elephant-ear-plant',7,5,2.1)],'A spacious library and scroll archive with group study furniture, magical books and living greenery.'),
 set('advanced-alchemy','Advanced alchemy laboratory','verdant',[...repeat('alchemy-table',[-5,0,5],-2,2.8,'span'),P('blue-mana-potion',0,-2,.42,'height',0,.9),P('amber-potion-vial',.65,-2,.38,'height',0,.9),P('violet-potion-flask',-.65,-2,.55,'height',0,.9),P('specimen-jar-shelf',-6,-6,2.7),P('library-oak-bookcase',6,-6,2.7),P('violet-crystal-cluster',-5,4,1.7),P('cyan-crystal-shard',5,4,1.8),P('potted-houseplant',-7,5,1.4),P('potted-houseplant',7,5,1.4),...repeat('wooden-chair',[-5,0,5],0,1)],'A larger teaching lab with three separate workstations, reagents, crystal samples and storage.'),
 set('academy-common','Academy dormitory common room','verdant',[...lounge(0,1),P('great-hall-fireplace',0,-6,3.8,'span'),P('wooden-bed',-6,-2,2.4,'span'),P('wooden-bed',6,-2,2.4,'span'),P('wardrobe',-6,-6,2.2),P('wardrobe',6,-6,2.2),P('bookshelf',-6,4,2.4),P('bookshelf',6,4,2.4),P('floor-lamp',-3,-2,1.75),P('floor-lamp',3,-2,1.75),P('persian-wool-rug',0,3,4.2,'span'),P('potted-houseplant',0,5,1.55)],'A proper shared student room with beds, hearth, lockers and conversation seating.')
 ]
};
export const ANNEX_WORLDS=Object.keys(S);
const STYLE={
 coast:{wall:0xb9c2bc,trim:0x426674,floor:0xa98057,ceiling:0xcbd4cc,metal:0x68766d,accent:0x687f83,light:0xffddab,type:'wood'},
 celestial:{wall:0xd8cfb7,trim:0x9f8560,floor:0xd8d1c7,ceiling:0xabc0b8,metal:0xbe9b4b,accent:0x315264,light:0xffe1bd,type:'marble'},
 gothic:{wall:0x8d8077,trim:0x4b3831,floor:0x48372c,ceiling:0x50433f,metal:0x89664a,accent:0x6a343b,light:0xffcc87,type:'stone'},
 race:{wall:0x75838b,trim:0x33454f,floor:0x4f585e,ceiling:0x5c6970,metal:0x768e9e,accent:0xa83f36,light:0xd6e8ff,type:'industrial'},
 romance:{wall:0xe5d2cd,trim:0xd2a9a0,floor:0xb88e70,ceiling:0xe4d9d8,metal:0xc0a078,accent:0x8e546a,light:0xffdbce,type:'wood'},
 surreal:{wall:0x746994,trim:0xa56696,floor:0x5d5674,ceiling:0x594660,metal:0xc7a77c,accent:0x327c97,light:0xeebdff,type:'marble'},
 verdant:{wall:0x687c65,trim:0x68563e,floor:0x805b40,ceiling:0x647365,metal:0xab8047,accent:0x426f53,light:0xffd6a0,type:'wood'}
};
function hash(x,y,k=7){let a=Math.sin(x*23.17+y*91.73+k*13.3)*43758.54;return a-Math.floor(a)}
function surfaceTexture(type){
 const N=128,a=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  let n=hash(x,y)-.5,f=128;
  if(type==='wood'){let board=Math.floor(x/16),edge=x%16<1?-.38:0;f=135+Math.sin(x*1.9+Math.sin(y*.055)*2.5)*8+Math.sin(x*.75+y*.025)*9+(hash(board,1)-.5)*26+n*12+edge*105;}
  else if(type==='marble'){let vein=Math.sin(x*.15+y*.065+Math.sin(y*.06)*4+Math.sin(x*.03)*6);f=205-47*Math.pow(Math.max(0,vein),12)+n*11;}
  else if(type==='stone'){let row=Math.floor(y/16),xx=(x+(row%2)*12)%24;f=161+(hash(Math.floor((x+(row%2)*12)/24),row)-.5)*30+n*13-(xx<1||y%16<1?40:0);}
  else{f=177+n*15-(x%32<1||y%32<1?24:0);}
  const q=(y*N+x)*4;a[q]=a[q+1]=a[q+2]=Math.max(0,Math.min(255,Math.round(f)));a[q+3]=255;
 }
 const t=new T.DataTexture(a,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;t.repeat.set(4,3);return t;
}
const MAT=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.78,metalness:.03,...extra});
const cueGeo=new T.BoxGeometry(1,1,1),SPACING=23,ROOM_W=21,ROOM_D=18,ROOM_H=5.9,ORIGIN_X=445,ORIGIN_Z=175;
const helpers=['rstyle-bacon-npc','rstyle-varsity-npc','rstyle-plaid-npc','rstyle-classic-builder'];
function buildRoom(ctx,r,i,count,id){
 const zId='annex-'+r.id,room=ctx.zone(zId),cx=ORIGIN_X+i*SPACING,cz=ORIGIN_Z,sty=STYLE[r.style];
 let mats={floor:MAT(sty.floor,{map:surfaceTexture(sty.type),roughness:.72}),wall:MAT(sty.wall,{map:surfaceTexture(r.style==='gothic'?'stone':'industrial'),roughness:.83}),trim:MAT(sty.trim),metal:MAT(sty.metal,{metalness:.48,roughness:.31}),ceiling:MAT(sty.ceiling,{roughness:.89}),accent:MAT(sty.accent),lamp:MAT(sty.light,{emissive:sty.light,emissiveIntensity:.16,roughness:.37}),glass:MAT(0x96bcca,{metalness:.22,roughness:.2,opacity:.24,transparent:true,depthWrite:false})};
 const a=new T.Group();a.name=r.title+' · connected practical interior';a.position.set(cx,.12,cz);room.add(a);
 function box(name,w,h,d,x,y,z,m,shadow=true){let o=new T.Mesh(cueGeo,m);o.name=name;o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;a.add(o);return o}
 const w=ROOM_W/2,d=ROOM_D/2,H=ROOM_H;
 box('Textured continuous floor',ROOM_W,.22,ROOM_D,0,-.11,0,mats.floor,false);
 box('Coffered ceiling roof',ROOM_W,.25,ROOM_D,0,H+.12,0,mats.ceiling,true);
 // Rear decorated exterior wall; three architectural inset window alcoves with lit blue glass and trim.
 const lower=2.05,upper=1.14,glassH=H-lower-upper;
 box('Rear continuous sill wall',ROOM_W,lower,.25,0,lower/2,-d,mats.wall);
 box('Rear continuous head wall',ROOM_W,upper,.25,0,H-upper/2,-d,mats.wall);
 for(const [x,width] of [[-9.25,2.5],[-3,2],[3,2],[9.25,2.5]])box('Window masonry pier',width,glassH,.25,x,lower+glassH/2,-d,mats.wall);
 // Exterior terrace is actual geometry and furnishings behind the three open glazed apertures.
 box('Terrace stone slab',ROOM_W,.23,5.8,0,-.11,-d-2.95,mats.floor,false);
 box('Terrace parapet',ROOM_W,.82,.28,0,.41,-d-5.65,mats.trim,true);
 for(let x of [-8,-4,0,4,8])box('Terrace parapet pier',.45,1.15,.45,x,.57,-d-5.55,mats.trim,true);
 for(let x of [-6,0,6]){
  box('Glazed architectural wall panel',4,glassH,.08,x,lower+glassH/2,-d+.16,mats.glass,false);box('Wide sill',4.35,.22,.46,x,2.2,-d+.35,mats.trim);
  box('Window lintel',4.35,.22,.35,x,H-upper,-d+.23,mats.trim);
  box('Window central mullion',.12,glassH,.2,x,lower+glassH/2,-d+.24,mats.metal);
  for(let j of [-1,1])box('Window jamb',.22,glassH+.24,.22,x+j*2.05,lower+glassH/2,-d+.23,mats.trim);
  if(['gothic','celestial','verdant'].includes(r.style)){
   // Segmented stone archivolt framing real glass apertures, not intersecting faces.
   for(let k=0;k<10;k++){const q=Math.PI*k/9,px=x+2.05*Math.cos(q),py=H-upper-.15+.63*Math.sin(q);box('Carved arched window voussoir',.25,.43,.29,px,py,-d+.34,mats.trim).rotation.z=q-Math.PI/2;}
  }
 }
 // Front wall is enclosed except two production view ports (upper windows) outside camera.
 box('Front enclosed wall',ROOM_W,H,.25,0,H/2,d,mats.wall);
 // Connected door in shared East/West partitions, 3.3 m wide, 3.6m high.
 for(let side of [-1,1]){
  let hasDoor=(side===-1&&i>0)||(side===1&&i<count-1);
  if(hasDoor){
   for(let sign of [-1,1]){let half=(ROOM_D-3.4)/2;box('Side wall beside connecting doorway',.26,H,half,side*w,H/2,sign*(1.7+half/2),mats.wall);}
   box('Lintel over passage',.28,H-3.7,3.4,side*w,(3.7+H)/2,0,mats.wall);
   for(let j of [-1,1])box('Gilded doorway jamb',.34,3.6,.26,side*w,1.8,j*1.77,mats.trim);
   box('Connecting doorway head',.38,.25,3.75,side*w,3.68,0,mats.trim);
   if(side===1){const gap=SPACING-ROOM_W;box('Connecting hall floor',gap+.03,.22,3.4,w+gap/2,-.11,0,mats.floor,false);box('Connecting hall roof',gap+.03,.24,3.4,w+gap/2,3.85,0,mats.ceiling);for(let j of [-1,1])box('Connecting hall side',gap+.03,3.75,.22,w+gap/2,1.87,j*1.7,mats.wall);}
  }else box('Outer partition wall',.26,H,ROOM_D,side*w,H/2,0,mats.wall);
  // Wainscoting with panels, skirting and cornice, avoid the passage gap.
  for(let zz of [-6,-3,3,6]){box('Inset wainscot',.18,1.35,2.7,side*(w-.18),.9,zz,mats.trim,false);box('Recessed panel',.21,1.03,2.40,side*(w-.28),.9,zz,mats.accent,false);}
  box('Side ceiling cornice',.3,.22,ROOM_D,side*(w-.18),H-.2,0,mats.trim);
 }
 for(const zz of [-d+.18,d-.18]){
  box('Skirting boards',ROOM_W,.32,.25,0,.21,zz,mats.trim,false);
  box('Horizontal dado rail',ROOM_W,.15,.18,0,1.37,zz,mats.trim,false);
  box('Ceiling crown molding',ROOM_W,.31,.28,0,H-.2,zz,mats.trim);
 }
 const cross= r.style==='race'?[-6,0,6]:r.style==='romance'?[-5,5]:[-6,-2,2,6], along=r.style==='race'?[-7,7]:r.style==='romance'?[-8,0,8]:[-8,-4,0,4,8];
 for(let x of along)box('Ceiling structural beam',r.style==='race'?.17:.24,.31,ROOM_D-.3,x,H-.27,0,mats.trim);
 for(let zz of cross)box('Cross ceiling beam',ROOM_W-.4,.23,.24,0,H-.30,zz,mats.trim);
 if(['celestial','gothic','verdant'].includes(r.style)){
  // Additional coffer detailing, ribs and warm trim on ornamental rooms.
  for(let xx of [-8,-4,0,4,8])for(let zz of [-6,-2,2,6])box('Carved ceiling junction',.48,.24,.48,xx,H-.48,zz,mats.metal,false);
 }else if(r.style==='race'){
  for(let x of [-4,0,4])box('Long industrial practical strip',.18,.12,ROOM_D*.63,x,H-.42,0,mats.lamp,false)
 }else if(r.style==='romance'){
  for(let z of [-4,4]){box('Ceiling central gold mount',.4,.25,.4,0,H-.40,z,mats.metal,false);box('Suspended decorative fixture',1.4,.13,1.4,0,H-.92,z,mats.metal,false)}
 }
 // Decorative practical fixtures and ceiling lighting. Weak emission, actual warm/cool lighting.
 for(let x of [-5,5]){
  box('Practical brass ceiling frame',1.1,.15,1.1,x,H-.48,-1.2,mats.metal,false);
  box('Frosted practical diffuser',.84,.12,.84,x,H-.60,-1.2,mats.lamp,false);
  const light=new T.PointLight(sty.light,r.style==='gothic'?15:19,14,2);light.position.set(x,H-1.45,-1.2);a.add(light);
 }
 const fill=new T.PointLight(sty.light,13,16,2);fill.position.set(0,2.8,5.5);a.add(fill);
 for(let x of [-7,7]){
  const sconce=box('Wall practical mounted light',.32,.5,.26,x,3.05,-d+.4,mats.lamp,false);
  box('Sconce brass mount',.42,.15,.28,x,2.74,-d+.35,mats.metal,false);
 }
 // Lower level corridor thresholds, grid tiles as separate trim primitives, and floor inset.
 if(r.style==='race'||r.style==='celestial'||r.style==='surreal')for(let k=-8;k<=8;k+=4)box('Floor inlay seam',.05,.015,ROOM_D-.2,k,.011,0,mats.trim,false);
 if(r.style==='gothic'||r.style==='verdant'||r.style==='coast')for(let x of [-8.8,8.8])for(let zz of [-5,4]){box('Engaged timber post',.36,H-.4,.36,x,(H-.4)/2,zz,mats.trim,true);}
 for(const p of r.props){
   ctx.asset(p.slug,cx+p.x,.12+p.y,cz+p.z,{size:p.size,fit:p.fit,yaw:p.yaw*Math.PI/180,lod:'lod1',zone:zId,shadow:!p.slug.includes('rug')});
 }
 // Wall-side furnishing and terrace dressing enrich room edges without crowding the centre aisle.
 const decor={
  coast:[['stormy-sea-oil-painting',-9.9,-4,1.9,'span',90,2.35],['wooden-venetian-blind',6,-8.7,2.9,'span',0,2.15],['bookshelf',8.9,4,2.25,'height',-90,0],['wooden-barrel',-8.5,5.5,1.15,'height',0,0]],
  celestial:[['museum-fluted-column',-8,-5,4.3,'height',0,0],['museum-fluted-column',8,-5,4.3,'height',0,0],['tall-stoneware-vase',-8.3,5.2,1.3,'height',0,0],['brass-candlestick',8.3,5.2,1.25,'height',0,0]],
  gothic:[['still-life-oil-painting',-9.9,-3,1.85,'span',90,2.3],['linen-curtains-closed',6,-8.7,3.25,'span',0,2.1],['flatweave-kilim-rug',-6,4.8,3.3,'span',0,.018],['brass-candlestick',8.3,5.4,1.25,'height',0,0]],
  race:[['locker-room-two-tier-lockers',-9,4.8,3,'span',90,0],['locker-room-bench',-7.7,4.8,2.1,'span',90,0],['tool-chest-bench',8.9,-4.3,2.2,'span',-90,0],['potted-houseplant',8.4,5.7,1.5,'height',0,0]],
  romance:[['sheer-linen-curtains-open',6,-8.7,3.4,'span',0,2.1],['framed-arches-print',-9.9,-3,1.9,'span',90,2.35],['tall-stoneware-vase',-8.4,-4.5,1.15,'height',0,0],['floor-lamp',8.5,5.0,1.65,'height',0,0]],
  surreal:[['geometric-abstract-painting',-9.9,-3,1.8,'span',90,2.35],['round-brass-mirror',9.9,4.5,1.8,'span',-90,2.4],['violet-crystal-cluster',-8.3,5,1.5,'height',0,0],['floor-lamp',8.5,-4.5,1.7,'height',0,0]],
  verdant:[['hanging-vine-curtain',-5.8,-8.6,2.8,'span',0,2.55],['library-oak-bookcase',8.9,-4.8,2.4,'height',-90,0],['elephant-ear-plant',-8.5,4.8,1.65,'height',0,0],['brass-candlestick',8.3,5.1,1.25,'height',0,0]]
 }[r.style];
 for(let [slug,x,z,size,fit,yaw,y] of decor)ctx.asset(slug,cx+x,.12+y,cz+z,{size,fit,yaw:yaw*Math.PI/180,lod:'lod1',zone:zId});
 const terr=r.style==='gothic'?'spooky-tree':r.style==='romance'||r.style==='celestial'?'apple-tree-in-blossom':r.style==='race'?'ginkgo-tree':'sugar-maple';
 for(let x of [-7,7])ctx.asset(terr,cx+x,.12,cz-13,{size:3.5,fit:'height',zone:zId,lod:'lod2',shadow:false});
 for(let x of [-3,3])ctx.asset('concrete-planter',cx+x,.12,cz-12,{size:2.1,fit:'span',zone:zId,lod:'lod1'});
 // A few licensed furnishings never leave the stage. Actors are the original approved roster.
 for(let q=0;q<2;q++)ctx.actor(helpers[(i*2+q)%helpers.length],cx+(q===0?-2.7:3.2),.13,cz+3.4,{zone:zId,clip:q===0?'Idle':'Wave',yaw:q===0?.1:-.3});
 // Floor-level stage detail/planters for actual natural greenery (indoor plant or vases appropriate to style).
 if(r.style!=='race'&&r.style!=='gothic'){ctx.asset('potted-houseplant',cx-8.6,.12,cz+6.5,{size:1.6,fit:'height',zone:zId,lod:'lod1'});ctx.asset('snake-plant-in-concrete-pot',cx+8.6,.12,cz+6.5,{size:1.25,fit:'height',zone:zId,lod:'lod1'});}
 return room;
}
export function withDeepAnnexes(def){
 const rooms=S[def.id];if(!rooms)return def;
 const zones=rooms.map((r,i)=>({id:'annex-'+r.id,title:r.title,center:[ORIGIN_X+i*SPACING,2.1,ORIGIN_Z]}));
 const shots=rooms.map((r,i)=>({id:'annex-'+r.id,title:r.title,description:r.description,position:r.id==='engineering-garage'?[ORIGIN_X+i*SPACING+4.0,2.5,ORIGIN_Z+6.6]:[ORIGIN_X+i*SPACING-5.1,2.25,ORIGIN_Z+6.3],target:r.id==='engineering-garage'?[ORIGIN_X+i*SPACING,1.25,ORIGIN_Z-1.4]:[ORIGIN_X+i*SPACING+1.0,1.85,ORIGIN_Z-3.1],fov:55,zone:zones[i].id}));
 shots.push({id:'annex-connected-wing',title:'Connected interior wing',description:'A practical film-stage walkthrough from one full-size room through two framed doorways into adjoining chambers.',position:[ORIGIN_X-7.5,2.65,ORIGIN_Z+.7],target:[ORIGIN_X+SPACING+5,1.8,ORIGIN_Z],fov:54,zone:zones[0].id});
 const [xmin,xmax,zmin,zmax]=def.bounds||[-100,100,-100,100];
 return {...def,description:def.description+' Includes an additional large connected interior wing with three fully furnished rooms.',zones:[...(def.zones||[]),...zones],shots:[...def.shots,...shots],bounds:[Math.min(xmin,ORIGIN_X-20),Math.max(xmax,ORIGIN_X+rooms.length*SPACING+12),Math.min(zmin,ORIGIN_Z-20),Math.max(zmax,ORIGIN_Z+20)],
 groundHeight(x,z){if(x>ORIGIN_X-15&&x<ORIGIN_X+SPACING*(rooms.length-1)+15&&Math.abs(z-ORIGIN_Z)<14)return .12;return def.groundHeight?.(x,z)??.07},
 build(ctx){def.build(ctx);ctx.deepRoomZones=rooms.map((r,i)=>buildRoom(ctx,r,i,rooms.length,def.id));for(const g of ctx.deepRoomZones)g.visible=false},
 update(ctx,t,dt){def.update?.(ctx,t,dt);const cam=ctx.camera;const near=cam&&Math.abs(cam.position.x-(ORIGIN_X+SPACING))<100&&Math.abs(cam.position.z-ORIGIN_Z)<100;for(const g of ctx.deepRoomZones||[])g.visible=!!near;}
 };
}
export const ANNEX_CATALOG=Object.entries(S).map(([world,rooms])=>({world,rooms:rooms.map(r=>({id:'annex-'+r.id,title:r.title,props:r.props.length,dimensions:[ROOM_W,ROOM_D,ROOM_H]})),cameraCount:rooms.length+1}));
