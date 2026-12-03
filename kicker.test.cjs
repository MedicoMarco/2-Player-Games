'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),start=html.indexOf('/* ===== Tischkicker ===== */'),end=html.indexOf('/* ===== Volleyball ===== */',start);
assert.ok(start>=0&&end>start);
const build=new Function('S','K','GAMES','RULES','fin','c','rnd',`const B='#4389e0',R='#e44',cl=(v,a,b)=>Math.max(a,Math.min(v,b)),LV=a=>S.d===3?(a[1]+a[2])/2:a[S.d],KM=[['KeyA','KeyD','KeyW','KeyS'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']],ky=p=>(K[KM[p][3]]?1:0)-(K[KM[p][2]]?1:0),snd=()=>{},spark=()=>{},bg=()=>{},circ=()=>{},rr=()=>{},textAt=()=>{},hud=()=>{},n1='P1',n2=()=>'P2';${html.slice(start,end)};return kicker()`);
function make({cpu=0,d=1,t=3,seed=1}={}){
 const K={},wins=[],gradient={addColorStop(){}},c=new Proxy({},{get:(_,p)=>p==='createLinearGradient'?()=>gradient:()=>{},set:()=>true});
 const game=build({cpu,d,t},K,[],{},w=>wins.push(w),c,(a,b)=>{seed=(1664525*seed+1013904223)>>>0;return a+(b-a)*seed/4294967296});
 function step(n){for(let i=0;i<n&&!wins.length;i++){game.update(.01);if(i%30===0)game.draw()}}
 return{game,K,wins,step}
}
{
 const m=make(),g=m.game;assert.equal(g.dbg().rods.length,8);for(let p=0;p<2;p++)assert.equal(g.dbg().rods.filter(r=>r.p===p).reduce((a,r)=>a+r.ys.length,0),11);
 assert.equal(g.inputPlayer(110,235),0);assert.equal(g.inputPlayer(690,235),1);assert.equal(g.inputPlayer(290,235),1);assert.equal(g.inputPlayer(350,235),0);
 m.step(100);assert.equal(g.dbg().phase,'play');g.key('KeyD');g.key('ArrowLeft');assert.deepEqual(g.dbg().selected,[3,3]);
 m.K.KeyW=true;m.K.ArrowDown=true;m.step(100);delete m.K.KeyW;delete m.K.ArrowDown;assert.ok(g.dbg().rods[3].y<238&&g.dbg().rods[7].y>238);
 g.key('Space');g.key('Enter');g.key('Space');assert.deepEqual(g.dbg().shots,[1,1]);m.step(40);g.key('Space');assert.equal(g.dbg().shots[0],2);
}
{
 const m=make(),g=m.game;m.step(100);g.dragStart(110,238,0,1);g.dragMove(110,355,0,1);m.step(60);g.dragEnd(110,355,0,1);assert.equal(g.dbg().selected[0],0);assert.ok(g.dbg().rods[0].y>300);g.dragStart(110,355,0,2);g.dragMove(150,355,0,2);assert.equal(g.dbg().shots[0],1);g.dragCancel(0,2);g.dragEnd(150,355,0,2);assert.equal(g.dbg().shots[0],1);
}
for(let d=0;d<4;d++){
 const m=make({cpu:1,d,t:1,seed:10+d});m.step(40000);
 const z=m.game.dbg();assert.ok(z.shots[1]>0);assert.ok(Number.isFinite(z.ball.x)&&Number.isFinite(z.ball.y));assert.ok(z.rods.every(r=>r.y+r.ys[0]>=106-1e-6&&r.y+r.ys.at(-1)<=370+1e-6));
 if(m.wins.length){assert.equal(m.wins.length,1);assert.equal(z.scores[m.wins[0]-1],1)}
 console.log('CPU',d,'score',z.scores.join(':'),'winner',m.wins[0]||'none');
}
console.log('Kicker regression tests passed');
