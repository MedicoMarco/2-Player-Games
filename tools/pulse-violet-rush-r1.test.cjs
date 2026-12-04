'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/violet-rush-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(cfg.blueprint.route),tr=fair.trace(ctx,l,actions);
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,6);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','wave','cube','cube','wave','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,6);
assert.deepEqual(Array.from(l.sections,s=>s.speed),[267.904,267.904,332.352,267.904,267.904,332.352]);
assert.ok(authored.platformLayoutAudit(l).passed);
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,5);
assert.equal(a.quality.nearTimingPassRatio,1);assert.ok(a.quality.constantInputBypasses.every(x=>!x));
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);
const expected=[[2,140,140],[4,140,140],[8,125,140]];
for(const [radius,pass,total] of expected){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,total);assert.ok(p.filter(q=>q.win).length>=pass);}
for(const i of [1,4]){const s=l.sections[i],w=tr.states.filter(p=>p.x>s.start+2&&p.x<s.end-2);assert.ok(w.length>1000&&w.every(p=>p.mode==='wave'));assert.ok(w.some(p=>p.vy<0)&&w.some(p=>p.vy>0));}
for(const i of [2,3,5]){const s=l.sections[i],w=tr.states.filter(p=>p.x>s.start+4&&p.x<s.end-4);assert.ok(w.length>500&&w.every(p=>p.mode==='cube'&&Math.abs(p.speed-s.speed)<1e-8));}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===6&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,a);assert.equal(entry.reviewed,false);assert.equal(reg.active[6],1);assert.equal(entry.ownerApproved,true);
console.log('Violet Rush: wave and speed lessons certified; full edge timing audit passed');
