'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const e=require('./new-games/core-expedition.js');
test('campaign and generated maps have a viable route with every module',()=>{
 for(let level=0;level<16;level++)for(let gear=0;gear<4;gear++)for(let j=0;j<20;j++){
  const seed=j===0?e.levelSeed(level):((level+1)*17171+j*267197)>>>0;
  const map=e.generate(seed,level),r=e.makeRun(seed,level,gear);
  for(const n of map.route.slice(1))assert.equal(e.move(r,n%10,Math.floor(n/10)),true);
  assert.equal(r.status,'win');assert.equal(r.cores,3);
  assert.ok(e.medal(r)>=1);
 }
});
test('invalid moves cannot consume energy or change position',()=>{
 const r=e.makeRun(1,0,0),before=JSON.stringify(r);
 assert.equal(e.move(r,9,0),false);assert.equal(e.move(r,-1,7),false);
 assert.equal(JSON.stringify(r),before);
});
test('completed level is saved once and next level unlocks',()=>{
 const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 const settings={};let saves=0;
 const ui=e.create({ctx,settings,save:()=>saves++});ui.draw();ui.click(600,400);
 let x=0,y=7;
 for(const n of e.generate(e.levelSeed(0),0).route.slice(1)){
  const a=n%10,b=Math.floor(n/10);ui.key(a>x?'ArrowRight':a<x?'ArrowLeft':b>y?'ArrowDown':'ArrowUp');x=a;y=b;
 }
 ui.draw();assert.equal(ui.debug().mode,'result');assert.equal(saves,1);
 assert.equal(settings.coreExpedition.cleared,1);
 ui.click(500,345);assert.equal(ui.debug().level,1);assert.equal(ui.debug().mode,'menu');
});
test('progress derives unlocks from valid contiguous records',()=>{
 assert.equal(e.normalize({cleared:16,records:{0:{score:450,stars:2},2:{score:500,stars:3}}}).cleared,1);
 assert.equal(e.normalize({records:{0:{score:Infinity,stars:3}}}).cleared,0);
});
