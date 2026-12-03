'use strict';
const assert=require('node:assert/strict'),s=require('./pulse-structure-repair.cjs'),repair=require('./pulse-authored-repair.cjs');
const old={type:'saw',x:100,y:100,w:24,h:24},cfg={blueprint:{sections:[{objects:[old]}]}};
const v=s.variants(old)[0],next=s.apply(cfg,{section:0,index:0,before:old,object:v.object});
assert.equal(next.blueprint.sections[0].objects.length,1);assert.equal(next.blueprint.sections[0].objects[0].x,108);assert.equal(old.x,100);
assert.throws(()=>s.apply(next,{section:0,index:0,before:old,object:v.object}),/stale object/);
assert.equal(s.variants({...old,motion:{dy:32}}).length,0);
const level={sections:[{start:0,end:500}],objects:[old],movingHazards:[],movingPlatforms:[],physicalHazards:[]};
assert.ok(s.proposals(cfg,level,[{section:0,object:{type:'saw',x:126,y:100,w:24,h:24},witness:{}}],12).length);
assert.throws(()=>repair.options({strategy:'bad'}),/invalid strategy/);
console.log('Structure candidates, immutable replacement and stale edit rejection passed.');

assert.deepEqual(repair.options({sections:[3,3,1]}).sections,[3,1]);
assert.throws(()=>repair.options({sections:[]}),/invalid sections/);
assert.throws(()=>repair.options({sections:[-1]}),/invalid sections/);
