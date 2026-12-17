'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')();
const engine=fs.readFileSync('app/games/tdefense.js','utf8');
const start=engine.indexOf('const tdefense=()=>{'),end=engine.length;
assert.ok(start>=0&&end>start);
const source=engine.slice(start,end).replace('return api;','return {api,monsterPool,spawn,hurt,enemies:()=>E,queue:()=>spawnQ,LEVELS,UN,TW,buildMap,tdTerrain,tdDecor,genWave,drawSelect,select:i=>{selectPage=i;ui=[]},page:()=>selectPage,buttons:()=>ui,mode:v=>{selectEndless=v},boss:(i)=>{startLevel(i);spawn({ty:"boss",p:0,w:CL.waves});const e=E[0];e.hp=e.mx*.60;step(.001);return {phase:e.phase,shield:e.shield,speed:e.sp,hp:e.hp,mx:e.mx,adds:E.slice(1).map(q=>q.ty)} },fusionTest:(i)=>{startLevel(0,true);gold=100000;const free=api.dbg.free(),t=build(i,...free[0]),q=build(i,...free[1]),wrong=build((i+1)%TW.length,...free[2]);assertDummy();function assertDummy(){if(fuse(t,q)||fuse(t,wrong)||fuse(t,t))throw Error("Invalid fusion accepted")}for(let k=0;k<3;k++){upgrade(t,"power");upgrade(q,"master")}const expected=fusionStats(t,q),before=gold,spent=t.spent+q.spent,fee=fusionCost(t),a=st(t,true),b=st(q,true),full=TW[i].cost+TW[i].up.reduce((sum,n)=>sum+n,0);if(fee<full*1.5||fee<6*Math.ceil(TW[i].up[2]/2))throw Error("Fusion too cheap");if(expected.r!==Math.round(Math.max(a.r,b.r)*1.12))throw Error("Fusion radius out of balance");if(a.f){const pairDps=a.d/a.f+b.d/b.f,fusedDps=expected.d/expected.f;if(fusedDps<pairDps||fusedDps>pairDps*1.15)throw Error("Fusion DPS out of balance")}if(a.s&&expected.s>Math.round(Math.max(a.s,b.s)*1.12)||a.sl&&expected.sl>.68||a.c&&expected.c>11||a.p&&expected.p>Math.max(a.p,b.p)*1.19||a.g&&expected.g>(a.g+b.g)*1.051)throw Error("Fusion secondary stat out of balance");gold=fee-1;if(fuse(t,q)||gold!==fee-1||t.lv!==3||q.lv!==3)throw Error("Unaffordable fusion accepted");gold=before;if(!fuse(t,q)||fuse(t,q)||TS.length!==2||gold!==before-fee||t.spent!==spent+fee||!canBuild(q.gx,q.gy))throw Error("Invalid fusion state");for(const k of Object.keys(expected))if(Math.abs(t.fused[k]-expected[k])>1e-8)throw Error("Invalid fused stat "+k);spawn({ty:"ritter",p:0,w:1});const e=E[0];e.x=t.x+10;e.y=t.y+10;fusionStep(t,st(t),.01);if(t.fcd!==FUSION[i].cd)throw Error("Ability did not activate");const output={id:TW[i].id,allies:t.allies.length,zone:!!t.zone,freeze:e.freeze||0,poison:e.pz?.dps||0,hp:e.hp,mx:e.mx};api.draw();step(.033);const beforeSell=gold;const refund=Math.floor(t.spent*.7);sell(t);if(gold!==beforeSell+refund||TS.includes(t))throw Error("Invalid fusion refund");return output} };');
const gradient={addColorStop(){}},noop=()=>{};
const canvas=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,measureText:t=>({width:String(t).length*7})},{get:(t,k)=>k in t?t[k]:noop,set:(t,k,v)=>(t[k]=v,true)});
const S={d:1,high:{'td-prog':8,'td-s-0-1':3},anim:false},V={por:false};
const rt=new Function('window','document','c','LV','S','V','ON','snd','setTimeout','rnd','spark','ach','save','gdef','highScore','LS','L',source+'\nreturn tdefense();')({}, {createElement:()=>({getContext:()=>canvas})},canvas,a=>a[1],S,V,false,noop,noop,(a,b)=>(a+b)/2,noop,noop,noop,{id:'tdefense'},()=>0,[],{x:NaN,y:NaN});
const names=['Aschepfad','Lavafluss','Knochenkathedrale','Seelenmoor','Thron des Fürsten','Frostgruft','Sternenbruch','Ewige Zitadelle','Jadegarten','Dünenarchiv','Mondhafen','Uhrwerkbastion',"Dornenwald","Korallenriff","Vulkanring","Messingstadt","Schneepass","Pilzkatakomben","Sonnentempel","Nexus der Leere"];
assert.deepEqual(rt.LEVELS.map(l=>l.n),names);
let count=0;
for(let i=8;i<rt.LEVELS.length;i++){
 const l=rt.LEVELS[i];rt.api.dbg.start(i,false);
 const m=l._m;assert.equal(m.grid.length,260);assert.equal(m.P.length,l.paths.length);assert.ok(l.runes.length>=7);
 assert.ok(m.grid.filter(k=>k===0).length>=150);
 for(const p of l.paths){assert.ok(p[0][0]===-1||p[0][0]===20||p[0][1]===-1||p[0][1]===13);assert.deepEqual(p.at(-1),l.paths[0].at(-1));for(let j=1;j<p.length;j++)assert.ok(p[j][0]===p[j-1][0]||p[j][1]===p[j-1][1]);}
 const free=rt.api.dbg.free();for(const [x,y] of l.runes){assert.equal(m.grid[y*20+x],0);assert.ok(free.some(q=>q[0]===x&&q[1]===y))}
 for(const [x,y] of l.decor)assert.equal(m.grid[y*20+x],2);
 assert.equal(rt.tdTerrain(l),rt.tdTerrain(l));for(const [x,y,k] of l.decor)if(!['water','lotus'].includes(k))rt.tdDecor(x*40+20,y*40+20,k);
 for(let w=1;w<=l.waves;w++){const plan=rt.api.dbg.wavePlan(w);assert.deepEqual(plan,rt.api.dbg.wavePlan(w));assert.ok(plan.length>0&&plan.every(e=>Number.isFinite(e.t)&&e.p>=0&&e.p<l.paths.length&&rt.UN[e.ty]));assert.equal(plan.filter(e=>e.ty==='boss').length,w===l.waves?1:0);assert.ok(plan.every((e,j)=>!j||e.t>=plan[j-1].t));count++}
 const phase=rt.boss(i);assert.equal(phase.phase,1);if(l.bossKit.shield)assert.ok(phase.shield>0);if(l.bossKit.speed)assert.ok(phase.speed>rt.UN.boss.sp);if(l.bossKit.heal)assert.ok(phase.hp>phase.mx*.60);if(l.bossKit.adds)assert.deepEqual(phase.adds,[l.bossKit.adds,l.bossKit.adds]);
 rt.api.dbg.start(i,true);for(const w of [10,20,50,100]){const plan=rt.api.dbg.wavePlan(w);assert.equal(plan.filter(e=>e.ty==='boss').length,1);assert.ok(plan.every(e=>e.p<l.paths.length));}
 rt.api.dbg.start(i,false);rt.api.dbg.end(true);assert.equal(S.high['td-prog'],i+1);assert.equal(S.high['td-s-'+i+'-1'],3);
}
assert.equal(S.high['td-s-0-1'],3);
assert.equal(rt.LEVELS.length,20);
const catalog=fs.readFileSync('app/core-src/tower-defense.js','utf8').match(/sub:'([^']+)'/);
assert.ok(catalog,'Höllenwacht catalog must publish its map count');
assert.equal(Number(catalog[1].match(/(\d+)\s+Level\b/)[1]),rt.LEVELS.length,'menu map count must match all playable maps');
const dashboard=fs.readFileSync('app/dashboard.js','utf8');
const progress=dashboard.match(/if\(g\.id==='tdefense'\)\{const total=[^\n]*\}/)?.[0];
assert.ok(progress,'dashboard must derive progress from the catalog count');
const getProgress=new Function('g','h','count',progress);
for(const cleared of [0,3,12,19,20,25]){const n=Math.min(cleared,rt.LEVELS.length);assert.deepEqual(getProgress({id:'tdefense',sub:catalog[1]},{'td-prog':cleared},Number),{label:n+' / '+rt.LEVELS.length+' Karten abgeschlossen',pct:n/rt.LEVELS.length*100});}
assert.equal(new Set(rt.LEVELS.slice(12).map(l=>l.biome)).size,8);assert.ok(rt.LEVELS.slice(12).some(l=>l.paths.length===4));
for(const por of [false,true]){V.por=por;rt.select(3);rt.mode(true);rt.drawSelect({por,PW:por?480:800,PH:por?800:480});assert.equal(rt.page(),3);assert.ok(rt.buttons().length>=4);}
const ranks=fs.readFileSync('friend-ranks.js','utf8'),rules=fs.readFileSync('firebase/database.rules.json','utf8');
assert.ok(ranks.includes("td-(endless|s)-([0-9]|1[0-9])-[0-3]"));assert.ok(rules.includes("td-(endless|s)-([0-9]|1[0-9])-[0-3]"));
console.log('Höllenwacht: '+count+' campaign wave plans, 48 endless boss plans, 12 boss phase checks, map render calls, progression and score keys passed.');

