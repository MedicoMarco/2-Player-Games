import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSession,loadPhysics} from './arena.js';
import {starter,moduleFunction,cellKey} from './workshop.js';
test('game modules have distinct condition-dependent functions',()=>{
 const state={hp:20,maxHp:100};
 assert.equal(moduleFunction(state,'drive'),.2);
 assert.equal(moduleFunction(state,'action'),.35);
 assert.equal(moduleFunction(state,'support'),.25);
 assert.equal(moduleFunction({...state,hp:0},'drive'),0);
});
test('a disconnected assembly loses function and stays one physics object',async()=>{
 await loadPhysics();
 const base=starter(),extra=[{...base.find(p=>p.type==='deck'),x:0,z:-2},{...base.find(p=>p.type==='wheel'),x:0,z:-3}];
 const s=createSession([...base,...extra],true);
 try{
  const bridge=s.player.modules.findIndex(m=>cellKey(m.part)==='0:-1:0');
  for(let i=0;i<4;i++)s.testHit(bridge);
  const a=s.player.modules.find(m=>cellKey(m.part)==='0:-2:0');
  const b=s.player.modules.find(m=>cellKey(m.part)==='0:-3:0');
  assert.equal(a.hp,0);assert.equal(b.hp,0);assert.equal(a.detached,true);assert.equal(b.detached,true);
  const fa=s.fragments.find(f=>f.part===a.part),fb=s.fragments.find(f=>f.part===b.part);
  assert.ok(fa.rigidBody);assert.equal(fa.rigidBody,fb.rigidBody);
  assert.notEqual(fa.body.handle,fb.body.handle);
  assert.ok(s.player.modules.find(m=>m.part.type==='core').hp>0);
 }finally{s.dispose()}
});
