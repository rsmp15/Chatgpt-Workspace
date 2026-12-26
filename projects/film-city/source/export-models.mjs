import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';import * as THREE from 'three';import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {catalog} from './catalog.js';
if(!globalThis.FileReader)globalThis.FileReader=class {constructor(){this.result=null;this.onload=null;this.onloadend=null;this.onerror=null;}readAsArrayBuffer(blob){blob.arrayBuffer().then(b=>{this.result=b;this.onload?.({target:this});this.onloadend?.({target:this})}).catch(e=>this.onerror?.(e));}readAsDataURL(blob){blob.arrayBuffer().then(b=>{this.result='data:'+blob.type+';base64,'+Buffer.from(b).toString('base64');this.onload?.({target:this});this.onloadend?.({target:this})}).catch(e=>this.onerror?.(e));}};
if(!globalThis.ProgressEvent)globalThis.ProgressEvent=class {constructor(type,props){this.type=type;Object.assign(this,props)}};
const root=path.dirname(fileURLToPath(import.meta.url)),destRoot=process.argv[2]?path.resolve(root,process.argv[2]):root,report=[];
const importer=new GLTFLoader();async function loadModel(relative){const buf=await fs.readFile(path.join(root,relative));return (await importer.parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')).scene;}
for(const a of catalog){
 const object=a.imported?await loadModel(a.model):a.id==='sunlit-sanctuary'?await a.factory(loadModel):await a.factory();
 if(!object?.isObject3D)throw new Error(a.id+' is not an Object3D');object.updateMatrixWorld(true);
 const b=new THREE.Box3().setFromObject(object),s=b.getSize(new THREE.Vector3());
 if(![s.x,s.y,s.z].every(Number.isFinite)||s.length()<.01)throw new Error(a.id+' invalid bounds');
 let meshes=0,tri=0,instances=0;object.traverse(o=>{if(o.isMesh){meshes++;let q=o.geometry;tri+=(q.index?q.index.count:q.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);if(o.isInstancedMesh)instances+=o.count;}});
 let buf;
 if(a.imported)buf=await fs.readFile(path.join(root,a.model));else{
 const exporter=new GLTFExporter(),result=await exporter.parseAsync(object,{binary:true,onlyVisible:true,truncateDrawRange:true});
 if(!(result instanceof ArrayBuffer))throw new Error('Expected binary glTF');buf=Buffer.from(result);}
 if(buf.subarray(0,4).toString()!=='glTF'||buf.readUInt32LE(4)!==2||buf.readUInt32LE(8)!==buf.length)throw new Error(a.id+' invalid GLB header');
 const gltf=JSON.parse(buf.subarray(20,20+buf.readUInt32LE(12)).toString('utf8').trim());if(!gltf.meshes?.length||!gltf.scenes?.length)throw new Error(a.id+' missing glTF geometry');
 const dest=path.join(destRoot,a.model);await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,buf);
 report.push({id:a.id,category:a.category,name:a.name,path:a.model,source:a.source,meshes,triangles:Math.round(tri),instances,dimensions:s.toArray().map(x=>+x.toFixed(3)),bytes:buf.length,gltfNodes:gltf.nodes?.length??0,gltfMeshes:gltf.meshes.length,extensions:gltf.extensionsUsed||[],...(a.imported?{license:a.license,url:a.url}:{})});
 console.log(a.id,meshes+' meshes',Math.round(tri)+' triangles',instances+' instances',(buf.length/1024).toFixed(0)+' KiB');
 global.gc?.();
}
await fs.writeFile(path.join(destRoot,'asset-manifest.json'),JSON.stringify({version:'2.0',format:'glTF 2.0 binary',assets:report},null,2));
console.log('Verified',report.length,'independent asset files.');
