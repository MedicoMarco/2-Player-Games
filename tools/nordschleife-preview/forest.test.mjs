import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildForest,crownType,forestGeometry} from './forest.js';

test('forest preserves every trunk position and estimated height while supporting different crown shapes',()=>{
 const trees=Array.from({length:12},(_,i)=>({p:[i*7,400+i*.2,i*3],height:10+i,variant:i%6}));
 trees[0].leafType='broadleaved';trees[2].leafType='needleleaved';
 const before=JSON.stringify(trees),mat=new THREE.MeshStandardMaterial(),forest=buildForest(trees,mat,mat);
 assert.equal(JSON.stringify(trees),before);
 assert.equal(forest.count,trees.length);
 assert.equal(forest.coniferCount+forest.broadleafCount,trees.length);
 assert.equal(crownType(trees[0]),'broadleaf');assert.equal(crownType(trees[2]),'conifer');
 assert.equal(forest.crowns.children.length,2);assert.equal(forest.far.children.length,2);
 assert.equal(forest.far.visible,false);
 const matrix=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();
 const expected=new Map(trees.map(t=>[t.p[0],t]));
 for(let i=0;i<forest.trunks.count;i++){
  forest.trunks.getMatrixAt(i,matrix);matrix.decompose(p,q,s);
  const t=expected.get(p.x);assert.ok(t);assert.ok(Math.abs(p.z-t.p[2])<.001);
  assert.ok(Math.abs(p.y-s.y/2-t.p[1])<.001);expected.delete(p.x);
 }
 assert.equal(expected.size,0);
 for(const group of [forest.crowns,forest.far]){
  assert.equal(group.children.reduce((sum,m)=>sum+m.count,0),trees.length);
  for(const mesh of group.children)assert.ok(forestGeometry.has(mesh.geometry)&&mesh.boundingSphere.radius>0);
 }
 const tris=m=>(m.geometry.index?.count||m.geometry.attributes.position.count)/3*m.count;
 assert.ok(forest.far.children.reduce((sum,m)=>sum+tris(m),0)<forest.crowns.children.reduce((sum,m)=>sum+tris(m),0));
 forest.trunks.dispose();for(const group of [forest.crowns,forest.far])for(const mesh of group.children)mesh.dispose();mat.dispose();
});
