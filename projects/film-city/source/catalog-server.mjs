import fs from 'node:fs';import path from 'node:path';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const labels={people:'characters',animals:'animals',plants:'nature',trees:'nature',rocks:'nature',terrain:'environment',road:'buildings',racing:'props',sports:'props',seasonal:'props'};
export function buildLibrary(root){
 const files=new Map(),records=[],refs=[],sources=path.resolve(root,'..','downloaded-libraries');
 const modelIndex=read(path.join(root,'asset-manifest.json')).assets;
 const originalCharacters=path.join(root,'models','roblox-style','manifest.json');if(fs.existsSync(originalCharacters))modelIndex.push(...read(originalCharacters).assets);
 const addFile=(source,base,rel)=>{const target=path.resolve(base,rel);if(!target.startsWith(base+path.sep)||!fs.existsSync(target)||!fs.statSync(target).isFile())throw new Error('Missing allowlisted library file: '+source+'/'+rel);const url='/library-file/'+source+'/'+rel.split('/').map(encodeURIComponent).join('/');files.set(decodeURIComponent(url),target);return url;};
 const clipInfo=p=>{const fd=fs.openSync(p,'r');try{const head=Buffer.alloc(20);fs.readSync(fd,head,0,20,0);if(head.toString('ascii',0,4)!=='glTF'||head.readUInt32LE(16)!==0x4e4f534a) return [];const len=head.readUInt32LE(12);if(len>16*1024*1024)return [];const bytes=Buffer.alloc(len);fs.readSync(fd,bytes,0,len,20);return (JSON.parse(bytes.toString('utf8')).animations||[]).map(x=>({name:x.name||'Animation'}));}finally{fs.closeSync(fd)}};
 for(const a of modelIndex){const model='/'+a.path;records.push({...a,kind:'models',sourceName:a.sourceName||(a.category==='cc0'?'3D Assets':'Frame Studio'),category:a.category,model,variants:[{id:'original',label:'Original GLB',url:model,bytes:a.bytes}],animations:a.animations||[],local:true,license:a.license||(a.category==='cc0'?'CC0-1.0':'Original Frame Studio')});}
 const tevy=path.join(sources,'tevy'),m=read(path.join(tevy,'manifest.json')),by=new Map();
 for(const f of m.files){if(f.license!=='CC0-1.0')continue;const url=addFile('tevy',tevy,f.relativePath);let k=f.kind+'/'+f.slug;if(!by.has(k))by.set(k,[]);by.get(k).push({...f,url});}
 for(const a of m.assets){const group=by.get(a.kind+'/'+a.slug)||[];if(!group.length)continue;let variants=[];
 if(a.kind==='models')variants=group.sort((a,b)=>a.lod-b.lod).map(f=>({id:'lod'+f.lod,label:['LOD 0 · Full detail','LOD 1 · Balanced','LOD 2 · Lightweight'][f.lod]||'LOD '+f.lod,url:f.url,bytes:f.bytes}));
 if(a.kind==='materials')variants=[1024,2048].map(w=>{const g=group.filter(f=>f.width===w);return {id:w+'',label:w===1024?'1K maps':'2K maps',maps:Object.fromEntries(g.map(x=>[x.map,x.url])),url:g.find(x=>x.map==='color')?.url,bytes:g.reduce((t,x)=>t+x.bytes,0)};}).filter(v=>v.url);
 if(a.kind==='skies')variants=group.sort((a,b)=>b.width-a.width).map(f=>({id:f.width+'',label:f.width===1024?'1K sky':'2K sky',url:f.url,bytes:f.bytes}));
 records.push({id:'tevy:'+a.kind+':'+a.slug,sourceName:'Tevy',kind:a.kind,category:labels[a.category]||a.category,name:a.name,desc:a.description,tags:a.tags||[],license:a.license,dimensions:a.dimensions?[a.dimensions.x,a.dimensions.y,a.dimensions.z]:undefined,animations:a.animations||[],variants,model:variants[0]?.url,bytes:variants[0]?.bytes,local:true,sourceUrl:'https://tevy.dev/'+a.kind+'/'+a.slug});}
 const paprika=path.join(sources,'paprika'),pap=read(path.join(paprika,'manifest.json'));
 for(const a of pap){if(a.outcome!=='verified'||a.license!=='CC0-1.0')continue;let url=addFile('paprika',paprika,a.filename);records.push({id:'paprika:'+a.uid,sourceName:'Paprika3D',kind:'models',category:'props',name:a.name,desc:a.credit,license:a.license,sourceUrl:a.source_url,tags:['cc0'],variants:[{id:'original',label:'Original GLB',url,bytes:a.bytes}],model:url,bytes:a.bytes,animations:clipInfo(files.get(decodeURIComponent(url))),local:true});}
 const rob=read(path.join(sources,'roblox-creator-store','creator-store-references.json'));for(const a of rob.assets)refs.push({id:'roblox:'+a.id,sourceName:'Roblox Creator Store',kind:'reference',name:a.name,category:'characters',desc:a.exportPermission,sourceUrl:a.source,referenceImage:'/components/roblox-style-references/'+a.id+'.png',license:'Reference only · Export permission not verified',animations:[],local:false});
 // Store references are queryable, not served or downloaded.
 const poly=read(path.join(sources,'polyfork','manifest.json'));for(const a of poly.assets)refs.push({id:'polyfork:'+a.id,sourceName:'Polyfork',kind:'reference',name:a.title,category:a.class||'props',desc:'Available on demand. See provider license and individual download rules.',sourceUrl:a.page,license:a.license,rigged:a.has_rig,animations:[],local:false});
 const th=read(path.join(sources,'threejsassets','manifest.json'));refs.push({id:'threejsassets:catalog',sourceName:'ThreeJS Assets',kind:'reference',name:'ThreeJS Assets catalog',category:'collections',desc:th.notes.join(' '),sourceUrl:th.freeCatalog,license:'Reference only · provider bulk export restricted',animations:[],local:false});
 return {records,refs,files};
}

