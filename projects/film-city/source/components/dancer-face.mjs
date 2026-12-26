import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
export function dancerFace(root,{pose,camera:c}){
 const head=root.getObjectByName('Head'),face=head.getObjectByName('Face'),shell=head.getObjectByName('HeadShell'),mouth=face.getObjectByName('Mouth')
 const old=head.quaternion.clone()
 head.rotation.y=pose.hy;head.rotation.x=pose.hx
 shell.material=shell.material.clone();shell.material.color.set('#a6a9ab')
 const geo=shell.geometry=new RoundedBoxGeometry(.70,.68,.65,12,.15),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  const low=Math.max(0,-y/.34)
  pos.setXYZ(i,x*(1-.12*low**2),y-.068*low**2+.105*low**2*(x/.35)**2,z+.026*low**2)
 }
 geo.computeVertexNormals();geo.computeBoundingSphere()
 const colors=[]
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i)
  let shade=171-55*x+Math.max(0,-y-.115)*140-12*Math.abs(x)
  const color=new T.Color().setRGB(shade/255,shade/255,shade/255,T.SRGBColorSpace)
  colors.push(...color.toArray())
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 shell.material=new T.MeshBasicMaterial({vertexColors:true})
 const locks=head.children.filter(o=>o.name==='Silver curtain fringe')
 locks.forEach((o,i)=>{o.position.y-=[.018,.01,-.027,.012,.006,.025,.03,.012][i]})
 const cam=new T.PerspectiveCamera(32,1,.01,100)
 cam.position.fromArray(c.position);cam.up.set(Math.sin(c.roll),Math.cos(c.roll),0);cam.lookAt(new T.Vector3(...c.target));cam.updateMatrixWorld()
 root.updateMatrixWorld(true)
 const ray=new T.Raycaster()
 function point(x,y,d=.004){
  ray.setFromCamera(new T.Vector2((151+x)/210-1,1-(133+y)/210),cam)
  let h=ray.intersectObject(shell,false)[0]
  if(!h)throw Error('outside cheek '+x+','+y)
  return h.point.addScaledVector(ray.ray.direction,-d)
 }
 mouth.position.copy(face.worldToLocal(point(54,69,.009)))
 root.updateMatrixWorld(true)
 function draw(mesh,paths,col,d=.005){
  const shapes=paths.map(([x,y,...segments])=>{let s=new T.Shape();s.moveTo(x,y);for(let v of segments)v.length===2?s.lineTo(...v):s.quadraticCurveTo(...v);return s})
  let g=new T.ShapeGeometry(shapes,10),a=g.attributes.position
  mesh.position.set(0,0,0);mesh.scale.setScalar(1);mesh.rotation.set(0,0,0);mesh.updateMatrixWorld(true)
  for(let i=0;i<a.count;i++){let p=mesh.worldToLocal(point(a.getX(i),a.getY(i),d));a.setXYZ(i,p.x,p.y,p.z)}
  g.computeVertexNormals();mesh.geometry=g;mesh.material=new T.MeshBasicMaterial({color:col,side:T.DoubleSide})
 }
 let pair=n=>face.children.filter(o=>o.name===n)
 let [l,r]=pair('Eye')
 draw(l,[[31,31,[38,28,40,33],[42,40,39,45],[35,44,30,44],[28,37,31,31]]],'#080809')
 draw(r,[[70,33,[75,29,83,32],[86,39,83,46],[78,45,71,47],[67,41,70,33]]],'#080809')
 ;[l,r]=pair('UpperLash')
 draw(l,[[24,39,[25,33,25,29.7],[36,28,44,34],[29,28,24,39]],[26,45,[30,42,39,44],[39,45],[32,44,26,45]]],'#101014',.008)
 draw(r,[[66,35,[73,28,86,31],[87,34],[77,32,66,35]],[70,46,[84,43,89,46],[89,47],[80,45,70,47]]],'#101014',.008)
 ;[l,r]=pair('Brow')
 draw(l,[[31,21,[34,19,36,20],[38,21.5],[34,21.5,31,21]]],'#29292b')
 draw(r,[[71,19,[74,21,80,22],[75,23,71,21]]],'#242426')
 const nose=new T.Mesh();nose.name='Nose detail';face.add(nose)
 draw(nose,[[53,60,[54,58,55,60],[55,62,53,61]]],'#737477')
 draw(mouth.getObjectByName('Small serene mouth'),[[48,67,[49,70,59,69],[55,72,49.5,69.9],[48.5,72],[48,67]]],'#626265',.01)
 head.quaternion.copy(old);root.updateMatrixWorld(true)
}


