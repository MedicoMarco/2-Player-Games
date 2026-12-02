'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync('friend-ranks.js','utf8'),ctx);const R=ctx.FriendRanks;
assert.equal(Object.keys(R.names).length,11);
const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
const read=rules.users.$uid.progress.high.$score['.read'];
for(const part of ["auth.uid !== $uid","child('friends').child(auth.uid).child($uid).val() === true","child('friends').child($uid).child(auth.uid).val() === true","!root.child('blocked').child(auth.uid).child($uid).exists()","!root.child('blocked').child($uid).child(auth.uid).exists()","!root.child('deletionLocks').child($uid).exists()"])assert.ok(read.includes(part),part);
assert.equal(rules.users.$uid.progress['.read'],undefined);assert.equal(rules.users.$uid.progress.high['.read'],undefined);
const regex=new RegExp(read.match(/\$score\.matches\(\/(.+)\/\)$/)[1]);
let count=0;for(const id of Object.keys(R.names)){let selections=[[]];for(const field of R.options(id))selections=selections.flatMap(v=>field.items.map(q=>[...v,q.id]));for(const v of selections){const m=R.metric(id,v);assert.ok(R.keyRE.test(m.key));assert.ok(regex.test(m.key));count++}}
for(const k of ['td-prog','pulsecircuit-v4-attempts-0','secret','factory','st','rc','fr-pulse-12','fr-bball-1-9','poker-1'])assert.ok(!R.keyRE.test(k)&&!regex.test(k),k);
assert.equal(R.metric('bball',['1','5']).key,'fr-bball-v2-1-5');assert.ok(regex.test('fr-bball-1-5'));assert.ok(!regex.test('fr-bball-v2-1-9'));
const s={high:{}};let saves=0;assert.ok(R.recordBest(s,'snakes-1',42,()=>saves++));assert.ok(!R.recordBest(s,'snakes-1',30,()=>saves++));assert.ok(!R.recordBest(s,'bad',999));assert.equal(saves,1);
const rows=[{uid:'a',name:'A',value:20},{uid:'b',name:'B',value:30},{uid:'c',name:'C',value:30},{uid:'d',name:'D',value:null},{uid:'e',name:'E',value:1}];
assert.equal(JSON.stringify(R.rank(rows,R.metric('snakes',['1'])).map(r=>[r.uid,r.place])),JSON.stringify([['b',1],['c',1],['a',3],['e',4]]));
assert.equal(R.rank([{uid:'a',name:'A',value:99700},{uid:'b',name:'B',value:99800}],R.metric('react'))[0].display,200);
assert.equal(R.score(R.metric('pulsecircuit',['1']),101),null);assert.equal(R.score(R.metric('superbowling',['1']),301),null);
console.log('Friend leaderboard tests passed: '+count+' metric filters, score ordering, tie ranks and private read rule scope.');
