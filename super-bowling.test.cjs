'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(fs.readFileSync(__dirname+'/super-bowling/game.js','utf8'),ctx);
const B=ctx.SuperBowling;
function shot(dx,dy,t,bend=0){return B.swipeShot([{x:400,y:335,t:0},{x:400+dx/2-bend,y:335-dy/2,t:t/2},{x:400+dx,y:335-dy,t}],0)}
assert.equal(shot(0,10,.1),null);
assert.equal(shot(0,150,2),null);
assert.equal(shot(0,150,.01),null);
assert.ok(shot(0,150,.2).power>shot(0,150,1).power);
assert.ok(shot(30,150,.2).target>0);
assert.ok(shot(-30,150,.2).target<0);
assert.ok(shot(0,150,.25,18).spin>0);
assert.ok(shot(0,150,.25,-18).spin<0);
assert.equal(shot(0,150,.25).spin,0);
function roll(power,target,spin=0){const s=B.sim(B.rack(),0,target,power,spin,true);for(let i=0;i<1681;i++)if(B.tick(s))break;return {count:s.pins.filter(p=>p.down).length,gutter:s.ball.gutter}}
assert.ok(roll(.05,0).count<roll(1,.075).count);
assert.equal(roll(1,.075).count,10);
assert.ok(roll(1,0).count<10);
assert.equal(roll(1,.9).count,0);
assert.ok(roll(1,.9).gutter);
const outcomes=Array.from({length:41},(_,i)=>roll(1,(i-20)*.025).count);
assert.ok(outcomes.filter(n=>n===10).length>=1&&outcomes.filter(n=>n===10).length<=8);
assert.equal(B.scores(Array.from({length:10},(_,i)=>i===9?[10,10,10]:[10])).total,300);
assert.equal(B.scores(Array.from({length:10},(_,i)=>i===9?[5,5,5]:[5,5])).total,150);
assert.equal(B.scores(Array.from({length:10},()=>[3,4])).total,70);
const make=(cpu=2)=>B.create({ctx:{},settings:{cpu,snd:false,d:1}});
const game=make();
game.click(700,429);assert.equal(game.dbg().phase,'charge');
game.update(.675);game.key('Space');assert.equal(game.dbg().phase,'release');assert.ok(game.dbg().power>.99);
game.update(.8);game.key('Space');assert.equal(game.dbg().phase,'roll');assert.ok(game.dbg().target>.6);
const miss=make();miss.dragStart(400,335,0,1);miss.update(.2);miss.dragEnd(400,330,0,1);assert.equal(miss.dbg().phase,'aim');
miss.dragStart(400,335,0,1);miss.update(.2);miss.dragCancel(0,1);miss.dragEnd(400,180,0,1);assert.equal(miss.dbg().phase,'aim');
const swipe=make();swipe.dragStart(400,335,0,1);swipe.update(.1);swipe.dragMove(400,260,0,1);swipe.update(.1);swipe.dragEnd(400,185,0,1);assert.equal(swipe.dbg().phase,'roll');
const escape=make();escape.key('Space');escape.key('Escape');assert.equal(escape.dbg().phase,'aim');
// Full ten-frame game, including rack resets and end callback.
let final=null;
const full=B.create({ctx:{},settings:{cpu:2,snd:false},soloEnd:n=>{final=n}});
for(let i=0;i<30&&full.dbg().phase!=='finished';i++){
 assert.equal(full.dbg().phase,'aim');
 full.key('Space');full.update(.675);full.key('Space');full.update(Math.acos(-.075/.68)/3.65);full.key('Space');
 for(let j=0;j<600&&full.dbg().phase!=='aim'&&full.dbg().phase!=='finished';j++)full.update(1/60);
}
assert.equal(full.dbg().phase,'finished');assert.equal(final,300);
console.log('Bowling: gesture, power/direction timing, pin skill curve, gutters and ten-frame scoring passed.');

assert.equal(B.directionMeter(0),-.68);
const spam=make();for(let i=0;i<3;i++)spam.key('Space');assert.equal(spam.dbg().phase,'roll');assert.equal(spam.dbg().target,-.68);
for(let i=0;i<1200&&spam.dbg().phase==='roll';i++)spam.update(1/120);
assert.equal(spam.dbg().phase,'result');assert.equal(spam.dbg().lastCount,0);
const cancelled=make();cancelled.click(700,429);cancelled.click(570,409);assert.equal(cancelled.dbg().phase,'aim');
console.log('Bowling: rapid-click bypass rejected; pointer cancellation passed.');
