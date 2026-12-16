/* Quiz Arena: versioned questions and deterministic, resumable turn logic. */
(function(root){
'use strict';
const VERSION=6,ROUNDS=6,PER_TURN=3;
const supportedVersion=v=>v===1||v===2||v===3||v===4||v===5||v===6;
const THEMES=Object.freeze([
 ['general','Allgemeinwissen','✦','#d4a348'],['technology','Technik','⚙','#6b9fbb'],['flags','Flaggen','⚑','#d16c5b'],['geography','Geografie','◎','#6aa88e'],['history','Geschichte','⌛','#b28e61'],['science','Naturwissenschaft','⚛','#529b9d'],['physics','Physik','∿','#6b95cb'],['chemistry','Chemie','◇','#83a75f'],['biology','Biologie','❧','#83a65d'],['math','Mathematik','π','#c28e5a'],['cars','Autos & Motorsport','◈','#d47751'],['sport','Sport','★','#dc9a45'],['space','Weltraum','☾','#667fa6'],['animals','Tiere','♧','#8eaa6c'],['music','Musik','♫','#cc8068'],['film','Film & Serien','▣','#bd8b69'],['gaming','Gaming','✚','#64a6ac'],['art','Kunst & Kultur','✎','#c88a87'],['food','Essen & Trinken','◉','#ce9d55'],['language','Sprache','Aa','#829db3'],['economy','Wirtschaft','↗','#789b77'],['logic','Logik','▦','#a5aa70'],['inventions','Erfindungen','⚡','#d2aa4f'],['nature','Natur & Umwelt','♻','#629c79']
].map(([id,name,icon,color])=>Object.freeze({id,name,icon,color})));
const ids=new Set(THEMES.map(t=>t.id)),theme=id=>THEMES.find(t=>t.id===id);
const validChoice=v=>Number.isInteger(v)&&v>=0&&v<4;
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function shuffled(list,seed){const a=[...list];let n=hash(seed)||1;for(let i=a.length-1;i>0;i--){n^=n<<13;n^=n>>>17;n^=n<<5;const j=(n>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function cleanBank(raw){const seen=new Set();return (Array.isArray(raw)?raw:[]).filter(q=>{if(!q||typeof q.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(q.id)||seen.has(q.id)||!ids.has(q.theme)||typeof q.text!=='string'||!q.text.trim()||!Array.isArray(q.options)||q.options.length!==4||!q.options.every(x=>typeof x==='string'&&x.trim())||!validChoice(q.correct))return false;seen.add(q.id);return true}).sort((a,b)=>a.id.localeCompare(b.id,'en'))}
const catalogs=new Map(),matchCache=new Map();
function catalog(v=VERSION){const src=root.QuizQuestions?.[v];let c=catalogs.get(v);if(!c||src!==c.source){const rows=cleanBank(src);c={source:src,rows,byId:new Map(rows.map(q=>[q.id,q])),byTheme:new Map(THEMES.map(t=>[t.id,rows.filter(q=>q.theme===t.id)]))};catalogs.set(v,c);matchCache.clear()}return c}
function bank(v=VERSION){return catalog(v).rows}
function poolFor(pool,id,v=VERSION){const c=catalog(v);return pool===c.rows?c.byTheme.get(id)||[]:pool.filter(q=>q.theme===id)}
const questionType=q=>q?.type||(q?.theme==='flags'?'visual':q?.theme==='logic'?'deduce':q?.theme==='math'?'calculation':'classic');
const roundPatterns=Object.freeze([['e','m','h'],['m','m','h'],['e','m','m'],['e','m','x'],['e','m','h'],['e','m','m']]);
const difficultyPlan=(id,round,v=VERSION)=>shuffled(roundPatterns,id+':difficulty:v'+v)[round];
function counts(v=VERSION){const c=catalog(v);return Object.fromEntries(THEMES.map(t=>[t.id,(c.byTheme.get(t.id)||[]).length]))}
function matchThemes(id,v=VERSION){return shuffled(THEMES.map(t=>t.id),id+':themes:v'+v).slice(0,ROUNDS)}
// Use distinct question sets in a shared theme; each player's three questions
// are deterministic, so resuming never generates a different question.
function questionsFor(id,round,role,pool,v=VERSION){
 if(!supportedVersion(v))return [];
 pool=pool??bank(v);
 const t=matchThemes(id,v)[round],key=id+':'+round+':v'+v,isLive=pool===bank(v);
 let pair=isLive?matchCache.get(key):null;
 if(!pair){const questions=shuffled(poolFor(pool,t,v),key),plan=difficultyPlan(id,round,v),host=[],guest=[],used=new Set(),typesUsed=new Set();
  for(const [index,d] of plan.entries()){let candidates=questions.filter(q=>q.difficulty===d&&!used.has(q.id));
   if(v>=2&&candidates.length>=2){
    const types=shuffled([...new Set(candidates.map(questionType))],key+':type:'+index);
    const pairs=types.filter(type=>candidates.filter(q=>questionType(q)===type).length>=2);
    const fresh=pairs.filter(type=>!typesUsed.has(type));
    const preferNew=(index+round)%3!==2;
    const varied=(fresh.length?fresh:pairs).filter(type=>type!=='classic'&&type!=='calculation'&&type!=='deduce');
    const chosen=(preferNew&&varied.length?varied:fresh.length?fresh:pairs)[0];
    if(chosen)candidates=candidates.filter(q=>questionType(q)===chosen);
   }
   if(candidates.length>=2){host.push(candidates[0]);guest.push(candidates[1]);used.add(candidates[0].id);used.add(candidates[1].id);typesUsed.add(questionType(candidates[0]))}
  }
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
function result(id,m,pool){const v=m?.meta?.v??VERSION;pool=pool??bank(v);const scores={host:0,guest:0},completed={host:0,guest:0},missing={host:0,guest:0};for(let r=0;r<ROUNDS;r++)for(const role of ['host','guest']){const qs=questionsFor(id,r,role,pool,v);for(let i=0;i<answered(m,r,role);i++){completed[role]++;if(!qs[i])missing[role]++;else if(answersOf(m,r,role)[i]===qs[i].correct)scores[role]++}}return {scores,completed,missing,finished:!turn(m),verifiable:!missing.host&&!missing.guest}}
function nextAnswer(m,role,index,choice){const t=turn(m);return !!t&&t.role===role&&t.index===index&&validChoice(choice)}
function createSolo(selected,seed){const topics=[...new Set(selected)].filter(t=>ids.has(t));return {v:VERSION,topics,seed:String(seed),hearts:3,score:0,used:[],finished:false}}
function soloQuestion(s,pool){
 if(!s||s.finished||!s.hearts||!supportedVersion(s.v))return null;
 const v=s.v;pool=pool??bank(v);
 const used=new Set(s.used),seed=s.seed+':'+s.used.length;
 // Equal topic choice, rather than allowing the largest banks to dominate.
 for(const topic of shuffled(s.topics,seed+':topic')){
  const available=poolFor(pool,topic,v).filter(q=>!used.has(q.id));if(!available.length)continue;
  const n=hash(seed+':difficulty')%100,d=n<25?'e':n<75?'m':n<95?'h':'x';
  const preferred=available.filter(q=>q.difficulty===d);
  let candidates=preferred.length?preferred:available;
  if(v>=2){
   const lookup=pool===bank(v)?catalog(v).byId:new Map(pool.map(q=>[q.id,q]));
   const recent=s.used.slice(-3).map(id=>lookup.get(id)).filter(Boolean);
   const lastType=recent.length?questionType(recent.at(-1)):null,lastTags=new Set(recent.map(q=>q.tag).filter(Boolean));
   const types=shuffled([...new Set(candidates.map(questionType))],seed+':types');
   const fresh=types.filter(type=>type!==lastType),varied=(fresh.length?fresh:types).filter(type=>type!=='classic'&&type!=='calculation'&&type!=='deduce');
   const preferNew=hash(seed+':variety')%100<65;
   const type=(preferNew&&varied.length?varied:fresh.length?fresh:types)[0];
   if(type)candidates=candidates.filter(q=>questionType(q)===type);
   const newFamily=candidates.filter(q=>!q.tag||!lastTags.has(q.tag));if(newFamily.length)candidates=newFamily;
  }
  return shuffled(candidates,seed+':question')[0]||null;
 }
 return null
}
function soloAnswer(s,choice,pool){const q=soloQuestion(s,pool);if(!q||!validChoice(choice))return null;const correct=choice===q.correct,hearts=s.hearts-(correct?0:1);return {state:{...s,hearts,score:s.score+(correct?1:0),used:[...s.used,q.id],finished:hearts===0},correct,question:q}}
function validSolo(s){return !!s&&supportedVersion(s.v)&&Array.isArray(s.topics)&&s.topics.length>0&&s.topics.every(t=>ids.has(t))&&typeof s.seed==='string'&&Number.isInteger(s.hearts)&&s.hearts>=0&&s.hearts<=3&&Number.isSafeInteger(s.score)&&s.score>=0&&Array.isArray(s.used)&&s.used.length===s.score+3-s.hearts&&new Set(s.used).size===s.used.length&&s.used.every(x=>typeof x==='string')&&s.finished===(s.hearts===0)}
const pair=(uid,peer)=>[uid,peer].sort().join('/');
root.QuizModel=Object.freeze({VERSION,ROUNDS,PER_TURN,THEMES,theme,bank,counts,supportedVersion,questionType,cleanBank,matchThemes,difficultyPlan,questionsFor,answered,turn,myRole,result,nextAnswer,createSolo,soloQuestion,soloAnswer,validSolo,pair});
})(globalThis);
