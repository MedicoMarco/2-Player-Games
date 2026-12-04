'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const fair=require('./pulse-fairness.cjs'),installer=require('./install-pulse-campaign.cjs'),integration=require('./pulse-mechanic-integration.cjs');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8'));
for(const [slot,revision] of [[1,2],[2,2],[3,1],[4,2],[5,2],[6,1]]){
 const e=reg.entries.find(q=>q.slot===slot&&q.revision===revision);assert.ok(e);
 const l=e.artifact.level,actions=fair.decode(e.artifact.certificate.route),q=integration.scan(ctx,l,actions,e.artifact.certificate.lag);
 assert.ok(q.passed,'failed integration in slot '+slot+': '+JSON.stringify(q));
 assert.ok(q.portals.every(p=>p.effective&&p.challenges>0));
 if(slot===4)assert.equal(q.portals.find(p=>p.size===20).withoutReaches,false,'mini tunnel must need mini');
 if(slot===2){assert.equal(q.interactions.filter(p=>p.type==='orb').length,6);const tr=fair.trace(ctx,l,actions),aud=fair.audit(ctx,l,actions,tr,tr.edges,[2,4,8]);assert.ok(aud.probes.every(p=>p.win));}
 if(e.config.mechanicIntegration)assert.deepEqual(q,e.artifact.quality.mechanicIntegration);
}
console.log('Mechanic integration: all objects individually exercised and disabled; every portal changes gameplay state and leads into challenges.');
