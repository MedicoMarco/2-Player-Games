'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')(),start=html.indexOf('/* ===== Elfmeterschießen: Precision Shootout ===== */'),end=html.indexOf('/* ===== Volleyball ===== */',start);
assert.ok(start>=0&&end>start);
const build=new Function('S','K','GAMES','RULES','fin','c','rnd','ON',`const B='#4389e0',R='#e44',cl=(v,a,b)=>Math.max(a,Math.min(v,b)),LV=a=>a[S.d],KM=[['KeyA','KeyD','KeyW','KeyS'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']],kx=p=>(K[KM[p][1]]?1:0)-(K[KM[p][0]]?1:0),ky=p=>(K[KM[p][3]]?1:0)-(K[KM[p][2]]?1:0),snd=()=>{},spark=()=>{},bg=()=>{},circ=()=>{},rr=()=>{},textAt=()=>{},hud=()=>{},n1='P1',n2=()=>'P2';${html.slice(start,end)};return elf()`);
function make({cpu=false,d=1,t=1,seed=1,online=false}={}){
 const K={},wins=[],c=new Proxy({},{get:()=>()=>{},set:()=>true});
 const game=build({cpu,d,t},K,[],{},w=>wins.push(w),c,(a,b)=>{seed=(1664525*seed+1013904223)>>>0;return a+(b-a)*seed/4294967296},online?{role:0}:null);
 function step(n){for(let i=0;i<n&&!wins.length;i++){game.update(.01);game.draw()}}
 function until(phase){for(let i=0;i<2000&&game.dbg().phase!==phase&&!wins.length;i++)step(1);assert.equal(game.dbg().phase,phase)}
 function shoot(p,x,y,k=0){game.dragStart(50+188*k,450,p,2);game.dragStart(x,y,p,1);step([76,96,65,81][k]);game.dragEnd(x,y,p,1);until('flight')}
 return{game,K,wins,step,until,shoot}
}
for(const [x,y,k,result] of [[550,155,0,'goal'],[400,205,0,'save'],[210,190,0,'post'],[650,155,0,'out'],[550,155,1,'goal'],[550,155,2,'goal'],[550,155,3,'goal']]){
 const m=make();m.shoot(0,x,y,k);m.until('result');assert.equal(m.game.dbg().outcome,result);assert.equal(m.game.dbg().attempts[0],1)
}
{
 const m=make();m.shoot(0,550,155);m.until('result');m.until('ready');m.shoot(1,650,155);m.until('result');m.step(200);assert.deepEqual(m.wins,[1])
}
{
 const m=make();m.shoot(0,550,155);m.until('result');m.until('ready');m.shoot(1,550,155);m.until('result');m.until('ready');assert.deepEqual(m.game.dbg().attempts,[1,1]);assert.equal(m.game.dbg().turn,2);m.shoot(0,550,155);m.until('result');m.until('ready');m.shoot(1,650,155);m.until('result');m.step(200);assert.deepEqual(m.wins,[1])
}
{
 const m=make({online:true});m.game.key('Digit4',1);m.game.dragStart(550,155,1,7);m.step(100);m.game.dragEnd(550,155,1,7);assert.equal(m.game.dbg().phase,'ready');
 m.K.Space=true;m.game.key('Space',0);m.step(76);delete m.K.Space;m.step(1);assert.equal(m.game.dbg().shot.kind,0);assert.ok(m.game.dbg().shot.duration>.98);m.until('flight');m.game.key('KeyD',0);assert.equal(m.game.dbg().keeper.dive,null);m.game.key('ArrowRight',1);assert.ok(m.game.dbg().keeper.dive)
}
{
 const m=make();m.step(1250);assert.equal(m.game.dbg().outcome,'timeout')
}
{
 const m=make();m.game.dragStart(550,155,0,1);m.step(76);m.game.dragCancel(0,1);m.game.dragEnd(550,155,0,1);assert.equal(m.game.dbg().phase,'ready')
}
console.log('Penalty shootout regression tests passed');
