import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mobilityCountdown,KO_SECONDS,DT,createSession,loadPhysics} from './arena.js';
import {starter} from './workshop.js';
const idle={forward:0,turn:0,strafe:0,boost:false,pulse:false,stability:false};
test('standing still voluntarily never counts; recovery resets countdown',()=>{
 assert.equal(mobilityCountdown(5,DT,{incapacitated:false,attempting:false,controlled:false}),0);
 assert.equal(mobilityCountdown(5,DT,{incapacitated:false,attempting:true,controlled:true}),0);
 assert.equal(mobilityCountdown(9,1,{incapacitated:true,attempting:false,controlled:false}),KO_SECONDS);
});
test('disabled drive loses after ten seconds even with intact core',async()=>{
 await loadPhysics();
 const s=createSession(starter(),false);
 try{
  for(const m of s.player.modules)if(m.part.type==='wheel')m.hp=0;
  for(let i=0;i<Math.round(KO_SECONDS/DT)-1;i++)s.step(idle,idle);
  assert.equal(s.result,null);
  s.step(idle,idle);
  assert.equal(s.result.winner,1);
  assert.match(s.result.reason,/Bewegungsunfähigkeit/);
  assert.ok(s.player.modules[0].hp>0);
 }finally{s.dispose()}
});
test('practice does not terminate because of lost mobility',async()=>{
 await loadPhysics();const s=createSession(starter(),true);
 try{for(const m of s.player.modules)if(m.part.type==='wheel')m.hp=0;
 for(let i=0;i<620;i++)s.step(idle);
 assert.equal(s.result,null);assert.equal(s.player.outAt,undefined);
 }finally{s.dispose()}
});
