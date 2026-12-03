'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const authored=require('./pulse-authored-level.cjs');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const cfg=require('./pulse-blueprints/prism-lab.json'),a=authored.certify(ctx,cfg),q=a.quality.requiredInteractions;
assert.equal(q.passed,true);assert.equal(q.runs.length,5);
for(const r of q.runs){assert.deepEqual(r.counts,[1,1,1,1]);for(const mode of ['cube','ship','wave','ufo','swing'])assert.ok(r.modes.includes(mode))}
assert.throws(()=>authored.certify(ctx,{...cfg,requiredInteractions:[{section:0,type:'orb',effect:'teleport',min:2}]}),/required interaction not activated/);
assert.throws(()=>authored.certify(ctx,{...cfg,requiredInteractions:[{section:99,type:'orb'}]}),/invalid entry/);
console.log('Prism Lab: actual orb activations and all four flight modes in five full delayed replays verified.');
