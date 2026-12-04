'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;ctx.location={search:'?pulse-bonus=1'};
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign','game'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
assert.equal(ctx.PulseCampaign.LIVE_LEVELS.length,12);assert.equal(ctx.PulseCampaign.LEVELS.length,18);
for(const e of ctx.PulseCampaign.BONUS_ENTRIES){const c=JSON.parse(fs.readFileSync(path.join(__dirname,'pulse-blueprints',e.config.name.toLowerCase()+'-bonus-r'+e.revision+'.json')));const a=authored.certify(ctx,c);assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(e.artifact)));assert.ok(a.level.sections.every(s=>s.speed===267.904));assert.ok(a.quality.referenceReplayPasses>=9);assert.ok(a.quality.constantInputBypasses.every(x=>!x));const l=ctx.PulseCampaign.LEVELS[e.slot];assert.ok(l.previewLayout);assert.equal(ctx.PulseCircuit.campaignRecord(l,e.slot,{},100),null);}
console.log('Bonus previews certified; normal speed, existing campaign and records preserved.');
