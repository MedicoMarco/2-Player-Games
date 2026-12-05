import assert from "node:assert/strict";
import "./new-games/garage-republic-model.js";
import "./new-games/garage-republic-work.js";
import "./new-games/garage-republic-race.js";

const M=globalThis.GarageRepublicModel,W=globalThis.GarageRepublicWork,R=globalThis.GarageRepublicRace;
const initial=M.load();
assert.equal(initial.cash,4000);
const existing=M.load({version:1,cash:2400,cars:[{model:0,parts:{tires:true},km:14.2,wear:4}],results:[{points:11,times:[12.82,13.43]}]});
assert.equal(existing.cash,2400);assert.equal(existing.cars[0].km,14.2);
assert.equal(M.unlocked(existing),1);assert.deepEqual(existing.results[0].legacyTimes,[12.82,13.43]);
assert.equal(M.orderJob(initial,initial.cars[0],'tires'),true);
assert.equal(initial.cash,2400);assert.equal(initial.cars[0].parts.tires,undefined);
assert.equal(M.orderJob(initial,initial.cars[0],'engine'),false);
initial.job.step=11;
assert.equal(M.load(JSON.parse(JSON.stringify(initial))).job.step,11);
assert.equal(M.closeJob(initial,false),true);assert.equal(initial.cash,4000);
assert.equal(M.closeJob(initial,true),false);
assert(M.orderJob(initial,initial.cars[0],'tires'));
assert(M.closeJob(initial,true));assert.equal(initial.cash,2400);assert(initial.cars[0].parts.tires);
for(const id of [...Object.keys(M.UPGRADES),'service','paint']){
  const plan=W.plan(id);
  const duration=plan.reduce((sum,p)=>sum+(p.seconds??.33),0);
  assert(plan.length>=9);
  assert(duration>17,id);
  for(const step of plan) {
    assert(Object.hasOwn(W.tools,step.tool));
    assert(W.accepts(step,step.at));
    if(step.to){
      assert(!W.transfer(step,step.to,0,0));
      assert(W.transfer(step,step.to,4,Math.hypot(step.to[0]-step.at[0],step.to[1]-step.at[1])));
    }
  }
  console.log(id,plan.length,Math.round(duration)+'s minimum');
}
const tires=W.plan('tires');
assert.equal(new Set(tires.map(s=>s.area)).size,4);
assert.equal(tires.filter(s=>s.tool==='impact').length,20);
assert.equal(tires.filter(s=>s.tool==='torque').length,20);

const steer=(race,car,lane)=> {
  const corner=race.track.at(car.d+4).k;
  const demand=(lane-car.x)*1.5-car.vx*.57+corner*car.v*car.v*.10;
  return R.FLAG.gas | (demand>.29?R.FLAG.right:demand<-.29?R.FLAG.left:0);
};
for(let i=0;i<5;i++){
  const profile={model:i,color:i,wear:0,upgrades:i===0?[]:Object.keys(M.UPGRADES).slice(0,6),setup:'balance'};
  const race=R.create(i,[profile]);
  while(!race.done)R.step(race,.02,[steer(race,race.cars[0],-.9)]);
  const result=R.verdict(race,0);
  assert(result&&result.place<=M.COURSES[i].target,'Campaign must be winnable on '+race.track.name);
  assert(M.settle(initial,i,'car-0',result)>0);
  console.log(race.track.name,result);
}
assert.equal(M.unlocked(initial),4);

const profiles=[{model:0,color:3,wear:12,setup:'balance',upgrades:['tires']},
 {model:3,color:2,wear:0,setup:'grip',upgrades:['tires','turbo']}];
const host=R.create(3,profiles,true), guest=R.create(3,profiles,true);
while(!host.done){
  R.step(host,.03,host.cars.map((car,i)=>steer(host,car,i?1.38:-1.38)));
  const packet=R.frame(host);
  assert(R.receive(guest,packet));
  assert.equal(R.receive(guest,packet),false);
}
assert.equal(guest.cars[0].profile.model,0);assert.equal(guest.cars[1].profile.model,3);
assert.equal(R.verdict(guest,1).place,1);assert.equal(guest.done,true);
console.log('Migration, jobs, refunds, five rounds and two different online cars passed.');
