'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(fs.readFileSync(__dirname+'/super-bowling/game.js','utf8'),ctx);
const B=ctx.SuperBowling;
function shot({pull=35,dx=8,duration=146/780,y=224,bend=0}={}){
 const a={x:400,y:335,t:0},turn={x:400,y:335+pull,t:.2},mid={x:400+dx/2-bend,y:(turn.y+y)/2,t:.2+duration/2},last={x:400+dx,y,t:.2+duration};
 return B.swipeShot([a,turn,mid,last],0);
}
assert.equal(B.swipeShot([{x:400,y:335,t:0},{x:408,y:224,t:.2}],0),null);
assert.equal(shot({pull:10}),null);assert.equal(shot({duration:.01}),null);
assert.ok(shot().power>.99);assert.ok(shot({duration:.65}).power<.35);
assert.ok(shot({duration:.09}).power<shot().power);
assert.ok(shot({y:180,duration:190/780}).releaseQuality<.5);
assert.ok(shot({dx:-8}).target<0);assert.ok(shot({dx:8}).target>0);
assert.ok(shot({bend:18}).spin>0);assert.ok(shot({bend:-18}).spin<0);
function roll(power,target,spin=0){const s=B.sim(B.rack(),0,target,power,spin,true);for(let i=0;i<1681;i++)if(B.tick(s))break;return {count:s.pins.filter(p=>p.down).length,gutter:s.ball.gutter}}
assert.equal(roll(shot().power,shot().target).count,10);
assert.ok(roll(shot({duration:.65}).power,shot().target).count<10);
assert.ok(roll(1,0).count<10);assert.ok(roll(1,.9).gutter);
const outcomes=Array.from({length:41},(_,i)=>roll(1,(i-20)*.025).count);
assert.ok(outcomes.filter(n=>n===10).length>=1&&outcomes.filter(n=>n===10).length<=8);
assert.equal(B.scores(Array.from({length:10},(_,i)=>i===9?[10,10,10]:[10])).total,300);
assert.equal(B.scores(Array.from({length:10},(_,i)=>i===9?[5,5,5]:[5,5])).total,150);
assert.equal(B.scores(Array.from({length:10},()=>[3,4])).total,70);
const keys={};
const make=(extra={})=>B.create({ctx:{},settings:{cpu:2,snd:false,d:1},keys:()=>keys,...extra});
function advance(g,n){for(let i=0;i<n;i++)g.update(1/60)}
const keyboard=make();keyboard.key('Space');assert.equal(keyboard.dbg().phase,'charge');keyboard.update(.675);keyboard.key('Space');assert.equal(keyboard.dbg().phase,'release');
keys.ArrowRight=true;advance(keyboard,18);delete keys.ArrowRight;advance(keyboard,36);keyboard.key('Space');
assert.equal(keyboard.dbg().phase,'roll');assert.ok(keyboard.dbg().target>.04&&keyboard.dbg().target<.08);assert.ok(keyboard.dbg().power>.99);
const timeout=make();timeout.key('Space');timeout.update(.675);timeout.key('Space');advance(timeout,110);assert.equal(timeout.dbg().phase,'roll');assert.ok(timeout.dbg().power<.4);
const hook=make();hook.key('Space');hook.update(.675);hook.key('Space');keys.KeyE=true;advance(hook,30);delete keys.KeyE;assert.ok(hook.dbg().spin>.5);
const escape=make();escape.key('Space');escape.key('Escape');assert.equal(escape.dbg().phase,'aim');
const miss=make();miss.dragStart(400,335,0,1);miss.update(.2);miss.dragEnd(400,224,0,1);assert.equal(miss.dbg().phase,'aim');
miss.dragStart(400,335,0,1);miss.update(.2);miss.dragMove(400,370,0,1);miss.dragCancel(0,1);miss.dragEnd(408,224,0,1);assert.equal(miss.dbg().phase,'aim');
function swing(game){game.dragStart(400,335,0,1);game.update(.2);game.dragMove(400,370,0,1);game.update(73/780);game.dragMove(404,297,0,1);game.update(73/780);game.dragEnd(408,224,0,1);assert.equal(game.dbg().phase,'roll');assert.ok(game.dbg().shotInfo.releaseQuality>.99)}
let final=null;
const full=make({soloEnd:n=>{final=n}});
for(let i=0;i<30&&full.dbg().phase!=='finished';i++){
 assert.equal(full.dbg().phase,'aim');swing(full);
 for(let j=0;j<600&&full.dbg().phase!=='aim'&&full.dbg().phase!=='finished';j++)full.update(1/60);
}
assert.equal(full.dbg().phase,'finished');assert.equal(final,300);
console.log('Bowling: backswing, release precision, tempo, hook, active keyboard aim, timeout, collision outcomes and complete ten-frame swing game passed.');

assert.equal(B.directionMeter(0),-.68);
const spam=make();for(let i=0;i<3;i++)spam.key('Space');assert.equal(spam.dbg().phase,'roll');assert.equal(spam.dbg().target,-.68);
for(let i=0;i<1200&&spam.dbg().phase==='roll';i++)spam.update(1/120);
assert.equal(spam.dbg().phase,'result');assert.equal(spam.dbg().lastCount,0);
const cancelled=make();cancelled.key('Space');cancelled.click(570,409);assert.equal(cancelled.dbg().phase,'aim');
console.log('Bowling: rapid-click bypass rejected; pointer cancellation passed.');
