'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const pipeline=require('./pulse-quality-pipeline.cjs');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const foundry=require('./pulse-blueprints/foundry-trial-finale.json'),prism=require('./pulse-blueprints/prism-lab-repaired.json'),snap=JSON.stringify([foundry,prism]);
const f=pipeline.run(ctx,foundry,{rounds:0}),p=pipeline.run(ctx,prism,{rounds:0});
assert.equal(JSON.stringify([foundry,prism]),snap);assert.equal(f.report.certified,false);assert.ok(f.report.final.blockers.includes('simplified-routes'));
assert.equal(p.report.final.interactionBypasses,0);assert.equal(p.artifact.quality.requiredInteractions.passed,true);
for(const r of [f,p]){assert.equal(r.report.readyForRelease,false);assert.equal(r.report.manualPlaytestRequired,true)}
const a={...f.report.final,periodic:1},b={...a,periodic:0};assert.ok(pipeline.improves(a,b));assert.equal(pipeline.improves(a,{...b,interactionBypasses:1}),false);assert.equal(pipeline.improves(a,{...b,timing:a.timing-.01}),false);
assert.throws(()=>pipeline.options({rounds:5}),/invalid rounds/);
assert.equal(pipeline.options().shortcutRepair.sections,undefined);
console.log('Integrated quality diagnostics, cross-module non-regression and release isolation passed.');

{
 const cfg=require('./pulse-blueprints/foundry-trial-structure-repair.json'),snapshot=JSON.stringify(cfg);
 const result=pipeline.run(ctx,cfg,{rounds:1,shortcutRepair:{sections:[3],strategy:'add',maxRepairs:1,maxCandidates:16,maxCertifications:1}});
 assert.equal(JSON.stringify(cfg),snapshot);
 assert.equal(result.report.history[0].kind,'shortcuts');
 assert.equal(result.report.history[0].accepted,true);
 assert.equal(result.report.initial.periodic,3);assert.equal(result.report.final.periodic,1);
 assert.equal(result.report.initial.timing,result.report.final.timing);
 assert.deepEqual(result.config.blueprint.route,cfg.blueprint.route);
 assert.equal(result.report.certified,false);
}
{
 const cfg={...require('./pulse-blueprints/prism-lab.json'),interactionNecessity:{width:16,stride:12,budget:70000}},snapshot=JSON.stringify(cfg);
 const result=pipeline.run(ctx,cfg,{rounds:1,interactionRepair:{maxRepairs:1,maxCandidates:8,maxCertifications:1},shortcutRepair:{maxRepairs:0,maxCandidates:1,maxCertifications:1}});
 assert.equal(JSON.stringify(cfg),snapshot);
 assert.equal(result.report.history[0].kind,'interactions');
 assert.equal(result.report.history[0].accepted,true);
 assert.equal(result.report.history[1].accepted,false);
 assert.equal(result.report.initial.interactionBypasses,1);assert.equal(result.report.final.interactionBypasses,0);
 assert.equal(result.report.initial.periodic,433);assert.equal(result.report.final.periodic,379);
 assert.equal(result.report.initial.timing,result.report.final.timing);
 assert.deepEqual(result.config.blueprint.route,cfg.blueprint.route);
 assert.equal(result.report.readyForRelease,false);
}
console.log('Full pipeline interaction and route repairs preserve replay, timing, source and release isolation.');
