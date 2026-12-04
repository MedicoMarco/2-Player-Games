'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/crystal-core-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(a.certificate.route),tr=fair.trace(ctx,l,actions),q=a.quality.mechanicIntegration;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,8);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','spider','cube','cube','cube','cube','cube','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,8);
assert.ok(authored.platformLayoutAudit(l).passed);
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,7);assert.equal(a.quality.nearTimingPassRatio,1);
assert.ok(a.quality.requiredInteractions.passed);assert.ok(q.passed);assert.equal(q.interactions.length,4);
assert.ok(q.interactions.every(o=>o.activatedOn.length===5&&o.without.every(r=>r.dead&&!r.win)));
assert.equal(q.interactions.filter(o=>o.effect==='teleport').length,2);assert.equal(q.interactions.filter(o=>o.effect==='dash').length,1);assert.equal(q.interactions.filter(o=>o.effect==='gravityDash').length,1);
assert.equal(q.portals.length,4);assert.ok(q.portals.every(p=>p.effective&&p.challenges>0&&p.withoutReaches===false));
const switches=[];for(let i=1;i<tr.states.length;i++){const p=tr.states[i],old=tr.states[i-1];if(p.mode==='spider'&&old.mode==='spider'&&p.gravity!==old.gravity)switches.push(i-1);}
assert.equal(switches.length,3);for(const tick of switches){const act=actions.slice();let i=tick;while(i<act.length&&act[i])act[i++]=0;const r=fair.run(ctx,l,act);assert.ok(r.p.dead&&!r.win);}
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);assert.equal(audit.probes.length,192);assert.ok(audit.probes.every(p=>p.win));
for(const o of l.objects.filter(o=>['dash','gravityDash'].includes(o.effect))){const index=l.objects.indexOf(o),at=tr.states.findIndex(p=>p.orb===index&&p.dash>0);assert.ok(at>=0);const act=actions.slice();let i=at+12;while(i<act.length&&act[i])act[i++]=0;const r=fair.run(ctx,l,act);assert.ok(r.p.dead&&!r.win,'dash must be held');}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===8&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,JSON.parse(JSON.stringify(a)));assert.equal(entry.reviewed,false);assert.equal(reg.active[8],1);assert.equal(entry.ownerApproved,true);
console.log('Crystal Core: all 4 interactions, 4 portals, 3 spider switches, and 192 timing probes verified.');
