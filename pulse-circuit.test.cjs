'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx=vm.createContext({});ctx.window=ctx;
for(const name of ['architecture','level-layouts','verified-layouts','campaign','game'])vm.runInContext(fs.readFileSync(path.join(__dirname,'pulse-circuit',name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const {LEVELS,fresh,step,STEP}=ctx.PulseCircuit,verified=ctx.PulseVerified.levels;
assert.equal(LEVELS.length,12);
function input(p,held){if(held&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);step(p,held,STEP)}
let runs=0,starts=0;
for(let i=0;i<LEVELS.length;i++){
 const l=LEVELS[i],v=verified[i],actions=v.route.flatMap(([h,n])=>Array(n).fill(Boolean(h)));
 assert.equal(l.layoutVersion,6);
 assert.ok(l.objects.every((o,j)=>!j||o.x>=l.objects[j-1].x),'sorted objects');
 assert.ok(l.objects.filter(o=>o.type==='block'||o.type==='hazard').length>l.objects.filter(o=>o.type==='spike').length,'structures dominate');
 for(const delay of [0,Math.floor(v.lag/2),v.lag]){
  const p=fresh(l);
  for(let j=0;j<actions.length&&!p.dead&&!p.win;j++)input(p,j>=delay?actions[j-delay]:false);
  assert.ok(p.win,l.name+' failed delay '+delay+' at '+p.x);assert.equal(p.portalIndex,l.portals.length);runs++;
 }
 for(const x of l.checkpoints.slice(1)){
  const checkpoint=v.practiceStarts[x];assert.ok(checkpoint,l.name+' missing practice snapshot');
  const p=fresh(l,x);
  for(let j=checkpoint.tick;j<actions.length&&!p.dead&&!p.win;j++)input(p,actions[j]);
  assert.ok(p.win,l.name+' failed checkpoint '+x+' at '+p.x);starts++;
 }
}
console.log('Verified '+runs+' complete campaign runs and '+starts+' practice checkpoint restarts.');
