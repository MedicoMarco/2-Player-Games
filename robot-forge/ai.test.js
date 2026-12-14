import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, loadPhysics } from './arena.js';
import { arenaBuild, starter } from './workshop.js';
import { NEUTRAL } from './online-state.js';
import { matchOptions, OPPONENTS } from './career.js';
import { restoreBook } from './storage.js';

await loadPhysics();
const {career}=restoreBook(null);
function place(robot,x,z,angle=0) {
  robot.body.setTranslation({x,y:.6,z},true);
  robot.body.setRotation({x:0,y:Math.sin(angle/2),z:0,w:Math.cos(angle/2)},true);
}
function scenario(options, run) {
  const match=createSession(arenaBuild('drum').parts,false,'Pilot',options);
  try {run(match,match.opponent,match.player);} finally {match.dispose();}
}

test('career gives a head start, then gradually removes assistance before the finals',()=>{
  const options=OPPONENTS.map(bot=>matchOptions(bot,career));
  assert.ok(options.slice(0,6).every(o=>!o.ai.boost));
  assert.equal(options[0].opponentArmor,.7);
  assert.equal(options.at(-1).opponentArmor,1.16);
  for (const [i,o] of options.entries()) {
    if (i>0) assert.ok(o.opponentArmor>=options[i-1].opponentArmor);
    if (i>=12 && i<48) assert.equal(o.opponentArmor,1);
    assert.equal(matchOptions(OPPONENTS[i],career,true).opponentArmor,1);
  }
  scenario(options[0],(match,bot)=>{
    for(let i=0;i<50;i++)match.step(NEUTRAL);
    assert.equal(bot.motor.forward,0);
    for(let i=0;i<15;i++)match.step(NEUTRAL);
    assert.ok(bot.motor.forward>0);
  });
});

test('defending a scoring zone faces the approaching pilot instead of turning to its centre',()=>{
  scenario({venue:'dome',opponent:starter()},(match,bot,pilot)=>{
    place(bot,.5,0);
    place(pilot,8,0);
    match.step(NEUTRAL);
    assert.ok(bot.motor.turn>0);
    assert.equal(bot.motor.forward,0);
    assert.equal(bot.boost,0);
    assert.ok(bot.points>0);
  });
});

test('a counter driver reacts to an incoming rush but ignores one moving away',()=>{
  const rival=OPPONENTS.find(bot=>bot.style==='counter');
  for(const sign of [-1,1]) {
    scenario({...matchOptions(rival,career),venue:'forge'},(match,bot,pilot)=>{
      place(bot,0,0);
      place(pilot,0,5,sign===1?0:Math.PI);
      pilot.body.setLinvel({x:0,y:0,z:sign*6},true);
      match.elapsed=1; // Test the response after the introductory start delay.
      pilot.boostTime=.5;
      pilot.boostFactor=1.6;
      match.step(NEUTRAL);
      assert.ok(bot.motor.forward*sign>0);
    });
  }
});

test('a ready but misaligned group is saved while a better aligned group activates',()=>{
  const parts=starter().map(p=>p.type==='pulse'?{...p,turn:2}:p);
  parts.push({type:'repulsor',x:0,z:1,level:1,turn:0});
  scenario({opponent:parts},(match,bot,pilot)=>{
    place(bot,0,0);
    place(pilot,0,3.8,Math.PI);
    match.elapsed=1;
    match.step(NEUTRAL);
    assert.ok(bot.cooldowns.repulsor>0);
    assert.equal(bot.cooldowns.pulse,0);
    assert.ok(bot.points>0);
  });
});

test('career bots take the outer lane and reach a stationary rival beyond the rotor',()=>{
  const opponents=OPPONENTS.filter(b=>matchOptions(b,career).venue==='championship');
  assert.ok(opponents.length);
  for(const rival of opponents) {
    scenario(matchOptions(rival,career),(match,bot)=>{
      let outside=false;
      for(let frame=0;frame<900 && !match.result && !bot.points;frame++){
        match.step(NEUTRAL);
        const p=bot.body.translation();
        if(Math.abs(p.x)>8 && Math.abs(p.z)<2)outside=true;
      }
      assert.ok(outside,rival.name);
      assert.ok(bot.points>0,rival.name);
    });
  }
});
