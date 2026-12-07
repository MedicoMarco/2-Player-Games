'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/emerald-run-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(cfg.blueprint.route),tr=fair.trace(ctx,l,actions);
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,6);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','robot','robot','cube','robot','robot']);
assert.deepEqual(Array.from(l.sections,s=>s.size??32),[32,32,32,32,20,32]);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,6);
assert.ok(l.sections.every(s=>s.speed===l.speed));assert.ok(authored.platformLayoutAudit(l).passed);
assert.ok(l.objects.every(o=>!['orb','pad','saw'].includes(o.type)));
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,5);
assert.equal(a.quality.nearTimingPassRatio,1);assert.ok(a.quality.constantInputBypasses.every(x=>!x));
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);
for(const radius of [2,4,8]){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,60);assert.ok(p.filter(q=>q.win).length>=(radius===8?58:60));}
const mini=tr.states.filter(p=>p.x>=l.sections[4].start+2&&p.x<l.sections[4].end-2);
assert.ok(mini.length>1000&&mini.every(p=>p.mode==='robot'&&p.size===20));
const normal=tr.states.filter(p=>p.x>=l.sections[5].start+2);
assert.ok(normal.length>1000&&normal.every(p=>p.mode==='robot'&&(p.size??32)===32),'normal-size robot must be restored after the mini section');
let tick=0;const presses=cfg.blueprint.route.map(([held,n])=>{const t=tick;tick+=n;return {held,n,t,x:tr.states[t]?.x,mode:tr.states[t]?.mode}}).filter(p=>p.held);
const short=presses.find(p=>p.mode==='robot'&&p.x>=l.sections[2].start&&p.x<l.sections[2].start+420),long=presses.find(p=>p.mode==='robot'&&p.x>=l.sections[1].start+400&&p.x<l.sections[1].start+590);
assert.ok(short&&long&&short.n<long.n);
for(const [p,n] of [[short,60],[long,4]]){const act=actions.slice();act.fill(0,p.t,p.t+p.n);act.fill(1,p.t,p.t+n);const r=fair.run(ctx,l,act);assert.ok(r.p.dead&&!r.win,'wrong jump duration must fail the intended lesson');assert.ok(r.p.x<l.sections[p===short?2:1].end);}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===4&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,a);assert.equal(entry.reviewed,false);assert.equal(reg.active[4],2);assert.equal(reg.entries.find(e=>e.slot===4&&e.revision===2).ownerApproved,true);
console.log('Emerald Run: six chapters, real short/long robot lessons, isolated mini, all 60 +/-2 and +/-4 edge probes passed');
