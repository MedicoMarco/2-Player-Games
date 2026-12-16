/* Question authoring helpers. Keep released v1 content and order immutable. */
(function(root){
'use strict';
const rows=[],seen=new Set(),ids=new Set();
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mix(a,seed){a=[...a];let n=hash(seed)||1;for(let i=a.length-1;i>0;i--){n^=n<<13;n^=n>>>17;n^=n<<5;const j=(n>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function norm(s){return String(s).normalize('NFKC').trim().toLocaleLowerCase('de').replace(/\s+/g,' ')}
function add(theme,difficulty,text,correct,distractors,tag='',type=''){
 const values=[correct,...distractors].map(String).map(s=>s.trim());
 if(values.length!==4||new Set(values.map(norm)).size!==4||values.some(v=>!v)||!text.trim()||!['e','m','h','x'].includes(difficulty))throw Error('Invalid quiz question: '+text);
 const key=norm(text);if(seen.has(key))throw Error('Duplicate quiz question: '+text);seen.add(key);
 const id=theme+'-'+hash(key).toString(36);if(ids.has(id))throw Error('Question ID collision: '+text);ids.add(id);
 const options=mix(values,id+':options');
 rows.push(Object.freeze({id,theme,difficulty,text:text.trim(),options:Object.freeze(options),correct:options.indexOf(values[0]),...(tag?{tag}:{}),...(type?{type}:{})}));
}
function pack(theme,raw){for(const line of raw.trim().split('\n')){if(!line.trim())continue;const p=line.split('|').map(s=>s.trim());if(p.length!==6)throw Error('Invalid authored row: '+line);add(theme,p[0],p[1],p[2],p.slice(3))}}
function varied(theme,raw){for(const line of raw.trim().split('\n')){if(!line.trim())continue;const p=line.split('|').map(s=>s.trim());if(p.length!==7||!['estimate','compare','order','match','odd','scenario','deduce','visual','statement'].includes(p[0]))throw Error('Invalid varied quiz row: '+line);add(theme,p[1],p[2],p[3],p.slice(4),'',p[0])}}
function finish(){return Object.freeze([...rows].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0))}
root.QuizBankBuilder=Object.freeze({add,pack,varied,mix,finish});
})(globalThis);
