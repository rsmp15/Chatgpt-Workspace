import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';import {buildLibrary} from './catalog-server.mjs';import {setupProvider} from './asset-provider.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),host='127.0.0.1',port=Number(process.env.PORT||8766),base='http://'+host+':'+port;
const metadataFile=path.join(root,'provider-metadata','catalog-cache.json');let built;try{built=buildLibrary(root);fs.writeFileSync(metadataFile,JSON.stringify({records:built.records,refs:built.refs,files:[...built.files]}));}catch(e){if(!fs.existsSync(metadataFile))throw e;const c=JSON.parse(fs.readFileSync(metadataFile,'utf8'));built={records:c.records,refs:c.refs,files:new Map(c.files)};console.warn('Using verified catalog metadata; some binaries are not local.');}const {records,refs,files}=built,provider=setupProvider(root,records,files),all=new Map([...records,...refs].map(a=>[a.id,a])),token=crypto.randomBytes(24).toString('hex');
const data=process.env.FRAME_STUDIO_TEST_DATA?path.resolve(process.env.FRAME_STUDIO_TEST_DATA):path.join(root,'data');fs.mkdirSync(data,{recursive:true});
const annotationDb=path.join(data,'annotations.json'),editDb=path.join(data,'edits.json');
function load(file,def){if(!fs.existsSync(file))return def;return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}
let notes=load(annotationDb,[]),edits=load(editDb,{});if(!Array.isArray(notes)||!edits||Array.isArray(edits)||typeof edits!=='object')throw new Error('Invalid persisted studio data; refusing to overwrite');
function save(file,value){const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(value,null,2));fs.renameSync(tmp,file);}
function json(res,code,o){res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(o));}
async function body(req){const a=[];let n=0;for await(const d of req){n+=d.length;if(n>131072)throw new Error('Request too large.');a.push(d)}return JSON.parse(Buffer.concat(a).toString('utf8')||'{}');}
const check=(req)=>req.method==='POST'&&req.headers['x-asset-token']===token&&(!req.headers.origin||[base,'http://localhost:'+port].includes(req.headers.origin));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.glb':'model/gltf-binary','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8','.zip':'application/zip','.wasm':'application/wasm','.ktx2':'image/ktx2','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const allow=new Set(['index.html','studio.js','studio.css','catalog.js','asset-manifest.json','README.md','studio-editor.js']);const roots=['components/','vendor/','models/'];
const vector=(v,n=10000)=>Array.isArray(v)&&v.length===3&&v.every(x=>typeof x==='number'&&Number.isFinite(x)&&Math.abs(x)<=n);
function validateEdit(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).length>400)return false;
 for(const [k,o] of Object.entries(value)){if(!/^\$(?:\/\d+)*$/.test(k)||!o||typeof o!=='object'||Array.isArray(o))return false;
 if(Object.keys(o).some(p=>!['position','rotation','scale','material'].includes(p)))return false;
 if(o.position&&!vector(o.position)||o.rotation&&!vector(o.rotation)||o.scale&&(!vector(o.scale,1000)||o.scale.some(x=>x<=0)))return false;
 if(o.material){const m=o.material;if(typeof m!=='object'||Array.isArray(m)||Object.keys(m).some(k=>!['color','roughness','metalness'].includes(k))||m.color&&!/^#[a-f0-9]{6}$/i.test(m.color)||['roughness','metalness'].some(k=>m[k]!==undefined&&(!Number.isFinite(m[k])||m[k]<0||m[k]>1)))return false;}
 }return true;
}
const server=http.createServer(async(req,res)=>{try{
if(![host+':'+port,'localhost:'+port].includes(req.headers.host)){json(res,403,{error:'Local access only.'});return;}
const u=new URL(req.url,base),raw=decodeURIComponent(u.pathname),p=raw.replace(/^\//,'')||'index.html';
if(p==='api/library'){if(req.method!=='GET'){json(res,405,{error:'Method not allowed'});return;}json(res,200,{records,referenceCount:refs.length,references:refs,localFiles:files.size,provider:{cloudConfigured:provider.configured,cloudMapped:provider.mapped}});return;}
if(p==='api/annotations'){
 if(req.method==='GET'){json(res,200,{notes,token});return;}
 if(!check(req)){json(res,403,{error:'Local origin token required.'});return;}
 const b=await body(req);if(b.action==='delete'){if(typeof b.id!=='string'){json(res,400,{error:'Invalid pin.'});return;}notes=notes.filter(n=>n.id!==b.id);save(annotationDb,notes);json(res,200,{notes});return;}
 if(b.action!=='upsert'||!all.has(b.assetId)||typeof b.text!=='string'||!b.text.trim()||b.text.length>1000||typeof b.objectName!=='string'||b.objectName.length>160||!vector(b.position,100000)){json(res,400,{error:'Invalid annotation.'});return;}
 const old=b.id?notes.find(n=>n.id===b.id):null;if(b.id&&(!old||old.assetId!==b.assetId)){json(res,404,{error:'Pin no longer exists.'});return;}
 if(!old&&notes.length>=20000){json(res,400,{error:'Annotation library is full.'});return;}
 const now=new Date().toISOString(),n={id:old?.id??crypto.randomBytes(12).toString('hex'),assetId:b.assetId,objectName:b.objectName,position:b.position,text:b.text.trim(),createdAt:old?.createdAt??now,updatedAt:now};if(old)notes=notes.map(x=>x.id===old.id?n:x);else notes.push(n);save(annotationDb,notes);json(res,200,{notes});return;
}
if(p==='api/edits'){
 if(req.method==='GET'){json(res,200,{edits,token});return;}
 if(!check(req)){json(res,403,{error:'Local origin token required.'});return;}
 const b=await body(req),a=all.get(b.assetId);if(!a?.local||!a.variants.some(v=>v.id===b.variant)||!validateEdit(b.overrides)){json(res,400,{error:'Invalid asset edit.'});return;}
 const key=b.assetId+'@'+b.variant;if(Object.keys(b.overrides).length)edits[key]={assetId:b.assetId,variant:b.variant,overrides:b.overrides,updatedAt:new Date().toISOString()};else delete edits[key];save(editDb,edits);json(res,200,{edit:edits[key]||null});return;
}
if(req.method!=='GET'&&req.method!=='HEAD'){json(res,405,{error:'Method not allowed.'});return;}
if(p.split('/').some(x=>x==='..'||x.startsWith('.'))||p.includes('\\')){json(res,403,{error:'Invalid path.'});return;}
let f,remote;
if(p.startsWith('library-file/')||p.startsWith('models/')){if(!provider.has(raw)){json(res,404,{error:'Asset not in local catalog.'});return;}const a=await provider.resolve(raw);f=a.file;remote=a.data;}
else{if(!allow.has(p)&&!roots.some(x=>p.startsWith(x))){json(res,404,{error:'Not found.'});return;}f=path.resolve(root,p);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){json(res,404,{error:'Not found.'});return;}}
const st=remote?{size:remote.length}:fs.statSync(f),headers={'Content-Type':mime[path.extname(f).toLowerCase()]??'application/octet-stream','Content-Length':st.size,'X-Content-Type-Options':'nosniff','Cache-Control':p==='index.html'?'no-store':'no-cache'};if(u.searchParams.has('download'))headers['Content-Disposition']='attachment; filename="'+path.basename(f).replace(/"/g,'')+'"';res.writeHead(200,headers);if(req.method==='HEAD'){res.end();return;}if(remote)res.end(remote);else fs.createReadStream(f).pipe(res);
}catch(e){if(!res.headersSent)json(res,400,{error:e.message??'Invalid request'});else res.end();}});
server.listen(port,host,()=>console.log('Frame Studio: '+base+' | '+records.length+' local assets | '+refs.length+' references'));

