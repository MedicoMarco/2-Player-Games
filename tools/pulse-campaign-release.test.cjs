'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const installer=require('./install-pulse-campaign.cjs');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign','game'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const versions=[15,2,2,1,2,2,1,1,1,1,1,1],reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8'));
assert.equal(Object.keys(reg.active).length,12);
for(let i=0;i<12;i++){
 const e=reg.entries.find(q=>q.slot===i&&q.revision===versions[i]),l=ctx.PulseCampaign.LIVE_LEVELS[i];
 assert.ok(e&&(e.reviewed||e.ownerApproved===true));assert.equal(reg.active[i],versions[i]);assert.equal(l.campaignRevision,versions[i]);assert.equal(l.layoutVersion,8);assert.ok(!l.previewLayout);
 const old={['pulsecircuit-v4-'+i]:100},updated=ctx.PulseCircuit.campaignRecord(l,i,old,55);assert.equal(updated['pulsecircuit-v4-'+i],100);assert.equal(updated['pulsecircuit-v8-r'+versions[i]+'-'+i],55);
}
console.log('All 12 released campaign revisions load in runtime, and old records are isolated.');
