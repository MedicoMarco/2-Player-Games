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
