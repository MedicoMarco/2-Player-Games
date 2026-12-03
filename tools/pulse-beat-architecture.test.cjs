'use strict';
const assert=require('node:assert/strict');
const {align,groundVariants,gateWidth}=require('./pulse-beat-architecture.cjs');
const sec={start:0,end:1000,speed:320},clock={x:0,musicTime:0,speed:320};
const cfg={originX:0,originTime:0,speed:320,bpm:120,min:0,max:1000};
assert.equal(align(86,cfg).x,80);
assert.equal(align(100,{...cfg,min:98}).x,98);
assert.equal(align(80,cfg).delta,0);
const input={o:[{x:100,w:32,y:300,vertices:[[0,0],[32,0],[32,32]]}],g:[{x:140,w:64}]};
const v=groundVariants(input,0,sec,clock,120,true);
assert.equal(v.length,2);
assert.equal(v[0].o[0].x,80);
assert.equal(v[0].g[0].x,120);
assert.equal(v[0].o[0].vertices,input.o[0].vertices);
assert.equal(input.o[0].x,100);
assert.equal(groundVariants(input,0,sec,clock,120,false).length,1);
assert.equal(groundVariants(input,0,sec,{...clock,speed:400},120,true).length,1);
assert.equal(gateWidth(160,88,600,sec,clock,120,true).width,80);
assert.equal(gateWidth(160,88,248,sec,clock,120,true).width,88);
console.log('Beat architecture fixtures passed.');

// Actual deterministic runtime; each rebuilt candidate is replayed with five input delays.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit/campaign.js'),'utf8'),ctx);
const rebuild=require('./rebuild-pulse-campaign.cjs');
for(const [mode,opts,len] of [['cube',{motifIds:[0]},960],['robot',{motifIds:[0]},960],['ship',{flightId:'ship-rise'},1920],['wave',{flightId:'wave-diamond'},1920],['ufo',{flightId:'ufo-fall'},1920]]){
 const speed=267.904,base={name:mode,bpm:120,rev:2,speed,sections:[{start:0,end:len,mode,speed,theme:0}],portals:[{x:0,mode,speed,reset:true}],checkpoints:[0],objects:[],gaps:[],end:len+192};
 const result=rebuild(ctx,()=>{},{entries:[{level:base,difficulty:0,variant:0,lag:4,rhythmArchitecture:true,...opts}]});
 assert.equal(result.report[0].delayTests,5);
 assert.equal(result.report[0].rhythmArchitecture.length,{"cube":1,"robot":1,"ship":10,"wave":22,"ufo":8}[mode]);
 for(const a of result.report[0].rhythmArchitecture)assert.equal(a.afterMs<a.beforeMs,true);
}
console.log('Five architecture modes: 25 delayed full-route replays passed.');