for(let i=0;i<7;i++){const f=rt.fusionTest(i);if(i===0||i===6)assert.equal(f.allies,3);if(i===1||i===4)assert.ok(f.hp<f.mx);if(i===2)assert.equal(f.zone,true);if(i===3)assert.ok(f.freeze>0);if(i===5)assert.ok(f.poison>0);}
console.log('Höllenwacht: all seven tower fusions, ability effects, invalid combinations, costs, refunds, and freed tiles passed.');

const d=rt.api.dbg;
let checked=0;
for(const loop of [false,true])for(const [i,level] of rt.LEVELS.entries()){
 d.start(i,loop);
 const pool=rt.monsterPool(level,loop);
 assert.equal(!!pool.kaefer,loop||i>=1);
 assert.equal(!!pool.falter,loop||i>=5);
 assert.equal(!!pool.pilz,loop||i>=12);
 assert.equal(!!pool.rochen,loop||i>=15);
 for(let w=1;w<=(loop?50:level.waves);w++){
  const plan=d.wavePlan(w);
  assert.deepEqual(plan,d.wavePlan(w));
  for(const [ty,first] of Object.entries(pool))if(w<=first)assert.equal(plan.some(q=>q.ty===ty),first===w);
  // Check wave cadence independently of the mix of enemy types.
  const regular=plan.filter(q=>q.ty!=='boss');
  assert.ok(regular[0].t>=0&&regular[0].t<1.3&&regular.at(-1).t<=34);
  assert.ok(regular.every(q=>Number.isFinite(q.lane)&&Math.abs(q.lane)<=4));
  const gaps=regular.slice(1).map((q,j)=>q.t-regular[j].t);
  assert.ok(gaps.every(dt=>dt>0));
  if(gaps.length>2)assert.ok(new Set(gaps.map(v=>v.toFixed(3))).size>1);
  if(plan.at(-1).ty==='boss')assert.equal(plan.at(-1).t,regular.at(-1).t+3);
  let cost=0;
  for(const q of plan){
   assert.ok(Number.isFinite(q.t)&&q.p>=0&&q.p<level.paths.length);
   if(rt.UN[q.ty].tip)assert.ok(w>=pool[q.ty]);
   if(q.ty!=='boss')cost+=rt.UN[q.ty].u;
  }
  assert.equal(cost,Math.min(loop?145:Infinity,Math.round((8+2.1*w)*level.cm*(w%5===0?1.04:1))));
  checked++
 }
}
function sample(ty){
 d.start(19,false);rt.spawn({ty,p:1,w:8});
 const e=rt.enemies()[0];e.d=120;return e
}
let e=sample('wolf');e.hp=e.mx/2;d.step(4);assert.equal(e.sp,e.u.sp*1.5);
e=sample('kaefer');assert.ok(e.ar>0);e.hp=e.mx/2;d.step(2);assert.equal(e.ar,0);
e=sample('falter');e.shield=0;d.step(89);assert.equal(e.shield,0);d.step(4);assert.equal(e.shield,e.shieldMax);e.shield=0;d.step(95);assert.equal(e.shield,0);
e=sample('rochen');d.step(95);assert.ok(e.veil);const before=e.hp;
rt.hurt(e,20+e.ar,false);rt.hurt(e,20,true);assert.ok(Math.abs(before-e.hp-30)<1e-6);d.step(60);assert.ok(!e.veil);
e=sample('pilz');rt.hurt(e,e.mx+1,true);assert.equal(rt.queue().length,2);d.step(12);
assert.equal(rt.enemies().length,2);for(const q of rt.enemies())assert.ok(q.ty==='keim'&&q.p===1&&q.w===8&&q.d>90);
console.log('Höllenwacht: '+checked+' balanced wave budgets, map unlocks and monster abilities passed.');
