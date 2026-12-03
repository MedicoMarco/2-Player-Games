'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),necessity=require('./pulse-interaction-necessity.cjs');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const cfg=require('./pulse-blueprints/prism-lab.json'),opt={width:16,stride:12,budget:70000};
const a=authored.certify(ctx,{...cfg,interactionNecessity:opt}),q=a.quality.interactionNecessity;
assert.equal(q.groups.length,4);assert.ok(q.bypasses>0);assert.equal(q.necessityProven,false);
for(const g of q.groups.filter(g=>g.route)){const l=necessity.disabledLevel(a.level,g.indices);assert.ok(fair.run(ctx,l,fair.decode(g.route)).win);for(const i of g.indices){assert.equal(a.level.objects[i].type,'orb');assert.equal(l.objects[i].type,'deco')}}
assert.throws(()=>authored.certify(ctx,{...cfg,interactionNecessity:{...opt,strict:true}}),/required interaction bypass found|search incomplete/);
assert.throws(()=>necessity.options({width:0}),/invalid search limit/);
console.log('Interaction ablation and reproducible bypass witnesses passed.');
