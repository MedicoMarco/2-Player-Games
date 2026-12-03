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
 assert.equal(g.inputPlayer(110,235),0);assert.equal(g.inputPlayer(690,235),1);
 m.step(90);assert.equal(g.dbg().phase,'play');
 g.dragStart(220,425,0,1);g.dragStart(620,425,1,2);assert.deepEqual(g.dbg().selected,[3,3]);
 m.K.KeyW=true;m.K.ArrowDown=true;m.step(40);delete m.K.KeyW;delete m.K.ArrowDown;assert.ok(g.dbg().rods[3].y<238&&g.dbg().rods[7].y>238,'manual movement');
 g.key('Space');g.key('Enter');assert.ok(g.dbg().buffer[0]>0||g.dbg().shots[0]>0,'P1 shot request');assert.ok(g.dbg().buffer[1]>0||g.dbg().shots[1]>0,'P2 shot request');
}
{
 const m=make(),g=m.game;m.step(90);g.dragStart(110,238,0,1);g.dragMove(110,355,0,1);m.step(50);g.dragEnd(110,355,0,1);assert.equal(g.dbg().selected[0],0);assert.ok(g.dbg().rods[0].y>300,'drag movement');g.dragStart(110,355,0,2);g.dragMove(150,355,0,2);assert.ok(g.dbg().buffer[0]>0||g.dbg().shots[0]>0,'drag shot');g.dragCancel(0,2)
}
{
 let auto=0,successful=0,free=0;
 for(let seed=1;seed<=12;seed++){const m=make({cpu:1,d:0,seed}),g=m.game;let prev=g.dbg().selected[0];for(let j=0;j<800&&!m.wins.length;j++){const before=g.dbg();if(before.phase==='play'&&j%30===0)g.key('Space');m.step(1);const q=g.dbg();assert.ok(!('held' in q),'no possession state');if(q.selected[0]!==prev){auto++;prev=q.selected[0]}if(q.shots[0]>before.shots[0])successful++;if(before.phase==='play'&&q.phase==='play'&&Math.hypot(q.ball.x-before.ball.x,q.ball.y-before.ball.y)>.01)free++}}
 assert.ok(auto>0,'automatic selection');assert.ok(successful>0,'manual shots');assert.ok(free>1000,'free ball movement');console.log('Free ball movement:',free,'manual shots:',successful,'automatic rod changes:',auto)
}
for(let d=0;d<4;d++){
 let shots=0,finished=0;
 for(let seed=10;seed<15;seed++){
  const m=make({cpu:1,d,t:3,seed});m.step(20000);
  const z=m.game.dbg();shots+=z.shots[1];assert.ok(Number.isFinite(z.ball.x)&&Number.isFinite(z.ball.y),'finite ball');assert.ok(z.rods.every(r=>r.y+r.ys[0]>=106-1e-6&&r.y+r.ys.at(-1)<=370+1e-6),'rod bounds');
  if(m.wins.length){assert.equal(m.wins.length,1);assert.equal(z.scores[m.wins[0]-1],3);finished++}
 }
 assert.ok(shots>0,'CPU shooting');console.log('CPU',d,'shots',shots,'finished',finished);
}
console.log('Kicker regression tests passed');
