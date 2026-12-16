/* Quiz Arena: versioned questions and deterministic, resumable turn logic. */
(function(root){
'use strict';
const VERSION=1,ROUNDS=6,PER_TURN=3;
const THEMES=Object.freeze([
 ['general','Allgemeinwissen','✦','#d4a348'],['technology','Technik','⚙','#6b9fbb'],['flags','Flaggen','⚑','#d16c5b'],['geography','Geografie','◎','#6aa88e'],['history','Geschichte','⌛','#b28e61'],['science','Naturwissenschaft','⚛','#529b9d'],['physics','Physik','∿','#6b95cb'],['chemistry','Chemie','◇','#83a75f'],['biology','Biologie','❧','#83a65d'],['math','Mathematik','π','#c28e5a'],['cars','Autos & Motorsport','◈','#d47751'],['sport','Sport','★','#dc9a45'],['space','Weltraum','☾','#667fa6'],['animals','Tiere','♧','#8eaa6c'],['music','Musik','♫','#cc8068'],['film','Film & Serien','▣','#bd8b69'],['gaming','Gaming','✚','#64a6ac'],['art','Kunst & Kultur','✎','#c88a87'],['food','Essen & Trinken','◉','#ce9d55'],['language','Sprache','Aa','#829db3'],['economy','Wirtschaft','↗','#789b77'],['logic','Logik','▦','#a5aa70'],['inventions','Erfindungen','⚡','#d2aa4f'],['nature','Natur & Umwelt','♻','#629c79']
].map(([id,name,icon,color])=>Object.freeze({id,name,icon,color})));
const ids=new Set(THEMES.map(t=>t.id)),theme=id=>THEMES.find(t=>t.id===id);
const validChoice=v=>Number.isInteger(v)&&v>=0&&v<4;
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function shuffled(list,seed){const a=[...list];let n=hash(seed)||1;for(let i=a.length-1;i>0;i--){n^=n<<13;n^=n>>>17;n^=n<<5;const j=(n>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function cleanBank(raw){const seen=new Set();return (Array.isArray(raw)?raw:[]).filter(q=>{if(!q||typeof q.id!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(q.id)||seen.has(q.id)||!ids.has(q.theme)||typeof q.text!=='string'||!q.text.trim()||!Array.isArray(q.options)||q.options.length!==4||!q.options.every(x=>typeof x==='string'&&x.trim())||!validChoice(q.correct))return false;seen.add(q.id);return true}).sort((a,b)=>a.id.localeCompare(b.id,'en'))}
const bank=()=>cleanBank(root.QuizQuestions?.[VERSION]);
function matchThemes(id){return shuffled(THEMES.map(t=>t.id),id+':themes:v'+VERSION).slice(0,ROUNDS)}
// Use distinct question sets in a shared theme; each player's three questions
// are deterministic, so resuming never generates a different question.
function questionsFor(id,round,role,pool=bank()){const t=matchThemes(id)[round];const questions=shuffled(pool.filter(q=>q.theme===t),id+':'+round+':v'+VERSION);return questions.length>=PER_TURN*2?questions.slice(role==='host'?0:PER_TURN,role==='host'?PER_TURN:PER_TURN*2):[]}
const answersOf=(m,r,role)=>m?.answers?.[r]?.[role]||{};
function answered(m,r,role){let n=0;const a=answersOf(m,r,role);while(n<PER_TURN&&validChoice(a[n]))n++;return n}
function turn(m){for(let r=0;r<ROUNDS;r++){for(const role of ['host','guest']){const index=answered(m,r,role);if(index<PER_TURN)return {round:r,role,index}}}return null}
function myRole(m,uid){return m?.meta?.host===uid?'host':'guest'}
function result(id,m,pool=bank()){const scores={host:0,guest:0},completed={host:0,guest:0},missing={host:0,guest:0};for(let r=0;r<ROUNDS;r++)for(const role of ['host','guest']){const qs=questionsFor(id,r,role,pool);for(let i=0;i<answered(m,r,role);i++){completed[role]++;if(!qs[i])missing[role]++;else if(answersOf(m,r,role)[i]===qs[i].correct)scores[role]++}}return {scores,completed,missing,finished:!turn(m),verifiable:!missing.host&&!missing.guest}}
function nextAnswer(m,role,index,choice){const t=turn(m);return !!t&&t.role===role&&t.index===index&&validChoice(choice)}
function createSolo(selected,seed){const topics=[...new Set(selected)].filter(t=>ids.has(t));return {v:VERSION,topics,seed:String(seed),hearts:3,score:0,used:[],finished:false}}
function soloQuestion(s,pool=bank()){if(!s||s.finished||!s.hearts)return null;return shuffled(pool.filter(q=>s.topics.includes(q.theme)&&!s.used.includes(q.id)),s.seed+':'+s.used.length)[0]||null}
function soloAnswer(s,choice,pool=bank()){const q=soloQuestion(s,pool);if(!q||!validChoice(choice))return null;const correct=choice===q.correct,hearts=s.hearts-(correct?0:1);return {state:{...s,hearts,score:s.score+(correct?1:0),used:[...s.used,q.id],finished:hearts===0},correct,question:q}}
function validSolo(s){return !!s&&s.v===VERSION&&Array.isArray(s.topics)&&s.topics.length>0&&s.topics.every(t=>ids.has(t))&&typeof s.seed==='string'&&Number.isInteger(s.hearts)&&s.hearts>=0&&s.hearts<=3&&Number.isSafeInteger(s.score)&&s.score>=0&&Array.isArray(s.used)&&s.used.length===s.score+3-s.hearts&&new Set(s.used).size===s.used.length&&s.used.every(x=>typeof x==='string')&&s.finished===(s.hearts===0)}
const pair=(uid,peer)=>[uid,peer].sort().join('/');
root.QuizModel=Object.freeze({VERSION,ROUNDS,PER_TURN,THEMES,theme,bank,cleanBank,matchThemes,questionsFor,answered,turn,myRole,result,nextAnswer,createSolo,soloQuestion,soloAnswer,validSolo,pair});
})(globalThis);
