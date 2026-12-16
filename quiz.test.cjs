'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});for(const name of ['quiz-questions','quiz-model','quiz'])vm.runInContext(fs.readFileSync('new-games/'+name+'.js','utf8'),context);
const M=context.QuizModel;
assert.equal(M.THEMES.length,24);assert.equal(M.bank().length,0);
const fixture=M.cleanBank(M.THEMES.flatMap(t=>Array.from({length:9},(_,i)=>({id:t.id+'-'+i,theme:t.id,text:'TEST ONLY',options:['a','b','c','d'],correct:i%4}))));
assert.equal(M.cleanBank([fixture[0],fixture[0],{...fixture[0],id:'invalid',correct:4}]).length,1);
const id='-abcdefghijklmnopqrs';
assert.equal(new Set(M.matchThemes(id)).size,6);
assert.equal(M.pair('b','a'),'a/b');
let m={meta:{v:1,host:'a',created:1},answers:{}};
for(let r=0;r<M.ROUNDS;r++){
 const host=M.questionsFor(id,r,'host',fixture),guest=M.questionsFor(id,r,'guest',fixture);
 assert.equal(host.length,3);assert.equal(guest.length,3);assert.ok(host.every(q=>!guest.some(p=>p.id===q.id)));
 assert.equal(JSON.stringify(host),JSON.stringify(M.questionsFor(id,r,'host',fixture)));
 for(const role of ['host','guest'])for(let i=0;i<M.PER_TURN;i++){
  const t=M.turn(m);assert.equal(t.round,r);assert.equal(t.role,role);assert.equal(t.index,i);
  assert.equal(M.nextAnswer(m,role==='host'?'guest':'host',i,0),false);
  assert.equal(M.nextAnswer(m,role,i,4),false);
  assert.equal(M.nextAnswer(m,role,i,0),true);
  m.answers[r]??={};m.answers[r][role]??={};
  const q=M.questionsFor(id,r,role,fixture)[i];m.answers[r][role][i]=role==='host'||i===0?q.correct:(q.correct+1)%4;
  m=JSON.parse(JSON.stringify(m)); // Simulate closing and restoring the saved match.
 }
}
const result=M.result(id,m,fixture);assert.equal(M.turn(m),null);assert.equal(result.finished,true);assert.equal(result.verifiable,true);assert.equal(result.scores.host,18);assert.equal(result.scores.guest,6);
assert.equal(M.result(id,m).verifiable,false);assert.equal(M.questionsFor(id,0,'host').length,0);
let solo=M.createSolo(['technology','technology','invalid'],'seed');
assert.equal(solo.topics.length,1);assert.equal(solo.hearts,3);assert.equal(M.soloQuestion(solo),null);
let q=M.soloQuestion(solo,fixture);solo=M.soloAnswer(solo,q.correct,fixture).state;assert.equal(solo.score,1);assert.equal(solo.hearts,3);
for(let i=0;i<3;i++){q=M.soloQuestion(solo,fixture);solo=M.soloAnswer(solo,(q.correct+1)%4,fixture).state;solo=JSON.parse(JSON.stringify(solo));assert.ok(M.validSolo(solo))}
assert.equal(solo.finished,true);assert.equal(solo.hearts,0);assert.equal(solo.score,1);assert.equal(M.soloQuestion(solo,fixture),null);
const json=fs.readFileSync('firebase/database.rules.json','utf8');assert.equal(json,fs.readFileSync('firebase/database.rules.copy.txt','utf8'));
const rules=JSON.parse(json).rules,write=rules.quizPairsV1.$a.$b.$id.answers.$round.$role.$index['.write'];
assert.equal(rules.quizBankVersions['.write'],false);assert.ok(write.includes("!data.exists()"));assert.ok(write.includes("child('guest').child('2').exists()"));assert.ok(write.includes("child('v1').val() === true"));assert.ok(rules.quizPairsV1.$a.$b['.read'].includes("child('friends').child($b).child($a).val() === true"));
const {cleanup}=require('./firebase/functions/cleanup.cjs'),data={quizPairsV1:{a:{b:{m}},b:{c:{m}},c:{d:{m}}}};cleanup(data,'b');assert.ok(!data.quizPairsV1.a&&!data.quizPairsV1.b&&data.quizPairsV1.c.d);
console.log('Quiz Arena: 24 themes, empty production bank, 36 sequential answers, resumed results, three-heart solo and quiz account cleanup passed.');
