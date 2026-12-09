import * as THREE from 'three';
// Illustrative crown shapes, not a reconstruction of individual species.
// Preserve all registered/generated tree positions and height estimates.
const conifer=new THREE.ConeGeometry(1,1,7,2);
const coniferFar=new THREE.ConeGeometry(1,1,5,1);
const broadleaf=new THREE.IcosahedronGeometry(1,1);
const broadleafFar=new THREE.IcosahedronGeometry(1,0);
const trunk=new THREE.CylinderGeometry(.13,.21,1,5);
export const forestGeometry=new Set([conifer,coniferFar,broadleaf,broadleafFar,trunk]);
// Add a slightly irregular, rounded silhouette, keeping height bounded.
const positions=broadleaf.attributes.position;
for(let i=0;i<positions.count;i++){
 const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);
 const r=1+.09*Math.sin(x*7+y*5+z*9);
 positions.setXYZ(i,x*r,Math.max(-1,Math.min(1,y*r)),z*r);
}
positions.needsUpdate=true;broadleaf.computeVertexNormals();broadleaf.computeBoundingSphere();
export function crownType(t){
 if(t.leafType==='needleleaved')return 'conifer';
 if(t.leafType==='broadleaved')return 'broadleaf';
 // Unknown or mixed woodland is a reproducible visual approximation.
 return t.variant%6<2?'conifer':'broadleaf';
}
export function buildForest(trees,treeMat,trunkMat){
 const groups={conifer:[],broadleaf:[]};
 for(const t of trees){
  if(!Array.isArray(t.p)||t.p.length!==3||!t.p.every(Number.isFinite)||!Number.isFinite(t.height)||t.height<=0||!Number.isFinite(t.variant))throw Error('Invalid tree');
  groups[crownType(t)].push(t);
 }
 const crowns=new THREE.Group(),far=new THREE.Group(),center=new THREE.Vector3();
 const trunks=new THREE.InstancedMesh(trunk,trunkMat,trees.length),obj=new THREE.Object3D(),color=new THREE.Color();
 let trunkIndex=0;
 for(const [kind,list] of Object.entries(groups)){
  if(!list.length)continue;
  const needle=kind==='conifer';
  const nearMesh=new THREE.InstancedMesh(needle?conifer:broadleaf,treeMat,list.length);
  const farMesh=new THREE.InstancedMesh(needle?coniferFar:broadleafFar,treeMat,list.length);
  list.forEach((t,i)=>{
   const [x,y,z]=t.p,h=t.height,variant=t.variant;
   const width=h*(needle?.15+.014*(variant%5):.23+.014*(variant%4));
   const crownH=needle?h*.75:h*.36;
   const crownY=needle?h*.625:h*.64;
   obj.position.set(x,y+crownY,z);
   obj.scale.set(width,crownH,width*(.84+.04*(variant%4)));
   obj.rotation.set(0,variant*1.07,0);obj.updateMatrix();
   nearMesh.setMatrixAt(i,obj.matrix);farMesh.setMatrixAt(i,obj.matrix);
   color.setHSL(needle?.30+(variant%3)*.008:.24+(variant%4)*.013,needle?.37:.43,.24+(variant%4)*.04);
   nearMesh.setColorAt(i,color);farMesh.setColorAt(i,color);
   const stemH=h*(needle?.46:.49);
   obj.position.set(x,y+stemH*.5,z);obj.scale.set(needle?.78:1.15,stemH,needle?.78:1.15);
   obj.updateMatrix();trunks.setMatrixAt(trunkIndex++,obj.matrix);
   center.add(new THREE.Vector3(x,y,z));
  });
  for(const mesh of [nearMesh,farMesh]){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();}
  crowns.add(nearMesh);far.add(farMesh);
 }
 trunks.instanceMatrix.needsUpdate=true;trunks.computeBoundingSphere();
 center.multiplyScalar(1/Math.max(1,trees.length));far.visible=false;
 return {crowns,trunks,far,center,count:trees.length,coniferCount:groups.conifer.length,broadleafCount:groups.broadleaf.length};
}
