/* Quiz Arena: versioned questions and deterministic, resumable turn logic. */
(function(root){
'use strict';
const VERSION=1,ROUNDS=6,PER_TURN=3;
const THEMES=Object.freeze([
 ['general','Allgemeinwissen','✦','#d4a348'],['technology','Technik','⚙','#6b9fbb'],['flags','Flaggen','⚑','#d16c5b'],['geography','Geografie','◎','#6aa88e'],['history','Geschichte','⌛','#b28e61'],['science','Naturwissenschaft','⚛','#529b9d'],['physics','Physik','∿','#6b95cb'],['chemistry','Chemie','◇','#83a75f'],['biology','Biologie','❧','#83a65d'],['math','Mathematik','π','#c28e5a'],['cars','Autos & Motorsport','◈','#d47751'],['sport','Sport','★','#dc9a45'],['space','Weltraum','☾','#667fa6'],['animals','Tiere','♧','#8eaa6c'],['music','Musik','♫','#cc8068'],['film','Film & Serien','▣','#bd8b69'],['gaming','Gaming','✚','#64a6ac'],['art','Kunst & Kultur','✎','#c88a87'],['food','Essen & Trinken','◉','#ce9d55'],['language','Sprache','Aa','#829db3'],['economy','Wirtschaft','↗','#789b77'],['logic','Logik','▦','#a5aa70'],['inventions','Erfindungen','⚡','#d2aa4f'],['nature','Natur & Umwelt','♻','#629c79']
].map(([id,name,icon,color])=>Object.freeze({id,name,icon,color})));
const ids=new Set(THEMES.map(t=>t.id)),theme=id=>THEMES.find(t=>t.id===id);
const validChoice=v=>Number.isInteger(v)&&v>=0&&v<4;
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function shuffled(list,seed){const a=[...list];let n=hash(seed)||1;for(let i=a.length-1;i>0;i--){n^=n<<13;n^=n>>>17;n^=n<<5;const j=(n>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function cleanBank(raw){const seen=new Set();return (Array.isArray(raw)?raw:[]).filter(q=>{if(!q||typeof q.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(q.id)||seen.has(q.id)||!ids.has(q.theme)||typeof q.text!=='string'||!q.text.trim()||!Array.isArray(q.options)||q.options.length!==4||!q.options.every(x=>typeof x==='string'&&x.trim())||!validChoice(q.correct))return false;seen.add(q.id);return true}).sort((a,b)=>a.id.localeCompare(b.id,'en'))}
let cachedSource=null,cachedBank=[],byTheme=new Map(),matchCache=new Map();
function bank(){const src=root.QuizQuestions?.[VERSION];if(src!==cachedSource){cachedSource=src;cachedBank=cleanBank(src);byTheme=new Map(THEMES.map(t=>[t.id,cachedBank.filter(q=>q.theme===t.id)]));matchCache.clear()}return cachedBank}
function poolFor(pool,id){return pool===bank()?byTheme.get(id)||[]:pool.filter(q=>q.theme===id)}
const roundPatterns=Object.freeze([['e','m','h'],['m','m','h'],['e','m','m'],['e','m','x'],['e','m','h'],['e','m','m']]);
const difficultyPlan=(id,round)=>shuffled(roundPatterns,id+':difficulty:v'+VERSION)[round];
function counts(){bank();return Object.fromEntries(THEMES.map(t=>[t.id,(byTheme.get(t.id)||[]).length]))}
function matchThemes(id){return shuffled(THEMES.map(t=>t.id),id+':themes:v'+VERSION).slice(0,ROUNDS)}
// Use distinct question sets in a shared theme; each player's three questions
// are deterministic, so resuming never generates a different question.
function questionsFor(id,round,role,pool=bank()){
 const t=matchThemes(id)[round],key=id+':'+round+':v'+VERSION,isLive=pool===bank();
 let pair=isLive?matchCache.get(key):null;
 if(!pair){const questions=shuffled(poolFor(pool,t),key),plan=difficultyPlan(id,round),host=[],guest=[],used=new Set();
  for(const d of plan){const candidates=questions.filter(q=>q.difficulty===d&&!used.has(q.id));if(candidates.length>=2){host.push(candidates[0]);guest.push(candidates[1]);used.add(candidates[0].id);used.add(candidates[1].id)}}
  // Allow test fixtures and small future catalogs to fall back to distinct questions.
  if(host.length!==PER_TURN){host.length=0;guest.length=0;if(questions.length>=PER_TURN*2){host.push(...questions.slice(0,PER_TURN));guest.push(...questions.slice(PER_TURN,PER_TURN*2))}}
  pair={host,guest};if(isLive){if(matchCache.size>=768)matchCache.delete(matchCache.keys().next().value);matchCache.set(key,pair)}
 }
 return pair[role]||[]
}
const answersOf=(m,r,role)=>m?.answers?.[r]?.[role]||{};
function answered(m,r,role){let n=0;const a=answersOf(m,r,role);while(n<PER_TURN&&validChoice(a[n]))n++;return n}
function turn(m){for(let r=0;r<ROUNDS;r++){for(const role of ['host','guest']){const index=answered(m,r,role);if(index<PER_TURN)return {round:r,role,index}}}return null}
function myRole(m,uid){return m?.meta?.host===uid?'host':'guest'}
function result(id,m,pool=bank()){const scores={host:0,guest:0},completed={host:0,guest:0},missing={host:0,guest:0};for(let r=0;r<ROUNDS;r++)for(const role of ['host','guest']){const qs=questionsFor(id,r,role,pool);for(let i=0;i<answered(m,r,role);i++){completed[role]++;if(!qs[i])missing[role]++;else if(answersOf(m,r,role)[i]===qs[i].correct)scores[role]++}}return {scores,completed,missing,finished:!turn(m),verifiable:!missing.host&&!missing.guest}}
function nextAnswer(m,role,index,choice){const t=turn(m);return !!t&&t.role===role&&t.index===index&&validChoice(choice)}
function createSolo(selected,seed){const topics=[...new Set(selected)].filter(t=>ids.has(t));return {v:VERSION,topics,seed:String(seed),hearts:3,score:0,used:[],finished:false}}
function soloQuestion(s,pool=bank()){
 if(!s||s.finished||!s.hearts)return null;
 const used=new Set(s.used),seed=s.seed+':'+s.used.length;
 // Equal topic choice, rather than allowing the largest banks to dominate.
 for(const topic of shuffled(s.topics,seed+':topic')){
  const available=poolFor(pool,topic).filter(q=>!used.has(q.id));if(!available.length)continue;
  const n=hash(seed+':difficulty')%100,d=n<25?'e':n<75?'m':n<95?'h':'x';
  const preferred=available.filter(q=>q.difficulty===d);
  return shuffled(preferred.length?preferred:available,seed+':question')[0]||null;
 }
 return null
}
function soloAnswer(s,choice,pool=bank()){const q=soloQuestion(s,pool);if(!q||!validChoice(choice))return null;const correct=choice===q.correct,hearts=s.hearts-(correct?0:1);return {state:{...s,hearts,score:s.score+(correct?1:0),used:[...s.used,q.id],finished:hearts===0},correct,question:q}}
function validSolo(s){return !!s&&s.v===VERSION&&Array.isArray(s.topics)&&s.topics.length>0&&s.topics.every(t=>ids.has(t))&&typeof s.seed==='string'&&Number.isInteger(s.hearts)&&s.hearts>=0&&s.hearts<=3&&Number.isSafeInteger(s.score)&&s.score>=0&&Array.isArray(s.used)&&s.used.length===s.score+3-s.hearts&&new Set(s.used).size===s.used.length&&s.used.every(x=>typeof x==='string')&&s.finished===(s.hearts===0)}
const pair=(uid,peer)=>[uid,peer].sort().join('/');
root.QuizModel=Object.freeze({VERSION,ROUNDS,PER_TURN,THEMES,theme,bank,counts,cleanBank,matchThemes,difficultyPlan,questionsFor,answered,turn,myRole,result,nextAnswer,createSolo,soloQuestion,soloAnswer,validSolo,pair});
})(globalThis);
