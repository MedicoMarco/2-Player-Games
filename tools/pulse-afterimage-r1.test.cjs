'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/afterimage-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(cfg.blueprint.route),tr=fair.trace(ctx,l,actions);
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,6);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','ufo','cube','cube','ufo','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,6);
assert.ok(l.sections.every(s=>s.speed===l.speed));assert.ok(authored.platformLayoutAudit(l).passed);
assert.equal(l.movingHazards.length,1);assert.equal(l.movingHazards[0].motion.period,3.2);
assert.equal(l.objects.filter(o=>o.effect==='reverse').length,1);
assert.ok(a.quality.requiredInteractions.passed);
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,5);
assert.equal(a.quality.nearTimingPassRatio,1);assert.ok(a.quality.constantInputBypasses.every(x=>!x));
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);
const expected=[[2,104,104],[4,104,104],[8,88,104]];
for(const [radius,pass,total] of expected){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,total);assert.ok(p.filter(q=>q.win).length>=pass);}
const phases=Array.from({length:16},(_,i)=>i/16);
const successes=phases.filter(phase=>fair.run(ctx,{...l,movingHazards:l.movingHazards.map(o=>({...o,motion:{...o.motion,phase}}))},actions).win).length;
assert.ok(successes>=16,'moving obstacle phase tolerance regressed');

for(const i of [1,4]){const s=l.sections[i],u=tr.states.filter(p=>p.x>s.start+2&&p.x<s.end-2);assert.ok(u.length>1000&&u.every(p=>p.mode==='ufo'));assert.ok(u.some(p=>p.vy<0)&&u.some(p=>p.vy>0));}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===5&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,a);assert.equal(entry.reviewed,false);assert.equal(reg.active[5],2);assert.equal(reg.entries.find(e=>e.slot===5&&e.revision===2).ownerApproved,true);
console.log('Afterimage: certified UFO chapters, reverse orb on five delayed runs, moving hazard phase probes:',successes,'/16');
