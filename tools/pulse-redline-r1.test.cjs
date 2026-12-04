'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/redline-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(a.certificate.route),tr=fair.trace(ctx,l,actions),q=a.quality.mechanicIntegration;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,7);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','ship','robot','cube','wave','spider','cube']);
assert.ok(l.sections.every(s=>s.speed>=332.352));assert.ok(l.sections.some(s=>s.speed===413.248));
assert.ok(a.quality.platformLayout.passed);assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,6);
assert.ok(a.quality.nearTimingPassRatio>=.97);assert.ok(q.passed);assert.equal(q.interactions.length,3);assert.ok(q.interactions.every(o=>o.activatedOn.length===5&&o.without.every(r=>r.dead&&!r.win)));
assert.equal(q.portals.length,6);assert.ok(q.portals.every(p=>p.effective&&p.challenges>0));
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);for(const [radius,pass,total] of [[2,150,164],[4,145,164],[8,111,164]]){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,total);assert.ok(p.filter(q=>q.win).length>=pass);}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===10&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,JSON.parse(JSON.stringify(a)));assert.equal(entry.reviewed,false);assert.equal(reg.active[10],1);assert.equal(entry.ownerApproved,true);
const modes=new Set(),orbs=new Set(),pads=new Set(),sizes=new Set(),portals=new Set(),speeds=new Set();let moving=false;
for(let slot=0;slot<10;slot++){const e=reg.entries.filter(e=>e.slot===slot).at(-1),l=e.artifact.level;
for(const s of l.sections){modes.add(s.mode);speeds.add(s.speed);}
for(const p of l.portals){portals.add(p.kind);if(p.size!==undefined)sizes.add(p.size);}
for(const o of l.objects){if(o.type==='orb')orbs.add(o.effect??'normal');if(o.type==='pad')pads.add(o.effect??'normal');}
moving ||= !!l.movingHazards?.length;}
for(const mode of ['cube','ship','wave','ufo','robot','ball','spider','swing','dual','dualWave'])assert.ok(modes.has(mode),'missing campaign mode '+mode);
for(const effect of ['normal','reverse','gravity','teleport','dash','gravityDash'])assert.ok(orbs.has(effect),'missing orb '+effect);
for(const effect of ['normal','gravity'])assert.ok(pads.has(effect),'missing pad '+effect);
assert.ok(sizes.has(20)&&sizes.has(32)&&moving&&portals.has('gravity')&&portals.has('teleport')&&speeds.size>=2);
console.log('Redline certified; campaign coverage checks passed for core modes, all six orb effects, both pads, gravity, teleport, mini and moving hazards. Custom dual pairs and editor-only triggers are not included.');
