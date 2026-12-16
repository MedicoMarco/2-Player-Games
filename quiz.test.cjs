'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({});for(const name of ['quiz-bank-builder','quiz-bank-knowledge','quiz-bank-stem','quiz-bank-life','quiz-bank-culture','quiz-bank-everyday','quiz-bank-world','quiz-bank-math','quiz-bank-logic','quiz-questions','quiz-bank-variety-1','quiz-bank-variety-2','quiz-bank-variety-3','quiz-bank-variety-4','quiz-bank-variety-flags','quiz-questions-v2','quiz-bank-expansion-v3','quiz-bank-expansion-v4','quiz-bank-expansion-v5','quiz-bank-expansion-v6','quiz-model','quiz-flags-01','quiz-flags-02','quiz-flags-03','quiz-flags-04','quiz-flags-05','quiz-flags-06','quiz-flags-07','quiz-flags-08','quiz-flags-09','quiz-flags-10','quiz-flags-11','quiz-flags-12','quiz-flag-render','quiz'])vm.runInContext(fs.readFileSync('new-games/'+name+'.js','utf8'),context);
const M=context.QuizModel;
assert.equal(M.THEMES.length,24);assert.equal(M.VERSION,6);assert.equal(M.bank(1).length,3156);assert.equal(M.bank(2).length,3730);assert.equal(M.bank(3).length,4053);assert.equal(M.bank(4).length,4101);assert.equal(M.bank(5).length,4357);assert.equal(M.bank().length,4599);
const F=context.QuizFlags;assert.equal(F.count,171);
for(const [code,svg] of Object.entries(context.QuizFlagImages)){
 assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'));
 assert.ok(!/<script\b|<foreignObject\b|\son\w+\s*=/i.test(svg));
 assert.ok(F.src(code).startsWith('data:image/svg+xml;charset=utf-8,'));
}
for(const v of [1,2,3,4,5,6]){
 for(const q of M.bank(v).filter(q=>q.theme==='flags')){
  const dec=F.decoration(q),codes=F.codes(q.text).concat(q.options.flatMap(F.codes),dec.prompt?[dec.prompt]:[],dec.answers);
  assert.ok(codes.length>0,'Missing illustration: '+q.id);
  for(const code of codes)assert.ok(F.available(code),'Missing flag artwork: '+code);
  if(F.hasFlag(q.text))assert.equal(dec.answers.length,0);
 }
}
assert.equal(F.decoration({theme:'flags',text:'Welche dieser Nationalflaggen besteht aus zwei übereinanderliegenden Wimpeln?',options:['Nepal','Deutschland','Dänemark','Japan']}).answers.join(','),'np,de,dk,jp');
const bank=M.bank(),counts=M.counts();assert.equal(counts.math,1024);assert.equal(counts.logic,1024);assert.equal(counts.flags,370);
assert.ok(M.THEMES.every(t=>counts[t.id]>=94));assert.equal(new Set(bank.map(q=>M.questionType(q))).size,13);assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
assert.equal(new Set(bank.map(q=>q.text.normalize('NFKC').toLowerCase().trim())).size,bank.length);
for(const q of bank){assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.normalize('NFKC').toLowerCase())).size,4);assert.ok(q.correct>=0&&q.correct<4);assert.ok(['e','m','h','x'].includes(q.difficulty))}
assert.equal(JSON.stringify(M.matchThemes('legacy-0',1)),JSON.stringify(['history','film','physics','science','nature','sport']));
assert.equal(JSON.stringify(M.questionsFor('legacy-0',0,'host',undefined,1).map(q=>q.id)),JSON.stringify(['history-1ntp1xq','history-y7n72w','history-1gn545j']));
assert.equal(JSON.stringify(M.questionsFor('legacy-0',0,'guest',undefined,1).map(q=>q.id)),JSON.stringify(['history-156wpcs','history-1d2wkq2','history-us25sg']));
const onlineTypes=new Set();
for(let sample=0;sample<100;sample++){
 const id='match-'+sample,seen=new Set(),distribution={e:0,m:0,h:0,x:0};
 for(let r=0;r<M.ROUNDS;r++){const h=M.questionsFor(id,r,'host'),g=M.questionsFor(id,r,'guest');assert.equal(h.length,3);assert.equal(g.length,3);for(let i=0;i<3;i++){assert.equal(h[i].theme,g[i].theme);assert.equal(h[i].difficulty,g[i].difficulty);onlineTypes.add(M.questionType(h[i]));onlineTypes.add(M.questionType(g[i]));distribution[h[i].difficulty]++;for(const q of [h[i],g[i]]){assert.ok(!seen.has(q.id));seen.add(q.id)}}}
 assert.deepEqual(distribution,{e:5,m:9,h:3,x:1});
}
assert.ok(onlineTypes.has('clue'));assert.ok(onlineTypes.has('error'));
let allTopics=M.createSolo(M.THEMES.map(t=>t.id),'topic-balance-test'),selectedTopics=new Set(),selectedTypes=new Set();
for(let i=0;i<300;i++){const q=M.soloQuestion(allTopics);assert.ok(q);assert.ok(!allTopics.used.includes(q.id));selectedTopics.add(q.theme);selectedTypes.add(M.questionType(q));allTopics=M.soloAnswer(allTopics,q.correct).state;assert.ok(M.validSolo(allTopics))}
assert.equal(selectedTopics.size,24);assert.ok(selectedTypes.size>=10);
const fixture=M.cleanBank(M.THEMES.flatMap(t=>Array.from({length:9},(_,i)=>({id:t.id+'-'+i,theme:t.id,text:'TEST ONLY',options:['a','b','c','d'],correct:i%4}))));
assert.equal(M.cleanBank([fixture[0],fixture[0],{...fixture[0],id:'invalid',correct:4}]).length,1);
const id='-abcdefghijklmnopqrs';
assert.equal(new Set(M.matchThemes(id)).size,6);
assert.equal(M.pair('b','a'),'a/b');
let m={meta:{v:1,host:'a',created:1},answers:{}};
for(let r=0;r<M.ROUNDS;r++){
 const host=M.questionsFor(id,r,'host',fixture,1),guest=M.questionsFor(id,r,'guest',fixture,1);
 assert.equal(host.length,3);assert.equal(guest.length,3);assert.ok(host.every(q=>!guest.some(p=>p.id===q.id)));
 assert.equal(JSON.stringify(host),JSON.stringify(M.questionsFor(id,r,'host',fixture,1)));
 for(const role of ['host','guest'])for(let i=0;i<M.PER_TURN;i++){
  const t=M.turn(m);assert.equal(t.round,r);assert.equal(t.role,role);assert.equal(t.index,i);
  assert.equal(M.nextAnswer(m,role==='host'?'guest':'host',i,0),false);
  assert.equal(M.nextAnswer(m,role,i,4),false);
  assert.equal(M.nextAnswer(m,role,i,0),true);
  m.answers[r]??={};m.answers[r][role]??={};
  const q=M.questionsFor(id,r,role,fixture,1)[i];m.answers[r][role][i]=role==='host'||i===0?q.correct:(q.correct+1)%4;
  m=JSON.parse(JSON.stringify(m)); // Simulate closing and restoring the saved match.
 }
}
const result=M.result(id,m,fixture);assert.equal(M.turn(m),null);assert.equal(result.finished,true);assert.equal(result.verifiable,true);assert.equal(result.scores.host,18);assert.equal(result.scores.guest,6);
assert.equal(M.result(id,m,[]).verifiable,false);assert.equal(M.questionsFor(id,0,'host',[]).length,0);
let solo=M.createSolo(['technology','technology','invalid'],'seed');
assert.equal(solo.topics.length,1);assert.equal(solo.hearts,3);assert.equal(M.soloQuestion(solo,[]),null);
let q=M.soloQuestion(solo,fixture);solo=M.soloAnswer(solo,q.correct,fixture).state;assert.equal(solo.score,1);assert.equal(solo.hearts,3);
for(let i=0;i<3;i++){q=M.soloQuestion(solo,fixture);solo=M.soloAnswer(solo,(q.correct+1)%4,fixture).state;solo=JSON.parse(JSON.stringify(solo));assert.ok(M.validSolo(solo))}
assert.equal(solo.finished,true);assert.equal(solo.hearts,0);assert.equal(solo.score,1);assert.equal(M.soloQuestion(solo,fixture),null);
const json=fs.readFileSync('firebase/database.rules.json','utf8');assert.equal(json,fs.readFileSync('firebase/database.rules.copy.txt','utf8'));
const rules=JSON.parse(json).rules,write=rules.quizPairsV1.$a.$b.$id.answers.$round.$role.$index['.write'];
assert.equal(rules.quizBankVersions['.write'],false);assert.ok(write.includes("!data.exists()"));assert.ok(write.includes("child('guest').child('2').exists()"));assert.ok(write.includes("child('meta').child('v').val() === 1"));assert.ok(write.includes("child('meta').child('v').val() === 2"));assert.ok(write.includes("child('meta').child('v').val() === 3"));assert.ok(write.includes("child('meta').child('v').val() === 4"));assert.ok(write.includes("child('meta').child('v').val() === 5"));assert.ok(write.includes("child('meta').child('v').val() === 6"));assert.equal(rules.quizPairsV1.$a.$b.$id.meta.v['.validate'],'newData.val() === 1 || newData.val() === 2 || newData.val() === 3 || newData.val() === 4 || newData.val() === 5 || newData.val() === 6');assert.ok(!write.includes("root.child('quizBankVersions')"));assert.ok(rules.quizPairsV1.$a.$b['.read'].includes("child('friends').child($b).child($a).val() === true"));
const {cleanup}=require('./firebase/functions/cleanup.cjs'),data={quizPairsV1:{a:{b:{m}},b:{c:{m}},c:{d:{m}}}};cleanup(data,'b');assert.ok(!data.quizPairsV1.a&&!data.quizPairsV1.b&&data.quizPairsV1.c.d);
console.log('Quiz Arena: 4599 questions, 24 themes, 13 question formats, 100 balanced duels, legacy v1 compatibility, solo variety, resume and deletion checks passed.');
