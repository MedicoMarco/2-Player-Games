'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const installer=require('./install-pulse-campaign.cjs');
const source=n=>fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8');
const rankSource=fs.readFileSync(path.join(__dirname,'../friend-ranks.js'),'utf8');
function runtime(reg,search=''){const ctx=vm.createContext({location:{search}});ctx.window=ctx;for(const n of ['architecture','level-layouts','verified-layouts'])vm.runInContext(source(n),ctx);vm.runInContext(installer.serialize(reg),ctx);for(const n of ['campaign','game'])vm.runInContext(source(n),ctx);vm.runInContext(rankSource,ctx);return ctx}
const old=runtime(installer.empty()),legacy=old.PulseCampaign.LEGACY_LEVELS[0],v=old.PulseVerified.levels[0];
// Test installation against the existing full reference, without publishing it.
const cfg={name:'Release fixture',difficulty:0,bpm:legacy.bpm,blueprint:{tailTiles:6,route:v.route,lag:v.lag,sections:legacy.sections.map(s=>({length:s.end-s.start,mode:s.mode,speedTier:s.speed===267.904?0:1,objects:legacy.objects.filter(o=>o.x>=s.start&&o.x<s.end).map(o=>({...o,x:o.x-s.start})),gaps:legacy.gaps.filter(o=>o.x>=s.start&&o.x<s.end).map(o=>({...o,x:o.x-s.start}))}))}};
const staged=installer.stage(old,installer.empty(),0,cfg);
assert.equal(staged.entries.length,1);assert.equal(staged.entries[0].reviewed,false);assert.equal(staged.active[0],undefined);
assert.equal(JSON.stringify(installer.parse(installer.serialize(staged))),JSON.stringify(staged));
assert.throws(()=>installer.activate(old,staged,0,1),/manual visual/);
const preview=runtime(staged,'?pulse-layout=0-r1');
assert.equal(preview.PulseCampaign.LEVELS[0].name,'Release fixture');assert.equal(preview.PulseCampaign.LEVELS[0].previewLayout,true);assert.equal(preview.PulseCampaign.LIVE_LEVELS[0].name,legacy.name);
const high={'pulsecircuit-v4-0':100,'pulsecircuit-v4-attempts-0':30,'fr-pulse-0':100};
assert.equal(preview.PulseCircuit.campaignRecord(preview.PulseCampaign.LEVELS[0],0,high,55),null);
const active=installer.activate(old,staged,0,1,true);assert.equal(active.active[0],1);assert.equal(active.entries[0].reviewed,true);
const live=runtime(active);const level=live.PulseCampaign.LEVELS[0];assert.equal(level.layoutVersion,8);assert.equal(level.campaignRevision,1);assert.equal(live.PulseCampaign.LEVELS[1].name,old.PulseCampaign.LEVELS[1].name);
assert.equal(live.PulseCircuit.campaignStats(level,0,high).best,0);const updated=live.PulseCircuit.campaignRecord(level,0,high,55);
assert.equal(updated['pulsecircuit-v8-r1-0'],55);assert.equal(updated['pulsecircuit-v4-0'],100);assert.equal(updated['pulsecircuit-v4-attempts-0'],30);
assert.equal(live.FriendRanks.metric('pulsecircuit',['0']).key,'fr-pulse-v8-r1-0');assert.equal(live.FriendRanks.metric('pulsecircuit',['legacy-0']).key,'fr-pulse-0');assert.ok(live.FriendRanks.keyRE.test('fr-pulse-v8-r1-0'));
assert.equal(runtime(active,'?pulse-legacy=1').PulseCampaign.LEVELS[0].layoutVersion,7);
const corrupt=JSON.parse(JSON.stringify(active));corrupt.entries[0].artifact.level.objects[0].y+=5;assert.throws(()=>installer.activate(old,corrupt,0,1),/differs/);
const restored=installer.rollback(active,0);assert.equal(restored.entries.length,1);assert.equal(runtime(restored).PulseCampaign.LEVELS[0].layoutVersion,7);
assert.equal(JSON.stringify(installer.verifyRegistry(old,active)),JSON.stringify({entries:1,active:1}));
console.log('Campaign staging, review gate, actual runtime load, rollback, record isolation, rankings, tamper rejection and certificate verification passed.');
