const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
require('./new-games/atlas-expedition.js');
const A=globalThis.AtlasExpedition;
const seed='00112233-4455-6677-8899-aabbccddeeff';
test('384 generated rooms; stable across reloads, varied, asymmetric and replayable',()=>{
 assert.equal(A.TOTAL*2,384);
 const seen=new Set();
 for(let role=0;role<2;role++)for(let i=0;i<A.TOTAL;i++){
  const p=A.puzzle(seed,role,i);assert.ok(p.question&&p.answer&&p.hint,role+':'+i);
  assert.equal(A.check(seed,role,i,p.answer),true,role+':'+i);
  assert.equal(A.check(seed,role,i,'not a valid solution'),false);
  assert.deepEqual(A.puzzle(seed,role,i),p);
  if(i%4!==2){assert.notEqual(p.type,A.puzzle(seed,1-role,i).type);seen.add(p.type)}
  else assert.equal(p.dependency,i-2);
 }
 assert.equal(seen.size,A.TYPES.length);
 assert.ok(Array.from({length:16},(_,i)=>A.puzzle(seed,0,i).question!==A.puzzle(seed+'x',0,i).question).filter(Boolean).length>=14);
});
test('both participants must finish a group before more rooms open; no forward item deadlocks',()=>{
 const state={players:{p0:{solved:{},items:{}},p1:{solved:{},items:{}}}};
 for(let start=0;start<A.TOTAL;start+=4){
  assert.equal(A.stage(state),start);
  for(let role=0;role<2;role++){
   for(let j=0;j<4;j++)assert.equal(A.unlocked(state,role,start+j),true);
   for(const v of A.requirements(seed,role,start+3)){assert.ok(v.room>=0&&v.room<start+3&&v.room%4===1);assert.equal(A.unlocked(state,v.role,v.room),true)}
   for(let j=0;j<4;j++)state.players['p'+role].solved['r'+(start+j)]=true;
   if(role===0)assert.equal(A.stage(state),start);
  }
 }
 assert.equal(A.stage(state),A.TOTAL);
});
test('nonogram rows and columns describe the generated target',()=>{
 const runs=row=>row.join('').split(/0+/).filter(Boolean).map(s=>s.length).join(',')||'0';
 for(let i=0;i<A.TOTAL;i++)for(let role=0;role<2;role++){
  const p=A.puzzle(seed,role,i);if(!p.grid)continue;const n=p.grid.size;
  assert.equal(p.answer.length,n*n);
  for(let j=0;j<n;j++){assert.equal(runs([...p.answer.slice(j*n,j*n+n)]),p.grid.rows[j]);assert.equal(runs(Array.from({length:n},(_,k)=>p.answer[k*n+j])),p.grid.cols[j]);}
 }
});
test('all parking start/goal poses still fit and precision tightens across all 24 levels',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('new-games/precision-parking.js','utf8'),c);const P=vm.runInContext('PrecisionParking',c);
 assert.equal(P.LEVELS.length,24);
 let prev;
 for(const level of P.LEVELS){const s=P.makeLevel(level);
  assert.equal(P.collision(s,...level.start),false,level.name+' start');
  assert.equal(P.collision(s,...level.goal),false,level.name+' goal');
  assert.ok(P.aligned({...s,x:level.goal[0],y:level.goal[1],heading:level.goal[2]}),level.name);
  if(prev){assert.ok(level.hits<prev.hits);assert.ok(level.hold>prev.hold);assert.ok(level.stopSpeed<prev.stopSpeed);assert.ok(level.angle<=prev.angle)}
  prev=level;
 }
});
test('drift assist does not brake a controlled slide unless the driver requests it',()=>{
 const c=vm.createContext({});for(const name of ['drift-route','drift-physics'])vm.runInContext(fs.readFileSync('new-games/'+name+'.js','utf8'),c);
 const [route,model]=vm.runInContext('[DriftRoute,DriftPhysics]',c),track=route.make(599),car=model.makeCar(track);
 car.speed=170;car.drifting=true;car.ground=true;
 assert.equal(model.assist(track,car,{started:true,steer:.6,brake:false}).brake,false);
 assert.ok(model.assist(track,car,{started:true,steer:.6,brake:false}).throttle>=.3);
 assert.equal(model.assist(track,car,{started:true,steer:.6,brake:true}).brake,true);
});
test('Atlas rules require confirmed friends and only allow each role to write its own progress',()=>{
 const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules.atlasPairs.$a.$b;
 assert.ok(rules['.read'].includes('friends'));assert.ok(rules['.read'].includes('blocked'));
 const p=rules.$exp.players.$role;
 for(const k of ['solved','items','used','drafts']){
  const rule=p[k].$room['.write'];assert.ok(rule.includes("auth.uid === $a"));assert.ok(rule.includes("auth.uid === $b"));
 }
});
