import test from 'node:test';
import assert from 'node:assert/strict';
import '../../new-games/garage-republic-model.js';
import {createVehicle} from './vehicle.js';
const M=globalThis.GarageRepublicModel;
test('all garage designs create finite metric meshes and four independently animated wheels',()=>{
 const signatures=new Set();
 for(const [i,model] of M.MODELS.entries()){
  const profile=M.validSpec({model:i,color:i%M.COLORS.length,wear:0,setup:'grip',upgrades:['aero','tires']});
  const v=createVehicle(model,profile,i);
  assert.equal(v.wheels.length,4);assert.equal(v.wheels.filter(w=>w.front).length,2);
  assert.equal(v.axle*2,model.physics.wheelbase);
  const [w,l,h]=[...model.size],b=v.group.userData.bounds;
  assert.ok(b.every(Number.isFinite));
  assert.ok(Math.abs(b[0]-w)<.2,model.name+' width');
  assert.ok(Math.abs(b[2]-l)<.25,model.name+' length');
  assert.ok(Math.abs(b[1]-h)<.2,model.name+' height');
  let vertices=0;
  v.group.traverse(o=>{if(o.geometry){
   const p=o.geometry.attributes.position.array;
   assert.ok(p.every(Number.isFinite));
   vertices+=p.length/3;
   o.geometry.dispose();
  }});
  assert.ok(vertices>500);signatures.add(b.map(x=>x.toFixed(3)).join(','));
  v.materials.forEach(m=>m.dispose());
 }
 assert.equal(signatures.size,M.MODELS.length);
});
