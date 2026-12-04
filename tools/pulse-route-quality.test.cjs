'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),quality=require('./pulse-route-quality.cjs'),fair=require('./pulse-fairness.cjs');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const targets={"Afterburn":{"3":{"timing":1}},"Prism Shift":{"3":{"timing":1}},"Switch Theory":{"0":{"bypass":0},"2":{"bypass":0}},"Subsurface":{"0":{"bypass":0},"2":{"bypass":0}},"Skyline Relay":{"0":{"bypass":0},"1":{"bypass":0},"3":{"bypass":1}}};
for(const [name,sections] of Object.entries(targets)){const e=ctx.PulseCampaign.BONUS_ENTRIES.find(e=>e.config.name===name);assert.ok(e,name);const r=quality.scan(ctx,e.artifact.level,fair.decode(e.artifact.certificate.route),{indices:Object.keys(sections).map(Number),beam:false});for(const s of r.sections){const q=sections[s.section];if(q.bypass!==undefined)assert.ok(s.materialLocalBypasses<=q.bypass,name+' route bypass regression');if(q.timing!==undefined)assert.ok(s.timing8.passed/s.timing8.total>=q.timing,name+' timing regression');}}
console.log('Targeted route and timing regressions passed; bounded search only.');
