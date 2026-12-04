'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/solar-flare-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(a.certificate.route),tr=fair.trace(ctx,l,actions),q=a.quality.mechanicIntegration;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,7);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','ball','cube','cube','cube','cube','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,7);
assert.ok(l.sections.every(s=>s.speed===l.speed));assert.ok(authored.platformLayoutAudit(l).passed);
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,6);assert.equal(a.quality.nearTimingPassRatio,1);
assert.ok(a.quality.constantInputBypasses.every(x=>!x));assert.ok(a.quality.requiredInteractions.passed);
assert.ok(q.passed);assert.equal(q.interactions.length,4);assert.equal(q.interactions.filter(o=>o.type==='pad').length,2);assert.equal(q.interactions.filter(o=>o.type==='orb').length,2);
assert.ok(q.interactions.every(o=>o.effect==='gravity'&&o.activatedOn.length===5&&o.without.every(r=>r.dead&&!r.win)));
assert.equal(q.portals.length,4);assert.ok(q.portals.every(p=>p.effective&&p.challenges>0&&p.withoutReaches===false));
const switches=[];for(let i=1;i<tr.states.length;i++){const p=tr.states[i],old=tr.states[i-1];if(p.mode==='ball'&&old.mode==='ball'&&p.gravity!==old.gravity)switches.push(i-1);}
assert.equal(switches.length,3);for(const tick of switches){const act=actions.slice();let i=tick;while(i<act.length&&act[i])act[i++]=0;const r=fair.run(ctx,l,act);assert.ok(r.p.dead&&!r.win,'each ball switch must matter');}
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);assert.equal(audit.probes.length,156);assert.ok(audit.probes.every(p=>p.win));
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===7&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,a);assert.equal(entry.reviewed,false);assert.equal(reg.active[7],1);assert.equal(entry.ownerApproved,true);
console.log('Solar Flare: 3 necessary ball switches, 4 effective challenge portals, 4 required gravity interactions, 156/156 timing tests.');
