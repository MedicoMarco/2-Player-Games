'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')(),start=html.indexOf('/* ===== Tischkicker ===== */'),end=html.indexOf('/* ===== Volleyball ===== */',start);
assert.ok(start>=0&&end>start);
const build=new Function('S','K','GAMES','RULES','fin','c','rnd',`const ON=null,B='#4389e0',R='#e44',cl=(v,a,b)=>Math.max(a,Math.min(v,b)),LV=a=>S.d===3?(a[1]+a[2])/2:a[S.d],KM=[['KeyA','KeyD','KeyW','KeyS'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']],ky=p=>(K[KM[p][3]]?1:0)-(K[KM[p][2]]?1:0),snd=()=>{},spark=()=>{},bg=()=>{},circ=()=>{},rr=()=>{},textAt=()=>{},hud=()=>{},n1='P1',n2=()=>'P2';${html.slice(start,end)};return kicker()`);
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
 m.K.KeyW=true;m.K.ArrowDown=true;m.step(40);delete m.K.KeyW;delete m.K.ArrowDown;
 assert.ok(g.dbg().rods.filter(r=>r.p===0).every(r=>r.y<238));assert.ok(g.dbg().rods.filter(r=>r.p===1).every(r=>r.y>238));
 g.key('Space');g.key('Enter');assert.deepEqual(g.dbg().shots,[1,1]);g.key('Space');assert.deepEqual(g.dbg().shots,[1,1]);m.step(5);assert.ok(g.dbg().rods.every(r=>r.swing>0));
 m.step(55);g.key('Space');assert.equal(g.dbg().shots[0],2);
}
{
 const m=make(),g=m.game;m.step(90);g.dragStart(110,238,0,1);g.dragMove(110,355,0,1);m.step(50);g.dragEnd(110,355,0,1);assert.ok(g.dbg().rods.filter(r=>r.p===0).every(r=>r.y>238));assert.ok(g.dbg().rods.filter(r=>r.p===1).every(r=>r.y===238));
 g.dragStart(310,425,0,2);assert.equal(g.dbg().shots[0],1);g.dragStart(178,425,0,3);m.step(20);g.dragEnd(178,425,0,3);assert.ok(g.dbg().team[0].target>.79);
}
{
 let hits=0,free=0,shots=0;
 for(let seed=1;seed<=12;seed++){const m=make({cpu:1,d:0,seed}),g=m.game;for(let j=0;j<1000&&!m.wins.length;j++){const before=g.dbg();if(before.phase==='play'&&j%57===0)g.key('Space');m.step(1);const q=g.dbg();assert.ok(!('held' in q)&&!('selected' in q));if(before.phase==='play'&&q.phase==='play'&&Math.hypot(q.ball.x-before.ball.x,q.ball.y-before.ball.y)>.01)free++}hits+=g.dbg().hits[0];shots+=g.dbg().shots[0]}
 assert.ok(hits>0,'active hits');assert.ok(free>1000,'free ball');assert.ok(shots>0);console.log('Free ball movement:',free,'active shots:',shots,'hits:',hits)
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

// Both Firebase game-ID whitelists must permit online table football.
{
 const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
 for(const field of [rules.matches.$mid.game,rules.presence.$uid.tabs.$tab.g]){
  const pattern=field['.validate'].match(/matches\(\/(.+)\/\)/);
  assert.ok(pattern,'game ID whitelist');const allowed=new RegExp(pattern[1]);
  for(const id of ['kicker','bball','elf','cup'])assert.ok(allowed.test(id),id+' must be allowed');
  assert.ok(!allowed.test('unknown-game'),'unknown IDs remain rejected');
 }
 assert.ok(html.includes("GAMES.push({id:'kicker'"));
 console.log('Kicker online match and presence allowlists passed');
}
