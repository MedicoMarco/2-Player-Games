'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({setTimeout,clearTimeout});vm.runInContext(fs.readFileSync('friend-ranks.js','utf8'),ctx);const R=ctx.FriendRanks;
assert.equal(Object.keys(R.names).length,11);
const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
const read=rules.users.$uid.progress.high.$score['.read'];
for(const part of ["auth.uid !== $uid","child('friends').child(auth.uid).child($uid).val() === true","child('friends').child($uid).child(auth.uid).val() === true","!root.child('blocked').child(auth.uid).child($uid).exists()","!root.child('blocked').child($uid).child(auth.uid).exists()","!root.child('deletionLocks').child($uid).exists()"])assert.ok(read.includes(part),part);
assert.equal(rules.users.$uid.progress['.read'],undefined);assert.equal(rules.users.$uid.progress.high['.read'],undefined);
const regex=new RegExp(read.match(/\$score\.matches\(\/(.+)\/\)$/)[1]);
let count=0;for(const id of Object.keys(R.names)){let selections=[[]];for(const field of R.options(id))selections=selections.flatMap(v=>field.items.map(q=>[...v,q.id]));for(const v of selections){const m=R.metric(id,v);assert.ok(R.keyRE.test(m.key));assert.ok(regex.test(m.key));count++}}
for(const k of ['td-prog','td-s-20-1','td-endless-20-0','pulsecircuit-v4-attempts-0','secret','factory','st','rc','fr-pulse-12','fr-bball-1-9','poker-1'])assert.ok(!R.keyRE.test(k)&&!regex.test(k),k);
assert.equal(R.metric('bball',['1','5']).key,'fr-bball-v2-1-5');assert.ok(regex.test('fr-bball-1-5'));assert.ok(!regex.test('fr-bball-v2-1-9'));
const s={high:{}};let saves=0;assert.ok(R.recordBest(s,'snakes-1',42,()=>saves++));assert.ok(!R.recordBest(s,'snakes-1',30,()=>saves++));assert.ok(!R.recordBest(s,'bad',999));assert.equal(saves,1);
const rows=[{uid:'a',name:'A',value:20},{uid:'b',name:'B',value:30},{uid:'c',name:'C',value:30},{uid:'d',name:'D',value:null},{uid:'e',name:'E',value:1}];
assert.equal(JSON.stringify(R.rank(rows,R.metric('snakes',['1'])).map(r=>[r.uid,r.place])),JSON.stringify([['b',1],['c',1],['a',3],['e',4]]));
assert.equal(R.rank([{uid:'a',name:'A',value:99700},{uid:'b',name:'B',value:99800}],R.metric('react'))[0].display,200);
assert.equal(R.score(R.metric('pulsecircuit',['1']),101),null);assert.equal(R.score(R.metric('superbowling',['1']),301),null);
// Direct selectors preserve metric order, validate remembered IDs and support all maps.
assert.equal(JSON.stringify(R.selectionFor('tdefense',{d:2,level:19})),JSON.stringify(['endless','19','2']));
assert.equal(JSON.stringify(R.selectionFor('tdefense',{d:1},['s','19','3'])),JSON.stringify(['s','19','3']));
assert.equal(JSON.stringify(R.selectionFor('tdefense',{d:1},['bad','20','bad'])),JSON.stringify(['endless','0','0']));
assert.equal(JSON.stringify(R.selectionFor('bball',{d:2,t:7})),JSON.stringify(['2','7']));
assert.equal(JSON.stringify(R.selectionFor('react',{})),'[]');
const podium=R.podiumGroups(R.rank(rows,R.metric('snakes',['1'])));
assert.equal(JSON.stringify(podium.map(g=>[g.place,g.players.map(p=>p.uid)])),JSON.stringify([[2,[]],[1,['b','c']],[3,['a']]]));
assert.ok(R.podiumGroups([]).every(g=>g.players.length===0));
console.log('Friend leaderboard tests passed: '+count+' metric filters, score ordering, tie ranks and private read rule scope.');

async function testFirstPlaces(){
 const high={'snakes-1':20,'blocks-1':10,'fr-react':99800,'td-s-0-1':3,'fr-bball-1-3':500,'fr-pulse-v8-r7-0':80,'superbowling-1':301,secret:999,'solitaire-1':8,'kristall-1':4};
 const scores={'friend/snakes-1':20,'friend/blocks-1':11,'friend/fr-react':99700,'friend/td-s-0-1':null,'friend/fr-pulse-v8-r7-0':75,'friend/solitaire-1':'denied','friend/kristall-1':null};
 const reads=[];
 const state={uid:'me',friends:{friend:true,blocked:true,me:true},allowed:u=>u!=='blocked',high,db:{ref:p=>({once:async()=>{
  reads.push(p);const parts=p.split('/'),v=scores[parts[1]+'/'+parts.at(-1)];
  if(v==='denied')throw Error('denied');return {val:()=>v??null};
 }})}};
 const result=await R.countFirstPlaces(state);
 assert.equal(result.first,3);assert.equal(result.uncertain,1);
 assert.ok(reads.every(p=>/^users\/friend\/progress\/high\//.test(p)));
 assert.ok(reads.every(p=>!p.includes('secret')&&!p.includes('superbowling')&&!p.endsWith('fr-bball-1-3')));
 const none=await R.countFirstPlaces({...state,friends:{}});assert.equal(none.first,0);
 assert.equal(await R.countFirstPlaces(state,()=>false),null);
 console.log('Profile rank totals: tied first, reaction score ordering, archived Pulse ranks, no-opponent exclusion and denied reads passed.');
}
testFirstPlaces().catch(e=>{console.error(e);process.exitCode=1});
