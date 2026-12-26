import * as THREE from 'three';

const TAU=Math.PI*2;
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const material=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.91,...extra});
const min=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
// Signed implicit field: smooth union of squat, elongated ellipsoid masses, then offset
// with spatial rock strata and 3D fracturing. The field is sampled and polygonized below.
const ellipsoid=(x,y,z,c)=>{const a=(x-c[0])/c[3],b=(y-c[1])/c[4],d=(z-c[2])/c[5];return (Math.sqrt(a*a+b*b+d*d)-1)*Math.min(c[3],c[4],c[5]);};
function field(x,y,z){let d=9;for(const c of [[0,.95,0,2.75,1.18,1.52],[-1.17,2.02,-.05,1.48,1.72,1.32],[.42,2.23,-.12,1.75,2.06,1.32],[1.7,1.56,-.08,1.17,1.59,1.20],[-.5,3.24,-.12,1.06,.91,1.17],[.7,3.45,-.24,.95,.62,.98]])d=min(d,ellipsoid(x,y,z,c),.35);
  const warp=y+.16*Math.sin(x*1.25)+.08*z;
  d+=.075*Math.sin(warp*20.5+Math.sin(x*3.1)*.7)+.045*Math.sin(x*9.1+z*8.3+y*7.7)+.028*Math.sin(x*21+z*13-y*6);
  d+=.071*Math.sin(x*5.2+.4*Math.sin(z*7)+y*2)*Math.cos(z*5.2-y*3);
  return Math.max(d,-y);
}
const tetrahedra=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
const offsets=[[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,1,0],[1,1,0],[1,1,1],[0,1,1]];
function polygonize(sdf,{cell=.10,minX=-3.40,maxX=3.40,minY=-.12,maxY=4.55,minZ=-2,maxZ=2}={}){
  const nx=Math.ceil((maxX-minX)/cell),ny=Math.ceil((maxY-minY)/cell),nz=Math.ceil((maxZ-minZ)/cell);
  const sx=(maxX-minX)/nx,sy=(maxY-minY)/ny,sz=(maxZ-minZ)/nz;
  const stride=nx+1,plane=stride*(ny+1),count=plane*(nz+1),values=new Float32Array(count),point=(ix,iy,iz)=>[minX+ix*sx,minY+iy*sy,minZ+iz*sz];
  const index=(ix,iy,iz)=>ix+iy*stride+iz*plane;for(let iz=0;iz<=nz;iz++)for(let iy=0;iy<=ny;iy++)for(let ix=0;ix<=nx;ix++)values[index(ix,iy,iz)]=sdf(...point(ix,iy,iz));
  const positions=[],normals=[],colors=[],indices=[],edgeMap=new Map(),p=new THREE.Vector3(),normal=new THREE.Vector3(),ca=new THREE.Color('#746b63'),cb=new THREE.Color('#b2a392'),cc=new THREE.Color('#59614f');
  function edgeVertex(a,b,pts,vals,ids){
    const ia=ids[a],ib=ids[b],key=ia<ib?ia+':'+ib:ib+':'+ia;if(edgeMap.has(key))return edgeMap.get(key);
    const t=THREE.MathUtils.clamp(vals[a]/(vals[a]-vals[b]),0,1),u=pts[a],v=pts[b];p.set(THREE.MathUtils.lerp(u[0],v[0],t),THREE.MathUtils.lerp(u[1],v[1],t),THREE.MathUtils.lerp(u[2],v[2],t));
    const {x,y,z}=p,e=.002;normal.set(sdf(x+e,y,z)-sdf(x-e,y,z),sdf(x,y+e,z)-sdf(x,y-e,z),sdf(x,y,z+e)-sdf(x,y,z-e)).normalize();
    if(normal.lengthSq()<1e-5)normal.set(0,1,0);
    const band=.5+.5*Math.sin((y+.13*Math.sin(x*1.6)+.08*z)*21),mottle=.5+.5*Math.sin(x*7.7+z*5.2-y*5.5)*Math.cos(x*11.2-z*8.4);
    const c=ca.clone().lerp(cb,THREE.MathUtils.clamp(.17+y*.09+band*.31+mottle*.15,0,.95));const moss=THREE.MathUtils.clamp((normal.y-.34)*1.65*(.3+mottle*.75),0,.72);c.lerp(cc,moss);
    const idx=positions.length/3;positions.push(x,y,z);normals.push(normal.x,normal.y,normal.z);colors.push(c.r,c.g,c.b);edgeMap.set(key,idx);return idx;
  }
  function tri(a,b,c){const o=i=>new THREE.Vector3().fromArray(positions,i*3),u=o(b).sub(o(a)),v=o(c).sub(o(a)),cross=u.cross(v); const n=new THREE.Vector3().fromArray(normals,a*3).add(new THREE.Vector3().fromArray(normals,b*3)).add(new THREE.Vector3().fromArray(normals,c*3));if(cross.dot(n)<0)indices.push(a,c,b);else indices.push(a,b,c);}
  for(let iz=0;iz<nz;iz++)for(let iy=0;iy<ny;iy++)for(let ix=0;ix<nx;ix++){
    const ids=offsets.map(([dx,dy,dz])=>index(ix+dx,iy+dy,iz+dz)),vals=ids.map(i=>values[i]);if(vals.every(v=>v>=0)||vals.every(v=>v<0))continue;
    const pts=offsets.map(([dx,dy,dz])=>point(ix+dx,iy+dy,iz+dz));
    for(const tet of tetrahedra){const inside=tet.filter(i=>vals[i]<0),outside=tet.filter(i=>vals[i]>=0);if(!inside.length||!outside.length)continue;const v=(a,b)=>edgeVertex(a,b,pts,vals,ids);
      if(inside.length===1)tri(...outside.map(j=>v(inside[0],j)));
      else if(inside.length===3)tri(...inside.map(j=>v(j,outside[0])));
      else{const a=v(inside[0],outside[0]),b=v(inside[0],outside[1]),c=v(inside[1],outside[0]),d=v(inside[1],outside[1]);tri(a,b,c);tri(b,d,c);}
    }
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeBoundingBox();geo.computeBoundingSphere();return geo;
}
const leafGeo=(()=>{const p=[0,0,0,-.43,.31,.04,-.54,.62,.02,-.31,.83,.02,0,1,0,.31,.83,.02,.54,.62,.02,.43,.31,.04,0,.49,.15],geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex([0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0,8]);geo.computeVertexNormals();return geo;})();
const ivyMats=['#315837','#477048','#66834e','#819858'].map(c=>material(c,{side:THREE.DoubleSide}));
const dummy=new THREE.Object3D();
export function createHangingIvy({seed=17,width=1.7,height=2.1,strands=12}={}){
  const g=new THREE.Group();g.name='Hanging Ivy';const r=random(seed),pal=ivyMats.map(()=>[]),stemMat=material('#58482c');
  for(let i=0;i<strands;i++){const u=(i+.35+r()*.3)/strands,x=(u-.5)*width,drop=height*(.42+.58*r()),topY=height-.04+r()*.04,points=[];
    for(let j=0;j<=12;j++){const t=j/12;points.push(new THREE.Vector3(x+Math.sin(t*5+i*.75)*.057+Math.sin(t*12+i)*.028,topY-drop*t,.04+Math.sin(t*3+i)*.055));}
    const curve=new THREE.CatmullRomCurve3(points),stem=new THREE.Mesh(new THREE.TubeGeometry(curve,18,.012+r()*.007,5,false),stemMat);stem.name='Trailing ivy vine';stem.castShadow=true;g.add(stem);
    for(let k=0;k<Math.round(drop/.075);k++){const t=(k+.35)/(Math.round(drop/.075)),p=curve.getPoint(t),side=k%2===0?-1:1;dummy.position.set(p.x+side*.028,p.y,p.z+.017);dummy.rotation.set((r()-.5)*.7,(r()-.5)*1.0,Math.PI+side*(.75+r()*.75));const size=(.11+r()*.09)*(1-.40*t);dummy.scale.setScalar(size);dummy.updateMatrix();pal[Math.floor(r()*pal.length)].push(dummy.matrix.clone());}
  }
  pal.forEach((items,i)=>{if(!items.length)return;const m=new THREE.InstancedMesh(leafGeo,ivyMats[i],items.length);m.name='Sculpted ivy leaves '+(i+1);items.forEach((v,j)=>m.setMatrixAt(j,v));m.instanceMatrix.needsUpdate=true;m.computeBoundingBox();m.computeBoundingSphere();m.castShadow=true;m.receiveShadow=true;g.add(m);});
  return g;
}
export function createRockyCliff({seed=31,cell=.105}={}){
 const g=new THREE.Group();g.name='Stratified SDF Rocky Cliff';const geo=polygonize(field,{cell:Math.max(.065,Math.min(.20,cell))});const rock=new THREE.Mesh(geo,material('#ffffff',{vertexColors:true,roughness:.95}));rock.name='SDF polygonized rock face';rock.castShadow=rock.receiveShadow=true;g.add(rock);
 const r=random(seed),geoStone=new THREE.IcosahedronGeometry(1,1),p=geoStone.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),s=.85+.15*Math.sin(x*9+z*6)*Math.cos(y*4);p.setXYZ(i,x*s,y*s,z*s);}geoStone.computeVertexNormals();
 const piles=['#776d61','#92887a','#aea799'].map(()=>[]);
 for(let i=0;i<42;i++){const a=r()*TAU,x=Math.cos(a)*(2.05+r()*.66),z=Math.sin(a)*(1.26+r()*.40),s=.055+r()*.16;if(field(x,s*.45,z)<-.08)continue;dummy.position.set(x,s*.46,z);dummy.rotation.set(r()*.3,r()*TAU,r()*.3);dummy.scale.set(s*(.8+r()),s*.65,s*(.8+r()));dummy.updateMatrix();piles[Math.floor(r()*3)].push(dummy.matrix.clone());}
 piles.forEach((items,i)=>{const m=new THREE.InstancedMesh(geoStone,material(['#776d61','#92887a','#aea799'][i]),items.length);m.name='Loose rock talus '+i;items.forEach((v,j)=>m.setMatrixAt(j,v));m.instanceMatrix.needsUpdate=true;m.computeBoundingBox();m.computeBoundingSphere();m.castShadow=true;g.add(m);});
 // Plant drapes hug the visible front face: each hanging strand's anchor is traced
 // to the implicit surface at its actual z, rather than floated in front of the rock.
 for(let i=0;i<3;i++){const x=-1.28+i*1.15,y=2.05+(i===1?.78:.15),iv=createHangingIvy({seed:seed+i*11,width:.63,height:1.0+i*.22,strands:6});
  // For accurate cliff attachment, conform each stem and leaf transform to sampled surface.
  const baseY=y-.9,front=(xx,yy)=>{let z=1.95;for(;z>-.6;z-=.035)if(field(xx,yy,z)<0)return z+.052;return .85;};
  iv.updateMatrixWorld(true);for(const o of iv.children){if(o.isInstancedMesh){const mat=new THREE.Matrix4();for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat);const e=mat.elements;e[12]+=x;e[13]+=baseY;e[14]+=front(e[12],e[13]);o.setMatrixAt(j,mat);}o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();}else if(o.isMesh){const p=o.geometry.attributes.position;for(let j=0;j<p.count;j++){const xx=p.getX(j)+x,yy=p.getY(j)+baseY;p.setXYZ(j,xx,yy,p.getZ(j)+front(xx,yy));}p.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();}}
  g.add(iv);
 }
 g.userData.technique='Smooth-min SDF union + 3D displacement, marching tetrahedra, gradient normals, stratified vertex color';
 return g;
}

