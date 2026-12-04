'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/zero-gravity-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const a=authored.certify(ctx,cfg),l=a.level,actions=fair.decode(a.certificate.route),tr=fair.trace(ctx,l,actions),q=a.quality.mechanicIntegration;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,7);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','cube','cube','cube','ball','spider','cube']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,7);assert.ok(l.sections.every(s=>s.speed===413.248));
assert.ok(a.quality.platformLayout.passed);assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,6);assert.ok(a.quality.nearTimingPassRatio>=.90);
assert.ok(q.passed);assert.equal(q.interactions.length,4);assert.equal(q.interactions.filter(o=>o.type==='pad').length,2);assert.equal(q.interactions.filter(o=>o.type==='orb').length,2);
assert.ok(q.interactions.every(o=>o.effect==='gravity'&&o.activatedOn.length===5&&o.without.every(r=>r.dead&&!r.win)));
assert.equal(q.portals.length,5);assert.ok(q.portals.every(p=>p.effective&&p.challenges>0&&p.withoutReaches===false));
const switches=[];for(let i=1;i<tr.states.length;i++){const p=tr.states[i],old=tr.states[i-1];if(p.mode===old.mode&&['ball','spider'].includes(p.mode)&&p.gravity!==old.gravity){let t=i-1;while(t>0&&actions[t-1])t--;const act=actions.slice();let j=t;while(j<act.length&&act[j])act[j++]=0;const r=fair.run(ctx,l,act);assert.ok(r.p.dead&&!r.win,'individual gravity switch must matter');switches.push(p.mode);}}
assert.equal(switches.filter(m=>m==='ball').length,3);assert.equal(switches.filter(m=>m==='spider').length,4);
const audit=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);for(const radius of [2,4,8]){const p=audit.probes.filter(q=>Math.abs(q.delta)===radius);assert.equal(p.length,64);assert.ok(p.every(q=>q.win));}
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8')),entry=reg.entries.find(e=>e.slot===11&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,JSON.parse(JSON.stringify(a)));assert.equal(entry.reviewed,false);assert.equal(reg.active[11],1);assert.equal(entry.ownerApproved,true);
console.log('Zero Gravity: five delayed replays, six checkpoint replays, necessary interactions and portal counterfactuals passed.');
