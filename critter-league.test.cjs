'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const e=require('./new-games/critter-league.js');
const teams=[['ember','brook','fern'],['ember','fern','brook'],['ember','brook','fern'],['ember','brook','fern'],['ember','brook','fern'],['ember','brook','bolt'],['ember','brook','bolt'],['ember','brook','fern'],['ember','brook','bolt'],['ember','fern','brook'],['ember','brook','moss'],['ember','brook','fern'],['ember','brook','fern'],['ember','fern','bolt'],['ember','brook','fern'],['ember','fern','brook'],['ember','bolt','brook'],['ember','brook','bolt'],['ember','fern','bolt'],['ember','brook','manta'],['ember','brook','bolt'],['ember','brook','bolt'],['ember','brook','manta'],['ember','brook','fern']];
test('every career opponent is beatable with an available team under its own arena rules',()=>{
 teams.forEach((team,i)=>{
  assert.ok(team.every(id=>e.unlocked(i).some(c=>c.id===id)));
  const m=e.makeMatch(team,e.teams[i].team,{difficulty:i,mode:'campaign'});
  while(m.winner===null){
   const a=e.chooseAI(m,m.turn===1&&i<5);
   assert.ok(e.apply(m,a));assert.ok(m.turns<=50);
  }
  assert.equal(m.winner,0,'stage '+(i+1));
 });
});
test('type cycle and invalid actions',()=>{
 assert.ok(e.adv(0,2)>1);assert.ok(e.adv(2,1)>1);assert.ok(e.adv(1,0)>1);
 const m=e.makeMatch(teams[0],teams[0]);const before=JSON.stringify(m);
 assert.equal(e.apply(m,'swap0'),false);assert.equal(JSON.stringify(m),before);
});
test('local game alternates actions without changing account progress',()=>{
 const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 const settings={};const ui=e.create({ctx,settings,save:()=>assert.fail('local match saved')});
 ui.click(350,90);ui.click(250,437);ui.draw();assert.equal(ui.debug().kind,'local');
 ui.key('Digit1');assert.equal(ui.debug().match.turn,1);ui.key('Digit1');assert.equal(ui.debug().match.turn,0);
});
test('normalization prevents locked or duplicate critters in career teams',()=>{
 const p=e.normalize({cleared:0,team:['bloom','ember','ember']});
 assert.equal(p.team.length,3);assert.equal(new Set(p.team).size,3);
 assert.ok(p.team.every(id=>e.unlocked(0).some(c=>c.id===id)));
});
