import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, loadPhysics } from './arena.js';
import { arenaBuild, starter, PARTS } from './workshop.js';
import { restoreBook } from './storage.js';

const idle = {forward:0,turn:0,strafe:0};

function pinned() {
  const design = arenaBuild('drum').parts.map(part => part.type === 'wheel' ? {...part, type:'sprintwheel'} : part);
  const match = createSession(design, false, 'Test', {opponent:starter()});
  for (const [robot,z] of [[match.player,12.42],[match.opponent,9.2]]) {
    robot.body.setTranslation({x:0,y:.6,z},true);
    robot.body.setRotation({x:0,y:0,z:0,w:1},true);
  }
  for (const m of match.player.modules) if (m.part.type === 'sprintwheel') m.hp = 12;
  return match;
}

test('weak drives can turn either way after being pinned from behind even with the throttle held',async () => {
  await loadPhysics();
  for (const turn of [-1,1]) {
    const match = pinned();
    try {
      for (let i=0;i<180;i++) match.step({...idle,forward:1,turn:i<30?0:turn},{...idle,forward:1});
      const pos = match.player.body.translation();
      assert.ok(pos.x * turn > 1 && pos.z < 12, JSON.stringify(pos));
    } finally { match.dispose(); }
  }
});

test('default AI repositions and the stationary pilot does not auto-steer',async () => {
  await loadPhysics();
  const match = pinned();
  try {
    let retreat = false;
    for (let i=0;i<140;i++) {
      match.step(idle);
      if (match.opponent.retreat > 0) retreat = true;
      assert.equal(match.player.pivotUntil,0);
    }
    assert.ok(retreat);
  } finally { match.dispose(); }
});

test('core health scales from 90 and old camera preferences are optional',async () => {
  await loadPhysics();
  const match = createSession(starter(),false,'Test',{playerLevels:{core:1}});
  try {
    assert.equal(PARTS.core.hp,90);
    assert.equal(match.opponent.modules[0].maxHp,90);
    assert.equal(match.player.modules[0].maxHp,102);
    assert.equal(restoreBook(null).settings.invertOrbit,false);
    assert.equal(restoreBook({version:1,settings:{invertOrbit:true}}).settings.invertOrbit,true);
  } finally { match.dispose(); }
});

test('AI breaks sustained moving rear pressure and leaves steering space on either side', async () => {
  await loadPhysics();
  for (const turn of [-1,1]) {
    const design = arenaBuild('drum').parts.map(part=>part.type==='wheel'?{...part,type:'sprintwheel'}:part);
    const match = createSession(design,false,'Test',{opponent:starter()});
    try {
      for (const [robot,z] of [[match.player,0],[match.opponent,-3.22]]) {
        robot.body.setTranslation({x:0,y:.6,z},true);
        robot.body.setRotation({x:0,y:0,z:0,w:1},true);
        robot.body.setLinvel({x:0,y:0,z:2},true);
      }
      for(const module of match.player.modules)if(module.part.type==='sprintwheel')module.hp=12;
      let movingRetreat=false,maxGap=0;
      for(let i=0;i<180;i++){
        match.step({...idle,forward:1,turn:i<65?0:turn});
        const p=match.player.body.translation(),o=match.opponent.body.translation();
        maxGap=Math.max(maxGap,Math.hypot(p.x-o.x,p.z-o.z));
        const v=match.player.body.linvel();
        if(match.opponent.retreat>0&&Math.hypot(v.x,v.z)>.92)movingRetreat=true;
      }
      assert.ok(movingRetreat,'AI must release even when both robots are moving');
      assert.ok(maxGap>5,'AI leaves enough space to manoeuvre');
      assert.ok(match.player.body.translation().x*turn>1,'player can steer either way');
    } finally {match.dispose()}
  }
});
