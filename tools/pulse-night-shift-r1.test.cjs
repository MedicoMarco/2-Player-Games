'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/night-shift-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(a.certificate.route),tr=fair.trace(ctx,l,actions),q=a.quality.mechanicIntegration;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,7);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','swing','cube','dual','cube','dualWave','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,7);
assert.ok(a.quality.platformLayout.passed);assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,6);
assert.ok(a.quality.nearTimingPassRatio>=.97);assert.ok(q.passed);assert.equal(q.portals.length,6);
assert.ok(q.portals.every(p=>p.effective&&p.challenges>0));assert.ok(q.portals.filter(p=>['swing','dual','dualWave'].includes(p.mode)).every(p=>p.withoutReaches===false));
for(const i of [1,3,5]){const s=l.sections[i],w=tr.states.filter(p=>p.x>s.start+4&&p.x<s.end-4);assert.ok(w.length>500&&w.every(p=>p.mode===s.mode));if(i===1)assert.ok(w.some(p=>p.gravity===1)&&w.some(p=>p.gravity===-1));else assert.ok(w.every(p=>p.dual&&p.dual.mode===(i===3?'ship':'wave')));}
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);for(const [radius,pass,total] of [[2,108,112],[4,108,112],[8,103,112]]){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,total);assert.ok(p.filter(q=>q.win).length>=pass);}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===9&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,JSON.parse(JSON.stringify(a)));assert.equal(entry.reviewed,false);assert.equal(reg.active[9],1);assert.equal(entry.ownerApproved,true);
console.log('Night Shift: Swing and both Dual modes certified.');
